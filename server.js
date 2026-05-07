const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const { getRandomWord } = require('./words');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const games = {};
let gameTimers = {};

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // CREATE ROOM
    socket.on('createRoom', ({ nickname }) => {
        const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        games[roomCode] = {
            admin: socket.id,
            players: [{ name: nickname, id: socket.id, role: '', word: '', clue: '', votes: 0, voted: false }],
            status: 'waiting',
            category: 'Nature',
            maxRounds: 3,
            currentRound: 1,
            currentTurnIndex: 0,
            turnsPlayed: 0,
            secretWord: '',
            imposterHint: '',
            imposterId: '',
            gameLog: []
        };
        socket.join(roomCode);
        socket.emit('roomCreated', { roomCode, nickname });
        io.to(roomCode).emit('playerJoined', games[roomCode].players);
    });

    // JOIN ROOM
    socket.on('joinRoom', ({ nickname, roomCode }) => {
        const game = games[roomCode];
        if (game && game.status === 'waiting') {
            if (game.players.find(p => p.name === nickname)) {
                return socket.emit('errorMsg', 'Name taken in this room');
            }
            const newPlayer = { name: nickname, id: socket.id, role: '', word: '', clue: '', votes: 0, voted: false };
            game.players.push(newPlayer);
            socket.join(roomCode);
            socket.emit('joinedRoom', { roomCode, nickname });
            io.to(roomCode).emit('playerJoined', game.players);
        } else {
            socket.emit('errorMsg', 'Room not found or game started');
        }
    });

    // START GAME
    socket.on('startGame', ({ roomCode, category, maxRounds }) => {
        const game = games[roomCode];
        if (!game || game.admin !== socket.id) return;
        if (game.players.length < 2) return socket.emit('errorMsg', 'Need at least 2 players');

        game.category = category;
        game.maxRounds = parseInt(maxRounds);
        game.status = 'playing';
        game.currentRound = 1;
        game.currentTurnIndex = -1;
        game.turnsPlayed = 0;
        
        // 5-Second Countdown before turns begin
        io.to(roomCode).emit('startCountdown', { seconds: 5 });
        setTimeout(() => {
            game.currentTurnIndex = Math.floor(Math.random() * game.players.length);
            io.to(roomCode).emit('nextTurn', { currentTurnId: game.players[game.currentTurnIndex].id });
            startTurnTimer(roomCode);
        }, 5000);

        const { secretWord, hint } = getRandomWord(category);
        game.secretWord = secretWord;
        game.imposterHint = hint;

        const imposterIndex = Math.floor(Math.random() * game.players.length);
        game.imposterId = game.players[imposterIndex].id;

        game.players.forEach((player, index) => {
            player.clue = '';
            player.votes = 0;
            player.voted = false;
            if (player.id === game.imposterId) {
                player.role = 'Imposter';
                player.word = `🔴 YOU ARE THE IMPOSTER - Hint: ${hint}`;
            } else {
                player.role = 'Innocent';
                player.word = `Your word: ${secretWord}`;
            }
            io.to(player.id).emit('gameStarted', {
                roomCode,
                role: player.role,
                word: player.word,
                totalRounds: game.maxRounds,
                players: game.players.map(p => ({ name: p.name, id: p.id })),
                currentTurnId: null
            });
        });
    });

    // SUBMIT CLUE
    socket.on('submitClue', ({ roomCode, clue }) => {
        const game = games[roomCode];
        if (!game || game.status !== 'playing') return;

        const currentPlayer = game.players[game.currentTurnIndex];
        if (currentPlayer.id !== socket.id) return socket.emit('errorMsg', 'Not your turn!');

        currentPlayer.clue = clue.substring(0, 20);
        io.to(roomCode).emit('clueRevealed', { playerName: currentPlayer.name, clue: currentPlayer.clue, playerId: currentPlayer.id });

        // Move to next turn
        clearInterval(gameTimers[roomCode]);
        game.turnsPlayed++;
        
        if (game.turnsPlayed >= game.players.length) {
            // All players finished round - show words for 5 seconds then advance
            if (game.currentRound < game.maxRounds) {
                io.to(roomCode).emit('roundComplete', { round: game.currentRound });
                setTimeout(() => {
                    game.currentRound++;
                    game.turnsPlayed = 0;
                    game.players.forEach(p => p.clue = '');
                    game.currentTurnIndex = Math.floor(Math.random() * game.players.length);
                    io.to(roomCode).emit('newRound', { round: game.currentRound, currentTurnId: game.players[game.currentTurnIndex].id });
                    startTurnTimer(roomCode);
                }, 5000);
            } else {
                io.to(roomCode).emit('roundComplete', { round: game.currentRound });
                setTimeout(() => {
                    game.status = 'voting';
                    io.to(roomCode).emit('votingPhase', { players: game.players.map(p => ({ name: p.name, id: p.id })) });
                }, 5000);
            }
        } else {
            game.currentTurnIndex = (game.currentTurnIndex + 1) % game.players.length;
            io.to(roomCode).emit('nextTurn', { currentTurnId: game.players[game.currentTurnIndex].id });
            startTurnTimer(roomCode);
        }
    });

    function startTurnTimer(roomCode) {
        const game = games[roomCode];
        if (!game) return;

        let timeLeft = 60;
        clearInterval(gameTimers[roomCode]);
        
        io.to(roomCode).emit('timerUpdate', { timeLeft });

        gameTimers[roomCode] = setInterval(() => {
            timeLeft--;
            io.to(roomCode).emit('timerUpdate', { timeLeft });

            if (timeLeft <= 0) {
                clearInterval(gameTimers[roomCode]);
                // Auto-submit empty clue and skip
                const currentPlayer = game.players[game.currentTurnIndex];
                if (currentPlayer) {
                    currentPlayer.clue = "TIMED OUT";
                    io.to(roomCode).emit('clueRevealed', { playerName: currentPlayer.name, clue: "...", playerId: currentPlayer.id });
                    
                    // Trigger next turn logic
                    game.turnsPlayed++;
                    if (game.turnsPlayed >= game.players.length) {
                        if (game.currentRound < game.maxRounds) {
                            io.to(roomCode).emit('roundComplete', { round: game.currentRound });
                            setTimeout(() => {
                                game.currentRound++;
                                game.turnsPlayed = 0;
                                game.players.forEach(p => p.clue = '');
                                game.currentTurnIndex = Math.floor(Math.random() * game.players.length);
                                io.to(roomCode).emit('newRound', { round: game.currentRound, currentTurnId: game.players[game.currentTurnIndex].id });
                                startTurnTimer(roomCode);
                            }, 5000);
                        } else {
                            io.to(roomCode).emit('roundComplete', { round: game.currentRound });
                            setTimeout(() => {
                                game.status = 'voting';
                                io.to(roomCode).emit('votingPhase', { players: game.players.map(p => ({ name: p.name, id: p.id })) });
                            }, 5000);
                        }
                    } else {
                        game.currentTurnIndex = (game.currentTurnIndex + 1) % game.players.length;
                        io.to(roomCode).emit('nextTurn', { currentTurnId: game.players[game.currentTurnIndex].id });
                        startTurnTimer(roomCode);
                    }
                }
            }
        }, 1000);
    }

    // NEXT ROUND (Admin override)
    socket.on('nextRound', ({ roomCode }) => {
        const game = games[roomCode];
        if (!game || game.admin !== socket.id) return;
        
        game.currentRound++;
        game.players.forEach(p => p.clue = '');
        io.to(roomCode).emit('newRound', { round: game.currentRound });
    });

    // VOTE CAST
    socket.on('castVote', ({ roomCode, targetId }) => {
        const game = games[roomCode];
        if (!game || game.status !== 'voting') return;

        const voter = game.players.find(p => p.id === socket.id);
        if (!voter || voter.voted) return;

        const target = game.players.find(p => p.id === targetId);
        if (target) {
            target.votes++;
            voter.voted = true;
            io.to(roomCode).emit('voteRegistered', { voterName: voter.name });

            const allVoted = game.players.every(p => p.voted);
            if (allVoted) {
                processResults(roomCode);
            }
        }
    });

    function processResults(roomCode) {
        const game = games[roomCode];
        let maxVotes = -1;
        let mostVoted = null;
        let tie = false;

        game.players.forEach(p => {
            if (p.votes > maxVotes) {
                maxVotes = p.votes;
                mostVoted = p;
                tie = false;
            } else if (p.votes === maxVotes) {
                tie = true;
            }
        });

        const imposterCaught = (!tie && mostVoted.id === game.imposterId);
        const winner = imposterCaught ? 'Innocents' : 'Imposter';
        const imposterPlayer = game.players.find(p => p.id === game.imposterId);

        io.to(roomCode).emit('gameOver', {
            winner,
            imposterName: imposterPlayer.name,
            secretWord: game.secretWord,
            voteResults: game.players.map(p => ({ name: p.name, votes: p.votes }))
        });
        
        game.status = 'finished';
    }

    // REMATCH - same players, new game
    socket.on('rematch', ({ roomCode }) => {
        const game = games[roomCode];
        if (!game) return;
        game.status = 'waiting';
        game.players.forEach(p => {
            p.role = '';
            p.word = '';
            p.clue = '';
            p.votes = 0;
            p.voted = false;
        });
        io.to(roomCode).emit('backToLobby', { players: game.players });
    });

    socket.on('disconnect', () => {
        // Simple cleanup logic
        for (const code in games) {
            const game = games[code];
            const index = game.players.findIndex(p => p.id === socket.id);
            if (index !== -1) {
                const name = game.players[index].name;
                game.players.splice(index, 1);
                io.to(code).emit('playerJoined', game.players);
                if (game.players.length === 0) delete games[code];
            }
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Imposter Game running on port ${PORT}`));

const socket = io();

// State
let myData = {
    nickname: '',
    roomCode: '',
    role: '',
    isAdmin: false,
    players: []
};

// --- DOM ELEMENTS ---
const screens = {
    setup: document.getElementById('setup-screen'),
    lobby: document.getElementById('lobby-screen'),
    game: document.getElementById('game-screen')
};

const panels = {
    landing: document.getElementById('landing-panel'),
    create: document.getElementById('create-panel'),
    join: document.getElementById('join-panel')
};

// Navigation
document.getElementById('btn-show-create').onclick = () => showPanel('create');
document.getElementById('btn-show-join').onclick = () => showPanel('join');
document.querySelectorAll('.btn-back').forEach(btn => btn.onclick = () => showPanel('landing'));

function showPanel(panelName) {
    Object.keys(panels).forEach(key => panels[key].classList.toggle('hidden', key !== panelName));
}

function showScreen(screenName) {
    Object.keys(screens).forEach(key => screens[key].classList.toggle('hidden', key !== screenName));
}

// --- SETUP ACTIONS ---
document.getElementById('btn-do-create').onclick = () => {
    const nick = document.getElementById('create-nickname').value.trim();
    if (!nick) return alert('Enter nickname');
    myData.nickname = nick;
    myData.isAdmin = true;
    socket.emit('createRoom', { nickname: nick });
};

document.getElementById('btn-do-join').onclick = () => {
    const nick = document.getElementById('join-nickname').value.trim();
    const code = document.getElementById('join-code').value.trim().toUpperCase();
    if (!nick || !code) return alert('Enter name and code');
    myData.nickname = nick;
    myData.roomCode = code;
    myData.isAdmin = false;
    socket.emit('joinRoom', { nickname: nick, roomCode: code });
};

// --- LOBBY ACTIONS ---
document.getElementById('btn-start-game').onclick = () => {
    const cat = document.getElementById('select-category').value;
    const rounds = document.getElementById('select-rounds').value;
    socket.emit('startGame', { roomCode: myData.roomCode, category: cat, maxRounds: rounds });
};

// --- GAME ACTIONS ---
function doSubmitClue() {
    const clue = document.getElementById('clue-input').value.trim();
    if (!clue) return alert('Enter a clue');
    socket.emit('submitClue', { roomCode: myData.roomCode, clue });
    document.getElementById('clue-input-area').classList.add('hidden');
    document.getElementById('wait-turn-msg').classList.add('hidden');
    document.getElementById('clue-submitted-msg').classList.remove('hidden');
}

document.getElementById('btn-submit-clue').onclick = doSubmitClue;

// Enter key to submit
document.getElementById('clue-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doSubmitClue();
});

document.getElementById('btn-hide-word').onclick = () => {
    const el = document.getElementById('my-secret-word');
    const btn = document.getElementById('btn-hide-word');
    if (el.classList.contains('hidden')) {
        el.classList.remove('hidden');
        btn.innerText = 'Hide Word';
    } else {
        el.classList.add('hidden');
        btn.innerText = 'Show Word';
    }
};

document.getElementById('btn-rematch').onclick = () => {
    socket.emit('rematch', { roomCode: myData.roomCode });
};

// --- SOCKET EVENTS ---

socket.on('roomCreated', ({ roomCode }) => {
    myData.roomCode = roomCode;
    document.getElementById('display-code').innerText = roomCode;
    document.getElementById('admin-controls').classList.remove('hidden');
    showScreen('lobby');
});

socket.on('joinedRoom', ({ roomCode }) => {
    myData.roomCode = roomCode;
    document.getElementById('display-code').innerText = roomCode;
    document.getElementById('player-view').classList.remove('hidden');
    showScreen('lobby');
});

socket.on('playerJoined', (players) => {
    myData.players = players;
    const list = document.getElementById('player-list');
    list.innerHTML = '';
    players.forEach(p => {
        const li = document.createElement('li');
        li.className = 'player-item';
        li.innerText = p.name + (p.id === socket.id ? ' (You)' : '');
        list.appendChild(li);
    });
    document.getElementById('player-count').innerText = players.length;
});

socket.on('gameStarted', ({ role, word, totalRounds, players, currentTurnId }) => {
    myData.role = role;
    myData.players = players;
    state_currentTurnId = currentTurnId;
    state_timeLeft = 60;
    
    document.getElementById('my-secret-word').innerText = word;
    document.getElementById('my-secret-word').style.color = role === 'Imposter' ? '#e74c3c' : '#333';
    document.getElementById('round-number').innerText = `1`; 
    document.getElementById('clue-board-center').innerHTML = ''; 
    
    // Clear and Setup Board
    setupGameBoard(players);
    updateTurnUI(currentTurnId);
    showScreen('game');
});

socket.on('clueRevealed', ({ playerName, clue, playerId }) => {
    // Add to central board (BIG) with POP animation
    const board = document.getElementById('clue-board-center');
    const div = document.createElement('div');
    div.className = 'clue-reveal-item';
    div.innerText = `${playerName.toUpperCase()}: ${clue.toUpperCase()}`;
    board.appendChild(div);
    
    // Persistent until round ends
});

socket.on('startCountdown', ({ seconds }) => {
    const overlay = document.getElementById('countdown-overlay');
    const num = document.getElementById('countdown-number');
    overlay.classList.remove('hidden');
    let count = seconds;
    num.innerText = count;
    
    const interval = setInterval(() => {
        count--;
        if (count <= 0) {
            clearInterval(interval);
            overlay.classList.add('hidden');
        } else {
            num.innerText = count;
        }
    }, 1000);
});

socket.on('timerUpdate', ({ timeLeft }) => {
    const timerEl = document.getElementById('game-timer');
    if (timerEl.innerText.includes('WAITING') || timerEl.innerText.includes('YOUR TURN')) {
        const prefix = timerEl.innerText.split('!')[0] || timerEl.innerText.split('FOR')[0] + 'FOR ' + (myData.players.find(p => p.id !== socket.id)?.name || '');
        // We handle the prefix logic in updateTurnUI, so here we just append the time
    }
    // Just update a small timer span if we want, or the whole text
    state_timeLeft = timeLeft; // Global state if needed
    refreshTimerDisplay();
});

let state_timeLeft = 60;
let state_currentTurnId = '';

function refreshTimerDisplay() {
    const isMyTurn = (state_currentTurnId === socket.id);
    const turnPlayer = myData.players.find(p => p.id === state_currentTurnId);
    if (!turnPlayer) return;

    const timerEl = document.getElementById('game-timer');
    const timeStr = ` [${state_timeLeft}s]`;
    timerEl.innerText = (isMyTurn ? 'YOUR TURN!' : `WAITING FOR ${turnPlayer.name.toUpperCase()}`) + timeStr;
}

socket.on('nextTurn', ({ currentTurnId }) => {
    state_currentTurnId = currentTurnId;
    document.getElementById('clue-input').value = '';
    updateTurnUI(currentTurnId);
});

socket.on('newRound', ({ round, players, currentTurnId }) => {
    state_currentTurnId = currentTurnId;
    state_timeLeft = 60;
    document.getElementById('round-number').innerText = round;
    document.getElementById('clue-input').value = '';
    document.getElementById('clue-board-center').innerHTML = '';
    
    document.querySelectorAll('.player-corner').forEach(c => c.classList.remove('active'));
    updateTurnUI(currentTurnId);
});

socket.on('roundComplete', ({ round }) => {
    document.getElementById('game-timer').innerText = 'REVIEWING CLUES...';
    document.getElementById('clue-input-area').classList.add('hidden');
    document.getElementById('wait-turn-msg').innerText = 'Review the clues...';
    document.getElementById('wait-turn-msg').classList.remove('hidden');
    document.getElementById('clue-submitted-msg').classList.add('hidden');
    document.querySelectorAll('.player-corner').forEach(c => c.classList.remove('active'));
});

socket.on('votingPhase', ({ players }) => {
    document.getElementById('game-timer').innerText = 'VOTE FOR THE IMPOSTER!';
    document.getElementById('clue-input-area').classList.add('hidden');
    document.getElementById('wait-turn-msg').classList.add('hidden');
    document.getElementById('clue-submitted-msg').classList.add('hidden');
    
    // Show vote buttons in corners
    document.querySelectorAll('.vote-btn').forEach(btn => {
        const pid = btn.dataset.playerId;
        if (pid !== socket.id) btn.classList.remove('hidden');
    });
});

socket.on('voteRegistered', ({ voterName }) => {
    console.log(`${voterName} has voted.`);
});

socket.on('gameOver', ({ winner, imposterName, secretWord, voteResults }) => {
    document.getElementById('game-timer').innerText = 'GAME OVER';
    
    const reveal = document.getElementById('winner-reveal');
    reveal.classList.remove('hidden');
    const winText = document.getElementById('winner-text');
    winText.innerText = (winner === 'Innocents' ? 'INNOCENTS WIN!' : 'IMPOSTER WINS!') + '\n' + `Imposter: ${imposterName} | Word: ${secretWord}`;
    winText.style.color = (winner === 'Innocents' ? '#d4af37' : '#e74c3c');
});

socket.on('errorMsg', (msg) => alert(msg));

// --- HELPERS ---
function setupGameBoard(players) {
    const corners = ['tl', 'tr', 'bl', 'br'];
    
    // Hide all corners first
    corners.forEach(c => {
        const el = document.querySelector(`.corner-${c}`);
        if (el) {
            el.classList.add('hidden');
            el.dataset.playerId = ''; // Clear old ID
        }
    });

    players.forEach((p, i) => {
        if (i < 4) {
            const cornerKey = corners[i];
            const el = document.querySelector(`.corner-${cornerKey}`);
            if (el) {
                el.classList.remove('hidden');
                el.dataset.playerId = p.id;
                el.querySelector('.name').innerText = p.name;
                el.querySelector('.clue-bubble').innerText = ''; // Remove dots
                el.querySelector('.clue-bubble').classList.add('hidden');
                
                const vBtn = el.querySelector('.vote-btn');
                vBtn.classList.add('hidden');
                vBtn.dataset.playerId = p.id;
                vBtn.onclick = () => {
                    socket.emit('castVote', { roomCode: myData.roomCode, targetId: p.id });
                    document.querySelectorAll('.vote-btn').forEach(b => b.classList.add('hidden'));
                };
            }
        }
    });
}

function updateTurnUI(currentTurnId) {
    state_currentTurnId = currentTurnId;
    
    if (!currentTurnId) {
        document.getElementById('game-timer').innerText = '';
        document.getElementById('clue-input-area').classList.add('hidden');
        document.getElementById('wait-turn-msg').classList.remove('hidden');
        document.getElementById('wait-turn-msg').innerText = 'Get Ready...';
        document.getElementById('clue-submitted-msg').classList.add('hidden');
        document.querySelectorAll('.player-corner').forEach(c => c.classList.remove('active'));
        return;
    }

    const isMyTurn = (currentTurnId === socket.id);
    
    refreshTimerDisplay();
    
    document.getElementById('clue-input-area').classList.toggle('hidden', !isMyTurn);
    document.getElementById('wait-turn-msg').classList.toggle('hidden', isMyTurn);
    if (!isMyTurn) document.getElementById('wait-turn-msg').innerText = 'Waiting for your turn...';
    document.getElementById('clue-submitted-msg').classList.add('hidden');
    
    // Highlight corner with Neon Flow
    document.querySelectorAll('.player-corner').forEach(c => {
        c.classList.remove('active');
        if (c.dataset.playerId === currentTurnId) {
            c.classList.add('active');
        }
    });
}

// REMATCH - back to lobby with same players
socket.on('backToLobby', ({ players }) => {
    myData.players = players;
    document.getElementById('winner-reveal').classList.add('hidden');
    document.getElementById('clue-board-center').innerHTML = '';
    document.getElementById('round-number').innerText = '1';
    document.getElementById('game-timer').innerText = '';
    
    // Show lobby
    if (myData.isAdmin) {
        document.getElementById('admin-controls').classList.remove('hidden');
        document.getElementById('player-view').classList.add('hidden');
    } else {
        document.getElementById('admin-controls').classList.add('hidden');
        document.getElementById('player-view').classList.remove('hidden');
    }
    
    // Update player list
    const list = document.getElementById('player-list');
    list.innerHTML = '';
    players.forEach(p => {
        const li = document.createElement('li');
        li.className = 'player-item';
        li.innerText = p.name + (p.id === socket.id ? ' (You)' : '');
        list.appendChild(li);
    });
    document.getElementById('player-count').innerText = players.length;
    document.getElementById('display-code').innerText = myData.roomCode;
    
    showScreen('lobby');
});

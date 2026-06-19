const wordBank = {
    Nature: {
        "ocean": { hint: "beach" }, "mountain": { hint: "peak" }, "forest": { hint: "trees" }, "desert": { hint: "sand" }, "river": { hint: "water" },
        "volcano": { hint: "lava" }, "waterfall": { hint: "drop" }, "glacier": { hint: "ice" }, "canyon": { hint: "valley" }, "jungle": { hint: "wild" },
        "swamp": { hint: "mud" }, "cave": { hint: "dark" }, "meadow": { hint: "grass" }, "cliff": { hint: "edge" }, "island": { hint: "land" },
        "peninsula": { hint: "coast" }, "reef": { hint: "coral" }, "lagoon": { hint: "blue" }, "oasis": { hint: "palm" }, "geyser": { hint: "steam" },
        "tornado": { hint: "wind" }, "hurricane": { hint: "storm" }, "blizzard": { hint: "cold" }, "rainbow": { hint: "color" }, "aurora": { hint: "light" },
        "sunset": { hint: "night" }, "sunrise": { hint: "day" }, "autumn": { hint: "leaf" }, "spring": { hint: "bloom" }, "summer": { hint: "heat" },
        "winter": { hint: "frost" }, "cloud": { hint: "sky" }, "rain": { hint: "wet" }, "snow": { hint: "white" }, "hail": { hint: "ice" },
        "lightning": { hint: "bolt" }, "thunder": { hint: "sound" }, "star": { hint: "bright" }, "galaxy": { hint: "space" }, "comet": { hint: "tail" },
        "asteroid": { hint: "rock" }, "moon": { hint: "orbit" }, "sun": { hint: "burn" }, "planet": { hint: "sphere" }, "earth": { hint: "home" },
        "soil": { hint: "dirt" }, "rock": { hint: "hard" }, "mineral": { hint: "stone" }, "crystal": { hint: "shiny" }, "diamond": { hint: "gem" }
    },
    Animals: {
        "elephant": { hint: "trunk" }, "giraffe": { hint: "neck" }, "penguin": { hint: "ice" }, "tiger": { hint: "stripes" }, "dolphin": { hint: "fin" },
        "lion": { hint: "mane" }, "zebra": { hint: "lines" }, "kangaroo": { hint: "pouch" }, "koala": { hint: "eucalyptus" }, "panda": { hint: "bamboo" },
        "shark": { hint: "teeth" }, "whale": { hint: "blowhole" }, "octopus": { hint: "tentacles" }, "jellyfish": { hint: "sting" }, "seahorse": { hint: "ocean" },
        "eagle": { hint: "wings" }, "owl": { hint: "night" }, "parrot": { hint: "talk" }, "flamingo": { hint: "pink" }, "snake": { hint: "slither" },
        "crocodile": { hint: "snap" }, "turtle": { hint: "shell" }, "frog": { hint: "jump" }, "spider": { hint: "web" }, "scorpion": { hint: "tail" },
        "butterfly": { hint: "wings" }, "bee": { hint: "honey" }, "ant": { hint: "tiny" }, "grasshopper": { hint: "green" }, "dog": { hint: "bark" },
        "cat": { hint: "meow" }, "horse": { hint: "ride" }, "cow": { hint: "milk" }, "sheep": { hint: "wool" }, "pig": { hint: "snout" },
        "chicken": { hint: "egg" }, "rabbit": { hint: "ears" }, "hamster": { hint: "wheel" }, "rat": { hint: "tail" }, "bat": { hint: "cave" },
        "monkey": { hint: "banana" }, "gorilla": { hint: "strong" }, "squirrel": { hint: "nut" }, "deer": { hint: "antler" }, "moose": { hint: "horns" },
        "wolf": { hint: "howl" }, "fox": { hint: "red" }, "bear": { hint: "claw" }, "otter": { hint: "river" }, "raccoon": { hint: "mask" }
    },
    Movies: {
        "inception": { hint: "dream" }, "titanic": { hint: "ship" }, "avatar": { hint: "blue" }, "matrix": { hint: "spoon" }, "frozen": { hint: "snow" },
        "jaws": { hint: "shark" }, "batman": { hint: "hero" }, "superman": { hint: "cape" }, "ironman": { hint: "suit" }, "spiderman": { hint: "web" },
        "avengers": { hint: "team" }, "harrypotter": { hint: "wand" }, "gladiator": { hint: "arena" }, "braveheart": { hint: "sword" }, "godfather": { hint: "family" },
        "scarface": { hint: "gun" }, "psycho": { hint: "shower" }, "alien": { hint: "space" }, "predator": { hint: "hunt" }, "terminator": { hint: "robot" },
        "aladdin": { hint: "lamp" }, "mulan": { hint: "warrior" }, "shrek": { hint: "ogre" }, "toystory": { hint: "toys" }, "soul": { hint: "music" },
        "parasite": { hint: "house" }, "joker": { hint: "smile" }, "dunkirk": { hint: "war" }, "gravity": { hint: "fall" }, "interstellar": { hint: "stars" },
        "arrival": { hint: "alien" }, "tenet": { hint: "time" }, "saw": { hint: "trap" }, "scream": { hint: "mask" }, "halloween": { hint: "knife" },
        "rocky": { hint: "boxer" }, "creed": { hint: "fight" }, "rambo": { hint: "bow" }, "speed": { hint: "bus" }, "diehard": { hint: "tower" },
        "pulpfiction": { hint: "dance" }, "fargo": { hint: "wood" }, "se7en": { hint: "box" }, "fightclub": { hint: "soap" }, "vertigo": { hint: "height" },
        "casablanca": { hint: "piano" }, "shining": { hint: "axe" }, "gladiators": { hint: "coliseum" }, "jurassicpark": { hint: "dino" }, "starwars": { hint: "jedi" }
    },
    Food: {
        "pizza": { hint: "cheese" }, "burger": { hint: "patty" }, "sushi": { hint: "rice" }, "pasta": { hint: "noodle" }, "taco": { hint: "shell" },
        "steak": { hint: "meat" }, "ramen": { hint: "soup" }, "kebab": { hint: "skewer" }, "curry": { hint: "spice" }, "paella": { hint: "pan" },
        "lasagna": { hint: "layers" }, "risotto": { hint: "creamy" }, "gnocchi": { hint: "potato" }, "waffle": { hint: "syrup" }, "pancake": { hint: "stack" },
        "omelette": { hint: "egg" }, "burrito": { hint: "wrap" }, "nachos": { hint: "chips" }, "ceviche": { hint: "fish" }, "dimsum": { hint: "basket" },
        "kimchi": { hint: "cabbage" }, "pho": { hint: "broth" }, "baguette": { hint: "bread" }, "croissant": { hint: "flaky" }, "pretzel": { hint: "knot" },
        "bagel": { hint: "round" }, "muffin": { hint: "cup" }, "donut": { hint: "hole" }, "brownie": { hint: "cocoa" }, "cookie": { hint: "chip" },
        "cake": { hint: "frost" }, "pie": { hint: "crust" }, "icecream": { hint: "cone" }, "gelato": { hint: "italy" }, "sorbet": { hint: "fruit" },
        "pudding": { hint: "bowl" }, "yogurt": { hint: "spoon" }, "cheese": { hint: "yellow" }, "butter": { hint: "toast" }, "milk": { hint: "glass" },
        "bread": { hint: "loaf" }, "honey": { hint: "sweet" }, "jam": { hint: "jar" }, "coffee": { hint: "cup" }, "tea": { hint: "bag" },
        "juice": { hint: "orange" }, "soda": { hint: "bubble" }, "wine": { hint: "grape" }, "beer": { hint: "mug" }, "whiskey": { hint: "ice" }
    },
    Technology: {
        "keyboard": { hint: "typing" }, "mouse": { hint: "click" }, "monitor": { hint: "screen" }, "robot": { hint: "metal" }, "coding": { hint: "script" },
        "laptop": { hint: "portable" }, "smartphone": { hint: "call" }, "tablet": { hint: "flat" }, "camera": { hint: "lens" }, "drone": { hint: "fly" },
        "speaker": { hint: "sound" }, "earbuds": { hint: "music" }, "smartwatch": { hint: "wrist" }, "router": { hint: "wifi" }, "server": { hint: "data" },
        "cloud": { hint: "online" }, "database": { hint: "storage" }, "ai": { hint: "brain" }, "blockchain": { hint: "crypto" }, "bitcoin": { hint: "coin" },
        "python": { hint: "snake" }, "java": { hint: "coffee" }, "rust": { hint: "iron" }, "swift": { hint: "bird" }, "kotlin": { hint: "code" },
        "html": { hint: "web" }, "css": { hint: "style" }, "react": { hint: "app" }, "angular": { hint: "google" }, "vue": { hint: "frame" },
        "docker": { hint: "ship" }, "linux": { hint: "penguin" }, "windows": { hint: "gate" }, "macos": { hint: "apple" }, "android": { hint: "green" },
        "ios": { hint: "phone" }, "wifi": { hint: "signal" }, "bluetooth": { hint: "blue" }, "5g": { hint: "fast" }, "fiber": { hint: "glass" },
        "satellite": { hint: "space" }, "telescope": { hint: "lens" }, "microscope": { hint: "cell" }, "laser": { hint: "beam" }, "dna": { hint: "gene" },
        "atom": { hint: "small" }, "electron": { hint: "charge" }, "proton": { hint: "plus" }, "neutron": { hint: "neutral" }, "quark": { hint: "deep" }
    },
    Places: {
        "usa": { hint: "eagle" }, "canada": { hint: "maple" }, "mexico": { hint: "taco" }, "brazil": { hint: "amazon" }, "argentina": { hint: "tango" },
        "uk": { hint: "tea" }, "france": { hint: "paris" }, "germany": { hint: "berlin" }, "italy": { hint: "rome" }, "spain": { hint: "madrid" },
        "russia": { hint: "moscow" }, "china": { hint: "wall" }, "japan": { hint: "tokyo" }, "india": { hint: "delhi" }, "australia": { hint: "sydney" },
        "egypt": { hint: "pyramid" }, "southafrica": { hint: "safari" }, "nigeria": { hint: "lagos" }, "kenya": { hint: "lion" }, "morocco": { hint: "sahara" },
        "greece": { hint: "athens" }, "turkey": { hint: "istanbul" }, "thailand": { hint: "bangkok" }, "vietnam": { hint: "hanoi" }, "korea": { hint: "seoul" },
        "indonesia": { hint: "bali" }, "philippines": { hint: "manila" }, "singapore": { hint: "lion" }, "malaysia": { hint: "twins" }, "newzealand": { hint: "kiwi" },
        "peru": { hint: "lima" }, "colombia": { hint: "coffee" }, "chile": { hint: "andes" }, "cuba": { hint: "cigar" }, "jamaica": { hint: "reggae" },
        "sweden": { hint: "ikea" }, "norway": { hint: "fjords" }, "finland": { hint: "sauna" }, "denmark": { hint: "lego" }, "switzerland": { hint: "alps" },
        "ireland": { hint: "dublin" }, "portugal": { hint: "lisbon" }, "netherlands": { hint: "tulips" }, "belgium": { hint: "waffles" }, "austria": { hint: "vienna" },
        "poland": { hint: "warsaw" }, "ukraine": { hint: "kyiv" }, "saudiarabia": { hint: "oil" }, "uae": { hint: "dubai" }, "israel": { hint: "jerusalem" }
    }
};

function getRandomWord(category) {
    const categoryWords = wordBank[category];
    const keys = Object.keys(categoryWords);
    const secret = keys[Math.floor(Math.random() * keys.length)];
    return {
        secretWord: secret,
        hint: categoryWords[secret].hint
    };
}

module.exports = { wordBank, getRandomWord };

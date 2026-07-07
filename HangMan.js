var letters = "abcdefghijklmnopqrstuvwxyzäöüß";
var lettersArray = letters.split("");

var lettersContainer = document.querySelector(".letters");

lettersArray.forEach(function(letter) {
    var span = document.createElement("span");
    span.appendChild(document.createTextNode(letter));
    span.className = "letterBox";
    lettersContainer.appendChild(span);
});

var words = {
    jobs: [
        "lehrer", "arzt", "ingenieur", "mechaniker", "koch",
        "programmierer", "anwalt", "architekt", "polizist", "pilot",
        "friseur", "journalist", "fotograf", "bäcker", "kellner",
        "wissenschaftler", "berater", "designer", "techniker", "apotheker"
    ],
    länder: [
        "deutschland", "frankreich", "italien", "spanien", "österreich",
        "schweiz", "norwegen", "schweden", "belgien", "niederlande",
        "portugal", "griechenland", "polen", "ungarn", "türkei"
    ],
    ort: [
        "schule", "stadt", "haus", "park", "kino", "restaurant",
        "bibliothek", "museum", "cafeteria", "bahnhof", "krankenhaus",
        "apotheke", "universität", "hotel", "strand", "theater", "supermarkt"
    ],
    essen: [
        "apfel", "brot", "käse", "milch", "pizza", "salat",
        "wurst", "reis", "fisch", "obst", "gemüse",
        "schokolade", "kuchen", "nudeln", "eis", "keks", "butter"
    ],
    tiere: [
        "hund", "katze", "vogel", "fisch", "pferd", "hase",
        "schaf", "ziege", "kuh", "maus", "löwe",
        "tiger", "elefant", "affe", "eule", "fuchs", "bär"
    ],
    farben: [
        "rot", "blau", "grün", "gelb", "schwarz", "weiß",
        "orange", "lila", "rosa", "braun", "grau", "türkis"
    ],
    kleidung: [
        "hemd", "hose", "rock", "jacke", "mantel",
        "schuhe", "socken", "hut", "schal", "handschuhe"
    ],
    fahrzeuge: [
        "auto", "fahrrad", "bus", "zug", "flugzeug",
        "schiff", "motorrad", "taxi", "tram", "lkw"
    ]
};

var allKeys = Object.keys(words);
var randomPropNumber = Math.floor(Math.random() * allKeys.length);
var randomPropName = allKeys[randomPropNumber];
var randomPropValue = words[randomPropName];

var randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
var randomValueValue = randomPropValue[randomValueNumber];

document.querySelector(".gameInfo .category span").innerHTML = randomPropName;

var lettersGuessContainer = document.querySelector(".lettersGuess");
var lettersAndSpace = randomValueValue.split("");

for (var i = 0; i < lettersAndSpace.length; i++) {
    var emptySpan = document.createElement("span");
    if (lettersAndSpace[i] === " ") {
        emptySpan.className = "withSpace";
    }
    lettersGuessContainer.appendChild(emptySpan);
}

var guessSpans = document.querySelectorAll(".lettersGuess span");

var wrongAttempts = 0;
var theDraw = document.querySelector(".hangmanDraw");

document.addEventListener("click", function(e) {
    if (lettersContainer.className.indexOf("finshed") !== -1) return;

    if (e.target.className.indexOf("letterBox") !== -1) {
        e.target.className += " clicked";
        var theStatus = false;
        var theClickedLetter = e.target.innerHTML.toLowerCase();
        var theChosenWord = randomValueValue.toLowerCase().split("");

        for (var j = 0; j < theChosenWord.length; j++) {
            if (theClickedLetter === theChosenWord[j]) {
                theStatus = true;
                guessSpans[j].innerHTML = theClickedLetter;
            }
        }

        if (!theStatus) {
            wrongAttempts++;
            theDraw.className += " Wrong" + wrongAttempts;
            if (wrongAttempts === 8) {
                lettersContainer.className += " finshed";
                setTimeout(function() { endGame(false); }, 800);
            }
        } else {
            var allGuessed = true;
            for (var k = 0; k < guessSpans.length; k++) {
                if (guessSpans[k].innerHTML === "") {
                    allGuessed = false;
                    break;
                }
            }
            if (allGuessed) {
                lettersContainer.className += " finshed";
                setTimeout(function() { endGame(true); }, 500);
            }
        }
    }
});

function endGame(isWin) {
    var popup = document.createElement("div");
    popup.className = "popup";

    var message = document.createElement("p");
    if (isWin) {
        message.innerHTML = "Congratulations! 🎉 You guessed the word: " + randomValueValue + "<br>Glückwunsch! 🎉 Du hast das Wort erraten: " + randomValueValue;
    } else {
        message.innerHTML = "Game Over! The word was: " + randomValueValue + "<br>Spiel vorbei! Das Wort war: " + randomValueValue;
    }

    var restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Game / Spiel neu starten";
    restartBtn.className = "restartBtn";
    restartBtn.onclick = function() {
        location.reload();
    };

    popup.appendChild(message);
    popup.appendChild(restartBtn);
    document.body.appendChild(popup);
}



var letters = "abcdefghijklmnopqrstuvwxyzäöüß";
var lettersArray = letters.split("");

var lettersContainer = document.querySelector(".letters");

lettersArray.forEach(function(letter) {
    var span = document.createElement("span");
    span.appendChild(document.createTextNode(letter));
    span.className = "letterBox";
    lettersContainer.appendChild(span);
});

var words = {
    jobs: [
        "lehrer", "arzt", "ingenieur", "mechaniker", "koch",
        "programmierer", "anwalt", "architekt", "polizist", "pilot",
        "friseur", "journalist", "fotograf", "bäcker", "kellner",
        "wissenschaftler", "berater", "designer", "techniker", "apotheker"
    ],
    länder: [
        "deutschland", "frankreich", "italien", "spanien", "österreich",
        "schweiz", "norwegen", "schweden", "belgien", "niederlande",
        "portugal", "griechenland", "polen", "ungarn", "türkei"
    ],
    ort: [
        "schule", "stadt", "haus", "park", "kino", "restaurant",
        "bibliothek", "museum", "cafeteria", "bahnhof", "krankenhaus",
        "apotheke", "universität", "hotel", "strand", "theater", "supermarkt"
    ],
    essen: [
        "apfel", "brot", "käse", "milch", "pizza", "salat",
        "wurst", "reis", "fisch", "obst", "gemüse",
        "schokolade", "kuchen", "nudeln", "eis", "keks", "butter"
    ],
    tiere: [
        "hund", "katze", "vogel", "fisch", "pferd", "hase",
        "schaf", "ziege", "kuh", "maus", "löwe",
        "tiger", "elefant", "affe", "eule", "fuchs", "bär"
    ],
    farben: [
        "rot", "blau", "grün", "gelb", "schwarz", "weiß",
        "orange", "lila", "rosa", "braun", "grau", "türkis"
    ],
    kleidung: [
        "hemd", "hose", "rock", "jacke", "mantel",
        "schuhe", "socken", "hut", "schal", "handschuhe"
    ],
    fahrzeuge: [
        "auto", "fahrrad", "bus", "zug", "flugzeug",
        "schiff", "motorrad", "taxi", "tram", "lkw"
    ]
};

var allKeys = Object.keys(words);
var randomPropNumber = Math.floor(Math.random() * allKeys.length);
var randomPropName = allKeys[randomPropNumber];
var randomPropValue = words[randomPropName];

var randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
var randomValueValue = randomPropValue[randomValueNumber];

document.querySelector(".gameInfo .category span").innerHTML = randomPropName;

var lettersGuessContainer = document.querySelector(".lettersGuess");
var lettersAndSpace = randomValueValue.split("");

for (var i = 0; i < lettersAndSpace.length; i++) {
    var emptySpan = document.createElement("span");
    if (lettersAndSpace[i] === " ") {
        emptySpan.className = "withSpace";
    }
    lettersGuessContainer.appendChild(emptySpan);
}

var guessSpans = document.querySelectorAll(".lettersGuess span");

var wrongAttempts = 0;
var theDraw = document.querySelector(".hangmanDraw");

document.addEventListener("click", function(e) {
    if (lettersContainer.className.indexOf("finshed") !== -1) return;

    if (e.target.className.indexOf("letterBox") !== -1) {
        e.target.className += " clicked";
        var theStatus = false;
        var theClickedLetter = e.target.innerHTML.toLowerCase();
        var theChosenWord = randomValueValue.toLowerCase().split("");

        for (var j = 0; j < theChosenWord.length; j++) {
            if (theClickedLetter === theChosenWord[j]) {
                theStatus = true;
                guessSpans[j].innerHTML = theClickedLetter;
            }
        }

        if (!theStatus) {
            wrongAttempts++;
            theDraw.className += " Wrong" + wrongAttempts;
            if (wrongAttempts === 8) {
                lettersContainer.className += " finshed";
                setTimeout(function() { endGame(false); }, 800);
            }
        } else {
            var allGuessed = true;
            for (var k = 0; k < guessSpans.length; k++) {
                if (guessSpans[k].innerHTML === "") {
                    allGuessed = false;
                    break;
                }
            }
            if (allGuessed) {
                lettersContainer.className += " finshed";
                setTimeout(function() { endGame(true); }, 500);
            }
        }
    }
});

function endGame(isWin) {
    var popup = document.createElement("div");
    popup.className = "popup";

    var message = document.createElement("p");
    if (isWin) {
        message.innerHTML = "Congratulations! 🎉 You guessed the word: " + randomValueValue + "<br>Glückwunsch! 🎉 Du hast das Wort erraten: " + randomValueValue;
    } else {
        message.innerHTML = "Game Over! The word was: " + randomValueValue + "<br>Spiel vorbei! Das Wort war: " + randomValueValue;
    }

    var restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Game / Spiel neu starten";
    restartBtn.className = "restartBtn";
    restartBtn.onclick = function() {
        location.reload();
    };

    popup.appendChild(message);
    popup.appendChild(restartBtn);
    document.body.appendChild(popup);
}







var letters = "abcdefghijklmnopqrstuvwxyzäöüß";
var lettersArray = letters.split("");

var lettersContainer = document.querySelector(".letters");

lettersArray.forEach(function(letter) {
    var span = document.createElement("span");
    span.appendChild(document.createTextNode(letter));
    span.className = "letterBox";
    lettersContainer.appendChild(span);
});

var words = {
    jobs: [
        "lehrer", "arzt", "ingenieur", "mechaniker", "koch",
        "programmierer", "anwalt", "architekt", "polizist", "pilot",
        "friseur", "journalist", "fotograf", "bäcker", "kellner",
        "wissenschaftler", "berater", "designer", "techniker", "apotheker"
    ],
    länder: [
        "deutschland", "frankreich", "italien", "spanien", "österreich",
        "schweiz", "norwegen", "schweden", "belgien", "niederlande",
        "portugal", "griechenland", "polen", "ungarn", "türkei"
    ],
    ort: [
        "schule", "stadt", "haus", "park", "kino", "restaurant",
        "bibliothek", "museum", "cafeteria", "bahnhof", "krankenhaus",
        "apotheke", "universität", "hotel", "strand", "theater", "supermarkt"
    ],
    essen: [
        "apfel", "brot", "käse", "milch", "pizza", "salat",
        "wurst", "reis", "fisch", "obst", "gemüse",
        "schokolade", "kuchen", "nudeln", "eis", "keks", "butter"
    ],
    tiere: [
        "hund", "katze", "vogel", "fisch", "pferd", "hase",
        "schaf", "ziege", "kuh", "maus", "löwe",
        "tiger", "elefant", "affe", "eule", "fuchs", "bär"
    ],
    farben: [
        "rot", "blau", "grün", "gelb", "schwarz", "weiß",
        "orange", "lila", "rosa", "braun", "grau", "türkis"
    ],
    kleidung: [
        "hemd", "hose", "rock", "jacke", "mantel",
        "schuhe", "socken", "hut", "schal", "handschuhe"
    ],
    fahrzeuge: [
        "auto", "fahrrad", "bus", "zug", "flugzeug",
        "schiff", "motorrad", "taxi", "tram", "lkw"
    ]
};

var allKeys = Object.keys(words);
var randomPropNumber = Math.floor(Math.random() * allKeys.length);
var randomPropName = allKeys[randomPropNumber];
var randomPropValue = words[randomPropName];

var randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
var randomValueValue = randomPropValue[randomValueNumber];

document.querySelector(".gameInfo .category span").innerHTML = randomPropName;

var lettersGuessContainer = document.querySelector(".lettersGuess");
var lettersAndSpace = randomValueValue.split("");

for (var i = 0; i < lettersAndSpace.length; i++) {
    var emptySpan = document.createElement("span");
    if (lettersAndSpace[i] === " ") {
        emptySpan.className = "withSpace";
    }
    lettersGuessContainer.appendChild(emptySpan);
}

var guessSpans = document.querySelectorAll(".lettersGuess span");

var wrongAttempts = 0;
var theDraw = document.querySelector(".hangmanDraw");

document.addEventListener("click", function(e) {
    if (lettersContainer.className.indexOf("finshed") !== -1) return;

    if (e.target.className.indexOf("letterBox") !== -1) {
        e.target.className += " clicked";
        var theStatus = false;
        var theClickedLetter = e.target.innerHTML.toLowerCase();
        var theChosenWord = randomValueValue.toLowerCase().split("");

        for (var j = 0; j < theChosenWord.length; j++) {
            if (theClickedLetter === theChosenWord[j]) {
                theStatus = true;
                guessSpans[j].innerHTML = theClickedLetter;
            }
        }

        if (!theStatus) {
            wrongAttempts++;
            theDraw.className += " Wrong" + wrongAttempts;
            if (wrongAttempts === 8) {
                lettersContainer.className += " finshed";
                setTimeout(function() { endGame(false); }, 800);
            }
        } else {
            var allGuessed = true;
            for (var k = 0; k < guessSpans.length; k++) {
                if (guessSpans[k].innerHTML === "") {
                    allGuessed = false;
                    break;
                }
            }
            if (allGuessed) {
                lettersContainer.className += " finshed";
                setTimeout(function() { endGame(true); }, 500);
            }
        }
    }
});

function endGame(isWin) {
    var popup = document.createElement("div");
    popup.className = "popup";

    var message = document.createElement("p");
    if (isWin) {
        message.innerHTML = "Congratulations! 🎉 You guessed the word: " + randomValueValue + "<br>Glückwunsch! 🎉 Du hast das Wort erraten: " + randomValueValue;
    } else {
        message.innerHTML = "Game Over! The word was: " + randomValueValue + "<br>Spiel vorbei! Das Wort war: " + randomValueValue;
    }

    var restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Game / Spiel neu starten";
    restartBtn.className = "restartBtn";
    restartBtn.onclick = function() {
        location.reload();
    };

    popup.appendChild(message);
    popup.appendChild(restartBtn);
    document.body.appendChild(popup);
}

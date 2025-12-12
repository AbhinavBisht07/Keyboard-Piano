// task :- Make a keyboard piano with HTML, CSS and JS.

let sounds = [
    new Audio("./Sound/0.mp3"),
    new Audio("./Sound/1.mp3"),
    new Audio("./Sound/2.mp3"),
    new Audio("./Sound/3.mp3"),
    new Audio("./Sound/4.mp3"),
    new Audio("./Sound/5.mp3"),
    new Audio("./Sound/6.mp3"),
    new Audio("./Sound/7.mp3"),
    new Audio("./Sound/8.mp3"),
    new Audio("./Sound/9.mp3"),
    new Audio("./Sound/10.mp3"),
    new Audio("./Sound/11.mp3"),
    new Audio("./Sound/12.mp3"),
    new Audio("./Sound/13.mp3"),
    new Audio("./Sound/14.mp3"),
    new Audio("./Sound/15.mp3"),
    new Audio("./Sound/16.mp3"),
    new Audio("./Sound/17.mp3"),
    new Audio("./Sound/18.mp3"),
    new Audio("./Sound/19.mp3"),
    new Audio("./Sound/20.mp3"),
    new Audio("./Sound/21.mp3"),
    new Audio("./Sound/22.mp3"),
    new Audio("./Sound/23.mp3"),
    new Audio("./Sound/24.mp3"),
    new Audio("./Sound/25.mp3"),
    new Audio("./Sound/26.mp3"),
    new Audio("./Sound/27.mp3"),
    new Audio("./Sound/28.mp3"),
    new Audio("./Sound/29.mp3"),
    new Audio("./Sound/30.mp3"),
    new Audio("./Sound/31.mp3"),
    new Audio("./Sound/32.mp3"),
    new Audio("./Sound/33.mp3"),
    new Audio("./Sound/34.mp3"),
    new Audio("./Sound/35.mp3"),
]

let keys = {
    "q": 0,
    "w": 1,
    "e": 2,
    "r": 3,
    "t": 4,
    "y": 5,
    "u": 6,
    "i": 7,
    "o": 8,
    "p": 9,
    "z": 10,
    "x": 11,
    "c": 12,
    "v": 13,
    "b": 14,
    "n": 15,
    "m": 16,
    ",": 17,
    ".": 18,
    "/": 19,
    "]": 20,
    "2": 21,
    "3": 22,
    "5": 23,
    "6": 24,
    "7": 25,
    "9": 26,
    "0": 27,
    "s": 28,
    "d": 29,
    "f": 30,
    "h": 31,
    "j": 32,
    "l": 33,
    ";": 34,
    "'": 35,
}

let whitekeys = document.querySelectorAll(".white");
let blackkeys = document.querySelectorAll(".black");

let allKeys = document.querySelectorAll(".key");

// for playing sounds when piano keys are clicked.
whitekeys.forEach(function (whitekey, index) {
    whitekey.addEventListener("click", function (details) {
        sounds[index].currentTime = 0;
        sounds[index].play();
    })
})
blackkeys.forEach(function (blackkey, index) {
    blackkey.addEventListener("click", function (details) {
        sounds[index + 21].currentTime = 0;
        sounds[index + 21].play();
    })
})



window.addEventListener("keydown", function (details) {
    // for playing sounds on keyboard key press
    let pressedKey = details.key.toLowerCase();
    if (keys[pressedKey] !== undefined) {
        let index = keys[pressedKey];
        sounds[index].currentTime = 0;
        sounds[index].play();
    }

    //for animation when keyboard key is pressed
    let character = details.key.toUpperCase();
    allKeys.forEach(key => {
        if (key.querySelector("p").innerText === character) {
            key.classList.add("press");
        }
    });
})

//for animation when keyboard key is released
window.addEventListener("keyup", function (details) {
    let character = details.key.toUpperCase();
    allKeys.forEach(key => {
        if (key.querySelector("p").innerText === character) {
            key.classList.remove("press");
        }
    });
})
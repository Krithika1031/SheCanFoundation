// TYPING ANIMATION

const words = [
    "Empowering Women",
    "Creating Opportunities",
    "Transforming Lives"
];

let wordIndex = 0;
let charIndex = 0;

const typingText =
document.getElementById("typing-text");
document.getElementById("typing-text").textContent = "Empowering Women";

function type(){

    if(charIndex < words[wordIndex].length){

        typingText.textContent +=
        words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1500);

    }
}

function erase(){

    if(charIndex > 0){

        typingText.textContent =
        words[wordIndex].substring(
        0,
        charIndex-1
        );

        charIndex--;

        setTimeout(erase,50);

    }

    else{

        wordIndex++;

        if(wordIndex >= words.length){

            wordIndex = 0;

        }

        setTimeout(type,300);

    }
}

document.addEventListener(
"DOMContentLoaded",
() => {

    type();

});

// DARK MODE

const toggle =
document.getElementById("theme-toggle");

toggle.addEventListener(
"click",
() => {

    document.body.classList.toggle("dark");

    if(
        document.body.classList.contains("dark")
    ){

        toggle.innerHTML = "☀️";

    }

    else{

        toggle.innerHTML = "🌙";

    }

});

// BACK TO TOP

const backToTop =
document.getElementById("backToTop");

window.addEventListener(
"scroll",
() => {

    if(window.scrollY > 300){

        backToTop.style.display =
        "block";

    }

    else{

        backToTop.style.display =
        "none";

    }

});

backToTop.addEventListener(
"click",
() => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
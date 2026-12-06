/*
CCT360 – Web Development II
Individual Final Project: Expressive Interfaces
Created by Nayonika Jain

This file controls the interactive behaviour of the quiz, scene navigation, answer checking, button interactions as well as score tracking.
*/

// Global Variables
let currentScene = 1;
let score = 0;
let wrongGuesses = 0;
let firstTry = true;
let answerd = false;

// Scene Navigation
    // Hide all other screens and display the selected screen
    function showScene(number) {
        let scenes = document.getElementsByClassName("scene");

        for (let i = 0; i < scenes.length; i++) {
            scenes[i].computedStyleMap.display = "none";

        }

        document.getElementById("scene-" + number).style.display = "block";

        currentScene = number;
        firstTry = true;
        answerd = false;

        window.scrollTo(0,0);
    }

    // Change the character's expression
    function changeImg(expression) {

        let img = document.getElementById("img-" + currentScene);

        img.src = "images/" + expression + ".png";
    }
// Start Screen 
    let startButton = document.getElementById("start-button");
    let notReadyButton = document.getElementById("not-ready-button");

    let notReadyClicks = 0;

    let startMessages = [
        "Are you sure?",
        "It's only three questions!",
        "Please?",
        "Come on!",
        "Don't be scared!"];

    // Move a button to a random position
        function moveButton(button) {

            let x = Math.random() * (window.innerWidth - button.offsetWidth);
            let y = Math.random() * (window.innerHeight - button.offsetHeight);

            button.style.position = "fixed";
            button.style.left = x + "px";
            button.style.top = y + "px";
        }

    // Make the start button bigger
    notReadyButton.addEventListener("click", function () {

        notReadyClicks += 1;

        if (notReadyClicks <= startMessages.length) {

            notReadyButton.innerHTML = startMessages[notReadyClicks - 1];
            startButton.style.fontSize = (18 + notReadyClicks * 4) + "px";
        }

        changeFace("pleading");

        if (notReadyClicks >= 3) {
            moveButton(notReadyButton);
        }
    }
    );

    // Make the button escape after three clicks
    notReadyButton.addEventListener("mouseover", function () {

            if (notReadyClicks >= 3) {
                moveButton(notReadyButton);
            }
    });

    // Open the first question
    startButton.addEventListener("click", function () {
        showScene(2);
    });


// Question 1 - Shuffling Answers


// Question 2 - Runaway Answers


// Question 3 - Disappearing Answers


// Answer Checking and Score Tracking



// Results Screen



// Restart Quiz



// Sound Controls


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
            scenes[i].style.display = "none";

        }

        document.getElementById("scene-" + number).style.display = "block";

        currentScene = number;
        firstTry = true;
        answerd = false;
    }

    // Change the character's expression
    function changeImg(expression) {

        let img = document.getElementById("img-" + currentScene);

        img.src = "images/img-" + expression + ".png";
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

            let x = Math.random() * 60;
            let y = Math.random() * 70;

            button.style.position = "fixed";
            button.style.left = x + "%";
            button.style.top = y + "%";
                }

    // Make the start button bigger
    notReadyButton.addEventListener("click", function () {

        notReadyClicks += 1;

        if (notReadyClicks <= startMessages.length) {

            notReadyButton.innerHTML = startMessages[notReadyClicks - 1];
            startButton.style.fontSize = (18 + notReadyClicks * 4) + "px";
        }

        changeImg("please");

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
    let q1Buttons = document.getElementsByClassName("q1-answer");

    // Shuffle the answer options
    function shuffleAnswers() {

        for (let i = 0; i < q1Buttons.length; i++) {

            let random = parseInt(Math.random() * q1Buttons.length);
            
            let ans = q1Buttons[i].innerHTML;

            q1Buttons[i].innerHTML = q1Buttons[random].innerHTML;

            q1Buttons[random].innerHTML = ans;
        }}

    // Check the selected answer
        function checkQ1(e) {

            if (answerd === false) {

                if (e.target.innerHTML === "JavaScript, CSS, HTML") {

                    correctAnswer(1, e.target);

                } else {

                    wrongAnswer(1, "Nope! Now, let's mix things up.");

                    shuffleAnswers();
                }
            }
        }

        // Add click events to the answers
        for (let i = 0; i < q1Buttons.length; i++) {

            q1Buttons[i].addEventListener("click", checkQ1);
        }

        document.getElementById("q1-next").addEventListener("click", function () {

            showScene(3);
        });


// Question 2 - Runaway Answers
    let q2Buttons = document.getElementsByClassName("q2-answer");

    
// Question 3 - Disappearing Answers


// Answer Checking and Score Tracking
    // When the user selects a correct answer
        function correctAnswer(number, button) {

            answerd = true;

            if (firstTry === true) {
                score += 1;
            }

            button.className += " correct";

            document.getElementById("q" + number + "-message").innerHTML =
                "Okay, fine. You got it right 😒!";

            document.getElementById("q" + number + "-explain").style.display = "block";

            changeImg("shock");
        }

    // When the user selects a wrong answer
        function wrongAnswer(number, message) {

            wrongGuesses += 1;
            firstTry = false;

            document.getElementById("q" + number + "-message").innerHTML = message;

            changeImg("smirk");
        }



// Results Screen



// Restart Quiz



// Sound Controls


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
    
    // Keeps track of how many times the user clicks
    let clicks = 0;

    // Check the condition before letting users answer
    function checkQ2(e) {

        if (answerd === false) { 
            clicks += 1;

            // Make the selected button move for the first three clicks
            if (clicks <= 3) {

                // Move the selected button to the right
                e.target.style.marginLeft = (clicks * 15) + "%";

                // Update the total number of times the buttons have escaped
                document.getElementById("q2-counter").innerHTML = "Number of escapes: " + clicks;

                document.getElementById("q2-message").innerHTML = "Not yet! The condition is still true.";}

            else {
                // bring all the buttons back
                for (let i = 0; i < q2Buttons.length; i++) {

                q2Buttons[i].style.marginLeft = "0";}

            document.getElementById("q2-message").innerHTML =
                "Fine 😒! The condition is false now.";

            // user can now select an answer
            if (e.target.innerHTML === "Fourth click") {
                correctAnswer(2, e.target);

            } else {
                wrongAnswer(2, "Nope 🙂‍↔️! Check the condition again.");
            }
            }
        }}

    // Click events for all the answer buttons
        for (let i = 0; i < q2Buttons.length; i++) {
            q2Buttons[i].addEventListener("click", checkQ2);
        }

    // Open the next question
        document.getElementById("q2-next").addEventListener("click", function () {showScene(4);
        });
    
// Question 3 - Disappearing Answers
    let q3Buttons = document.getElementsByClassName("q3-answer");


    // Check the selected answer
    function checkQ3(e) {

        if (answerd === false) {

            if (e.target.innerHTML === "Only the third button disappears") {
                correctAnswer(3, e.target);
            } else {
                wrongAnswer(3, "Oops! That answer is gone now. 😁");

                // Hide only the selected button
                e.target.style.display = "none";
            }
        }}

    // Add click events to all the answers
    for (let i = 0; i < q3Buttons.length; i++) {

        q3Buttons[i].addEventListener("click", checkQ3);
    }
        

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
// Display the final score
document.getElementById("q3-next").addEventListener("click", function () {

    showScene(5);

    document.getElementById("score").innerHTML = score;

    document.getElementById("wrong-count").innerHTML = wrongGuesses;

    let verdict = document.getElementById("verdict");

    if (score === 3) {

        verdict.innerHTML = "Perfect score! How disappointing.";

    } else if (score === 2) {

        verdict.innerHTML = "Not bad! You survived the quiz.";

    } else {

        verdict.innerHTML = "Looks like the quiz won this round.";
    }
});

// Final interaction
let yesButton = document.getElementById("yes-button");
let noButton = document.getElementById("no-button");

let noClicks = 0;

noButton.addEventListener("click", function () {

    noClicks += 1;

    changeImg("please");

    if (noClicks <= 3) {

        yesButton.style.fontSize = (18 + noClicks * 5) + "px";

        noButton.innerHTML = "Are you sure?";
    }

    if (noClicks >= 3) {

        moveButton(noButton);
    }
});

noButton.addEventListener("mouseover", function () {

    if (noClicks >= 3) {

        moveButton(noButton);
    }
});

yesButton.addEventListener("click", function () {

    changeImg("happy");

    document.getElementById("enjoy-question").innerHTML =
        "I knew you would say yes!";

    document.getElementById("enjoy-buttons").style.display = "none";
});

// Restart Quiz
    // Restart the quiz by opening the same page again
    document.getElementById("restart-button").addEventListener("click", function () {

        window.open("index.html", "_self");

    });


// Sound Controls


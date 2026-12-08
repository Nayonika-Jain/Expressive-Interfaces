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

        // https://www.w3schools.com/jsref/prop_style_animation.asp
        if (expression === "smirk") {
            img.style.animation = "shake 0.4s 2";
        } 

        else if (expression === "shock" || expression === "happy") {
            img.style.animation = "jump 0.5s 2";
        } 
        
        else {
            img.style.animation = "floating 2s infinite alternate";
        }

    }
// Start Screen 
    let startButton = document.getElementById("start-button");
    let notReadyButton = document.getElementById("not-ready-button");

    let startEscapes = 0;

    let startMessages = [
    "Oh, now you're ready? 😏",
    "Not so easy, is it?",
    "Fine, I'll let you in. 🙄"
        ];

    // Reveal the start button after the are your sure is clicked
    notReadyButton.addEventListener("click", function() {

        notReadyButton.className += " crossed-out";
        notReadyButton.disabled = true;
        notReadyButton.style.marginRight = "40%";

        startButton.style.display = "inline-block";

        document.getElementById("start-message").innerHTML = "Well... that wasn't really a choice. 😏";

        changeImg("smirk");
        playSound("whoosh");
    });

    // Move a button to a random position
    function moveButton(button) {

        let x = Math.random() * 60;
        let y = Math.random() * 70;

        button.style.position = "fixed";
        button.style.left = x + "%";
        button.style.top = y + "%";
        playSound("whoosh");
    }

    // Start button escapes three times
    function escapeStart() {
        if (startEscapes < 3) {

            startEscapes += 1;
            moveButton(startButton);

            document.getElementById("start-message").innerHTML = startMessages[startEscapes - 1];

            changeImg("smirk");

            if (startEscapes === 3) {
                startButton.innerHTML = "Start the quiz";
                changeImg("happy");

            }
        }
    }

    startButton.addEventListener("mouseover", function() {
        escapeStart();

    });

    // Start the quiz after three escapes
    startButton.addEventListener("click", function() {
        if (startEscapes < 3) {
            escapeStart();
        } else {
            showScene(2);
        }

    });

// Question 1 - Shuffling Answers
    let q1Buttons = document.getElementsByClassName("q1-answer");

    // Swap both the answer text and its colour.

    function shuffleAnswers() {
        for (let i = 0; i < q1Buttons.length - 1; i++) {

            let ans = q1Buttons[i].innerHTML;
            let colour = q1Buttons[i].className;

            q1Buttons[i].innerHTML = q1Buttons[i + 1].innerHTML;
            q1Buttons[i].className = q1Buttons[i + 1].className;

            q1Buttons[i + 1].innerHTML = ans;
            q1Buttons[i + 1].className = colour;
        }

        for (let i = 0; i < q1Buttons.length; i++) {
            q1Buttons[i].style.animation = "shuffle 0.4s";
        }

        playSound("whoosh");

    }
    


    // Check the selected answer
        function checkQ1(e) {

            if (answerd === false) {

                if (e.target.innerHTML === "JavaScript, CSS, HTML") {

                    correctAnswer(1, e.target);

                } else {

                    wrongAnswer(1, "Oops! I swapped the answers. See what I did there? 😏");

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
    let escapes = 0;

    let escapeMessages = [
    "Too slow! 😏",
    "Almost caught me! 🤓",
    "Fine! I'll cooperate now. 😒"
    ];

    // Move the selected button while the condition is true
    function escapeButton(button) {

        if (escapes < 3) {

            escapes += 1;

            // Move the button further with each escape increase
            button.style.marginLeft = (escapes * 10) + "%";

            // Display a different message after each click and escape increase
            document.getElementById("q2-message").innerHTML = escapeMessages[escapes - 1];

            // Update the escape counter
            document.getElementById("q2-counter").innerHTML = "Number of escapes: " + escapes;

            // THe progress bar fills as the buttons escape
            // https://www.w3schools.com/howto/howto_js_progressbar.asp
            document.getElementById("escape-progress").style.width = (escapes / 3 * 100) + "%";
            changeImg("smirk");
        }
    }

    // Bring all the buttons back to their positions at the start www
    function returnButtons() {
        for (let i = 0; i < q2Buttons.length; i++) {
            q2Buttons[i].style.marginLeft = "0";
        }
    }

    // Check the selected answer
    function checkQ2(e) {

        if (answerd === false) {

            // Allow mobile users to trigger the escape by clicking
            if (escapes < 3) {
                escapeButton(e.target);
            } 
            
            else {
                returnButtons();

                if (e.target.innerHTML === "Three times") {
                    correctAnswer(2, e.target);
                } 

                else {
                    wrongAnswer(2,"Nope! Look at the condition again. 🙃");
                }
            }
        }
    }

    // Add mouseover and click events to each answer
    for (let i = 0; i < q2Buttons.length; i++) {

        q2Buttons[i].addEventListener("mouseover", function (e) {

            if (answerd === false) {
                escapeButton(e.target);
            }

        });


        q2Buttons[i].addEventListener("click", checkQ2);
    }

    // Hide the hint button at start and show the hint when the user needs help
    let q2HintButton = document.getElementById("q2-hint-button");
    let q2Hint = document.getElementById("q2-hint");

    let hintVisible = false;

    q2HintButton.addEventListener("click", function () {

        if (hintVisible === false) {

            q2Hint.style.display = "block";
            q2HintButton.innerHTML = "💡 Hide hint";
            hintVisible = true;

        } else {

            q2Hint.style.display = "none";
            q2HintButton.innerHTML = "💡 Need some hint?";
            hintVisible = false;
        }
    });

    // Open the next question
    document.getElementById("q2-next").addEventListener("click", function () {

        showScene(4);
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
        

// Display a temporary colour over the entire screen to give visual cue after an answer is clicked
    function showFeedback(colour) {

        let overlay = document.getElementById("feedback-overlay");

        overlay.style.backgroundColor = colour;
        overlay.style.opacity = "0.25";

        // Hide the overlay after half a second
        // https://www.w3schools.com/jsref/met_win_settimeout.asp
        setTimeout(function() { 
            overlay.style.opacity = "0"; }, 500);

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

            showFeedback("#22C55E");
            changeImg("shock");
            playSound("correct");
        }

    // When the user selects a wrong answer
        function wrongAnswer(number, message) {

            wrongGuesses += 1;
            firstTry = false;

            document.getElementById("q" + number + "-message").innerHTML = message;

            showFeedback("#E53935");
            changeImg("smirk");

            if (number === 3) {
                playSound("glitch");
            } 

            else {
                playSound("wrong");
            }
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

    let endEscapes = 0;

    let endMessages = [
        "Wait, that was too easy. 😏",
        "You really thought I was done?",
        "Fine. I'll stop now. 🙄"
    ];

    // The negative response is crossed out and disabled

    noButton.addEventListener("click", function() {

        noButton.className += " crossed-out";
        noButton.disabled = true;

        document.getElementById("end-message").innerHTML = "Interesting opinion. Unfortunately, rejected.";

        changeImg("smirk");

    });

    // The positive button escapes three times, like the interaction on the introduction screen.
    function escapeEnd() {

        if (endEscapes < 3) {

            endEscapes += 1;
            moveButton(yesButton);
            document.getElementById("end-message").innerHTML = endMessages[endEscapes - 1];

            changeImg("smirk");

            if (endEscapes === 3) {
                yesButton.innerHTML = "Okay, you win!";
                changeImg("happy");

            }
        }
    }

    yesButton.addEventListener("mouseover", function() {
        escapeEnd();

    });

    // Clicking also triggers the same interaction for mobile users
    yesButton.addEventListener("click", function() {

        if (endEscapes < 3) {
            escapeEnd();

        } else {
            showScene(6);
            playSound("win");
        }
    });

    
// Restart Quiz
    // Restart the quiz by opening the same page again
    document.getElementById("restart-button").addEventListener("click", function () {

        window.open("index.html", "_self");

    });


// Sound

// Play a different sound depending on the user's interactio

function playSound(name) {

    let sound = document.getElementById(name + "-sound");

    sound.currentTime = 0;
    sound.play();

}
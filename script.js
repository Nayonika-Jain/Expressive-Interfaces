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
        playSound("click");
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
            playSound("click");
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
            // Remove the animation after it finishes so it can run again on the next incorrect answer
            // https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
            q1Buttons[i].addEventListener("animationend", function(e) {
                e.target.style.animation = ""; }, {once: true});

        }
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
            playSound("click");
        });


// Question 2 - Runaway Answers
    let q2Buttons = document.getElementsByClassName("q2-answer");
    
    let moves = 0;

    let character = document.getElementById("moving-character");

    let movementMessages = [
        "Fine, I'll move. 🙄",
        "Getting tired already...",
        "Go on, try one more time. 😏"
    ];

    // The character only moves while the condition is true.
        function moveCharacter() {

            if (moves < 3) {

                moves += 1;

                character.style.marginLeft = (moves * 20) + "%";

                document.getElementById("q2-counter").innerHTML = "Number of moves: " + moves;

                document.getElementById("escape-progress").style.width =(moves / 3 * 100) + "%";

                document.getElementById("movement-message").innerHTML = movementMessages[moves - 1];

                playSound("whoosh");

            } else {

                // Once the condition becomes false, the character stops moving and the answers become visible

                document.getElementById("movement-message").innerHTML = "Nope. I'm not moving anymore. 🙄";

                document.getElementById("q2-options").style.display = "block";

                document.getElementById("move-character-button").disabled = true;

                character.src = "images/img-please.png";
                playSound("glitch");
            }
        }

        document.getElementById("move-character-button").addEventListener("click", moveCharacter);


    // Check the selected answer
    function checkQ2(e) {

        if (answerd === false) {

            if (e.target.innerHTML === "The condition became false") {
                correctAnswer(2, e.target);
            } 

            else {
                wrongAnswer(2,"Nope! Look at the condition again. 🙃");
            }
            }
        }

    // Add click events to all the answers
        for (let i = 0; i < q2Buttons.length; i++) {
            q2Buttons[i].addEventListener("click", checkQ2);
        }


    // Open the next question
        document.getElementById("q2-next").addEventListener("click", function () {
            showScene(4);
            playSound("click"); });

// Question 3 - Disappearing Answers
    let demoButtons = document.getElementsByClassName("demo-button");

    let q3Buttons = document.getElementsByClassName("q3-answer");

    // Hide only the button that triggered the click event
    function hideButton(e) {

        e.target.style.display = "none";
        document.getElementById("experiment-message").innerHTML = "Oops! Another one gone. 😏";
        document.getElementById("reset-experiment").style.display = "inline-block";
        changeImg("smirk");
        playSound("glitch");
    }

    // Add click events to the demonstration buttons.

    for (let i = 0; i < demoButtons.length; i++) {
        demoButtons[i].addEventListener("click", hideButton);

    }

    // Allow the user to repeat the experiment.
    document.getElementById("reset-experiment").addEventListener("click", function() {

        for (let i = 0; i < demoButtons.length; i++) {
            demoButtons[i].style.display = "inline-block";
        }

        document.getElementById("experiment-message").innerHTML = "Fine, you can have them back. 🙄";
        changeImg("happy");
        playSound("yayy");

    });


    // Check the selected answer
    function checkQ3(e) {

        if (answerd === false) {

            if (e.target.innerHTML === "The element that triggered the event") {
            correctAnswer(3, e.target);
        } 

         else {
            
            wrongAnswer(3, "Try the experiment again. Which button actually disappears?");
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

            playSound("wrong");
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
        playSound("win");



    } else if (score === 2) {

        verdict.innerHTML = "Not bad! You survived the quiz.";
        playSound("yayy");

    } else {

        verdict.innerHTML = "Looks like the quiz won this round.";
        playSound("loss");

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
        playSound("glitch");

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

            playSound("yayy");
        }
    });


// Restart Quiz
    // Restart the quiz by opening the same page again
    document.getElementById("restart-button").addEventListener("click", function () {

        playSound("click");

        setTimeout(function() { window.open("index.html", "_self"); }, 250);

    });


// Sound

// Play a different sound depending on the user's interactio
    function playSound(name) {

        let sound = document.getElementById(name + "-sound");

        if (sound) {
            sound.currentTime = 0;
            sound.volume = 0.5;
            sound.play();
        }

    }
/* 
   Simple Quiz App - Beginner Friendly JavaScript
   
   This is a simplified version of the quiz app.
   It has basic functionality:
   1. User enters their name
   2. User answers 5 questions
   3. User sees their score at the end
   
   Each part is explained with comments for beginners.
*/

// ============================================
// STEP 1: Define our quiz questions
// ============================================
// We store our questions in a simple array
// Each question has: the question text, options, and the correct answer
const quizQuestions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        answer: 2  // Index of correct answer (Paris)
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: 1  // Index of correct answer (4)
    },
    {
        question: "Which color is the sky?",
        options: ["Red", "Blue", "Green", "Yellow"],
        answer: 1  // Index of correct answer (Blue)
    },
    {
        question: "What is the largest planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 2  // Index of correct answer (Jupiter)
    },
    {
        question: "How many days in a week?",
        options: ["5", "6", "7", "8"],
        answer: 2  // Index of correct answer (7)
    }
];

// ============================================
// STEP 2: Create variables to track our game state
// ============================================
// These variables keep track of the current game status
let playerName = "";      // Stores the player's name
let currentQuestion = 0;  // Which question we're on (0 = first)
let score = 0;            // Player's score

// ============================================
// STEP 3: Get references to HTML elements
// ============================================
// We need to "grab" the HTML elements so we can change them with JavaScript
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const playerNameInput = document.getElementById('player-name');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const displayName = document.getElementById('display-name');
const questionNumber = document.getElementById('question-number');
const totalQuestions = document.getElementById('total-questions');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentScore = document.getElementById('current-score');

const finalName = document.getElementById('final-name');
const finalScore = document.getElementById('final-score');
const maxScore = document.getElementById('max-score');
const scoreMessage = document.getElementById('score-message');

// ============================================
// STEP 4: Set up the quiz when page loads
// ============================================
// This runs when the HTML page is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set total questions display
    totalQuestions.textContent = quizQuestions.length;
    
    // Set up button click events
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', restartQuiz);
});

// ============================================
// STEP 5: Function to start the quiz
// ============================================
function startQuiz() {
    // Get the player's name from the input box
    playerName = playerNameInput.value.trim();
    
    // Check if name is empty
    if (playerName === "") {
        alert("Please enter your name!");
        return;
    }
    
    // Reset variables for new game
    currentQuestion = 0;
    score = 0;
    
    // Show the quiz screen, hide start screen
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    
    // Display player's name in quiz header
    displayName.textContent = playerName;
    
    // Show the first question
    showQuestion();
}

// ============================================
// STEP 6: Function to display a question
// ============================================
function showQuestion() {
    // Get the current question from our array
    const q = quizQuestions[currentQuestion];
    
    // Update the question number display
    questionNumber.textContent = currentQuestion + 1;
    
    // Update the question text
    questionText.textContent = q.question;
    
    // Update the score display
    currentScore.textContent = score;
    
    // Clear previous options
    optionsContainer.innerHTML = "";
    
    // Create buttons for each option
    for (let i = 0; i < q.options.length; i++) {
        // Create a new button element
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = q.options[i];
        
        // Add click event to check the answer
        button.addEventListener('click', function() {
            checkAnswer(i);
        });
        
        // Add button to the container
        optionsContainer.appendChild(button);
    }
}

// ============================================
// STEP 7: Function to check the answer
// ============================================
function checkAnswer(selectedIndex) {
    // Get the current question
    const q = quizQuestions[currentQuestion];
    
    // Check if the selected answer is correct
    if (selectedIndex === q.answer) {
        // Correct! Increase score
        score++;
        currentScore.textContent = score;
    }
    
    // Move to the next question
    currentQuestion++;
    
    // Check if we've reached the end
    if (currentQuestion >= quizQuestions.length) {
        // Show results
        showResults();
    } else {
        // Show next question
        showQuestion();
    }
}

// ============================================
// STEP 8: Function to show final results
// ============================================
function showResults() {
    // Hide quiz screen, show result screen
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    // Display final score
    finalName.textContent = playerName;
    finalScore.textContent = score;
    maxScore.textContent = quizQuestions.length;
    
    // Show a message based on the score
    if (score === quizQuestions.length) {
        scoreMessage.textContent = "Perfect! You're a genius!";
    } else if (score >= quizQuestions.length * 0.8) {
        scoreMessage.textContent = "Great job! Almost perfect!";
    } else if (score >= quizQuestions.length * 0.6) {
        scoreMessage.textContent = "Good work! Keep learning!";
    } else if (score >= quizQuestions.length * 0.4) {
        scoreMessage.textContent = "Not bad! Try again!";
    } else {
        scoreMessage.textContent = "Keep practicing!";
    }
}

// ============================================
// STEP 9: Function to restart the quiz
// ============================================
function restartQuiz() {
    // Clear the name input
    playerNameInput.value = "";
    
    // Hide result screen, show start screen
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

// ============================================
// END OF SIMPLE QUIZ APP
// ============================================
/* 
   This is a beginner-friendly version of a quiz app.
   It uses simple concepts:
   - Arrays to store data
   - Functions to organize code
   - Event listeners for user interaction
   - Simple DOM manipulation to change the page
   
   You can extend this by:
   - Adding more questions
   - Adding a timer
   - Adding different categories
   - Saving high scores
*/

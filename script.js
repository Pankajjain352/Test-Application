
const questions = [

    {
        question: "Which HTML5 element represents independent, self-contained content?",
        options: [
            "section",
            "article",
            "div",
            "span"
        ],
        answer: 1
    },

    {
        question: "An element has width: 200px, padding: 20px and border: 5px. If box-sizing is content-box, what is its total width?",
        options: [
            "200px",
            "240px",
            "250px",
            "220px"
        ],
        answer: 2
    },

    {
        question: "In CSS Flexbox, if flex-direction is column, which property aligns items along the vertical main axis?",
        options: [
            "align-items",
            "justify-content",
            "align-content",
            "flex-wrap"
        ],
        answer: 1
    },

    {
        question: "Which CSS selector targets an element when the mouse pointer is placed over it?",
        options: [
            "::hover",
            ":focus",
            ":hover",
            "::active"
        ],
        answer: 2
    },

    {
        question: "What will be the output of this JavaScript code?\n\nlet x = 10;\n{\n    let x = 20;\n}\nconsole.log(x);",
        options: [
            "10",
            "20",
            "undefined",
            "ReferenceError"
        ],
        answer: 0
    },

    {
        question: "What happens when a let variable is accessed before its declaration?",
        options: [
            "Returns undefined",
            "Returns null",
            "Throws ReferenceError",
            "Creates a global variable"
        ],
        answer: 2
    },

    {
        question: "What does the spread operator create when copying an object containing nested objects?",
        options: [
            "A deep copy",
            "A shallow copy",
            "A completely independent nested copy",
            "A frozen object"
        ],
        answer: 1
    },

    {
        question: "What does an async function always return in JavaScript?",
        options: [
            "A string",
            "An array",
            "A Promise",
            "An object only"
        ],
        answer: 2
    },

    {
        question: "Which statement correctly describes querySelectorAll() and getElementsByTagName()?",
        options: [
            "Both return live collections",
            "Both return static collections",
            "querySelectorAll returns a static NodeList, while getElementsByTagName returns a live HTMLCollection",
            "querySelectorAll returns an array, while getElementsByTagName returns a string"
        ],
        answer: 2
    },

    {
        question: "Which JavaScript method prevents a form's default submission behavior?",
        options: [
            "stopPropagation()",
            "preventDefault()",
            "removeChild()",
            "appendChild()"
        ],
        answer: 1
    }

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = -1;

function loadQuestion() {

    selectedAnswer = -1;

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    let questionNumber = document.getElementById("questionNumber");

    if (questionNumber) {
        questionNumber.innerText =
            "Question " + (currentQuestion + 1) +
            " of " + questions.length;
    }

    let optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach(function(option, index) {

        let btn = document.createElement("button");

        btn.innerText = option;
        btn.className = "option";
        btn.type = "button";

        btn.onclick = function() {

            selectedAnswer = index;

            let allOptions = document.querySelectorAll(".option");

            allOptions.forEach(function(item) {
                item.classList.remove("selected");
            });

            btn.classList.add("selected");

        };

        optionsDiv.appendChild(btn);

    });

}

function nextQuestion() {

    if (selectedAnswer === -1) {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

}

function showResult() {

    document.getElementById("quiz").style.display = "none";

    document.getElementById("result").style.display = "block";

    document.getElementById("score").innerText =
        "Your Score: " + score + " / " + questions.length;

}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    selectedAnswer = -1;

    document.getElementById("quiz").style.display = "block";

    document.getElementById("result").style.display = "none";

    loadQuestion();

}

loadQuestion();

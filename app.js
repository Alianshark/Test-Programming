// 1. Масив питань
const questions = [
    {
        question: 'JavaScript is the same as Java.',
        answers: [
            {text: "true", correct: false},
            {text: "false", correct: true},
        ]
    },
    {
        question: "Як додати JavaScript до вебсторінки?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<script>", correct: true },
            { text: "<style>", correct: false },
            { text: "Це неможливо", correct: false }
        ]
    },
    {
        question: "Яка мова програмування використовується для створення тестів?",
        answers: [
            { text: "Python", correct: false },
            { text: "Java", correct: false },
            { text: "JavaScript", correct: true },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "Оберіть хибне твердження.",
        answers: [
            {text: "JS може міняти стилі елементів", correct: false},
            {text: "JS може змінювати сторінку", correct: false},
            {text: "JS може реагувати на події", correct: false},
            {text: "JS не може додавати й видаляти теги ", correct: true}
        ]
    },
    {
        question: "В якому році з'явилась JavaScript?",
        answers: [
            {text: "2005", correct: false},
            {text: "2015", correct: false},
            {text: "1985", correct: false},
            {text: "1995", correct: true}
        ]
    },
    {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        answers: [
            {text: "<script name='xxx.js'> ", correct: false},
            {text: "<script src='xxx.js'> ", correct: true},
            {text: "<script ihrf='xxx.js' ", correct: false},
            
        ]
    },  
    // Переввірити це питання
    {
        question: "The external JavaScript file must contain the <script> tag.",
        answers: [
            {text: "true ", correct: false},
            {text: "false", correct: true},
        ]
    },  
    {
        question: "How do you write 'Hello World' in an alert box?",
        answers: [
            {text: "alertBox('Hello World'); ", correct: false},
            {text: "alert('Hello World'); ", correct: true},
            {text: "msgBox('Hello World');", correct: false},
            {text: "msg('Hello World');", correct: false},
            {text: "msgAlert('Hello World');", correct: false},
        ]
    },
    {
        question: "How do you create a function in JavaScript?",
        answers: [
            {text: "function myFunction ()", correct: true},
            {text: "function = myFunction ()", correct: false},
            {text: "function : myFunction ()", correct: false},
            {text: "function function myFunction ()", correct: false},
            {text: "myFunction ()", correct: false},
        ]
    },
    {
        question: "How do you call a function named 'myFunction'?",
        answers: [
            {text: "function myFunction ()", correct: false},
            {text: "function = myFunction ()", correct: false},
            {text: "function : myFunction ()", correct: false},
            {text: "function function myFunction ()", correct: false},
            {text: "myFunction ()", correct: true},
        ]
    },
    {
        question: "How to write an IF statement in JavaScript?",
        answers: [
            {text: "if i = 5 then", correct: false},
            {text: "if (i == 5) ", correct: true},
            {text: "if i==5 then", correct: false},
            {text: "if i = 5", correct: false},
        ]
    },
    {
        question: 'How to write an IF statement for executing some code if "i" is NOT equal to 5?',
        answers: [
            {text: "if (i <> 5)", correct: false},
            {text: "if (i != 5)", correct: true},
            {text: "if i <> 5", correct: false},
            {text: "if i =! 5 then", correct: false},
        ]
    },
    {
        question: 'How can you add a comment in a JavaScript?',
        answers: [
            {text: "// This is comment", correct: true},
            {text: "'This is comment", correct: false},
            {text: "<!--This is comment-->", correct: false},
            {text: "**This is comment**", correct: false},
        ]
    },
    {
        question: 'How to insert a comment that has more than one line?',
        answers: [
            {text: "// This comment has more than one line // ", correct: false},
            {text: "/* This comment has more than one line */", correct: true},
            {text: "<!--This comment has more than one line-->", correct: false},
            {text: "** This comment has more than one line **", correct: false},
        ]
    },
    {
        question: 'Which event occurs when the user clicks on an HTML element?',
        answers: [
            {text: "onmouseover", correct: false},
            {text: "onclick", correct: true},
            {text: "onmouseclick", correct: false},
            {text: "onchange", correct: false},
        ]
    },
    {
        question: 'How do you declare a JavaScript variable?',
        answers: [
            {text: "v carName;", correct: false},
            {text: "variable carName;", correct: false},
            {text: "carName var", correct: false},
            {text: "var carName", correct: true},
        ]
    },
    {
        question: 'Which operator is used to assign a value to a variable?',
        answers: [
            {text: "+", correct: false},
            {text: "=", correct: true},
            {text: "*", correct: false},
            {text: "x", correct: false},
        ]
    },
    {
        question: 'How does a FOR loop start?',
        answers: [
            {text: "for (i = 0; i <= 5; i++)", correct: true},
            {text: "for (i = 0; i <= 5)", correct: false},
            {text: "for i = 1 to 5", correct: false},
            {text: "for (i <= 5; i++)", correct: false},
        ]
    },
    {
        question: 'Which is NOT a legal keyword to decalare a variable in JavaScript?',
        answers: [
            {text: "let", correct: false},
            {text: "var", correct: false},
            {text: "constant  ", correct: true}
        ]
    },


    
];

// 2. Вибір елементів DOM
const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-button");

// 3. Змінні стану
let currentQuestionIndex = 0;
let score = 0;

// 4. Функція початку тесту
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Далі";
    showQuestion();
}

// 5. Функція відображення питання
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn-grid");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

// 6. Функція скидання стану (видалення попередніх відповідей)
function resetState() {
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// 7. Функція обробки вибору відповіді
function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";
    if (correct) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }
    // Деактивувати всі кнопки після вибору
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

// 8. Функція відображення результату
function showScoreEND() {
    resetState();
    questionElement.innerText = `Тест завершено! Ваш результат: ${score} з ${questions.length} питань.`;
    nextButton.innerHTML = "Пройти ще раз";
    nextButton.style.display = "block";
}

// 9. Обробник кнопки "Далі" / "Пройти ще раз"
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScoreEND();
    }
}

// 10. Ініціалізація тесту
startQuiz();
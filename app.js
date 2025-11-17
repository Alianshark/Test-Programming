// 1. Масив питань
const questions = [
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
function showScore() {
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
        showScore();
    }
}

// 10. Ініціалізація тесту
startQuiz();
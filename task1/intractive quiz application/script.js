let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;
const timerEl = document.getElementById("timer");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
document.getElementById("startbtn").addEventListener("click",startQuiz);

function startQuiz() {
  const count = document.getElementById("questionCount").value;
  const difficulty = document.getElementById("difficulty").value;

  fetch(`https://opentdb.com/api.php?amount=${count}&difficulty=${difficulty}&type=multiple`)
    .then(res => res.json())
    .then(data => {
      questions = data.results;
      startScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
      showQuestion();
    })
    .catch(err=>{
      alert("API Error - check internet");
      console.error(err);
    });
}

function showQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.innerText = `Time Left: ${timeLeft}s`;

  nextBtn.style.display = "none";
  optionsEl.innerHTML = "";

  const q = questions[currentQuestionIndex];
  questionEl.innerHTML = decodeHTML(q.question);

  let answers = [...q.incorrect_answers, q.correct_answer];
  answers.sort(() => Math.random() - 0.5);

  answers.forEach(answer => {
    const btn = document.createElement("div");
    btn.className = "option";
    btn.innerHTML = decodeHTML(answer);
    btn.onclick = () => selectAnswer(btn, answer, q.correct_answer);
    optionsEl.appendChild(btn);
  });

  startTimer(q.correct_answer);
}

function startTimer(correctAnswer) {
  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = `Time Left: ${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timer);
      autoReveal(correctAnswer);
    }
  }, 1000);
}

function autoReveal(correctAnswer) {
  document.querySelectorAll(".option").forEach(opt => {
    opt.onclick = null;
    if (opt.innerHTML === decodeHTML(correctAnswer)) {
      opt.classList.add("correct");
    }
  });
  nextBtn.style.display = "block";
}

function selectAnswer(selected, answer, correct) {
  clearInterval(timer);

  document.querySelectorAll(".option").forEach(opt => opt.onclick = null);

  if (answer === correct) {
    selected.classList.add("correct");
    score++;
  } else {
    selected.classList.add("wrong");
    document.querySelectorAll(".option").forEach(opt => {
      if (opt.innerHTML === decodeHTML(correct)) {
        opt.classList.add("correct");
      }
    });
  }
  nextBtn.style.display = "block";
}

function nextQuestion() {
  clearInterval(timer);
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  document.getElementById("score").innerText =
   ` You scored ${score} out of ${total} (${percentage}%)`;

  let intelligence = "";

  if (percentage <= 30) {
    intelligence = "Needs Improvement 😕";
  } else if (percentage <= 50) {
    intelligence = "Average 🙂";
  } else if (percentage <= 75) {
    intelligence = "Good 👍";
  } else if (percentage <= 90) {
    intelligence = "Very Good 🔥";
  } else {
    intelligence = "Excellent 🧠🚀";
  }

  document.getElementById("intelligence").innerText =
   ` Intelligence Level: ${intelligence}`;
}

function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}
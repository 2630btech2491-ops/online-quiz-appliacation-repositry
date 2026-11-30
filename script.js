
const questions = [
 {
  category: "🌍 Geography",
  q: "Which is the largest ocean on Earth?",
  options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
  answer: 2,
  explain: "The Pacific Ocean is the largest and deepest ocean."
 },
 {
  category: "🔬 Science",
  q: "Which planet is known as the Red Planet?",
  options: ["Venus", "Mars", "Jupiter", "Mercury"],
  answer: 1,
  explain: "Mars looks reddish because of iron oxide on its surface."
 },
 {
  category: "🏛️ History",
  q: "Who was the first person to walk on the Moon?",
  options: ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong", "Michael Collins"],
  answer: 2,
  explain: "Neil Armstrong stepped onto the Moon in July 1969."
 },
 {
  category: "🐾 Nature",
  q: "What is the fastest land animal?",
  options: ["Lion", "Cheetah", "Horse", "Leopard"],
  answer: 1,
  explain: "A cheetah can reach very high speeds over short distances."
 },
 {
  category: "🏏 Sports",
  q: "How many players are on the field for one cricket team during normal play?",
  options: ["9", "10", "11", "12"],
  answer: 2,
  explain: "A cricket team has 11 players on the field."
 },
 {
  category: "🌍 Geography",
  q: "What is the capital city of Japan?",
  options: ["Kyoto", "Tokyo", "Osaka", "Nagoya"],
  answer: 1,
  explain: "Tokyo is Japan's capital and largest metropolitan area."
 },
 {
  category: "🔬 Science",
  q: "What is the chemical symbol for water?",
  options: ["CO₂", "O₂", "H₂O", "NaCl"],
  answer: 2,
  explain: "A water molecule contains two hydrogen atoms and one oxygen atom."
 },
 {
  category: "🏛️ History",
  q: "The Taj Mahal is located in which Indian city?",
  options: ["Delhi", "Jaipur", "Agra", "Lucknow"],
  answer: 2,
  explain: "The Taj Mahal stands in Agra, beside the Yamuna River."
 },
 {
  category: "🎨 Arts & Culture",
  q: "Who painted the Mona Lisa?",
  options: ["Pablo Picasso", "Leonardo da Vinci", "Vincent van Gogh", "Claude Monet"],
  answer: 1,
  explain: "Leonardo da Vinci painted the famous portrait during the Renaissance."
 },
 {
  category: "🐾 Nature",
  q: "What do bees collect from flowers to make honey?",
  options: ["Sap", "Nectar", "Dew", "Seeds"],
  answer: 1,
  explain: "Honey bees collect nectar and transform it into honey."
 },
 {
  category: "🏏 Sports",
  q: "How many rings are there in the Olympic symbol?",
  options: ["4", "5", "6", "7"],
  answer: 1,
  explain: "The Olympic symbol has five interlocking rings."
 },
 {
  category: "🌍 Geography",
  q: "Which is the largest hot desert in the world?",
  options: ["Gobi", "Sahara", "Thar", "Kalahari"],
  answer: 1,
  explain: "The Sahara is the world's largest hot desert."
 },
 {
  category: "🔬 Science",
  q: "Which gas do plants absorb from the atmosphere?",
  options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
  answer: 2,
  explain: "Plants use carbon dioxide during photosynthesis."
 },
 {
  category: "🏛️ History",
  q: "In which year did India gain independence?",
  options: ["1942", "1945", "1947", "1950"],
  answer: 2,
  explain: "India became independent on 15 August 1947."
 },
 {
  category: "🎨 Arts & Culture",
  q: "How many sides does a hexagon have?",
  options: ["5", "6", "7", "8"],
  answer: 1,
  explain: "A hexagon is a polygon with six sides."
 }
];

const $ = id => document.getElementById(id);

const screens = {
  welcome: $("welcome-screen"),
  quiz: $("quiz-screen"),
  result: $("result-screen")
};

let index = 0;
let answers = Array(questions.length).fill(null);
let seconds = 600;
let timerId = null;
let reviewOpen = false;

const letters = ["A", "B", "C", "D"];

function showScreen(name) {
  Object.values(screens).forEach(screen => {
    screen.classList.add("hidden");
  });

  screens[name].classList.remove("hidden");
}

// Start the quiz
function startQuiz() {
  index = 0;
  answers = Array(questions.length).fill(null);
  seconds = 600;
  reviewOpen = false;

  $("review-list").classList.add("hidden");

  showScreen("quiz");
  renderQuestion();
  updateTimer();

  clearInterval(timerId);

  timerId = setInterval(() => {
    seconds--;
    updateTimer();

    if (seconds <= 0) {
      finishQuiz();
    }
  }, 1000);
}

// Update countdown timer
function updateTimer() {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  $("timer").textContent =
    `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;

  $("timer").parentElement.classList.toggle(
    "warning",
    seconds <= 60
  );
}

// Display current question
function renderQuestion() {
  const q = questions[index];

  $("category-tag").textContent = q.category;
  $("question-text").textContent = q.q;

  $("progress-label").textContent =
    `Question ${index + 1} of ${questions.length}`;

  const percentage = Math.round(
    ((index + 1) / questions.length) * 100
  );

  $("progress-percent").textContent = percentage + "%";
  $("progress-bar").style.width = percentage + "%";

  $("answered-count").textContent =
    `${answers.filter(answer => answer !== null).length} answered`;

  $("answers").innerHTML = "";
  $("feedback").textContent = "";

  // Create answer buttons
  q.options.forEach((option, i) => {
    const button = document.createElement("button");

    button.className = "answer-btn";

    button.innerHTML =
      `<span class="answer-letter">${letters[i]}</span><span></span>`;

    button.querySelector("span:last-child").textContent = option;

    if (answers[index] === i) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      chooseAnswer(i);
    });

    $("answers").appendChild(button);
  });

  $("prev-btn").disabled = index === 0;

  $("next-btn").innerHTML =
    index === questions.length - 1
      ? 'Finish quiz <span>✓</span>'
      : 'Next <span>→</span>';

  renderDots();
}

// Select an answer
function chooseAnswer(selectedIndex) {
  answers[index] = selectedIndex;

  renderQuestion();

  const q = questions[index];
  const correct = selectedIndex === q.answer;

  $("feedback").textContent = correct
    ? "✓ Correct! " + q.explain
    : "Not quite. " + q.explain;

  $("feedback").style.color = correct
    ? "var(--green)"
    : "var(--red)";

  const buttons = [
    ...document.querySelectorAll(".answer-btn")
  ];

  buttons[q.answer].classList.add("correct");

  if (!correct) {
    buttons[selectedIndex].classList.add("incorrect");
  }
}

// Create question navigation dots
function renderDots() {
  const box = $("question-dots");

  box.innerHTML = "";

  questions.forEach((_, i) => {
    const button = document.createElement("button");

    button.title = `Go to question ${i + 1}`;

    if (i === index) {
      button.classList.add("current");
    }

    if (answers[i] !== null) {
      button.classList.add("done");
    }

    button.addEventListener("click", () => {
      index = i;
      renderQuestion();
      showFeedback();
    });

    box.appendChild(button);
  });
}

// Show feedback for an already answered question
function showFeedback() {
  const q = questions[index];
  const answer = answers[index];

  if (answer === null) {
    return;
  }

  $("feedback").textContent =
    (answer === q.answer ? "✓ Correct! " : "Your answer: ") +
    q.explain;

  $("feedback").style.color =
    answer === q.answer ? "var(--green)" : "var(--red)";

  const buttons = [
    ...document.querySelectorAll(".answer-btn")
  ];

  buttons[q.answer].classList.add("correct");

  if (answer !== q.answer) {
    buttons[answer].classList.add("incorrect");
  }
}

// Calculate score
function scoreNow() {
  return answers.reduce((sum, answer, i) => {
    return sum + (answer === questions[i].answer ? 1 : 0);
  }, 0);
}

// Finish quiz and show result
function finishQuiz() {
  clearInterval(timerId);

  const score = scoreNow();
  const percentage = Math.round(
    (score / questions.length) * 100
  );

  const wrong = questions.length - score;

  showScreen("result");

  $("final-score").textContent =
    `${score}/${questions.length}`;

  $("correct-stat").textContent = score;
  $("wrong-stat").textContent = wrong;
  $("percent-stat").textContent = percentage + "%";

  $("score-ring").style.setProperty(
    "--score",
    percentage + "%"
  );

  $("result-icon").textContent =
    percentage >= 80 ? "🏆" :
    percentage >= 50 ? "🌟" : "📚";

  $("result-title").textContent =
    percentage >= 80 ? "Brilliant work!" :
    percentage >= 50 ? "Nice effort!" :
    "Keep exploring!";

  $("result-subtitle").textContent =
    percentage >= 80
      ? "You have a curious and sharp mind."
      : percentage >= 50
      ? "You’re building your knowledge—keep it up."
      : "Every quiz is a chance to learn something new.";

  buildReview();
}

// Create answer review
function buildReview() {
  const box = $("review-list");

  box.innerHTML = "<h3>Answer review</h3>";

  questions.forEach((q, i) => {
    const item = document.createElement("div");
    item.className = "review-item";

    const title = document.createElement("strong");
    title.textContent = `${i + 1}. ${q.q}`;

    const yourAnswer = document.createElement("p");

    yourAnswer.textContent =
      "Your answer: " +
      (answers[i] === null
        ? "Not answered"
        : q.options[answers[i]]);

    yourAnswer.className =
      answers[i] === q.answer ? "good" : "bad";

    const correctAnswer = document.createElement("p");

    correctAnswer.textContent =
      "Correct answer: " + q.options[q.answer];

    item.append(title, yourAnswer, correctAnswer);

    box.appendChild(item);
  });
}

// Start button
$("start-btn").addEventListener("click", startQuiz);

// Previous button
$("prev-btn").addEventListener("click", () => {
  if (index > 0) {
    index--;
    renderQuestion();
    showFeedback();
  }
});

// Next button
$("next-btn").addEventListener("click", () => {
  if (answers[index] === null) {
    $("feedback").textContent =
      "Choose an answer before moving on.";

    $("feedback").style.color = "var(--red)";
    return;
  }

  if (index < questions.length - 1) {
    index++;
    renderQuestion();
    showFeedback();
  } else {
    finishQuiz();
  }
});

// Restart quiz
$("restart-btn").addEventListener("click", () => {
  clearInterval(timerId);
  showScreen("welcome");
});

// Show or hide answer review
$("review-btn").addEventListener("click", () => {
  reviewOpen = !reviewOpen;

  $("review-list").classList.toggle(
    "hidden",
    !reviewOpen
  );

  $("review-btn").innerHTML = reviewOpen
    ? "Hide review ↑"
    : 'Review answers <span>→</span>';
});

// Dark mode
$("theme-btn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  $("theme-btn").textContent =
    document.body.classList.contains("dark")
      ? "☀"
      : "☾";
});


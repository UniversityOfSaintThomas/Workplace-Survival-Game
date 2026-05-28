const STARTING_ENERGY = 50;
const CORRECT_ENERGY_CHANGE = 10;
const WRONG_ENERGY_CHANGE = -15;

const baseScenarios = [
  {
    name: "Brenda",
    role: "Department Manager",
    avatar: "👩‍💼",
    funFact: "Schedules meetings before the coffee is ready.",
    text: "Brenda announces that everyone must attend a mandatory 7:00 AM “Synergy Breakfast Meeting.” Employees complain about it privately, but they still show up because Brenda is their department manager.",
    answer: "Legitimate"
  },
  {
    name: "Kyle",
    role: "HR Coordinator",
    avatar: "🧑‍💼",
    funFact: "Collects inspirational mugs and parking spot envy.",
    text: "Kyle starts giving “Employee Excellence Coupons” that can be exchanged for preferred parking spots and longer lunch breaks. Employees begin volunteering for tasks they normally avoid.",
    answer: "Reward"
  },
  {
    name: "Derek",
    role: "Operations Supervisor",
    avatar: "👨‍💼",
    funFact: "Owns a clipboard labeled 'Consequences.'",
    text: "Derek threatens to assign employees to the freezing basement archive room if he catches anyone leaving dirty dishes in the office sink again. Suddenly, the kitchen becomes spotless.",
    answer: "Coercive"
  },
  {
    name: "Maria",
    role: "Senior Financial Analyst",
    avatar: "👩‍💻",
    funFact: "Can explain a 37-tab spreadsheet without blinking.",
    text: "Nobody understands the company’s confusing financial forecasting system except Maria. During budget meetings, even senior managers wait quietly for Maria to explain what the charts actually mean.",
    answer: "Expert"
  },
  {
    name: "Maya",
    role: "Team Lead",
    avatar: "🙋‍♀️",
    funFact: "Could make a budget meeting sound inspiring.",
    text: "Maya convinces exhausted employees to participate in yet another “optional” office wellness challenge simply because her enthusiasm and charisma are impossible to resist.",
    answer: "Referent"
  },
  {
    name: "Jordan",
    role: "Receptionist",
    avatar: "🧑‍💼",
    funFact: "Knows who is late before the calendar does.",
    text: "Employees treat Jordan extremely carefully because the receptionist knows exactly who is arriving late, who is meeting with executives, and who was called into HR this week.",
    answer: "Information"
  }
];

let scenarios = [];
let currentIndex = 0;
let energy = STARTING_ENERGY;
let correctCount = 0;
let playerAnswers = [];

const introScreen = document.getElementById("intro-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const roundText = document.getElementById("round-text");
const energyText = document.getElementById("energy-text");
const energyFill = document.getElementById("energy-fill");

const avatar = document.getElementById("avatar");
const characterName = document.getElementById("character-name");
const characterRole = document.getElementById("character-role");
const funFact = document.querySelector("#fun-fact span");
const scenarioText = document.getElementById("scenario-text");
const answerButtons = document.querySelectorAll(".answer-btn");

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

answerButtons.forEach(button => {
  button.addEventListener("click", () => handleAnswer(button.dataset.answer));
});

// Fisher-Yates shuffle: creates a random order each time the game starts.
function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function resetGameState() {
  scenarios = shuffleArray(baseScenarios);
  currentIndex = 0;
  energy = STARTING_ENERGY;
  correctCount = 0;
  playerAnswers = [];
  updateEnergyDisplay();
}

function startGame() {
  resetGameState();
  introScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  showScenario();
}

function showScenario() {
  const scenario = scenarios[currentIndex];

  roundText.textContent = `Round ${currentIndex + 1} of ${scenarios.length}`;
  avatar.textContent = scenario.avatar;
  characterName.textContent = scenario.name;
  characterRole.textContent = scenario.role;
  funFact.textContent = scenario.funFact;
  scenarioText.textContent = scenario.text;
  updateEnergyDisplay();
}

function handleAnswer(selectedAnswer) {
  const scenario = scenarios[currentIndex];
  const isCorrect = selectedAnswer === scenario.answer;

  playerAnswers.push({
    character: `${scenario.name} — ${scenario.role}`,
    selected: selectedAnswer,
    correct: scenario.answer,
    isCorrect: isCorrect
  });

  if (isCorrect) {
    correctCount++;
    energy += CORRECT_ENERGY_CHANGE;
  } else {
    energy += WRONG_ENERGY_CHANGE;
  }

  energy = Math.max(0, Math.min(100, energy));
  updateEnergyDisplay();

  currentIndex++;

  if (currentIndex < scenarios.length) {
    setTimeout(showScenario, 250);
  } else {
    setTimeout(showResults, 350);
  }
}

function updateEnergyDisplay() {
  energyText.textContent = `Energy: ${energy}/100`;
  energyFill.style.width = `${energy}%`;

  if (energy < 25) {
    energyFill.style.background = "linear-gradient(180deg, #ff6b6b, #d71920)";
  } else if (energy < 50) {
    energyFill.style.background = "linear-gradient(180deg, #ffcf5c, #ff8a00)";
  } else {
    energyFill.style.background = "linear-gradient(180deg, #baff57, #56d424)";
  }
}

function showResults() {
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");

  const percentage = Math.round((correctCount / scenarios.length) * 100);
  const rating = getRating(energy);

  document.getElementById("rating-title").textContent = rating.title;
  document.getElementById("rating-message").textContent = rating.message;
  document.getElementById("score-text").textContent = `Score: ${correctCount} out of ${scenarios.length}`;
  document.getElementById("percent-text").textContent = `Percentage: ${percentage}%`;
  document.getElementById("final-energy").textContent = `Final Energy: ${energy}/100`;

  const reviewList = document.getElementById("review-list");
  reviewList.innerHTML = "";

  playerAnswers.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "review-item";

    div.innerHTML = `
      <p><strong>${index + 1}. ${item.character}</strong></p>
      <p><strong>Correct answer:</strong> ${item.correct}</p>
      <p><strong>Your answer:</strong>
        <span class="${item.isCorrect ? "correct" : "incorrect"}">${item.selected}</span>
      </p>
    `;

    reviewList.appendChild(div);
  });
}

function getRating(finalEnergy) {
  if (finalEnergy >= 90) {
    return {
      title: "Office Legend",
      message: "You mastered workplace power dynamics and survived Infinite Growth Solutions with your energy intact."
    };
  }

  if (finalEnergy >= 70) {
    return {
      title: "Workplace Survivor",
      message: "You handled the office chaos well and avoided most toxic power traps."
    };
  }

  if (finalEnergy >= 50) {
    return {
      title: "Barely Holding It Together",
      message: "You survived the workplace, but just barely. The meetings, office politics, and mandatory wellness activities took their toll."
    };
  }

  if (finalEnergy >= 25) {
    return {
      title: "Burned-Out Employee",
      message: "You made it through the office, but Infinite Growth Solutions drained most of your energy."
    };
  }

  return {
    title: "Immediate Resignation",
    message: "Infinite Growth Solutions defeated you. Better update your résumé."
  };
}

function restartGame() {
  resetGameState();
  endScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
}

// Initialize the visible energy display on page load.
resetGameState();

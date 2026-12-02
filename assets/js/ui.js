// assets/js/ui.js
// Solihull College and University Centre 2026. AALI
let selectedQuestion;
let positions;

const words = [
    "dorito",
    "nacho",
    "pringle",
    "cartelOverride",
    "cheddar",
    "crunch"
];

const authKey = words[3];

function loadQuestion() {
  const i = Math.floor(Math.random() * cartelAuth.questions.length);
  selectedQuestion = cartelAuth.questions[i];

  positions = generateTwoDifferentPositions(
    selectedQuestion.answer.length
  );

  document.getElementById("questionText").innerText =
    selectedQuestion.q;

  document.getElementById("letterRule").innerText =
    `Enter letters ${positions[0]} and ${positions[1]} of the answer`;
}


function generateTwoDifferentPositions(length) {
  const first = Math.floor(Math.random() * length) + 1;
  let second = Math.floor(Math.random() * length) + 1;

  while (second === first) {
    second = Math.floor(Math.random() * length) + 1;
  }

  return [first, second];
}

function attemptLogin() {
  const user = username.value;
  const pass = password.value;
  const input = securityInput.value.toLowerCase();

  console.log(words[3]);

  countingAttempts();

    // Call the check function correctly
    const valid = checkLogin(
        user,
        pass,
        input,
        selectedQuestion.answer.toLowerCase(),
        positions
    );

    if (valid) {

       console.log("Good lord finally")

          if (localStorage.getItem(words[3]) === "true") {
                window.location.href = "meeting.html";
                return;
              }

    } else {

        console.log("nope")

    }
}

loadQuestion();

const authKeys = [
    "cheddar42",
    "nacho77",
    "dorito99",
    "crunch88",
    "lays123",
    "pringleX",
    "tortilla7",
    "cartel999"
];

const currentKey =
    authKeys[Math.floor(Math.random() * authKeys.length)];

window.cartelHint = currentKey;

console.log(
    "%cSecurity Notice",
    "color:red;font-size:18px"
);

console.log(
    "Authentication token generated."
);

console.log(currentKey)

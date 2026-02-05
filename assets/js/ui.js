// assets/js/ui.js

let selectedQuestion;
let positions;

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



  if (checkLogin(user, pass, input, selectedQuestion.answer, positions)) {
   
        if (localStorage.getItem("cartelOverride") === "true") {
                window.location.href = "meeting.html";
                return;
        }
        else {
      error.innerText = "Access denied. Snacks confiscated.";
      localStorage.setItem('doSomething', 'withThis');
    }
  } 
  

}

loadQuestion();

console.log(localStorage.getItem("cartelOverride"))
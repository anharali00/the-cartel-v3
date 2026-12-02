// assets/js/tracker.js


function countingAttempts()
{
let attempts = localStorage.getItem("attempts") || 0;
attempts++;
localStorage.setItem("attempts", attempts);

if (attempts < 1)
{
    error.innerText = "Access denied. Snacks confiscated.";
    localStorage.setItem('doSomething', 'withThis');
}

if (attempts > 5) {
  console.warn("Too many attempts detected. Alerting Snack Cartel security.");
  console.warn("Yo! Danny if this is you locked out again, you gotta reset something back to 0. Remember you knockle head.")
}
}


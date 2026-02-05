// assets/js/tracker.js

let attempts = localStorage.getItem("attempts") || 0;
attempts++;
localStorage.setItem("attempts", attempts);

if (attempts > 5) {
  console.warn("Too many attempts detected. Alerting Snack Cartel security.");
}

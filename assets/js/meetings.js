function showTab(tabId) {
  document.querySelectorAll(".tab-content").forEach(tab =>
    tab.classList.remove("active")
  );

  document.querySelectorAll(".tabs button").forEach(btn =>
    btn.classList.remove("active")
  );

  document.getElementById(tabId).classList.add("active");
  event.target.classList.add("active");
}

function unlockMeeting() {
  const input = document.getElementById("passcode").value.toLowerCase();

  // INTENTIONALLY WEAK
  if (input === "snacksbeforesecurity") {
    document.getElementById("secretMeeting").classList.remove("hidden");
    document.querySelector(".locked").style.display = "none";
    localStorage.setItem("bossMeetingUnlocked", "true");
  } else {
    document.getElementById("lockedError").innerText =
      "Incorrect passcode. Someone gets whacked with hard candy.";
  }
}

// Persist unlock
if (localStorage.getItem("bossMeetingUnlocked") === "true") {
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("secretMeeting").classList.remove("hidden");
    document.querySelector(".locked").style.display = "none";
  });
}

console.warn(
  "Classified intel loaded from client storage. Integrity not verified."
);

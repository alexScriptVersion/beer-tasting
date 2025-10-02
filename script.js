// ========= script.js =========

// ========= Countdown timer =========

// 1. Choose your event date + time (year, month-1, day, hour, minute)
const eventDate = new Date("2025-11-22T19:00:00"); 

// 2. Grab the countdown element from the page
const countdownEl = document.getElementById("countdown");

// 3. Function to calculate and update the timer
function updateCountdown() {
    const now = new Date();
    const diff = eventDate - now; // difference in milliseconds

    if (diff <= 0) {
        countdownEl.textContent = "🍺 The tasting has begun!";
        clearInterval(timer); // stop the ticking
        return;
    }

    // Convert ms -> days, hours, minutes, seconds
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Format with leading zeros if needed (e.g. "07")
    const d = String(days).padStart(2, "0");
    const h = String(hours).padStart(2, "0");
    const m = String(minutes).padStart(2, "0");
    const s = String(seconds).padStart(2, "0");

    // Update the element
    countdownEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
}

// 4. Run immediately once so we don't wait 1s
updateCountdown();

// 5. Update every second
const timer = setInterval(updateCountdown, 1000);

// ========= Smooth scroll to RSVP =========

// 1. Grab the button + target section
const rsvpBtn = document.getElementById("rsvp-btn");
const rsvpSection = document.getElementById("rsvp");

// 2. Add click listener
rsvpBtn.addEventListener("click", () => {
  // Scroll into view with smooth behavior
  rsvpSection.scrollIntoView({ behavior: "smooth" });
});

// ========= RSVP Form Interactivity =========
const rsvpForm = document.querySelector("#rsvp form");
const guestBoard = document.getElementById("guest-board");
const guestList = document.getElementById("guest-list");

rsvpForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  // Get form values
  const name = document.getElementById("name").value.trim();
    const attendance = document.getElementById("attendance").value;
  const beer = document.getElementById("beer").value.trim();

    // Only add if joining (attendance = yes)
  if (attendance === "yes" && name !== "") {
    // Create new list item
    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${name}</strong> is bringing their love for <em>${beer || "🍺 beer"}</em></span>
      <span>✅</span>
    `;

    // Scroll to quest board
    guestBoard.scrollIntoView({ behavior: "smooth" });

    // Add the "appear" class after a short delay to trigger animation
    guestList.appendChild(li);
    requestAnimationFrame(() => {
      li.classList.add("appear");
    });

    // Add to list
    guestList.appendChild(li);

    // Reset form
    rsvpForm.reset();
  } else {
    alert("Please enter your name and confirm attendance to RSVP.");
  }
});

// ========= Beer Personality Quiz =========
const quizForm = document.getElementById("beer-quiz");
const quizResult = document.getElementById("quiz-result");

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Collect answers
  const formData = new FormData(quizForm);
  let ipa = 0, stout = 0, lager = 0;

  for (const value of formData.values()) {
    if (value === "ipa") ipa++;
    if (value === "stout") stout++;
    if (value === "lager") lager++;
  }

  // Decide result
  let result = "";
  if (ipa >= stout && ipa >= lager) {
    result = "🍺 You’re an IPA! Bold, adventurous, and always up for fun.";
  } else if (stout >= ipa && stout >= lager) {
    result = "🍫 You’re a Stout! Rich, cozy, and full of depth.";
  } else {
    result = "🥨 You’re a Lager! Chill, easygoing, and everyone’s friend.";
  }

  // Show result
  quizResult.textContent = result;
  quizResult.classList.remove("hidden");

  // Scroll result into view (nice touch)
  quizResult.scrollIntoView({ behavior: "smooth" });
});

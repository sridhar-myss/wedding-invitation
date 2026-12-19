
// Opening animation and invitation
const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("weddingMusic");
const musicBtn = document.getElementById("musicBtn");


enterBtn.addEventListener("click", async () => {

  // Prevent multiple clicks
  enterBtn.disabled = true;

  // Start door opening animation
  intro.classList.add("opening");

  // Start background music
  try {
    await music.play();
    musicBtn.textContent = "♫";
  } catch (error) {
    console.log("Music playback unavailable.");
  }

  // Reveal invitation after doors open
  setTimeout(() => {

    intro.classList.add("finished");

    mainContent.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 1900);

});


// Music controls
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "♫";
    } catch (error) {
      console.log("Unable to play music.");
    }
  } else {
    music.pause();
    musicBtn.textContent = "♪";
  }
});

// Wedding countdown
// Format: YYYY-MM-DDTHH:MM:SS
const weddingDate = new Date("2027-02-14T09:00:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      "<h3>The Celebration Has Begun!</h3>";
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

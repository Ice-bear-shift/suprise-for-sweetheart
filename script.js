
document.addEventListener("DOMContentLoaded", function () {

  // Get all required elements
  const welcomePage = document.getElementById("welcomePage");
  const letterPage = document.getElementById("letterPage");
  const openLetter = document.getElementById("openLetter");
  const backButton = document.getElementById("backButton");
  const envelope = document.getElementById("envelope");

  // Open the letter
  function showLetter() {
    welcomePage.classList.add("hidden");
    letterPage.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Go back to envelope
  function showEnvelope() {
    letterPage.classList.add("hidden");
    welcomePage.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
// Open letter directly when coming from playlist
if (window.location.hash === "#letterPage") {
  showLetter();
}
  // Open letter button
  if (openLetter) {
    openLetter.addEventListener("click", showLetter);
  }

  // Envelope click
  if (envelope) {
    envelope.addEventListener("click", showLetter);
  }

  // Back button
  if (backButton) {
    backButton.addEventListener("click", showEnvelope);
  }

});

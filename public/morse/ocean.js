// The rules and scores do not depend on the decorative motion.
const waveToggle = document.querySelector("#wave-toggle");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
function updateWaveButton() {
  const mode = document.body.dataset.waves;
  const paused = mode === "off" || (!mode && motionPreference.matches);
  waveToggle.textContent = paused ? "Play waves" : "Pause waves";
}
waveToggle.addEventListener("click", () => {
  const mode = document.body.dataset.waves;
  const paused = mode === "off" || (!mode && motionPreference.matches);
  document.body.dataset.waves = paused ? "on" : "off";
  updateWaveButton();
});
motionPreference.addEventListener("change", updateWaveButton);
updateWaveButton();
waveToggle.hidden = false;

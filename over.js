const demo = document.getElementById('demo');
const overSound = new Audio('./שמע/Production Element Title Transition Communication Distortion Scanner 04.wav');
const buttonSound = new Audio('./שמע/Multimedia Internet CD-Rom Flash Pop Up 03.wav');

overSound.volume = 0.18;
buttonSound.volume = 0.35;

document.addEventListener('DOMContentLoaded', () => {
  if (demo) {
    demo.textContent = 'GAME OVER';
  }

  overSound.play().catch(() => {
    // ניגון מושתק על ידי הדפדפן עד לאינטראקציה.
  });

  const retryButton = document.querySelector('.primary-button');
  if (retryButton) {
    retryButton.addEventListener('click', () => {
      buttonSound.currentTime = 0;
      buttonSound.play().catch(() => {});
    });
  }
});

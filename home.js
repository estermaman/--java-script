
const homeSound = new Audio('./שמע/Production Element Title Transition Bell Swell 09.wav');
const buttonSound = new Audio('./שמע/Multimedia Internet CD-Rom Flash Pop Up 03.wav');

homeSound.volume = 0.18;
buttonSound.volume = 0.4;

const primaryButton = document.querySelector('.primary-button');

const startHomeAudio = () => {
  homeSound.loop = true;
  homeSound.play().catch(() => {});
};

document.addEventListener('click', startHomeAudio, { once: true });

if (primaryButton) {
  primaryButton.addEventListener('click', () => {
    buttonSound.currentTime = 0;
    buttonSound.play().catch(() => {});
  });
}

const name = localStorage.getItem('userName');
if (!name) {
  window.location.href = './login.html';
} else {
  alert(`שלום ${name}`);
}


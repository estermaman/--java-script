

const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const nameInput = document.getElementById('name');
const emailError = document.getElementById('emailError');
const nameError = document.getElementById('nameError');
const buttonSound = new Audio('./שמע/Multimedia Internet CD-Rom Flash Pop Up 03.wav');
const successSound = new Audio('./שמע/Production Element Title Transition Bell Element 06.wav');

buttonSound.volume = 0.35;
successSound.volume = 0.3;

// בדיקה של תקינות כתובת המייל.
const emailPattern = /^[a-zA-Z0-9._%+-]{2,64}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function showValidationMessage(element, message) {
  element.textContent = message;
}

function detKeep(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const mail = emailInput.value.trim();

  let valid = true;
  showValidationMessage(emailError, '');
  showValidationMessage(nameError, '');

  if (!name) {
    showValidationMessage(nameError, 'אנא הכנס שם תקין.');
    valid = false;
  }

  if (!mail) {
    showValidationMessage(emailError, 'אנא הכנס כתובת מייל.');
    valid = false;
  } else if (!emailPattern.test(mail)) {
    showValidationMessage(emailError, 'המייל אינו תקין. יש להזין כתובת תקנית.');
    valid = false;
  }

  if (!valid) {
    return;
  }

  // שמירת שם ומייל ב־localStorage לשימוש בדף הבית.
  localStorage.setItem('userName', name);
  localStorage.setItem('userMail', mail);

  buttonSound.currentTime = 0;
  buttonSound.play().catch(() => {});
  successSound.play().catch(() => {});

  setTimeout(() => {
    window.location.href = './home.html';
  }, 150);
}

if (form) {
  form.addEventListener('submit', detKeep);
}




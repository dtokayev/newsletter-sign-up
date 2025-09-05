const submitButton = document.getElementById('submit-button');
const emailInput   = document.querySelector('input');
const emailError   = document.querySelector('span');
const emailRegex   = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

const formCard     = document.getElementById('form-card');
const successCard  = document.getElementById('success-card');
const successEmail = document.getElementById('success-email');
const returnButton = document.getElementById('return-button');

submitButton.addEventListener('click', e => {
  e.preventDefault();

  const email = emailInput.value;

  if (email === '' || !String(email).toLowerCase().match(emailRegex)) {
    emailError.textContent = 'Valid email required';
  } else {
    successEmail.textContent = email;
    formCard.classList.toggle('inactive');
    successCard.classList.toggle('inactive');
  }
});

returnButton.addEventListener('click', e => {
  e.preventDefault();

  formCard.classList.toggle('inactive');
  successCard.classList.toggle('inactive');
  successEmail.textContent = '';
  emailError.textContent = '';
  emailInput.value = '';
});

const submitButton = document.getElementById('submit-button');
const emailInput   = document.querySelector('input');
const emailError   = document.querySelector('span');
const emailRegex   = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

const formCard     = document.getElementById('form-card');
const successCard  = document.getElementById('success-card');

const returnButton = document.getElementById('return-button');

submitButton.addEventListener('click', e => {
  e.preventDefault();

  if (emailInput.value === '' || !String(emailInput.value).toLowerCase().match(emailRegex)) {
    emailError.textContent = 'Valid email required';
  } else {
    formCard.classList.toggle('inactive');
    successCard.classList.toggle('inactive');
  }
});

returnButton.addEventListener('click', e => {
  e.preventDefault();

  formCard.classList.toggle('inactive');
  successCard.classList.toggle('inactive');
  emailError.textContent = '';
});

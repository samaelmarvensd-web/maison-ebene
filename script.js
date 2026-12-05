const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  siteNav.classList.toggle('is-open', !isOpen);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
  });
});

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const form = document.querySelector('#reservation-form');
const message = document.querySelector('#form-message');
const validators = {
  name: (value) => value.trim().length >= 2 ? '' : 'Please enter your name.',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address.',
  date: (value) => value && value >= dateInput.min ? '' : 'Choose today or a future date.',
  time: (value) => value ? '' : 'Please choose a time.',
  guests: (value) => value ? '' : 'Please choose the number of guests.'
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;

  Object.entries(validators).forEach(([name, validate]) => {
    const field = form.elements.namedItem(name);
    const error = document.querySelector(`#${name}-error`);
    error.textContent = validate(field.value);
    field.setAttribute('aria-invalid', String(Boolean(error.textContent)));
    if (error.textContent && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    message.textContent = 'Please correct the highlighted fields. To reserve by phone, call +1 (718) 555-0184.';
    firstInvalid.focus();
    return;
  }

  message.textContent = 'Your details look good. This demo does not send a booking request; please call +1 (718) 555-0184 to confirm your table.';
  form.reset();
  dateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
});

form.querySelectorAll('input, select').forEach((field) => {
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') {
      const validate = validators[field.name];
      const error = document.querySelector(`#${field.name}-error`);
      error.textContent = validate(field.value);
      field.setAttribute('aria-invalid', String(Boolean(error.textContent)));
    }
  });
});

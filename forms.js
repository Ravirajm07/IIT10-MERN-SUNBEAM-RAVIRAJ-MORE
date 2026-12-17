const form = document.querySelector('form');
const confirmation = document.getElementById('confirm-password');
const statusMessage = document.getElementById('status');

form.addEventListener('input', () => {
    statusMessage.textContent = '';
    if (confirmation) {
        const matches = confirmation.value === document.getElementById('password').value;
        confirmation.setCustomValidity(matches ? '' : 'Passwords must match.');
    }
});

// Classroom demo only. No credentials are sent or saved.
form.addEventListener('submit', event => {
    event.preventDefault();
    form.reset();
    statusMessage.textContent = confirmation
        ? 'Form validated. This demo does not create an account.'
        : 'Form validated. This demo does not sign you in.';
});

// ===== DOM Elements =====
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const successMsg = document.getElementById('success-message');

// ===== Dark Mode Toggle =====
const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    // Change button icon
    if (document.body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️';
    } else {
        toggleBtn.textContent = '🌙';
    }
});

// ===== Form Validation =====
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop page reload

    // Clear previous errors & success
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    successMsg.textContent = '';

    let isValid = true;

    // 1. Name validation
    const nameValue = nameInput.value.trim();
    if (nameValue === '') {
        nameError.textContent = 'Name is required.';
        isValid = false;
    }

    // 2. Email validation
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailValue === '') {
        emailError.textContent = 'Email is required.';
        isValid = false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = 'Please enter a valid email address (e.g., name@domain.com).';
        isValid = false;
    }

    // 3. Message validation
    const messageValue = messageInput.value.trim();
    if (messageValue === '') {
        messageError.textContent = 'Message cannot be empty.';
        isValid = false;
    }

    // 4. If valid, show success and clear form
    if (isValid) {
        successMsg.textContent = '✅ Your message has been sent successfully!';
        form.reset(); // Clears all fields
        // Optionally hide success after 5 seconds
        setTimeout(() => {
            successMsg.textContent = '';
        }, 5000);
    }
});
// Character sets for password generation
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// DOM Elements
const passwordLengthInput = document.getElementById('passwordLength');
const lengthSlider = document.getElementById('lengthSlider');
const lengthDisplay = document.getElementById('lengthDisplay');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const specialCheckbox = document.getElementById('special');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const generatedPasswordDisplay = document.getElementById('generatedPassword');
const messageDiv = document.getElementById('message');

let generatedPassword = '';

// Sync length input and slider
passwordLengthInput.addEventListener('input', (e) => {
    const value = parseInt(e.target.value);
    if (isValidLength(value)) {
        lengthSlider.value = value;
        updateLengthDisplay();
    } else {
        e.target.value = passwordLengthInput.value;
    }
});

lengthSlider.addEventListener('input', (e) => {
    passwordLengthInput.value = e.target.value;
    updateLengthDisplay();
});

function updateLengthDisplay() {
    lengthDisplay.textContent = passwordLengthInput.value;
}

// Generate password
generateBtn.addEventListener('click', generatePassword);

// Copy password to clipboard
copyBtn.addEventListener('click', copyToClipboard);

function generatePassword() {
    // Clear previous message
    messageDiv.textContent = '';
    messageDiv.className = 'message';

    // Validate inputs
    const passwordLength = parseInt(passwordLengthInput.value);

    if (!isValidLength(passwordLength)) {
        showMessage('Password length must be between 4 and 128 characters.', 'error');
        return;
    }

    // Get selected character sets
    let characterSet = '';

    if (uppercaseCheckbox.checked) {
        characterSet += UPPERCASE;
    }
    if (lowercaseCheckbox.checked) {
        characterSet += LOWERCASE;
    }
    if (numbersCheckbox.checked) {
        characterSet += NUMBERS;
    }
    if (specialCheckbox.checked) {
        characterSet += SPECIAL;
    }

    // Validate that at least one option is selected
    if (characterSet.length === 0) {
        showMessage('Please select at least one character type.', 'error');
        return;
    }

    // Generate the password
    generatedPassword = '';
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        generatedPassword += characterSet[randomIndex];
    }

    // Display the password
    generatedPasswordDisplay.textContent = generatedPassword;
    copyBtn.disabled = false;
    showMessage('Password generated successfully!', 'success');
}

function copyToClipboard() {
    if (!generatedPassword) {
        showMessage('No password to copy. Generate one first.', 'error');
        return;
    }

    navigator.clipboard.writeText(generatedPassword)
        .then(() => {
            showMessage('Password copied to clipboard!', 'success');
            // Reset message after 3 seconds
            setTimeout(() => {
                messageDiv.textContent = '';
                messageDiv.className = 'message';
            }, 3000);
        })
        .catch(() => {
            // Fallback for older browsers
            try {
                const textarea = document.createElement('textarea');
                textarea.value = generatedPassword;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showMessage('Password copied to clipboard!', 'success');
                setTimeout(() => {
                    messageDiv.textContent = '';
                    messageDiv.className = 'message';
                }, 3000);
            } catch (err) {
                showMessage('Failed to copy password.', 'error');
            }
        });
}

function isValidLength(length) {
    return length >= 4 && length <= 128 && !isNaN(length);
}

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
}

// Initialize
updateLengthDisplay();

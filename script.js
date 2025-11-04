/**
 * ============================================
 * PASSWORD STRENGTH CHECKER - MAIN SCRIPT
 * ============================================
 *
 * This script provides real-time password validation with humorous feedback.
 * It checks 6 criteria and provides visual feedback for each.
 *
 * Key Features:
 * - Real-time validation as user types
 * - Randomized humorous feedback messages
 * - Visual strength indicators (Weak/Moderate/Strong)
 * - Password visibility toggle
 * - Common password detection
 *
 * @author Rick Subel
 * @version 1.0.0
 */

/* ============================================
DATA STRUCTURES: FEEDBACK MESSAGES
============================================ */

/**
 * Feedback messages for password validation results
 * Each category has 'fail' and 'pass' arrays with humorous messages
 * A random message is selected from the appropriate array on each validation
 *
 * @constant {Object} feedback
 */
const feedback = {
    length: {
        fail: [
            "Come on, that's barely a hello! Give me at least 8 characters.",
            "Is that it? We need 8+ characters, not a haiku.",
            "Short and sweet won't cut it. Think 8+ characters.",
            "Length does matters! Aim for at least 8 characters.",
            "We need more characters! At least 8, please."
        ],
        pass: [
            "Nice length! Size does matter (in passwords).",
            "Perfect length! You've mastered the art of character counting.",
            "8+ characters? Check! You're off to a great start.",
            "Length requirement crushed! Well done.",
            "That's what I'm talking about! Good length."
        ]
    },
    lowercase: {
        fail: [
        "WHERE ARE THE LOWERCASE LETTERS? See, annoying isn't it?",
        "Add some lowercase letters, friend. They're the humble heroes.",
        "We need some small letters to balance things out.",
        "Lowercase letters are missing! Add some a-z action.",
        "Don't forget the little guys - add lowercase letters!"
        ],
        pass: [
        "lowercase letters detected. very chill. much approved.",
        "Lowercase letters present and accounted for!",
        "Nice use of lowercase! Your shift key is getting a break.",
        "Lowercase letters: You're speaking our language.",
        "Perfect lowercase game! Very zen."
        ]
    },
    uppercase: {
        fail: [
        "NEEDS MORE UPPERCASE! (Seriously though, add at least one.)",
        "Time to hold that shift key! Add an uppercase letter.",
        "No uppercase letters? Let's fix that ASAP!",
        "Add a capital letter. Show some authority!",
        "Uppercase letters MIA. Add at least one!"
        ],
        pass: [
        "UPPERCASE LETTERS ACTIVATED! Looking authoritative.",
        "Capital idea! Uppercase letter detected.",
        "Uppercase? CHECK! You're commanding respect.",
        "Great use of capitals! Very professional.",
        "Uppercase letter secured! Nice work."
        ]
    },
    number: {
        fail: [
        "Numbers please! Even a '1' would be #1 right now.",
        "Where are the digits? Throw in a number 0-9!",
        "Add a number. Any number. We're not picky!",
        "Numbers are your friends! Add at least one.",
        "Missing: one (1) number. Please add!"
        ],
        pass: [
        "Got numbers! You're more organized than my tax returns.",
        "Numbers detected! Your password can count.",
        "Digits acquired! Math would be proud.",
        "Number check passed! 10/10!",
        "Numerical excellence achieved!"
        ]
    },
    specialChar: {
        fail: [
        "Spice it up! Add a special character like $, @, or #.",
        "Your password needs some flair! Add $, @, or #.",
        "Special characters make passwords special. Add one!",
        "No special chars? Add some $ @ # magic!",
        "Needs more pizzazz! Throw in a $, @, or #."
        ],
        pass: [
        "Special character acquired! @#$%&* yeah!",
        "Special character detected! You're fancy now.",
        "Nice! Special characters add that extra something.",
        "$ @ # perfection! Your password is getting spicy.",
        "Special char unlocked! Password level: Expert."
        ]
    },
    commonPassword: {
        fail: [
        "Really? That password is so common, it has its own Wikipedia page.",
        "That's on the 'Most Popular Passwords' list. Try something unique!",
        "Hackers have this password on speed dial. Be more creative!",
        "That password is older than the internet. Fresh ideas please!",
        "Common password alert! Time to get creative."
        ],
        pass: [
        "Not on the 'Worst Passwords' list. You're doing great!",
        "Original! This password doesn't appear on any shame lists.",
        "Unique password detected! Hackers hate this one trick.",
        "Not a common password! Your creativity is showing.",
        "Passes the originality test! Well done."
        ]
    }
};

/**
 * Overall password strength messages
 * Displayed based on the final score (number of requirements met)
 *
 * Scoring system:
 * - Strong: 6/6 checks passed
 * - Moderate: 4-5/6 checks passed
 * - Weak: 0-3/6 checks passed
 *
 * @constant {Object} strengthMessages
 */
const strengthMessages = {
    strong: [
        "Fort Knox called. They want security tips from YOU!",
        "This password could probably guard the Crown Jewels.",
        "Hackers are crying into their keyboards right now.",
        "This password is stronger than my morning coffee.",
        "NASA wants to hire you for their cybersecurity team."
    ],
    moderate: [
        "Getting there! Just a few tweaks away from password greatness.",
        "Not bad, but your password could hit the gym a bit more.",
        "Decent effort! Let's get those last requirements sorted.",
        "You're on the right track, password padawan.",
        "Close! Your password is doing warm-up exercises."
    ],
    weak: [
        "Houston, we have a problem. Several, actually.",
        "This password needs some serious TLC.",
        "Even my grandma could guess this one (no offense, grandma).",
        "This password is weaker than gas station sushi.",
        "Let's try again. Your future self will thank you!"
    ]
};

/**
 * List of commonly used weak passwords
 * Passwords matching these (case-insensitive) will fail validation
 * Based on common password lists from security breaches
 *
 * @constant {string[]} easyPwds
 */
const easyPwds = [
    'password', 'password123', 'password1', 'pass123', 'pass',
    '12345678', '123456789', '12345', 'qwerty', 'qwerty123',
    'admin', 'admin123', 'user123', 'test123', 'letmein',
    'welcome', 'monkey', 'dragon', 'master', 'sunshine',
    'princess', 'football', 'baseball', 'abc123', '111111',
    'iloveyou', 'trustno1', 'hello123', '1234567890'
];

/* ============================================
UTILITY FUNCTIONS
============================================ */

/**
 * Selects a random message from an array of messages
 * Used to provide variety in user feedback
 *
 * @param {string[]} messageArray - Array of message strings
 * @returns {string} Randomly selected message
 *
 * @example
 * getRandomMessage(['Hello', 'Hi', 'Hey']) // Returns one of the three randomly
 */
function getRandomMessage(messageArray) {
    return messageArray[Math.floor(Math.random() * messageArray.length)];
}

/* ============================================
FORM MANAGEMENT FUNCTIONS
============================================ */

/**
 * Resets the password form to its initial state
 * Called when user clicks "Start Over" button or when input is cleared
 *
 * Performs the following actions:
 * 1. Hides error alert and validation results
 * 2. Removes all check/warning icons from requirements
 * 3. Removes success/danger styling from requirement containers
 * 4. Resets requirement text to default messages
 * 5. Hides all strength badges
 * 6. Resets password field to hidden mode
 *
 * @function resetForm
 * @returns {void}
 */
function resetForm() {
    // Hide alerts and results sections
    document.getElementById('invalid-pwd-alert').style.display = 'none';
    document.getElementById('pwd-validation-results').style.display = 'none';

    // Define all check icon element IDs (right side of each requirement)
    const checks = [
        'length-check', 'lowercase-check', 'uppercase-check',
        'number-check', 'special-char-check', 'no-easy-pwd-check'
    ];

    // Define all requirement container IDs (the list items)
    const containers = [
        'length-check-container', 'lowercase-check-container', 'uppercase-check-container',
        'number-check-container', 'special-char-check-container', 'no-easy-pwd-container'
    ];

    // Remove all icon classes (check marks and warning icons)
    checks.forEach(checkId => {
        const element = document.getElementById(checkId);
        element.classList.remove('fa-solid', 'fa-check', 'fa-triangle-exclamation');
    });

    // Remove success/danger background colors from containers
    containers.forEach(containerId => {
        const element = document.getElementById(containerId);
        element.classList.remove('list-group-item-success', 'list-group-item-danger');
    });

    // Reset all requirement text to default (non-humorous) messages
    document.getElementById('length-text').textContent = 'At least 8 characters';
    document.getElementById('lowercase-text').textContent = 'At least one lowercase letter';
    document.getElementById('uppercase-text').textContent = 'At least one uppercase letter';
    document.getElementById('number-text').textContent = 'At least one number';
    document.getElementById('special-char-text').textContent = 'At least one special character';
    document.getElementById('no-easy-pwd-text').textContent = 'Not a common password';

    // Hide all strength level badges
    document.getElementById('strong-pwd').style.display = 'none';
    document.getElementById('moderate-pwd').style.display = 'none';
    document.getElementById('weak-pwd').style.display = 'none';

    // Reset password visibility to hidden if it was shown
    const passwordInput = document.getElementById('login-pwd');
    const toggleIcon = document.getElementById('toggle-icon');
    if (passwordInput && passwordInput.type === 'text') {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

/* ============================================
VALIDATION FUNCTIONS
============================================ */

/**
 * Main password validation function
 * Validates password against 6 security criteria and provides visual feedback
 *
 * Validation Criteria:
 * 1. Length: At least 8 characters
 * 2. Lowercase: Contains at least one lowercase letter (a-z)
 * 3. Uppercase: Contains at least one uppercase letter (A-Z)
 * 4. Number: Contains at least one digit (0-9)
 * 5. Special Character: Contains at least one of: $, @, #
 * 6. Not Common: Not in the list of commonly used weak passwords
 *
 * Scoring System:
 * - Each passed check adds 1 point to the score (max 6 points)
 * - Strong: 6/6 points (all checks passed)
 * - Moderate: 4-5/6 points
 * - Weak: 0-3/6 points
 *
 * Visual Feedback:
 * - Green background/checkmark: Requirement passed
 * - Red background/warning: Requirement failed
 * - Humorous randomized feedback messages
 *
 * @function validatePassword
 * @returns {void}
 */
function validatePassword() {
    // Reset form to clear previous validation results
    resetForm();

    // Get the password value from the input field
    let pwd = document.getElementById("login-pwd").value;

    // Early return: Show error alert if password field is empty
    if (!pwd) {
        document.getElementById('invalid-pwd-alert').style.display = 'block';
        return;
    }

    // Show the validation results section
    document.getElementById('pwd-validation-results').style.display = 'block';

    // Initialize scoring variables
    let score = 0;              // Tracks total requirements passed
    let checksPassed = 0;       // Same as score (could be consolidated)
    const totalChecks = 6;      // Total number of requirements

    /* ----------------------------------------
       CHECK #1: Minimum Length (8+ characters)
       ---------------------------------------- */
    const lengthCheck = pwd.length >= 8;
    if (lengthCheck) {
        // Add success styling: green checkmark icon
        document.getElementById('length-check').classList.add('fa-solid', 'fa-check');
        document.getElementById('length-check-container').classList.add('list-group-item-success');
        document.getElementById('length-text').textContent = getRandomMessage(feedback.length.pass);
        checksPassed++;
        score++;
    } else {
        // Add failure styling: red warning icon
        document.getElementById('length-check').classList.add('fa-solid', 'fa-triangle-exclamation');
        document.getElementById('length-check-container').classList.add('list-group-item-danger');
        document.getElementById('length-text').textContent = getRandomMessage(feedback.length.fail);
    }

    /* ----------------------------------------
    CHARACTER ANALYSIS
    Iterate through password to find character types
    Uses ASCII range checking for efficiency:
    - Lowercase: 'a' (97) to 'z' (122)
    - Uppercase: 'A' (65) to 'Z' (90)
    - Numbers: '0' (48) to '9' (57)
    - Special: $, @, # only (could be expanded)
    ---------------------------------------- */
    let hasLowercaseChar = false;
    let hasUppercaseChar = false;
    let hasNumber = false;
    let hasSpecialChar = false;

    // Single pass through all characters
    for (let i = 0; i < pwd.length; i++) {
        let char = pwd[i];

        // Check for lowercase letter (a-z)
        if (char >= 'a' && char <= 'z') {
            hasLowercaseChar = true;
        }

        // Check for uppercase letter (A-Z)
        if (char >= 'A' && char <= 'Z') {
            hasUppercaseChar = true;
        }

        // Check for digit (0-9)
        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }

        // Check for special characters (limited set)
        if (char === '$' || char === '@' || char === '#') {
            hasSpecialChar = true;
        }
    }

    /* ----------------------------------------
       CHECK #2: Contains Lowercase Letter
       ---------------------------------------- */
    if (hasLowercaseChar) {
        document.getElementById('lowercase-check').classList.add('fa-solid', 'fa-check');
        document.getElementById('lowercase-check-container').classList.add('list-group-item-success');
        document.getElementById('lowercase-text').textContent = getRandomMessage(feedback.lowercase.pass);
        checksPassed++;
        score++;
    } else {
        document.getElementById('lowercase-check').classList.add('fa-solid', 'fa-triangle-exclamation');
        document.getElementById('lowercase-check-container').classList.add('list-group-item-danger');
        document.getElementById('lowercase-text').textContent = getRandomMessage(feedback.lowercase.fail);
    }

    /* ----------------------------------------
       CHECK #3: Contains Uppercase Letter
       ---------------------------------------- */
    if (hasUppercaseChar) {
        document.getElementById('uppercase-check').classList.add('fa-solid', 'fa-check');
        document.getElementById('uppercase-check-container').classList.add('list-group-item-success');
        document.getElementById('uppercase-text').textContent = getRandomMessage(feedback.uppercase.pass);
        checksPassed++;
        score++;
    } else {
        document.getElementById('uppercase-check').classList.add('fa-solid', 'fa-triangle-exclamation');
        document.getElementById('uppercase-check-container').classList.add('list-group-item-danger');
        document.getElementById('uppercase-text').textContent = getRandomMessage(feedback.uppercase.fail);
    }

    /* ----------------------------------------
    CHECK #4: Contains Number
    ---------------------------------------- */
    if (hasNumber) {
        document.getElementById('number-check').classList.add('fa-solid', 'fa-check');
        document.getElementById('number-check-container').classList.add('list-group-item-success');
        document.getElementById('number-text').textContent = getRandomMessage(feedback.number.pass);
        checksPassed++;
        score++;
    } else {
        document.getElementById('number-check').classList.add('fa-solid', 'fa-triangle-exclamation');
        document.getElementById('number-check-container').classList.add('list-group-item-danger');
        document.getElementById('number-text').textContent = getRandomMessage(feedback.number.fail);
    }

    /* ----------------------------------------
    CHECK #5: Contains Special Character
    Only checks for $, @, # (could be expanded)
    ---------------------------------------- */
    if (hasSpecialChar) {
        document.getElementById('special-char-check').classList.add('fa-solid', 'fa-check');
        document.getElementById('special-char-check-container').classList.add('list-group-item-success');
        document.getElementById('special-char-text').textContent = getRandomMessage(feedback.specialChar.pass);
        checksPassed++;
        score++;
    } else {
        document.getElementById('special-char-check').classList.add('fa-solid', 'fa-triangle-exclamation');
        document.getElementById('special-char-check-container').classList.add('list-group-item-danger');
        document.getElementById('special-char-text').textContent = getRandomMessage(feedback.specialChar.fail);
    }

    /* ----------------------------------------
    CHECK #6: Not a Common Password
    Converts password to lowercase before checking
    to catch common passwords regardless of case
    ---------------------------------------- */
    const isCommonPassword = easyPwds.includes(pwd.toLowerCase());
    if (!isCommonPassword) {
        document.getElementById('no-easy-pwd-check').classList.add('fa-solid', 'fa-check');
        document.getElementById('no-easy-pwd-container').classList.add('list-group-item-success');
        document.getElementById('no-easy-pwd-text').textContent = getRandomMessage(feedback.commonPassword.pass);
        checksPassed++;
        score++;
    } else {
        document.getElementById('no-easy-pwd-check').classList.add('fa-solid', 'fa-triangle-exclamation');
        document.getElementById('no-easy-pwd-container').classList.add('list-group-item-danger');
        document.getElementById('no-easy-pwd-text').textContent = getRandomMessage(feedback.commonPassword.fail);
    }

    /* ----------------------------------------
    DISPLAY OVERALL STRENGTH BADGE
    Based on final score, show one of three badges:
    - Strong (green): All 6 checks passed
    - Moderate (yellow): 4-5 checks passed
    - Weak (red): 0-3 checks passed
    ---------------------------------------- */
    const strongBadge = document.getElementById('strong-pwd');
    const moderateBadge = document.getElementById('moderate-pwd');
    const weakBadge = document.getElementById('weak-pwd');

    if (score === totalChecks) {
        // Perfect score: Display strong badge with random success message
        strongBadge.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${getRandomMessage(strengthMessages.strong)}`;
        strongBadge.style.display = 'block';
    } else if (score >= 4) {
        // Good score: Display moderate badge with encouragement
        moderateBadge.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${getRandomMessage(strengthMessages.moderate)}`;
        moderateBadge.style.display = 'block';
    } else {
        // Low score: Display weak badge with constructive feedback
        weakBadge.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> ${getRandomMessage(strengthMessages.weak)}`;
        weakBadge.style.display = 'block';
    }
}

/* ============================================
UI INTERACTION FUNCTIONS
============================================ */

/**
 * Toggles password visibility between hidden (•••) and visible text
 * Also updates the eye icon to reflect current state
 *
 * States:
 * - Hidden: type="password", eye icon (fa-eye)
 * - Visible: type="text", eye-slash icon (fa-eye-slash)
 *
 * @function togglePasswordVisibility
 * @returns {void}
 */
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('login-pwd');
    const toggleIcon = document.getElementById('toggle-icon');

    if (passwordInput.type === 'password') {
        // Show password as plain text
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        // Hide password with bullets
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

/* ============================================
EVENT LISTENERS & INITIALIZATION
============================================ */

/**
 * Initialize event listeners when DOM is fully loaded
 * Sets up real-time validation as user types
 *
 * Event: 'input' on password field
 * - If password has content: Run validation
 * - If password is empty: Reset form to clean state
 *
 * This provides instant feedback as the user types,
 * making it easier to create a strong password
 */
document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('login-pwd');

    if (passwordInput) {
        // Listen for any changes to the password input
        passwordInput.addEventListener('input', function() {
            if (this.value.length > 0) {
                // User has typed something - validate it
                validatePassword();
            } else {
                // Field is empty - clear all feedback
                resetForm();
            }
        });
    }
});
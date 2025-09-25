# Registration Form

A modern, responsive, and secure registration form with client-side validation.

## Features

- **Real-time Validation**: Instant feedback for all form fields
- **Password Strength Meter**: Visual password strength indicator
- **Security Features**: CSRF protection, honeypot field, input sanitization
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: ARIA labels and keyboard navigation support
- **Character Counter**: Address field with 250-character limit

## Author: [Zihad](https://github.com/zihadcse23)

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript
- Font Awesome Icons

## Form Fields

1. **Personal Information**
   - First Name (required)
   - Surname (optional)
   - Gender (required)
   - Date of Birth (required)

2. **Contact Information**
   - Email Address (required)
   - Phone Number (required, Bangladesh format)
   - Full Address (required, max 250 characters)

3. **Security**
   - Password (with strength requirements)
   - Confirm Password

## Validation Features

- First name: Letters only, 2-50 characters
- Email: Valid email format
- Phone: Bangladesh format (+8801XXXXXXXXX or 01XXXXXXXXX)
- Address: Maximum 250 characters with real-time counter
- Password: 8+ characters, uppercase, lowercase, number, special character

## Security Measures

- CSRF token generation
- Honeypot field for bot detection
- Input sanitization
- Rate limiting (2-second submission delay)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/zihadcse23/registration-form-with-javascript.git

2. Open index.html in your web browser

## File Structure

registration-form/
│
├── index.html          # Main HTML file
├── README.md           # Project documentation
├── style.css           # Stylesheet
└── script.js           # JavaScript functionality

## Browser Compatibility
-Chrome (latest)
-Firefox (latest)
-Safari (latest)
-Edge (latest)
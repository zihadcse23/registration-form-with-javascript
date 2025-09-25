// Security enhancements
document.addEventListener('DOMContentLoaded', function() {
  // Generate and set CSRF token
  const csrfToken = generateCSRFToken();
  document.getElementById('csrfToken').value = csrfToken;
  
  // Set form submission timestamp
  const submissionTime = Date.now();
  localStorage.setItem('formSubmissionTime', submissionTime);
  
  // Initialize real-time validation
  initializeRealTimeValidation();
});

// Generate a simple CSRF token
function generateCSRFToken() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Form elements
const form = document.getElementById("myForm");
const firstName = document.getElementById("firstName");
const surname = document.getElementById("surname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const dob = document.getElementById("dob");
const address = document.getElementById("address");
const addressCounter = document.getElementById("addressCounter");
const honeypot = document.getElementById("honeypot");

// Error and success elements
const firstNameError = document.getElementById("firstNameError");
const firstNameSuccess = document.getElementById("firstNameSuccess");
const surnameError = document.getElementById("surnameError");
const surnameSuccess = document.getElementById("surnameSuccess");
const genderError = document.getElementById("genderError");
const genderSuccess = document.getElementById("genderSuccess");
const dobError = document.getElementById("dobError");
const dobSuccess = document.getElementById("dobSuccess");
const emailError = document.getElementById("emailError");
const emailSuccess = document.getElementById("emailSuccess");
const phoneError = document.getElementById("phoneError");
const phoneSuccess = document.getElementById("phoneSuccess");
const addressError = document.getElementById("addressError");
const addressSuccess = document.getElementById("addressSuccess");
const passwordError = document.getElementById("passwordError");
const passwordSuccess = document.getElementById("passwordSuccess");
const confirmError = document.getElementById("confirmError");
const confirmSuccess = document.getElementById("confirmSuccess");
const successMessage = document.getElementById("successMessage");

// Password strength elements
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const strengthContainer = document.getElementById("strengthContainer");

// Password checklist elements
const lengthIcon = document.getElementById("lengthIcon");
const lowercaseIcon = document.getElementById("lowercaseIcon");
const uppercaseIcon = document.getElementById("uppercaseIcon");
const numberIcon = document.getElementById("numberIcon");
const specialIcon = document.getElementById("specialIcon");

// Password requirements elements
const passwordRequirements = document.getElementById("passwordRequirements");
const passwordChecklist = document.getElementById("passwordChecklist");

// Submit button elements
const submitBtn = document.getElementById("submitBtn");
const submitSpinner = document.getElementById("submitSpinner");
const submitText = document.getElementById("submitText");

// Show/Hide Password Toggle with Font Awesome Icons
const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const passwordEyeIcon = document.getElementById("passwordEyeIcon");
const confirmPasswordEyeIcon = document.getElementById("confirmPasswordEyeIcon");

togglePassword.addEventListener("click", function() {
  const type = password.getAttribute("type") === "password" ? "text" : "password";
  password.setAttribute("type", type);
  
  // Change the icon based on password visibility
  if (type === "text") {
    passwordEyeIcon.className = "fas fa-eye-slash";
    this.setAttribute("aria-label", "Hide password");
  } else {
    passwordEyeIcon.className = "fas fa-eye";
    this.setAttribute("aria-label", "Show password");
  }
});

toggleConfirmPassword.addEventListener("click", function() {
  const type = confirmPassword.getAttribute("type") === "password" ? "text" : "password";
  confirmPassword.setAttribute("type", type);
  
  // Change the icon based on password visibility
  if (type === "text") {
    confirmPasswordEyeIcon.className = "fas fa-eye-slash";
    this.setAttribute("aria-label", "Hide password");
  } else {
    confirmPasswordEyeIcon.className = "fas fa-eye";
    this.setAttribute("aria-label", "Show password");
  }
});

// Real-time validation initialization
function initializeRealTimeValidation() {
  // First name validation - letters only
  firstName.addEventListener('input', function() {
    // Remove any non-letter characters in real-time
    this.value = this.value.replace(/[^A-Za-z\s]/g, '');
    validateFirstName();
    updateSubmitButton();
  });
  
  firstName.addEventListener('blur', function() {
    validateFirstName();
  });
  
  // Surname validation - letters only (optional)
  surname.addEventListener('input', function() {
    // Remove any non-letter characters in real-time
    this.value = this.value.replace(/[^A-Za-z\s]/g, '');
    validateSurname();
  });
  
  surname.addEventListener('blur', function() {
    validateSurname();
  });
  
  // Gender validation
  const genderInputs = document.querySelectorAll('input[name="gender"]');
  genderInputs.forEach(input => {
    input.addEventListener('change', function() {
      validateGender();
      updateSubmitButton();
    });
  });
  
  // Date of birth validation
  dob.addEventListener('input', function() {
    validateDOB();
    updateSubmitButton();
  });
  
  dob.addEventListener('blur', function() {
    validateDOB();
  });
  
  // Email validation
  email.addEventListener('input', function() {
    validateEmail();
    updateSubmitButton();
  });
  
  email.addEventListener('blur', function() {
    validateEmail();
  });
  
  // Phone validation
  phone.addEventListener('input', function() {
    validatePhone();
    updateSubmitButton();
  });
  
  phone.addEventListener('blur', function() {
    validatePhone();
  });
  
  // Address validation
  address.addEventListener('input', function() {
    updateAddressCounter();
    validateAddress();
    updateSubmitButton();
  });
  
  address.addEventListener('blur', function() {
    validateAddress();
  });
  
  // Password validation
  password.addEventListener('input', function() {
    validatePassword();
    updatePasswordStrength();
    updatePasswordChecklist();
    updateSubmitButton();
  });
  
  // Show password requirements when password field is focused
  password.addEventListener('focus', function() {
    passwordRequirements.style.display = "block";
    passwordChecklist.style.display = "block";
  });
  
  // Hide password requirements when password field loses focus (if empty)
  password.addEventListener('blur', function() {
    if (this.value === '') {
      passwordRequirements.style.display = "none";
      passwordChecklist.style.display = "none";
    }
  });
  
  // Confirm password validation
  confirmPassword.addEventListener('input', function() {
    validateConfirmPassword();
    updateSubmitButton();
  });
}

// Update address character counter
function updateAddressCounter() {
  const value = address.value;
  const length = value.length;
  const maxLength = 250;
  
  addressCounter.textContent = `${length}/${maxLength} characters`;
  
  // Change color based on length
  if (length > maxLength * 0.9) {
    addressCounter.className = "char-counter error";
  } else if (length > maxLength * 0.8) {
    addressCounter.className = "char-counter warning";
  } else {
    addressCounter.className = "char-counter";
  }
}

// Update password requirements checklist
function updatePasswordChecklist() {
  const value = password.value;
  
  // Show/hide checklist based on whether password field has content
  if (value.length > 0) {
    passwordRequirements.style.display = "block";
    passwordChecklist.style.display = "block";
  } else {
    passwordRequirements.style.display = "none";
    passwordChecklist.style.display = "none";
  }
  
  // Length check
  if (value.length >= 8) {
    lengthIcon.className = "fas fa-check checklist-valid";
    document.getElementById('lengthCheck').style.color = "var(--success)";
  } else {
    lengthIcon.className = "fas fa-times checklist-invalid";
    document.getElementById('lengthCheck').style.color = "";
  }
  
  // Lowercase check
  if (value.match(/[a-z]/)) {
    lowercaseIcon.className = "fas fa-check checklist-valid";
    document.getElementById('lowercaseCheck').style.color = "var(--success)";
  } else {
    lowercaseIcon.className = "fas fa-times checklist-invalid";
    document.getElementById('lowercaseCheck').style.color = "";
  }
  
  // Uppercase check
  if (value.match(/[A-Z]/)) {
    uppercaseIcon.className = "fas fa-check checklist-valid";
    document.getElementById('uppercaseCheck').style.color = "var(--success)";
  } else {
    uppercaseIcon.className = "fas fa-times checklist-invalid";
    document.getElementById('uppercaseCheck').style.color = "";
  }
  
  // Number check
  if (value.match(/[0-9]/)) {
    numberIcon.className = "fas fa-check checklist-valid";
    document.getElementById('numberCheck').style.color = "var(--success)";
  } else {
    numberIcon.className = "fas fa-times checklist-invalid";
    document.getElementById('numberCheck').style.color = "";
  }
  
  // Special character check
  if (value.match(/[^a-zA-Z0-9]/)) {
    specialIcon.className = "fas fa-check checklist-valid";
    document.getElementById('specialCheck').style.color = "var(--success)";
  } else {
    specialIcon.className = "fas fa-times checklist-invalid";
    document.getElementById('specialCheck').style.color = "";
  }
}

// Validation functions
function validateFirstName() {
  const value = firstName.value.trim();
  const lettersOnly = /^[A-Za-z\s]+$/;
  
  if (value === '') {
    showError(firstNameError, firstNameSuccess, firstName);
    return false;
  } else if (value.length < 2 || value.length > 50) {
    showError(firstNameError, firstNameSuccess, firstName);
    firstNameError.textContent = 'First name must be 2-50 characters.';
    return false;
  } else if (!lettersOnly.test(value)) {
    showError(firstNameError, firstNameSuccess, firstName);
    firstNameError.textContent = 'First name can only contain letters and spaces.';
    return false;
  } else {
    showSuccess(firstNameError, firstNameSuccess, firstName);
    return true;
  }
}

function validateSurname() {
  const value = surname.value.trim();
  const lettersOnly = /^[A-Za-z\s]*$/; // Allow empty string for optional field
  
  // Surname is optional, but if provided, validate format and length
  if (value !== '' && !lettersOnly.test(value)) {
    showError(surnameError, surnameSuccess, surname);
    return false;
  } else if (value !== '' && (value.length < 1 || value.length > 50)) {
    showError(surnameError, surnameSuccess, surname);
    surnameError.textContent = 'Surname must be 1-50 characters.';
    return false;
  } else {
    showSuccess(surnameError, surnameSuccess, surname);
    return true;
  }
}

function validateGender() {
  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    showError(genderError, genderSuccess, null);
    return false;
  } else {
    showSuccess(genderError, genderSuccess, null);
    return true;
  }
}

function validateDOB() {
  const value = dob.value;
  if (value === '') {
    showError(dobError, dobSuccess, dob);
    return false;
  } else {
    const birthDate = new Date(value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    
    if (age < 13 || age > 120) {
      showError(dobError, dobSuccess, dob);
      dobError.textContent = 'Please enter a valid date of birth (age 13-120).';
      return false;
    } else {
      showSuccess(dobError, dobSuccess, dob);
      return true;
    }
  }
}

function validateEmail() {
  const value = email.value.trim();
  const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  
  if (value === '') {
    showError(emailError, emailSuccess, email);
    return false;
  } else if (!emailPattern.test(value)) {
    showError(emailError, emailSuccess, email);
    return false;
  } else {
    showSuccess(emailError, emailSuccess, email);
    return true;
  }
}

function validatePhone() {
  const value = phone.value.trim();
  const phonePattern = /^(?:\+8801[0-9]{9}|01[0-9]{9})$/;
  
  if (value === '') {
    showError(phoneError, phoneSuccess, phone);
    return false;
  } else if (!phonePattern.test(value)) {
    showError(phoneError, phoneSuccess, phone);
    return false;
  } else {
    showSuccess(phoneError, phoneSuccess, phone);
    return true;
  }
}

function validateAddress() {
  const value = address.value.trim();
  
  if (value === '') {
    showError(addressError, addressSuccess, address);
    return false;
  } else if (value.length > 250) {
    showError(addressError, addressSuccess, address);
    addressError.textContent = 'Address must be 250 characters or less.';
    return false;
  } else {
    showSuccess(addressError, addressSuccess, address);
    return true;
  }
}

function validatePassword() {
  const value = password.value;
  let isValid = true;
  
  if (value.length < 8) {
    isValid = false;
  }
  if (!value.match(/[a-z]/)) {
    isValid = false;
  }
  if (!value.match(/[A-Z]/)) {
    isValid = false;
  }
  if (!value.match(/[0-9]/)) {
    isValid = false;
  }
  if (!value.match(/[^a-zA-Z0-9]/)) {
    isValid = false;
  }
  
  if (!isValid) {
    showError(passwordError, passwordSuccess, password);
  } else {
    showSuccess(passwordError, passwordSuccess, password);
  }
  
  return isValid;
}

function validateConfirmPassword() {
  const passwordValue = password.value;
  const confirmValue = confirmPassword.value;
  
  if (confirmValue === '') {
    showError(confirmError, confirmSuccess, confirmPassword);
    return false;
  } else if (passwordValue !== confirmValue) {
    showError(confirmError, confirmSuccess, confirmPassword);
    return false;
  } else {
    showSuccess(confirmError, confirmSuccess, confirmPassword);
    return true;
  }
}

// Helper functions for showing errors/success
function showError(errorElement, successElement, inputElement) {
  if (errorElement) errorElement.style.display = "block";
  if (successElement) successElement.style.display = "none";
  if (inputElement) {
    inputElement.classList.remove('valid-field');
    inputElement.classList.add('error-field');
  }
}

function showSuccess(errorElement, successElement, inputElement) {
  if (errorElement) errorElement.style.display = "none";
  if (successElement) successElement.style.display = "block";
  if (inputElement) {
    inputElement.classList.remove('error-field');
    inputElement.classList.add('valid-field');
  }
}

// Enhanced password strength checker
function updatePasswordStrength() {
  const val = password.value;
  if(val.length === 0){
    strengthContainer.style.display = "none";
    strengthText.style.display = "none";
    return;
  }
  strengthContainer.style.display = "block";
  strengthText.style.display = "block";

  let strength = 0;
  
  // Length check
  if (val.length >= 8) {
    strength++;
  }
  
  // Lowercase and uppercase check
  if (val.match(/[a-z]/) && val.match(/[A-Z]/)) {
    strength++;
  }
  
  // Number check
  if (val.match(/[0-9]/)) {
    strength++;
  }
  
  // Special character check
  if (val.match(/[^a-zA-Z0-9]/)) {
    strength++;
  }
  
  // Update strength indicator
  switch(strength){
    case 0:
    case 1:
      strengthBar.style.width = "25%";
      strengthBar.style.background = "#e74c3c";
      strengthText.textContent = "Weak";
      strengthText.style.color = "#e74c3c";
      break;
    case 2:
      strengthBar.style.width = "50%";
      strengthBar.style.background = "#f39c12";
      strengthText.textContent = "Medium";
      strengthText.style.color = "#f39c12";
      break;
    case 3:
      strengthBar.style.width = "75%";
      strengthBar.style.background = "#3498db";
      strengthText.textContent = "Strong";
      strengthText.style.color = "#3498db";
      break;
    case 4:
      strengthBar.style.width = "100%";
      strengthBar.style.background = "#2ecc71";
      strengthText.textContent = "Very Strong";
      strengthText.style.color = "#2ecc71";
      break;
  }
}

// Update submit button state based on form validity
function updateSubmitButton() {
  const isFormValid = 
    validateFirstName() && 
    validateGender() && 
    validateDOB() && 
    validateEmail() && 
    validatePhone() && 
    validateAddress() && 
    validatePassword() && 
    validateConfirmPassword();
  
  submitBtn.disabled = !isFormValid;
}

// Input sanitization function
function sanitizeInput(input) {
  // Remove potentially harmful characters
  return input.replace(/[<>"'`]/g, '');
}

// Enhanced form validation with security checks
form.addEventListener("submit", function(e){
  e.preventDefault();
  
  // Check for rapid form submission (basic rate limiting)
  const lastSubmission = localStorage.getItem('formSubmissionTime');
  const currentTime = Date.now();
  
  if (lastSubmission && (currentTime - lastSubmission) < 2000) {
    alert('Please wait a moment before submitting again.');
    return;
  }
  
  // Honeypot check - if filled, likely a bot
  if (honeypot.value !== '') {
    console.log('Bot detected via honeypot');
    // Don't alert the bot, just silently fail
    successMessage.style.display = "none";
    return;
  }
  
  // Validate all fields one final time
  const isFormValid = 
    validateFirstName() && 
    validateGender() && 
    validateDOB() && 
    validateEmail() && 
    validatePhone() && 
    validateAddress() && 
    validatePassword() && 
    validateConfirmPassword();
  
  if (!isFormValid) {
    // If form is invalid, focus on first error
    const firstErrorField = document.querySelector('.error-field');
    if (firstErrorField) {
      firstErrorField.focus();
    }
    return;
  }
  
  // Show loading state
  submitSpinner.style.display = "inline-block";
  submitText.textContent = "Processing...";
  submitBtn.disabled = true;
  
  // Sanitize inputs
  firstName.value = sanitizeInput(firstName.value);
  if (surname.value) surname.value = sanitizeInput(surname.value);
  email.value = sanitizeInput(email.value);
  phone.value = sanitizeInput(phone.value);
  address.value = sanitizeInput(address.value);
  
  // Simulate server processing delay
  setTimeout(function() {
    // Hide loading state
    submitSpinner.style.display = "none";
    submitText.textContent = "Submit";
    submitBtn.disabled = false;
    
    successMessage.style.display="block";
    
    // In a real application, you would send the data to a server here
    // For demonstration, we'll just log the form data
    const formData = new FormData(form);
    const formObject = {};
    formData.forEach((value, key) => {
      // Don't log password values
      if (key !== 'password' && key !== 'confirmPassword') {
        formObject[key] = value;
      }
    });
    console.log('Form submission data:', formObject);
    
    // Update submission time
    localStorage.setItem('formSubmissionTime', Date.now());
    
    // Reset form after successful submission
    setTimeout(() => {
      form.reset();
      strengthBar.style.width="0%";
      strengthText.textContent="";
      strengthContainer.style.display="none";
      updateAddressCounter();
      
      // Hide password requirements
      passwordRequirements.style.display = "none";
      passwordChecklist.style.display = "none";
      
      // Reset all validation states
      document.querySelectorAll('.error').forEach(el => el.style.display = 'none');
      document.querySelectorAll('.success-indicator').forEach(el => el.style.display = 'none');
      document.querySelectorAll('input').forEach(input => {
        input.classList.remove('error-field', 'valid-field');
      });
      address.classList.remove('error-field', 'valid-field');
      
      // Reset password toggle icons
      passwordEyeIcon.className = "fas fa-eye";
      confirmPasswordEyeIcon.className = "fas fa-eye";
      
      // Reset password checklist
      updatePasswordChecklist();
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        successMessage.style.display = "none";
      }, 3000);
    }, 1000);
  }, 1000); // Simulated server delay
});

// Clear button
document.getElementById("clearBtn").addEventListener("click", function(){
  form.reset();
  document.querySelectorAll('.error').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.success-indicator').forEach(el => el.style.display = 'none');
  document.querySelectorAll('input').forEach(input => {
    input.classList.remove('error-field', 'valid-field');
  });
  address.classList.remove('error-field', 'valid-field');
  
  strengthBar.style.width="0%";
  strengthText.textContent="";
  strengthContainer.style.display="none";
  updateAddressCounter();
  
  // Hide password requirements
  passwordRequirements.style.display = "none";
  passwordChecklist.style.display = "none";
  
  // Reset password toggle icons
  passwordEyeIcon.className = "fas fa-eye";
  confirmPasswordEyeIcon.className = "fas fa-eye";
  
  // Reset password checklist
  updatePasswordChecklist();
  
  // Update submit button state
  updateSubmitButton();
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
  window.history.replaceState(null, null, window.location.href);
}
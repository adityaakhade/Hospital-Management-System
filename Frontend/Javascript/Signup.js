// Signup.js - JavaScript for Signup Page

// Function to select role and redirect
function selectRole(role) {
    localStorage.setItem('selectedRole', role);
    window.location.href = 'Loginpage.html';
}


// Password toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get selected role from localStorage
    const selectedRole = localStorage.getItem('selectedRole') || 'patient';
    document.getElementById('selectedRole').value = selectedRole;

    // Display role in heading and badge
    const roleBadge = document.getElementById('roleBadge');
    roleBadge.textContent = selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);
    roleBadge.classList.add(`badge-${selectedRole}`);

    // Toggle password visibility for password field
    const togglePassword = document.getElementById('togglePassword');
    const passwordField = document.getElementById('password');

    togglePassword.addEventListener('click', function() {
        const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordField.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });

    // Toggle password visibility for confirm password field
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const confirmPasswordField = document.getElementById('confirmPassword');

    toggleConfirmPassword.addEventListener('click', function() {
        const type = confirmPasswordField.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordField.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });

    // Form validation
    const signupForm = document.getElementById('signupForm');

    signupForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent form submission for validation

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validation checks
        if (!fullName) {
            alert('Please enter your full name.');
            return;
        }

        if (!email || !isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (!phone || !isValidPhone(phone)) {
            alert('Please enter a valid phone number.');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long.');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        // Redirect based on role
        const role = selectedRole;
        let redirectPage = '';
        switch(role) {
            case 'admin':
                redirectPage = 'admin-dashboard.html';
                break;
            case 'doctor':
                redirectPage = 'doctor-dashboard.html';
                break;
            case 'patient':
                redirectPage = 'patient-dashboard.html';
                break;
            case 'medical':
                redirectPage = 'medical-dashboard.html';
                break;
            case 'billing':
                redirectPage = 'billing-dashboard.html';
                break;
            default:
                redirectPage = 'patient-dashboard.html';
        }
        window.location.href = redirectPage;
    });

    // Helper functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }
});



// Toggle menu functionality



// for making the hamburger cross 
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.querySelector('.hamburger');
    sidebar.classList.toggle('active');
    hamburger.classList.toggle('active');
}

function callHospital() {
  const phoneNumber = "+917719840410";

  alert("Calling Abhaya Hospital ");

  // Small delay so alert closes first
  setTimeout(() => {
    window.location.href = "tel:" + phoneNumber;
  }, 300);
}
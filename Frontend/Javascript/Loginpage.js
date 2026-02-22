// Function to select role and redirect========================================================
function selectRole(role) {
    localStorage.setItem('selectedRole', role);
    window.location.href = 'Loginpage.html';
}

// Toggle hamburger menu and sidebar====================================================================================
// for making the hamburger cross 

function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.querySelector('.hamburger');
    sidebar.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Close sidebar when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    // Get selected role from localStorage
    const selectedRole = localStorage.getItem('selectedRole') || 'patient';
    document.getElementById('selectedRole').value = selectedRole;

    // Display role in heading and badge
    const roleBadge = document.getElementById('roleBadge');
    roleBadge.textContent = selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);
    roleBadge.classList.add(`badge-${selectedRole}`);

    const sidebarLinks = document.querySelectorAll('.sidebar a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function() {
            const sidebar = document.getElementById('sidebar');
            const hamburger = document.querySelector('.hamburger');
            sidebar.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Add scrollbar drag effect
    const scrollbar = document.querySelector('.scrollbar');
    let isGrabbed = false;
    
    scrollbar.addEventListener('mousedown', function() {
        isGrabbed = true;
        scrollbar.style.backgroundColor = '#555';
        scrollbar.style.transform = 'scaleX(1.2) scaleY(1.15)';
    });
    
    document.addEventListener('mouseup', function() {
        isGrabbed = false;
        scrollbar.style.backgroundColor = '#777';
        scrollbar.style.transform = 'scaleX(1.1)';
    });

    // Password visibility toggle
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });

    // Form validation and redirect
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        if (!username) {
            alert('Please enter your username.');
            return;
        }

        if (!password) {
            alert('Please enter your password.');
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
});

function callHospital() {
  const phoneNumber = "+91-7719840410";

  alert("Calling Abhaya Hospital ");

  // Small delay so alert closes first
  setTimeout(() => {
    window.location.href = "tel:" + phoneNumber;
  }, 300);
}

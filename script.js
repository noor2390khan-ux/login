document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');

    // Instagram-style Show/Hide Password
    if (passwordInput && togglePassword) {
        passwordInput.addEventListener('input', () => {
            if (passwordInput.value.length > 0) {
                togglePassword.style.display = 'block';
            } else {
                togglePassword.style.display = 'none';
            }
        });

        togglePassword.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            togglePassword.textContent = isPassword ? 'Hide' : 'Show';
        });
    }

    // Login Form Handling
    if (loginForm) {
        const loginBtn = document.getElementById('loginBtn');
        const btnText = loginBtn.querySelector('span');
        const spinner = loginBtn.querySelector('.spinner-border');

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginBtn.disabled = true;
            btnText.textContent = '';
            spinner.classList.remove('d-none');

            setTimeout(() => {
                loginBtn.disabled = false;
                btnText.textContent = 'Log In';
                spinner.classList.add('d-none');
                alert('Success! Simulated Instagram Login.');
            }, 1000);
        });
    }

    // Register Form Handling
    if (registerForm) {
        const registerBtn = document.getElementById('registerBtn');
        const regBtnText = registerBtn.querySelector('span');
        const regSpinner = registerBtn.querySelector('.spinner-border');

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            registerBtn.disabled = true;
            regBtnText.textContent = '';
            regSpinner.classList.remove('d-none');

            setTimeout(() => {
                registerBtn.disabled = false;
                regBtnText.textContent = 'Sign Up';
                regSpinner.classList.add('d-none');
                alert('Success! Simulated Instagram Registration.');
                window.location.href = 'index.html';
            }, 1000);
        });
    }
});

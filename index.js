let form = document.getElementById('registrationForm');
let nameInput = document.getElementById('name');
let emailInput = document.getElementById('email');
let passwordInput = document.getElementById('password');
let confirmPasswordInput = document.getElementById('confirmPassword');
let togglePasswordBtn = document.getElementById('togglePassword')
let toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');

async function sendForm(object) {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type':'application/json',
            },
            body: JSON.stringify(object)
        })

        if (!response.ok) {
            throw new Error ('my error')
        }

        let data = await response.json();
        return data;

    } catch(error) {
        throw new Error ('my error');
    }
}

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    let buttonSend = document.getElementById('buttonSend');
    let originButton = buttonSend.textContent;
    buttonSend.textContent = 'Отправляем...';
    buttonSend.disabled = true;

    if (!validateAll()) {
        return;
    }

    try {     
        let dataForm = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            password: passwordInput.value
        }

        let result = await sendForm(dataForm)

        let successMessage = document.getElementById('successMessage');
        successMessage.textContent = 'Успешно';
        successMessage.style.display = 'revert';

        form.reset();

        let inputs = document.querySelectorAll('input'); //убрать зеленую обводку
        inputs.forEach(input => input.classList.remove('success'))

        let inputsPassword = document.querySelectorAll('input[class="password"]'); //вернуть input.type = 'password'
        inputsPassword.forEach(input => input.type = 'password')

        const eyeIcons = document.querySelectorAll('.eye-icon'); //вернуть иконки глаз в исходное положение
        eyeIcons.forEach(icon => {
            icon.innerHTML = '<img src="./pictures/icons8-closed-eye-80.png" alt="Показать пароль" width="30" height="30">';
        });

    } catch(error) {
        throw new Error('new error')
    } finally {
        buttonSend.textContent = originButton;
        buttonSend.disabled = false;
    }
})

function validateAll() {
    let name = validateName();
    let email = validateEmail();
    let password = validatePassword();
    let confirmPassword = validateConfirmPassword();

    return name && email && password && confirmPassword
}

function validateName() {
    const nameError = document.getElementById('nameError');
    const nameValue = nameInput.value.trim();
    
    nameError.textContent = '';
    nameInput.classList.remove('error', 'success');
    
    if (!nameValue) {
        nameError.textContent = 'Имя обязательно для заполнения';
        nameInput.classList.add('error');
        return false;
    }
    
    if (nameValue.length < 2) {
        nameError.textContent = 'Имя должно содержать минимум 2 символа';
        nameInput.classList.add('error');
        return false;
    }
    
    if (!/^[a-zA-Zа-яА-ЯёЁ\s]+$/.test(nameValue)) {
        nameError.textContent = 'Имя может содержать только буквы и пробелы';
        nameInput.classList.add('error');
        return false;
    }
    
    nameInput.classList.add('success');
    return true;
}

nameInput.addEventListener('input', () => validateName());


function validateEmail() {
    let emailError = document.getElementById('emailError')
    let emailValue = emailInput.value.trim();
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailError.textContent = '';
    emailInput.classList.remove('error')

    if (emailValue === '') {
        emailError.textContent = 'email обязателен для заполнения';
        emailInput.classList.add('error')
        return false;
    }

    if (!emailRegex.test(emailValue)) {
        emailError.textContent = 'Введите корректный email'
        emailInput.classList.add('error');
        return false;
    }
    emailInput.classList.add('success')
    return true
}

emailInput.addEventListener('input', () => validateEmail())

function validatePassword() {
    let passwordError = document.getElementById('passwordError');
    let passwordValue = passwordInput.value.trim();
    let passwordRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;

    passwordError.textContent = '';
    passwordInput.classList.remove('error')

    if (!passwordValue) {
        passwordError.textContent = 'Пароль обязателен для заполнения';
        passwordInput.classList.add('error');
        return false;
    }

    if (passwordValue.length < 6) {
        passwordError.textContent = 'Пароль должен содержать минимум 6 символов';
        passwordInput.classList.add('error');
        return false;
    }

    if (!passwordRegex.test(passwordValue)) {
        passwordError.textContent = 'введите корректный пароль';
        passwordInput.classList.add('error');
        return false;
    }
    passwordInput.classList.add('success');
    return true;
}

passwordInput.addEventListener('input', () => {
    validatePassword();
    if (confirmPasswordInput.value) {
        validateConfirmPassword(); //валидировать подтверждение пароля если он уже введен;
    }
})

function validateConfirmPassword() {
    let confirmPasswordError = document.getElementById('confirmPasswordError');
    let confirmPasswordValue = confirmPasswordInput.value.trim();
    let passwordValue = passwordInput.value;

    confirmPasswordError.textContent = '';
    confirmPasswordInput.classList.remove('error')

    if (!confirmPasswordValue) {
        confirmPasswordError.textContent = 'Подтверждение пароля обязательно';
        confirmPasswordInput.classList.add('error');
        return false;
    }

    if (confirmPasswordValue !== passwordValue) {
        confirmPasswordError.textContent = 'Пароли не совпадают';
        confirmPasswordInput.classList.add('error');
        return false;
    }
    confirmPasswordInput.classList.add('success');
    return true;
}

confirmPasswordInput.addEventListener('input', () => validateConfirmPassword())

togglePasswordBtn.addEventListener('click', function() {
    const eyeIcon = togglePasswordBtn.querySelector('.eye-icon');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.innerHTML = '<img src="./pictures/icons8-eye-80.png" alt="Скрыть пароль" width="30" height="30">';
    } else {
        passwordInput.type = 'password'
        eyeIcon.innerHTML = '<img src="./pictures/icons8-closed-eye-80.png" alt="Показать пароль" width="30" height="30">';
    }
})

toggleConfirmPasswordBtn.addEventListener('click', function() {
    const eyeIcon = toggleConfirmPasswordBtn.querySelector('.eye-icon');
    if (confirmPasswordInput.type === 'password') {
        confirmPasswordInput.type = 'text';
        eyeIcon.innerHTML = '<img src="./pictures/icons8-eye-80.png" alt="Скрыть пароль" width="30" height="30">';
    } else {
        confirmPasswordInput.type = 'password'
        eyeIcon.innerHTML = '<img src="./pictures/icons8-closed-eye-80.png" alt="Показать пароль" width="30" height="30">';
    }
})
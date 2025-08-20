
const form = document.getElementById('form')
const username = document.getElementById('username')
const email = document.getElementById('email')
const cpf = document.getElementById('cpf')
const birthdate = document.getElementById('birthdate')
const password = document.getElementById('password')
const passwordtwo = document.getElementById('password-two')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    checkInputs()
})

function checkInputs() {
    const usernameValue = username.value.trim()
    const emailValue = email.value.trim()
    const cpfValue = cpf.value.trim()
    const birthdateValue = birthdate.value.trim()
    const passwordValue = password.value.trim()
    const passwordtwoValue = passwordtwo.value.trim()

    if (usernameValue === '') {
        setErrorFor(username, 'Preencha esse campo')
    } else {
        setSuccessFor(username)
    }

    if (emailValue === '') {
        setErrorFor(email, 'Preencha esse campo')
    } else if (!isEmail(emailValue)) {
        setErrorFor(email, 'Email inválido')
    } else {
        setSuccessFor(email)
    }

    if (cpfValue === '') {
        setErrorFor(cpf, 'Preencha esse campo')
    } else if (!isValidCPF(cpfValue)) {
        setErrorFor(cpf, 'CPF inválido')
    } else {
        setSuccessFor(cpf)
    }
    
    if (birthdateValue === '') {
        setErrorFor(birthdate, 'Preencha esse campo')
    } else if (!isValidBirthdate(birthdateValue)) {
        setErrorFor(birthdate, 'Data inválida ou menor de idade')
    } else {
        setSuccessFor(birthdate)
    }
    

    if (passwordValue === '') {
        setErrorFor(password, 'Preencha esse campo')
    } else if (passwordValue.length < 8) {
        setErrorFor(password, 'Senha deve ter mais que 8 caracteres')
    } else {
        setSuccessFor(password)
    }

    if (passwordtwoValue === '') {
        setErrorFor(passwordtwo, 'Preencha esse campo')
    } else if (passwordValue !== passwordtwoValue) {
        setErrorFor(passwordtwo, 'Senhas diferentes!')
    } else {
        setSuccessFor(passwordtwo)
    }

    // Aqui verifica se todos os campos estão válidos e envia o form
    let isFormValid =
        username.parentElement.classList.contains('success') &&
        email.parentElement.classList.contains('success') &&
        cpf.parentElement.classList.contains('success') &&
        birthdate.parentElement.classList.contains('success') &&
        password.parentElement.classList.contains('success') &&
        passwordtwo.parentElement.classList.contains('success');

    if (isFormValid) {
        form.submit(); // Agora sim o formulário será enviado
    }
}


function setErrorFor(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('small')

    small.innerText = message

    formControl.className = 'form-control error'
}

function setSuccessFor(input) {
    const formControl = input.parentElement;

    formControl.className = 'form-control success'
}

function isEmail(email) {
    return /^(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(email)
}

function isValidCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g,'');
    if(cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

    let soma = 0;
    for(let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
    let resto = (soma * 10) % 11;
    if(resto === 10 || resto === 11) resto = 0;
    if(resto !== parseInt(cpf.charAt(9))) return false;

    soma = 0;
    for(let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
    resto = (soma * 10) % 11;
    if(resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(cpf.charAt(10));
}


function isValidBirthdate(dateStr) {
    const parts = dateStr.split('/');
    if (parts.length !== 3) return false;

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // meses em JS vão de 0 a 11
    const year = parseInt(parts[2], 10);

    const birthDate = new Date(year, month, day);
    if (isNaN(birthDate)) return false;

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age >= 18;
}

// CPF: 000.000.000-00
IMask(document.getElementById('cpf'), {
    mask: '000.000.000-00'
});

// Data: 00/00/0000
IMask(document.getElementById('birthdate'), {
    mask: '00/00/0000'
});

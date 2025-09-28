document.getElementById('registerForm').addEventListener('submit', function(event) {
    // Prevent the form from submitting
    event.preventDefault();

    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const surname = document.getElementById('surname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();




    if (!firstName || !surname || !email || !phoneNumber || !password || !confirmPassword) {
        alert('Please fill in all the required fields.');
        return;
    }
    if (/\d/.test(firstName) || /\d/.test(surname)) {
        alert('Names cannot contain numbers.');
        return;
    }

    if (!/@/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }


    if (!/^\d+$/.test(phoneNumber)) {
        alert('Phone number can only contain numbers.');
        return;
    }


    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }


    const user = {
        firstName,
        surname,
        email,
        phoneNumber,
        password
    };

    alert('Registration successful!');

});


document.getElementById('password').addEventListener('input', function() {
    const passwordField = document.getElementById('password');
    passwordField.type = 'text';
    setTimeout(() => {
        passwordField.type = 'password';
    }, 1000);
});

document.getElementById('confirmPassword').addEventListener('input', function() {
    const confirmPasswordField = document.getElementById('confirmPassword');
    confirmPasswordField.type = 'text';
    setTimeout(() => {
        confirmPasswordField.type = 'password';
    }, 1000);
});

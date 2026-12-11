document.addEventListener("DOMContentLoaded",function() {
    // SIGN UP LOGIC
    let signUpForm =
    document.getElementById("signUpForm");
    if (signUpForm) {
        signUpForm.addEventListener("submit", function(event) {
            event.preventDefault();
            let username = documenet.getElementById("username").value;
            let email = document.getElementById("email").value;
            let number = document.getElementById("number").value;
            let password = document.getElementById("password").value;
            let confirmPassword = document.getElementById("confirmPassword").value; 
            let message = document.getElementById("message");
            // UserName Validation
            let usernamePattern = /^[a-zA-Z0-9]{6,10}$/;
            if(!usernamePattern.test(username)){
                message.innerText - "Username must be 6-10 characters long and contain only letters and numbers.";
                return;
            }
            // Email Validation
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailPattern.test(email)){
                message.innerText = "Please enter a valid email address.";
                return;
            }
            // Number Validation
            let numberPattern = /^[0-9]{10}$/;
            if(!numberPattern.test(number)){
                message.innerText  = "Please enter a valid 10-digit number.";
                return;
            }
            // Password Validation
            let passwordPattern = /^(?=.[a-z])(?=.[A-Z])(?.=[0,9])(?.=)
}
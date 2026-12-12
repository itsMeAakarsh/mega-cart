
document.addEventListener("DOMContentLoaded", function () {

    // SIGN UP LOGIC

    let signupForm = document.getElementById("signupForm");

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            let username = document.getElementById("username").value;
            let email = document.getElementById("email").value;
            let mobile = document.getElementById("mobile").value;
            let password = document.getElementById("password").value;
            let confirmPassword = document.getElementById("confirmPassword").value;

            let message = document.getElementById("signupMessage");

            // Username validation
            let usernamePattern = /^[a-zA-Z0-9_]{6,10}$/;

            if (!usernamePattern.test(username)) {
                message.innerText = "Username must be 6 to 10 characters";
                return;
            }

            // Email validation
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                message.innerText = "Enter a valid email";
                return;
            }

            // Mobile validation
            let mobilePattern = /^[0-9]{10}$/;

            if (!mobilePattern.test(mobile)) {
                message.innerText = "Mobile number must be 10 digits";
                return;
            }

            // Password validation
            let passwordPattern = /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])\S+$/;

            if (!passwordPattern.test(password)) {
                message.innerText =
                    "Password must contain a letter, digit and special character";
                return;
            }

            // Confirm password validation
            if (password !== confirmPassword) {
                message.innerText = "Passwords do not match";
                return;
            }
            // Store user details
            let user = {
                username: username,
                email : email,
                mobile: mobile,
                password : password
            };
            localStorage.setItem("user",JSON.stringify(user));
            alert("Registration Successful!!");
            window.location.href = "login.html";
        });

    }
    //Login Logic implemented
    let loginForm = document.getElementById("loginForm");
    if(loginForm){
        loginForm.addEventListener("submit",function(event){
            event.preventDefault();
            let username = document.getElementById("loginUsername").value.trim();
            let password = document.getElementById("loginPassword").value;
            let message = document.getElementById("loginMessage");
            if(username=== "" || password === ""){
                message.innerText = "Both fields are mandatory";
                return;
        }
        let savedUser = JSON.parse(localStorage.getItem("user"));
        if ( savedUser && username === savedUser.username && password === savedUser.password)
            {
                localStorage.setItem("currentUser",username);
                sessionStorage.setItem("loggedin","true");
                    window.location.href = "main.html";

        }
        else{
            message.innerText="Invalid username or password";
        } 
    });
}
});
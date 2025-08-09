// Register User
function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name && email && password) {
        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);
        alert("Registration Successful!");
        window.location.href = "login.html";
    } else {
        alert("Please fill all fields");
    }
}

// Login User
function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    if (email === storedEmail && password === storedPassword) {
        let token = Math.random().toString(36).substring(2, 12);
        localStorage.setItem("token", token);
        window.location.href = "welcome.html";
    } else {
        alert("Invalid email or password");
    }
}

// Show Welcome Data
if (window.location.pathname.includes("welcome.html")) {
    document.getElementById("userName").textContent = localStorage.getItem("name");
    document.getElementById("token").textContent = localStorage.getItem("token");
}

// Logout
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

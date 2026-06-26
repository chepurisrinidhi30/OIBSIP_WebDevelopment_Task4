// REGISTER USER

function registerUser() {

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    if (
        !fullName.value.trim() ||
        !email.value.trim() ||
        !password.value.trim() ||
        !confirmPassword.value.trim()
    ) {
        alert("Please fill all fields");
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match");
        return;
    }

    if (password.value.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    const user = {
        fullName: fullName.value,
        email: email.value,
        password: password.value
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account Created Successfully!");

    window.location.href = "login.html";
}


// LOGIN USER

function loginUser() {

    const email =
        document.getElementById("loginEmail");

    const password =
        document.getElementById("loginPassword");

    const savedUser =
        JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        alert("Please create an account first");
        return;
    }

    if (
        email.value === savedUser.email &&
        password.value === savedUser.password
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        localStorage.setItem(
            "lastLogin",
            new Date().toLocaleString()
        );

        window.location.href =
            "dashboard.html";

    } else {

        alert("Invalid Email or Password");

    }
}


// DASHBOARD

const welcomeUser =
    document.getElementById("welcomeUser");

if (welcomeUser) {

    const loggedIn =
        localStorage.getItem("isLoggedIn");

    if (loggedIn !== "true") {

        window.location.href =
            "login.html";

    }

    const user =
        JSON.parse(localStorage.getItem("user"));

    welcomeUser.innerHTML =
        `Welcome, ${user.fullName} 👋`;

    const lastLogin =
        document.getElementById("lastLogin");

    if (lastLogin) {

        lastLogin.innerHTML =
            "Last Login: " +
            localStorage.getItem("lastLogin");

    }

}


// LOGOUT

function logoutUser() {

    localStorage.removeItem(
        "isLoggedIn"
    );

    window.location.href =
        "login.html";

}
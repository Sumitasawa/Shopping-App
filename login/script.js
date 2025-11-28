let email = document.getElementById("email");
let password = document.getElementById("password");
let form = document.getElementById("Login-Form");
let error = document.getElementById("error");
let success = document.getElementById("success");

function generateToken() {
  return Math.random().toString(36).substr(2) + Date.now().toString(36);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  error.textContent = "";
  success.textContent = "";

  if (email.value.trim() === "" || password.value.trim() === "") {
    error.textContent = "⚠ Please enter email and password!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.length > 0) {
    let user = users.find(
      (u) => u.email === email.value && u.password === password.value
    );

    if (user) {
      localStorage.setItem(
        "CurrentUser",
        JSON.stringify({
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          password:user.password,
          token: generateToken(),
          loggedInAt: new Date().toISOString(),

        })
      );

      success.textContent = "✅ Login successful!";
      setTimeout(() => {
        window.location.href = "../shop/index.html";
      }, 1000);
    } else {
      error.textContent = "⚠ Invalid email or password";
    }
  } else {
    error.textContent = "⚠ No users found";
    setTimeout(() => {
        window.location.href = "../signup/signup.html"; 
    }, 1500);
  }
});

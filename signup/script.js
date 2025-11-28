let lname = document.getElementById("lname");
let fname = document.getElementById("fname");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmpassword = document.getElementById("confirmpassword");
let form = document.getElementById("Signup-form");
let error = document.getElementById("error");
let success = document.getElementById("success");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function (e) {
  e.preventDefault();
  error.textContent = "";
  success.textContent = "";

  if (
    fname.value.trim() === "" ||
    lname.value.trim() === "" ||
    email.value.trim() === "" ||
    password.value.trim() === "" ||
    confirmpassword.value.trim() === ""
  ) {
    error.textContent = "⚠ Please enter all required fields!";
    return;
  }


  if (!emailRegex.test(email.value)) {
    error.textContent = "⚠ Please enter a valid email address!";
    return;
  }

  if (
    password.value !== confirmpassword.value ||
    password.value.length < 8 ||
    password.value.length > 14
  ) {
    error.textContent =
      "⚠ Passwords and Confirm Password must Same";
    return;
  }
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let existingUser = users.find((u) => u.email === email.value);
  if (existingUser) {
    error.textContent = "⚠ Email already registered!";
    return;
  }

  const newUser = {
    firstName: fname.value,
    lastName: lname.value,
    email: email.value,
    password: password.value,
    createdAt: new Date().toLocaleString(),
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  success.textContent = "✅ Signup successful;";
 window.location.href = "../login/login.html";
  form.reset();
});

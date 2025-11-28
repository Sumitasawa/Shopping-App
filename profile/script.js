let CurrUser = JSON.parse(localStorage.getItem("CurrentUser"));

if (!CurrUser) {
  window.location.href = "../login/login.html";
} else {
  console.log("Current User:", CurrUser);
}


let namechangeform = document.getElementById("name-changeform");
let passwordchangeform = document.getElementById("password-changeform");
let fname = document.getElementById("fname");
let lname = document.getElementById("lname");
let oldpassword = document.getElementById("old-password");
let Newpassword = document.getElementById("New-Password");
let Confirmpassword = document.getElementById("Confirm-Password");
let logoutButton = document.getElementById("Logout-btn");


namechangeform.addEventListener("submit", function (e) {
  e.preventDefault();

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let index = users.findIndex((u) => u.email === CurrUser.email);

  if (index !== -1) {
    users[index].firstName = fname.value;
    users[index].lastName = lname.value;
    localStorage.setItem("users", JSON.stringify(users));

    CurrUser.firstName = fname.value;
    CurrUser.lastName = lname.value;
    localStorage.setItem("CurrentUser", JSON.stringify(CurrUser));

    alert("✅ Name updated successfully!");
  }
});

passwordchangeform.addEventListener("submit", function (e) {
  e.preventDefault();

  if (oldpassword.value !== CurrUser.password) {
    alert("⚠ Old password is incorrect!");
    return;
  }

  if (Newpassword.value !== Confirmpassword.value) {
    alert("⚠ New passwords do not match!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let index = users.findIndex((u) => u.email === CurrUser.email);

  if (index !== -1) {
    users[index].password = Newpassword.value;
    localStorage.setItem("users", JSON.stringify(users));

    CurrUser.password = Newpassword.value;
    localStorage.setItem("CurrentUser", JSON.stringify(CurrUser));

    alert("✅ Password changed successfully!");
  }
});


logoutButton.addEventListener("click", function () {
  localStorage.removeItem("CurrentUser");
  window.location.href = "../login/login.html";
});

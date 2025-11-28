const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-link");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });



  document.getElementById("LoginBtn").addEventListener("click",function(){
    window.location.href ="login/login.html";
  });


  document.getElementById("SignupBtn").addEventListener("click",function(){
      window.location.href="signup/signup.html";
  });
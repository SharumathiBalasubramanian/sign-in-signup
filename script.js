let userName = "";

/* SWITCH PAGES */
function showSignIn() {
  clearForm();
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("signinPage").classList.remove("hidden");
}

function showSignUp() {
  clearForm();
  document.getElementById("signinPage").classList.add("hidden");
  document.getElementById("signupPage").classList.remove("hidden");
}

/* PASSWORD TOGGLE */
function toggle(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

/* CLEAR FORMS */
function clearForm() {
  document.getElementById("signupForm").reset();
  document.getElementById("signinForm").reset();
}

/* SIGNUP */
document.getElementById("signupForm").addEventListener("submit", function(e){
  e.preventDefault();

  userName = document.getElementById("fullName").value;

  alert("Signup Successful!");

  this.reset();
  showSignIn();
});

/* SIGNIN */
document.getElementById("signinForm").addEventListener("submit", function(e){
  e.preventDefault();

  document.getElementById("signinPage").classList.add("hidden");
  document.getElementById("travelPage").classList.remove("hidden");

  this.reset();

  document.getElementById("welcomeText").innerText =
    "Hi " + userName + " 👋 Welcome to Travel Site!";
});

/* LOGOUT */
function logout() {
  document.getElementById("travelPage").classList.add("hidden");
  document.getElementById("signinPage").classList.remove("hidden");
}
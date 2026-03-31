// REGISTER
function register() {
  let name = document.getElementById("regName").value;
  let pass = document.getElementById("regPass").value;

  if (name === "" || pass === "") {
    alert("Iltimos, hamma maydonni to‘ldiring!");
    return;
  }

  localStorage.setItem("username", name);
  localStorage.setItem("password", pass);

  alert("Parol tasdiqlandi ✅");

  // pastga yozib qo‘yish (auto fill)
  document.getElementById("logName").value = name;
  document.getElementById("logPass").value = pass;
}

// LOGIN
function login() {
  let name = document.getElementById("logName").value;
  let pass = document.getElementById("logPass").value;

  let savedName = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password");

  if (name === savedName && pass === savedPass) {
    window.location.href = "app.html";
  } else {
    alert("Login yoki parol xato ❌");
  }
}

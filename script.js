function login() {
  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "flex";
}

function openChat(name) {
  document.getElementById("chatName").innerText = name;

  document.getElementById("messages").innerHTML = `
    <div class="msg other">${name}: Hello 👋</div>
    <div class="msg me">You: Hi 🔥</div>
  `;
}

function sendMsg() {
  let msg = document.getElementById("msg").value;
  let box = document.getElementById("messages");

  box.innerHTML += `<div class="msg me">You: ${msg}</div>`;
  document.getElementById("msg").value = "";
}

function showProfile() {
  document.getElementById("app").style.display = "none";
  document.getElementById("profile").style.display = "block";
}

function showSettings() {
  document.getElementById("app").style.display = "none";
  document.getElementById("settings").style.display = "block";
}

function back() {
  document.getElementById("profile").style.display = "none";
  document.getElementById("settings").style.display = "none";
  document.getElementById("app").style.display = "flex";
}

function logout() {
  location.reload();
}

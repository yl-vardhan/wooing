document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  errorMsg.textContent = "";

  if (username === "" || password === "") {
    errorMsg.textContent = "Please fill all fields";
    return;
  }

  try {
    const response = await fetch("../api/login.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      errorMsg.textContent = result.message || "Login failed";
      return;
    }

    window.location.href = "../index.html";
  } catch (error) {
    errorMsg.textContent = "Start PHP/XAMPP later to use login. You can still preview the homepage in demo mode.";
  }
});

function togglePassword() {
  const pwd = document.getElementById("password");
  pwd.type = pwd.type === "password" ? "text" : "password";
}

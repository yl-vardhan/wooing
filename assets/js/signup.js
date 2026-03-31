const publicEmailProviders = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "proton.me"
];

document.getElementById("signupForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const payload = {
    fullName: document.getElementById("fullName").value.trim(),
    username: document.getElementById("newUsername").value.trim(),
    collegeEmail: document.getElementById("collegeEmail").value.trim().toLowerCase(),
    age: document.getElementById("age").value.trim(),
    department: document.getElementById("department").value,
    year: document.getElementById("year").value,
    favoriteSpot: document.getElementById("favoriteSpot").value.trim(),
    lookingFor: document.getElementById("lookingFor").value,
    interests: document.getElementById("interests").value.trim(),
    bio: document.getElementById("bio").value.trim(),
    password: document.getElementById("newPassword").value.trim(),
    confirmPassword: document.getElementById("confirmPassword").value.trim()
  };

  const error = document.getElementById("signupError");
  error.textContent = "";

  if (Object.values(payload).some(function (value) { return value === ""; })) {
    error.textContent = "Fill all student details before continuing.";
    return;
  }

  if (!isLikelyCampusEmail(payload.collegeEmail)) {
    error.textContent = "Use your college email address, not a personal email.";
    return;
  }

  if (Number(payload.age) < 18) {
    error.textContent = "You must be at least 18 to sign up.";
    return;
  }

  if (payload.interests.split(",").map(function (item) { return item.trim(); }).filter(Boolean).length < 2) {
    error.textContent = "Add at least two interests.";
    return;
  }

  if (payload.password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return;
  }

  if (payload.password !== payload.confirmPassword) {
    error.textContent = "Passwords do not match.";
    return;
  }

  try {
    const response = await fetch("../api/signup.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      error.textContent = result.message || "Signup failed";
      return;
    }

    alert("Student account created successfully!");
    window.location.href = "login.html";
  } catch (errorObj) {
    error.textContent = "Start PHP/XAMPP later to save accounts. The student signup UI is ready.";
  }
});

function isLikelyCampusEmail(email) {
  const parts = email.split("@");

  if (parts.length !== 2 || !parts[1].includes(".")) {
    return false;
  }

  return !publicEmailProviders.includes(parts[1]);
}

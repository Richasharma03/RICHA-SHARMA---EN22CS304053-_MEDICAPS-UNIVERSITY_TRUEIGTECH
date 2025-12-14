// auth.js
// Handles Signup & Login with Backend API (FINAL FIXED)

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (!form) return;

  const isSignupPage = window.location.href.includes("signup.html");
  const isLoginPage = window.location.href.includes("login.html");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (isSignupPage) {
      await signupUser(data);
    }

    if (isLoginPage) {
      await loginUser(data);
    }
  });
});

// ===== SIGNUP =====
async function signupUser(data) {
  try {
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!res.ok) {
      alert(result.message || "Signup failed");
      return;
    }

    alert("Signup successful! Please login.");

    // 🔴 IMPORTANT: STOP EXECUTION & REDIRECT ONCE
    setTimeout(() => {
      window.location.replace("login.html");
    }, 300);

  } catch (error) {
    console.error(error);
    alert("Signup error");
  }
}

// ===== LOGIN =====
async function loginUser(data) {
  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!res.ok || !result.user) {
      alert(result.message || "Login failed");
      return;
    }

    // ✅ Role-based redirect (THIS PART IS CORRECT)
    if (result.user.role === "trainer") {
      window.location.replace("dashboard.html");
    } else {
      window.location.replace("feed.html");
    }

  } catch (error) {
    console.error(error);
    alert("Login error");
  }
}

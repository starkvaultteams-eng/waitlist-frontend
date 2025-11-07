const form = document.getElementById("waitlist-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const hp_phone = document.getElementById("hp_phone").value.trim();

  try {
    const response = await fetch("https://waitlist-backend-b18c.onrender.com/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, hp_phone }),
    });

    const data = await response.json();

    // ✅ Handle new vs existing user
    if (response.status === 201) {
      window.location.href = "./thankyou.html";
    } else if (response.status === 200 && data.message.includes("Already")) {
      window.location.href = "./already.html";
    } else {
      alert(data.message || "Something went wrong. Please try again.");
    }

  } catch (error) {
    console.error("Error:", error);
    alert("Network error. Try again later.");
  }
});

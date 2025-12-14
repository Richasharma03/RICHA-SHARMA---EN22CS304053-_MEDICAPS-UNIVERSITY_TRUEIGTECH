// dashboard.js
// Trainer Dashboard Logic

document.addEventListener("DOMContentLoaded", function () {
  const addPlanBtn = document.getElementById("addPlanBtn");
  const addPlanForm = document.getElementById("addPlanForm");
  const planForm = document.getElementById("planForm");

  // Show / hide form
  addPlanBtn.addEventListener("click", function () {
    if (addPlanForm.style.display === "none") {
      addPlanForm.style.display = "block";
      addPlanBtn.innerText = "✖ Close Form";
    } else {
      addPlanForm.style.display = "none";
      addPlanBtn.innerText = "➕ Add New Plan";
    }
  });

  // Handle form submit
  planForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(planForm);
    const planData = Object.fromEntries(formData.entries());

    console.log("New Plan Data:", planData);

    alert("New fitness plan added successfully (Demo)");

    // Reset form & close
    planForm.reset();
    addPlanForm.style.display = "none";
    addPlanBtn.innerText = "➕ Add New Plan";
  });
});

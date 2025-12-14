document.addEventListener("DOMContentLoaded", function () {
  console.log("User Feed Loaded");

  
  const viewPlanButtons = document.querySelectorAll("button");

  viewPlanButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert("Redirecting to plan details...");
      
    });
  });
});

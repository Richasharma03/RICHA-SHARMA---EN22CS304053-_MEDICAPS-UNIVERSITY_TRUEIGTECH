document.addEventListener("DOMContentLoaded", function () {
  console.log("Trainer Profile Page Loaded");

  
  const followBtn = document.querySelector(".feature-box button");

  if (followBtn) {
    followBtn.addEventListener("click", function () {
      alert("You are now following this trainer!");
    });
  } else {
    console.log("Follow Trainer button not found");
  }
});

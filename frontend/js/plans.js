document.addEventListener("DOMContentLoaded", function () {
  console.log("Plan Details Page Loaded");

  
  const subscribeBtn = document.querySelector("button");

  if (subscribeBtn) {
    subscribeBtn.addEventListener("click", function () {
      alert("You have successfully subscribed to this plan!");
    });
  } else {
    console.log("Subscribe button not found");
  }
});

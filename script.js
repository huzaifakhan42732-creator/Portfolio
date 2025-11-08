    setTimeout(() => {
  // Fade out hero section
  document.getElementById('hero').style.animation = "fadeOut 1s forwards";
  
  // After fade completes, go to next page
  setTimeout(() => {
    window.location.href = "portfolio.html"; // or about.html
  }, 1000); // fade duration (1s)
}, 4000); // wait 7s before starting fade

// school friend btn
document.getElementById('scl-frnd')
  .addEventListener('click', function (event) {
    event.preventDefault();
    window.location.href = "./main.html";
  });

// teacher btn
document.getElementById('btn-teacher')
  .addEventListener('click', function (event) {
    event.preventDefault();
    window.location.href = "./teachers.html";
  });


  // Explore memories btn
document.addEventListener("DOMContentLoaded", function () {
  const exploreBtn = document.getElementById("btn-explore");
  if (!exploreBtn) return;

  exploreBtn.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "./explore.html"; 
  });
});





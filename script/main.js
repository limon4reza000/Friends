// document.addEventListener("DOMContentLoaded", () => {
//   for (let i = 1; i <= 30; i++) {
//     const card = document.getElementById(`card${i}`);
//     if (!card) continue;

//     card.addEventListener("click", (e) => {
//       e.preventDefault();
//       window.location.href = `card.html?id=${i}`;
//     });
//   }
// });


document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".learn-more-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.dataset.id;
      window.location.href = `card.html?id=${id}`;
    });
  });
});

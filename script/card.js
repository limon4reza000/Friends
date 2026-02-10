document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  // সব big card hide
  document.querySelectorAll(".big-card").forEach((card) => {
    card.style.display = "none";
  });

  // শুধু clicked big card show
  if (id >= 1 && id <= 30) {
    const selected = document.getElementById(`big-card${id}`);
    if (selected) selected.style.display = "block";
  }

  // View Memories button click => অন্য page এ যাবে
  document.querySelectorAll(".memories-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation(); // important
      const memId = Number(btn.dataset.id);
      window.location.href = `memories.html?id=${memId}`;
    });
  });
});

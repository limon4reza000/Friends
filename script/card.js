document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  document.querySelectorAll(".big-card").forEach((card) => {
    card.style.display = "none";
  });

  if (id >= 1 && id <= 30) {
    const selected = document.getElementById(`big-card${id}`);
    if (selected) selected.style.display = "block";
  }

  document.querySelectorAll(".memories-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const memId = Number(btn.dataset.id);
      window.location.href = `memories.html?id=${memId}`;
    });
  });
});

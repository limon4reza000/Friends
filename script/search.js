document.addEventListener("DOMContentLoaded", function () {

  const cards = document.querySelectorAll(".friend-card");

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function filterCards(value) {
    const v = normalizeText(value);

    if (!v) {
      cards.forEach(card => (card.style.display = ""));
      return;
    }

    cards.forEach(card => {
      const text = normalizeText(card.innerText);

      if (text.includes(v)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const q = params.get("q") || "";

  filterCards(q);

});

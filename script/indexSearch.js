// search box- suggestBox
document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("searchInput");
  const suggestBox = document.getElementById("suggestBox");

  if (!input || !suggestBox) return;

  const friendNames = [
    "Limon Reza",
    "Rashedul Islam",
    "Md. Ebrahim",
    "Md. Sojib",
    "Md. Rabby",
    "Md. Sajjat",
    "Kh. Shah'Naj",
    "Mili Akter Mitu",
    "Mst. Sadia",
    "Mst. Sriti",
    "S.M Ashik",
    "Md. Aiubnobi",
    "Md. Munna",
    "Md. Samiul",
    "Md. Firoz",
    "Mst. Reshmi",
    "Md. Manik",
    "Md. Khan Shakil",
    "Md. Siam",
    "Md. Rasel",
    "Md. Ratin",
    "Mst. Nurjahan",
    "Jenny Sheikh",
    "Mst. Juli",
    "Mst. Likhi",
    "Mst. Sumita",
    "Mst. Bristi",
    "Mst. Arjina"
  ];

  function norm(s) {
    return (s || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function isMatch(fullName, typed) {
    const q = norm(typed);
    const words = norm(fullName).split(" ");
    return words.some(w => w.startsWith(q));
  }

  function hideSuggest() {
    suggestBox.classList.add("hidden");
    suggestBox.innerHTML = "";
  }

  function showSuggest(matches) {
    suggestBox.innerHTML = "";
    matches.slice(0, 10).forEach(name => {
      const item = document.createElement("div");
      item.className =
        "px-4 py-2 text-sm cursor-pointer hover:bg-gray-100";

      item.textContent = name;
      item.addEventListener("click", function () {
        input.value = "";
        hideSuggest();
        window.location.href = `./main.html?q=${encodeURIComponent(name)}`;
      });

      suggestBox.appendChild(item);
    });

    suggestBox.classList.remove("hidden");
  }

  input.addEventListener("input", function () {
    const value = input.value;
    if (norm(value).length < 1) {
      hideSuggest();
      return;
    }

    const matches = friendNames.filter(n => isMatch(n, value));
    if (matches.length === 0) {
      hideSuggest();
      return;
    }
    showSuggest(matches);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;

      input.value = "";
      hideSuggest();

      window.location.href = `./main.html?q=${encodeURIComponent(q)}`;
    }

    if (e.key === "Escape") {
      hideSuggest();
    }
  });

  document.addEventListener("click", function (e) {
    if (!suggestBox.contains(e.target) && e.target !== input) {
      hideSuggest();
    }
  });
});


// LightBox --> Gallery Img + Old Photo
document.addEventListener("DOMContentLoaded", function () {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("closeLightbox");

  if (!lightbox || !lightboxImg || !closeBtn) return;

  const groups = {
    photo: Array.from(document.querySelectorAll(".gallery-img")),
    old: Array.from(document.querySelectorAll(".old-photo")),
  };

  const hasAny = groups.photo.length || groups.old.length;
  if (!hasAny) return;

  let currentGroup = [];
  let currentIndex = 0;

  function openLightbox(groupArr, index) {
    currentGroup = groupArr.map(img => img.src);
    currentIndex = index;

    lightboxImg.src = currentGroup[currentIndex];
    lightbox.classList.remove("hidden");

    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function showNext() {
    if (currentIndex < currentGroup.length - 1) {
      currentIndex++;
      lightboxImg.src = currentGroup[currentIndex];
    }
  }

  function showPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      lightboxImg.src = currentGroup[currentIndex];
    }
  }

  groups.photo.forEach((img, i) => {
    img.addEventListener("click", () => openLightbox(groups.photo, i));
  });

  groups.old.forEach((img, i) => {
    img.addEventListener("click", () => openLightbox(groups.old, i));
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });

  let startX = 0;
  lightboxImg.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  lightboxImg.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (diff > 50) showNext();
    else if (diff < -50) showPrev();
  });
});


// countdown
document.addEventListener("DOMContentLoaded", function () {
  const counter = document.querySelector(".countdown span");
  if (!counter) return;

  let count = 0;
  let target = 30;

  let interval = setInterval(() => {
    count++;
    counter.textContent = count;

    if (count >= target) clearInterval(interval);
  }, 30);
});

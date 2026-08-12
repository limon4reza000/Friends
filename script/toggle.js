// Big card event
for (let i = 1; i <= 28; i++) {
    document.getElementById(`big-card${i}`).style.display = "none";
}

function showBigCard(cardNumber) {
    for (let i = 1; i <= 28; i++) {
        document.getElementById(`big-card${i}`).style.display =
            (i === cardNumber) ? "block" : "none";
    }
}

for (let i = 1; i <= 28; i++) {
    document.getElementById(`card${i}`).addEventListener("click", () => {
        showBigCard(i);
    });
}

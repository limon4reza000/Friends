// document.getElementById('card1')
//     .addEventListener('click', function (event) {
//         document.getElementById('big-card1').style.display = "block";
//         document.getElementById('big-card2').style.display = "none";
//         document.getElementById('big-card3').style.display = "none";
//         document.getElementById('big-card4').style.display = "none";
//         document.getElementById('big-card5').style.display = "none";
//         document.getElementById('big-card6').style.display = "none";
//         document.getElementById('big-card7').style.display = "none";
//         document.getElementById('big-card8').style.display = "none";
//         document.getElementById('big-card9').style.display = "none";
//         document.getElementById('big-card10').style.display = "none";
//         document.getElementById('big-card11').style.display = "none";
//         document.getElementById('big-card12').style.display = "none";
//         document.getElementById('big-card13').style.display = "none";
//         document.getElementById('big-card14').style.display = "none";
//         document.getElementById('big-card15').style.display = "none";
//         document.getElementById('big-card16').style.display = "none";
//         document.getElementById('big-card17').style.display = "none";
//         document.getElementById('big-card18').style.display = "none";
//         document.getElementById('big-card19').style.display = "none";
//         document.getElementById('big-card20').style.display = "none";
//         document.getElementById('big-card21').style.display = "none";
//         document.getElementById('big-card22').style.display = "none";
//         document.getElementById('big-card23').style.display = "none";
//         document.getElementById('big-card24').style.display = "none";
//         document.getElementById('big-card25').style.display = "none";
//         document.getElementById('big-card26').style.display = "none";
//         document.getElementById('big-card27').style.display = "none";
//         document.getElementById('big-card28').style.display = "none";
//     });

// function showBigCard(cardNumber) {
//     for (let i = 1; i <= 28; i++) {
//         document.getElementById(`big-card${i}`).style.display =
//             (i === cardNumber) ? "block" : "none";
//     }
// }

// for (let i = 1; i <= 28; i++) {
//     document.getElementById(`card${i}`).addEventListener("click", () => {
//         showBigCard(i);
//     });
// }


// সব big card default ভাবে hide
for (let i = 1; i <= 28; i++) {
    document.getElementById(`big-card${i}`).style.display = "none";
}

function showBigCard(cardNumber) {
    for (let i = 1; i <= 28; i++) {
        document.getElementById(`big-card${i}`).style.display =
            (i === cardNumber) ? "block" : "none";
    }
}

// সব card এ click event
for (let i = 1; i <= 28; i++) {
    document.getElementById(`card${i}`).addEventListener("click", () => {
        showBigCard(i);
    });
}

const noBtn = document.getElementById("no");

function moveButton() {
    const maxX = 200;
    const maxY = 120;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Desktop
noBtn.addEventListener("mouseenter", moveButton);

// Mobile (iPhone / Android)
noBtn.addEventListener("touchstart", moveButton);
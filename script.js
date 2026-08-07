function openSurprise() {

document.getElementById("startScreen").style.display = "none";

document.getElementById("surprise").classList.remove("hidden");

createHearts();

}

function createHearts() {

for (let i = 0; i < 25; i++) {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (3 + Math.random() * 3) + "s";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

}

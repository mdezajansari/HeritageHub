// Dark mode toggle
const toggle = document.getElementById("toggle");
const modeText = document.getElementById("modeText");

toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        modeText.textContent = "Dark";
    } else {
        modeText.textContent = "Light";
    }
});

// Modal functionality
const cards = document.querySelectorAll(".card img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const close = document.getElementById("close");
const wikiLink = document.getElementById("wikiLink");

cards.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;

       
    });
});

close.onclick = () => modal.style.display = "none";
modal.onclick = () => modal.style.display = "none";
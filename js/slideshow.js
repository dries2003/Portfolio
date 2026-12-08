const slideshow = document.getElementById("slideshow");
const knoppen = document.querySelectorAll("[data-richting]");

function updateKnoppen() {
    const vorige = document.querySelector('[data-richting="-1"]');
    const volgende = document.querySelector('[data-richting="1"]');

    vorige.disabled = slideshow.scrollLeft <= 1;
    volgende.disabled = slideshow.scrollLeft >= slideshow.scrollWidth - slideshow.clientWidth - 1;
}

for (const knop of knoppen) {
    knop.addEventListener("click", () => {
        const richting = Number(knop.dataset.richting);
        slideshow.scrollBy({ left: slideshow.clientWidth * richting, behavior: "auto" });
    });
}

slideshow.addEventListener("scroll", updateKnoppen);

updateKnoppen();
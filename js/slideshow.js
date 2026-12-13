// het vak met de dia's en de twee knoppen (Vorige en Volgende)
const slideshow = document.getElementById("slideshow");
const knoppen = document.querySelectorAll("[data-richting]");

// zet een knop uit als je niet verder kan in die richting
function updateKnoppen() {
    const vorige = document.querySelector('[data-richting="-1"]');
    const volgende = document.querySelector('[data-richting="1"]');

    // helemaal links: Vorige uit
    vorige.disabled = slideshow.scrollLeft <= 1;
    // helemaal rechts: Volgende uit
    volgende.disabled = slideshow.scrollLeft >= slideshow.scrollWidth - slideshow.clientWidth - 1;
}

// bij een klik: schuif één dia naar links (-1) of naar rechts (1)
for (const knop of knoppen) {
    knop.addEventListener("click", () => {
        const richting = Number(knop.dataset.richting);
        slideshow.scrollBy({ left: slideshow.clientWidth * richting, behavior: "auto" });
    });
}

// kijk de knoppen opnieuw na telkens de slideshow verschuift
slideshow.addEventListener("scroll", updateKnoppen);

// en één keer bij het laden van de pagina
updateKnoppen();
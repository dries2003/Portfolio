// de pagina en de knop
const html = document.documentElement;
const knop = document.getElementById("modus-knop");

// zet de donkere stand aan of uit en pas de tekst van de knop aan
function zetModus(donker) {
    html.classList.toggle("dark", donker);
    if (knop) {
        knop.textContent = donker ? "Lichte modus" : "Donkere modus";
    }
}

// start met de bewaarde keuze, of anders met de stand van het toestel
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

// bij een klik: wissel van stand en bewaar de keuze
if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}
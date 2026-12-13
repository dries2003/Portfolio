// de drie onderdelen van de pagina die het script nodig heeft
const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

// haal het bestand met de projecten op
fetch("json/projecten.json")
    .then(response => {
        // gelukt: zet de tekst om naar een lijst. Niet gelukt: ga naar .catch
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(projecten => {
        // toestand "leeg": er staan geen projecten in het bestand
        if (projecten.length === 0) {
            melding.textContent = "Er zijn nog geen projecten. Kom later nog eens terug.";
            return;
        }
        // de melding "Projecten laden…" mag weg
        melding.textContent = "";
        // maak voor elk project een kaartje
        for (const project of projecten) {
            // een kopie van het sjabloon
            const kaartje = sjabloon.content.cloneNode(true);
            // vul de foto, de titel, de tekst en de link in
            const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;
            kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
            kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
            const link = kaartje.querySelector('[data-veld="link"]');
            link.href = project.link;
            link.textContent = "Meer over " + project.titel;
            // zet het kaartje op de pagina
            lijst.append(kaartje);
        }
    })
    .catch(fout => {
        // toestand "fout": het bestand kon niet geladen worden
        melding.textContent = "De projecten konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });
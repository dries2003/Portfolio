const kaart = L.map("kaart").setView([51.2515, 4.5020], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// mijn eigen icoon voor de marker
const logo = L.icon({
    iconUrl: "images/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

// zet de marker op de kaart, met een tekstballon
L.marker([51.2515, 4.5020], {
    icon: logo,
    alt: "Logo van Dries op de kaart, in Schoten",
    title: "Schoten, Antwerpen" 
})
    .addTo(kaart)
    .bindPopup("Schoten, Antwerpen")
    .openPopup();
// sluit het submenu als de bezoeker op Escape drukt
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.activeElement.blur();
    }
});
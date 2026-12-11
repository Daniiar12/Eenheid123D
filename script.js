
const eenheden = ["km", "hm", "dam", "m", "dm", "cm", "mm"];


const dimensieKeuze = document.querySelector("select.form-select");
const beginGetalVeld = document.getElementById("getal");
const antwoordVeld = document.querySelector('input[aria-label="Antwoord"]');
const nieuweSomKnop = document.getElementById("nieuwKnop");
const controleerKnop = document.querySelector(".btn-success");
const eenheidLabels = document.querySelectorAll(".input-group-text");


let verwachtAntwoord = 0;


function maakEenheidTekst(eenheid, dimensie) {
    if (dimensie === 2) {
        return `${eenheid}²`;
    }
    if (dimensie === 3) {
        return `${eenheid}³`;
    }
    return eenheid;
}


function kiesStartGetal() {
    const willekeurig = Math.floor(Math.random() * 999000 + 1000);
    return willekeurig / 1000;
}


function berekenAntwoord(startGetal, stapGrootte, aantalStappen) {

    return startGetal * Math.pow(stapGrootte, aantalStappen);
}


function maakNieuweSom() {
    const dimensie = Number(dimensieKeuze.value);
    const stapGrootte = Math.pow(10, dimensie);


    const beginIndex = Math.floor(Math.random() * eenheden.length);
    let doelIndex = Math.floor(Math.random() * eenheden.length);

    if (doelIndex === beginIndex) {
        doelIndex = (beginIndex + 1) % eenheden.length;
    }

    const startGetal = kiesStartGetal();
    const aantalStappen = doelIndex - beginIndex;
    verwachtAntwoord = berekenAntwoord(startGetal, stapGrootte, aantalStappen);


    beginGetalVeld.value = startGetal.toFixed(3);
    eenheidLabels[0].textContent = maakEenheidTekst(eenheden[beginIndex], dimensie);
    eenheidLabels[1].textContent = maakEenheidTekst(eenheden[doelIndex], dimensie);


    antwoordVeld.value = "";
    antwoordVeld.classList.remove("is-valid", "is-invalid");
    antwoordVeld.focus();
}


function controleerAntwoord() {

    const tekstZonderSpaties = antwoordVeld.value.trim().replace(",", ".");
    const ingevuldGetal = Number(tekstZonderSpaties);


    if (tekstZonderSpaties === "" || Number.isNaN(ingevuldGetal)) {
        antwoordVeld.classList.remove("is-valid");
        antwoordVeld.classList.add("is-invalid");
        return;
    }


    const verschil = Math.abs(ingevuldGetal - verwachtAntwoord);
    const isGoed = verschil < 1e-6;

    antwoordVeld.classList.toggle("is-valid", isGoed);
    antwoordVeld.classList.toggle("is-invalid", !isGoed);
}


nieuweSomKnop.addEventListener("click", maakNieuweSom);
dimensieKeuze.addEventListener("change", maakNieuweSom);
controleerKnop.addEventListener("click", controleerAntwoord);

antwoordVeld.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        controleerAntwoord();
    }
});


maakNieuweSom();
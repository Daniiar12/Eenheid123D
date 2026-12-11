const eenhedenBasis = ["km", "hm", "dam", "m", "dm", "cm", "mm"];

const dimensieSelect = document.querySelector("select.form-select");
const getalInput = document.getElementById("getal");
const antwoordInput = document.querySelector('input[aria-label="Antwoord"]');
const nieuwKnop = document.getElementById("nieuwKnop");
const checkKnop = document.querySelector(".btn-success");
const labels = document.querySelectorAll(".input-group-text");

let juistAntwoord = 0;

function formatEenheid(eenheid, dimensie) {
    if (dimensie === 2) return `${eenheid}²`;
    if (dimensie === 3) return `${eenheid}³`;
    return eenheid;
}

function nieuweSom() {
    const dimensie = Number(dimensieSelect.value);
    const stapFactor = Math.pow(10, dimensie); // 10, 100 of 1000

    const startIndex = Math.floor(Math.random() * eenhedenBasis.length);
    let doelIndex = Math.floor(Math.random() * eenhedenBasis.length);
    if (doelIndex === startIndex) {
        doelIndex = (startIndex + 1) % eenhedenBasis.length;
    }

    const startGetal = Math.floor(Math.random() * 999000 + 1000) / 1000;
    const verschilStappen = doelIndex - startIndex;
    juistAntwoord = startGetal * Math.pow(stapFactor, verschilStappen);

    getalInput.value = startGetal.toFixed(3);
    labels[0].textContent = formatEenheid(eenhedenBasis[startIndex], dimensie);
    labels[1].textContent = formatEenheid(eenhedenBasis[doelIndex], dimensie);

    antwoordInput.value = "";
    antwoordInput.classList.remove("is-valid", "is-invalid");
    antwoordInput.focus();
}

function controleerAntwoord() {
    const ingevuld = Number(antwoordInput.value.trim().replace(",", "."));
    if (antwoordInput.value.trim() === "" || Number.isNaN(ingevuld)) {
        antwoordInput.classList.add("is-invalid");
        return;
    }

    const klopt = Math.abs(ingevuld - juistAntwoord) < 1e-6;
    antwoordInput.classList.toggle("is-valid", klopt);
    antwoordInput.classList.toggle("is-invalid", !klopt);
}

nieuwKnop.addEventListener("click", nieuweSom);
dimensieSelect.addEventListener("change", nieuweSom);
checkKnop.addEventListener("click", controleerAntwoord);
antwoordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") controleerAntwoord();
});

nieuweSom();
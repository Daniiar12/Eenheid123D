document.getElementById("nieuwKnop").addEventListener("click", function () {
    const willekeurigGetal = Math.floor(Math.random() * 999000 + 1000) / 1000;
    document.getElementById("getal").value = willekeurigGetal.toFixed(3);
});
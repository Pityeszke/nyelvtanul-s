let selectedMagyar = null;
let selectedAngol = null;

function Start() {
    const Magyar_szavak = document.getElementById("Magyar_szavak");
    const Angol_szavak = document.getElementById("Angol_szavak");
    for (let i = 0; i < 10; i++) {
        const rnd = Math.floor(Math.random() * words.length);
        const p0 = document.createElement("p");
        const p1 = document.createElement("p");
        p0.innerHTML = `<button class="Szó" onclick="selectMagyar(${rnd})">${words[rnd].hu}</button>`;
        p1.innerHTML = `<button class="Szó" onclick="selectAngol(${rnd})">${words[rnd].en}</button>`;
        Magyar_szavak.appendChild(p0);
        Angol_szavak.appendChild(p1);
    }
}

function selectMagyar(idx) {
    selectedMagyar = idx;
    checkMatch();
}

function selectAngol(idx) {
    selectedAngol = idx;
    checkMatch();
}

function checkMatch() {
    const helyes = document.getElementById("helyes");
    var helyescount= 0;
    var roszcount= 0;
    const rosz = document.getElementById("rosz");
    if (selectedMagyar !== null && selectedAngol !== null) {
        if (selectedMagyar === selectedAngol) {
            alert("Helyes párosítás!");
            helyescount= helyescount+1;
            helyes.textContent = "Helyes megoldás: "+ helyescount
        } else {
            roszcount= roszcount+1;
            rosz.textContent = "Nem Jó: "+ roszcount
            alert("Nem megfelelő párosítás.");
        }
        selectedMagyar = null;
        selectedAngol = null;
    }
}
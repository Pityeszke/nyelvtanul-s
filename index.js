let selectedMagyar = null;
let selectedAngol = null;
let selectedMagyarBtn = null;
let selectedAngolBtn = null;
let helyescount= 0;
let roszcount= 0;

function Start() {
    const Magyar_szavak = document.getElementById("Magyar_szavak");
    const Angol_szavak = document.getElementById("Angol_szavak");
    for (let i = 0; i < 10; i++) {
        const rnd = Math.floor(Math.random() * words.length);
        const p0 = document.createElement("p");
        const p1 = document.createElement("p");
        p0.innerHTML = `<button class="Szó" onclick="selectMagyar(${rnd}, this)">${words[rnd].hu}</button>`;
        p1.innerHTML = `<button class="Szó" onclick="selectAngol(${rnd}, this)">${words[rnd].en}</button>`;
        Magyar_szavak.appendChild(p0);
        Angol_szavak.appendChild(p1);
    }
}

function selectMagyar(idx, btn) {
    selectedMagyar = idx;
    selectedMagyarBtn = btn;
    checkMatch();
}

function selectAngol(idx, btn) {
    selectedAngol = idx;
    selectedAngolBtn = btn;
    checkMatch();
}

function checkMatch() {
    const helyes = document.getElementById("helyes");
    const rosz = document.getElementById("rosz");
    if (selectedMagyar !== null && selectedAngol !== null) {
        if (selectedMagyar === selectedAngol) {
            helyescount+= 1;
            helyes.textContent = "Helyes megoldás: "+ helyescount
            selectedMagyarBtn.style.backgroundColor = "green";
            selectedAngolBtn.style.backgroundColor = "green";
        } else {
            roszcount+= 1;
            rosz.textContent = "Nem Jó: "+ roszcount
        }
        selectedMagyar = null;
        selectedAngol = null;
        selectedMagyarBtn = null;
        selectedAngolBtn = null;
    }
}
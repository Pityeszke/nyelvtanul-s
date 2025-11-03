function Start(){
    const Magyar_szavak = document.getElementById("Magyar_szavak");
    const Angol_szavak = document.getElementById("Angol_szavak");
    for(let i=0; i<10; i++){
        const rnd = Math.floor(Math.random() * words.length);
        const p0 = document.createElement("p");
        const p1 = document.createElement("p");
        p0.innerHTML = `<button id=Szó onclick=Mukszik()>${words[rnd].hu}</button>`;
        p1.innerHTML = `<button id=Szó onclick=Mukszik()>${words[rnd].en}</button>`;
        Magyar_szavak.appendChild(p0);
        Angol_szavak.appendChild(p1);
    }
}
function Mukszik(){
    alert("Mukszik");
}
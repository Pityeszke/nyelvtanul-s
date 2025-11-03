function Start(){
    const Szavakdiv = document.getElementById("Szavak");
    for(let i=0; i<words.length; i++){
        const p = document.createElement("p");
        p.textContent = `${words[i].hu} - ${words[i].en}`;
        Szavakdiv.appendChild(p);
    }
}
function aggiungi() {
    console.log("pulsante premuto");
    
    var lista = document.getElementById("tabella");
    var nome = document.getElementById("nome").value;
    var media = document.getElementById("media").value;

    var nuovaRiga = document.createElement("tr");
    var tdNome = document.createElement("td");
    var tdMedia = document.createElement("td");

    tdNome.innerText = nome;
    tdMedia.innerText = media;

    nuovaRiga.appendChild(tdNome);
    nuovaRiga.appendChild(tdMedia);
    lista.appendChild(nuovaRiga);
}

function colora() {
    var tabella = document.getElementById("tabella");
    var righe = tabella.getElementsByTagName("tr");

    for (var i = 1; i < righe.length; i++) {
        if (i % 2 === 0) {
            righe[i].style.backgroundColor = "blue";
            righe[i].style.color = "white";
        } else {
            righe[i].style.backgroundColor = "red";
            righe[i].style.color = "white";
        }
    }
}

function rendiGrassetto() {
    var tabella = document.getElementById("tabella");
    tabella.classList.add("testo-grassetto");
}

function rendiBlu() {
    var tabella = document.getElementById("tabella");
    tabella.classList.add("testo-blu");
}

function gestisciBordo() {
    var tabella = document.getElementById("tabella");
    tabella.classList.toggle("bordo-tabella");
}

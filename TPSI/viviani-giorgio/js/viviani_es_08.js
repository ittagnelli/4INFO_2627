function aggiungi() {
    let testo = document.getElementById("todo-input").value;
    let priorita = document.getElementById("priority-select").value;

    if (testo == "" || priorita == "") {
        alert("Compila tutti i campi!");
        return;
    }

    let freccia = "";
    let coloreFreccia = "";
    
    if (priorita == "alta") {
        freccia = "↑";
        coloreFreccia = "red";
    }
    if (priorita == "media") {
        freccia = "→";
        coloreFreccia = "orange";
    }
    if (priorita == "bassa") {
        freccia = "↓";
        coloreFreccia = "green";
    }

let lista = document.getElementById("todo-list");

let riga = document.createElement("tr");

let tdFreccia = document.createElement("td")
let tdTesto = document.createElement("td");
let tdCheck = document.createElement("td");
let tdDelete = document.createElement("td");

tdTesto.innerText = testo;
tdFreccia.innerText = freccia;
tdFreccia.style.color = coloreFreccia;

let btnCheck = document.createElement("button");
btnCheck.innerText ="✓";
btnCheck.classList.add("btn-check");

let btnDelete = document.createElement("button");
    btnDelete.innerText = "🗑";
    btnDelete.classList.add("btn-delete");

function barraTesto() {
    tdTesto.classList.toggle("barrato");
}

function eliminaRiga() {
    riga.remove();
}

btnCheck.addEventListener("click", barraTesto);
btnDelete.addEventListener("click", eliminaRiga);

tdCheck.append(btnCheck);
tdDelete.append(btnDelete);
riga.append(tdTesto, tdFreccia, tdCheck, tdDelete);
lista.append(riga);

   
document.getElementById("todo-input").value = "";
document.getElementById("priority-select").value = "";
}
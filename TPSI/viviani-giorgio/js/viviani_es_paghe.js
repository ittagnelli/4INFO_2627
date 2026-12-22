let somma = 0;
let contatorePaghe = 0;
let totalePresente = false;
function aggiungi(){

let dipartimento = document.getElementById("dipartimento").value;
let cognome = document.getElementById("cognome").value;
let nome = document.getElementById("nome").value;
let mese = document.getElementById("mese").value;
let importo = document.getElementById("importo").value;

if (dipartimento == "" || cognome == "" || nome == "" || mese == "" || importo == "") {
    alert("Errore: compila tutti i campi!");
    return;
}
somma = somma + (importo * 1);
contatorePaghe = contatorePaghe + 1;

let lista = document.getElementById("lista-paghe");
let riga = document.createElement("tr");
let tdDip= document.createElement("td");
let tdCognome = document.createElement("td");
let tdNome = document.createElement("td");
let tdMese = document.createElement("td");
let tdImporto = document.createElement("td");

tdDip.innerText = dipartimento;
tdCognome.innerText = cognome;
tdNome.innerText = nome;
tdMese.innerText = mese;
tdImporto.innerText = importo + " €";
    
   
tdImporto.classList.add("importo");


riga.append(tdDip, tdCognome, tdNome, tdMese, tdImporto);
lista.append(riga);

  
document.getElementById("dipartimento").value = "";
document.getElementById("cognome").value = "";
document.getElementById("nome").value = "";
document.getElementById("mese").value = "";
document.getElementById("importo").value = "";

}

function calcolaTotale() {
    if (contatorePaghe < 2) {
        alert("Inserisci almeno 2 paghe per calcolarne la somma");
        return;
    }

    let riepilogo = document.getElementById("riepilogo");

    if (totalePresente == false) {
       
        let rigaHr1 = document.createElement("tr");
        let tdHr1 = document.createElement("td");
        tdHr1.colSpan = 5;
        let linea1 = document.createElement("hr");
        tdHr1.append(linea1);
        rigaHr1.append(tdHr1);

       
        let rigaTotale = document.createElement("tr");
        
        let tdTesto = document.createElement("td");
        tdTesto.colSpan = 4;
        tdTesto.innerText = "TOTALE";

        let tdValore = document.createElement("td");
        tdValore.classList.add("importo");
        tdValore.id = "cella-totale";
        tdValore.innerText = somma + " €";

        rigaTotale.append(tdTesto, tdValore);

        
        let rigaHr2 = document.createElement("tr");
        let tdHr2 = document.createElement("td");
        tdHr2.colSpan = 5;
        let linea2 = document.createElement("hr");
        tdHr2.append(linea2);
        rigaHr2.append(tdHr2);

        
        riepilogo.append(rigaHr1, rigaTotale, rigaHr2);
        totalePresente = true;

    } else {
       
        let cellaTotale = document.getElementById("cella-totale");
        cellaTotale.innerText = somma + " €";
    }
}

// Variabile globale che ricorda la riga trovata con "Cerca" per poi aggiornarla
var rigaSelezionata = null;

// Funzione di supporto per svuotare tutti i campi di input
function svuotaCampi() {
    document.getElementById("cognome").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("indirizzo").value = "";
    document.getElementById("telefono").value = "";
}

// 1. Inserisce un nuovo contatto (Pulsante 2: Salva)
function salvaContatto() {
    var cognome = document.getElementById("cognome").value;
    var nome = document.getElementById("nome").value;
    var indirizzo = document.getElementById("indirizzo").value;
    var telefono = document.getElementById("telefono").value;

    if (!cognome || !nome || !indirizzo || !telefono) {
        alert("Errore: compila tutti i campi prima di salvare!");
        return;
    }

    var tbody = document.querySelector("#rubrica tbody");
    var tr = document.createElement("tr");
    tr.innerHTML = "<td>" + cognome + "</td>" +
                   "<td>" + nome + "</td>" +
                   "<td>" + indirizzo + "</td>" +
                   "<td>" + telefono + "</td>" +
                   "<td><button onclick='rimuoviContatto(this)'>Rimuovi</button></td>";

    tbody.appendChild(tr);
    rigaSelezionata = null;
    svuotaCampi();
}

// 2. Rimuove il contatto della riga corrispondente (Pulsante 4: Rimuovi)
function rimuoviContatto(bottone) {
    var riga = bottone.parentNode.parentNode;
    if (riga === rigaSelezionata) {
        rigaSelezionata = null;
    }
    riga.remove();
}

// 3. Cerca un contatto per cognome o telefono e lo mostra sopra (Pulsante 1: Cerca)
function cercaContatto() {
    var cognomeCercato = document.getElementById("cognome").value.toLowerCase();
    var telefonoCercato = document.getElementById("telefono").value;

    if (!cognomeCercato && !telefonoCercato) {
        alert("Inserisci un cognome o un numero di telefono da cercare!");
        return;
    }

    var tbody = document.querySelector("#rubrica tbody");
    var righe = tbody.querySelectorAll("tr");

    // Partiamo da i = 2 per saltare intestazione (0) e riga degli input (1)
    for (var i = 2; i < righe.length; i++) {
        var celle = righe[i].querySelectorAll("td");
        var cogRiga = celle[0].textContent.toLowerCase();
        var telRiga = celle[3].textContent;

        if ((cognomeCercato !== "" && cogRiga === cognomeCercato) ||
            (telefonoCercato !== "" && telRiga === telefonoCercato)) {

            // Carica i dati nei 4 input in alto
            document.getElementById("cognome").value = celle[0].textContent;
            document.getElementById("nome").value = celle[1].textContent;
            document.getElementById("indirizzo").value = celle[2].textContent;
            document.getElementById("telefono").value = celle[3].textContent;

            // Salva il riferimento a questa riga per l'eventuale "Aggiorna"
            rigaSelezionata = righe[i];
            return;
        }
    }

    alert("Contatto non trovato!");
}

// 4. Aggiorna i dati del contatto ricercato (Pulsante 3: Aggiorna)
function aggiornaContatto() {
    if (!rigaSelezionata) {
        alert("Cerca prima un contatto da modificare!");
        return;
    }

    var cognome = document.getElementById("cognome").value;
    var nome = document.getElementById("nome").value;
    var indirizzo = document.getElementById("indirizzo").value;
    var telefono = document.getElementById("telefono").value;

    if (!cognome || !nome || !indirizzo || !telefono) {
        alert("Compila tutti i campi prima di aggiornare!");
        return;
    }

    var celle = rigaSelezionata.querySelectorAll("td");
    celle[0].textContent = cognome;
    celle[1].textContent = nome;
    celle[2].textContent = indirizzo;
    celle[3].textContent = telefono;

    rigaSelezionata = null;
    svuotaCampi();
}

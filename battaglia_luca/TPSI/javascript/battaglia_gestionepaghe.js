var cellaTotale = null;
var cellaMedia = null;

// Funzione di supporto per segnare eventuali righe TOTALE/MEDIA già presenti nell'HTML
function controllaRiepilogoEsistente() {
    var tbody = document.querySelector("#paghe tbody");
    var righe = tbody.querySelectorAll("tr");

    for (var i = 2; i < righe.length; i++) {
        if (righe[i].textContent.includes("TOTALE")) {
            righe[i].className = "riga-riepilogo";
            cellaTotale = righe[i].querySelector(".importo");
        } else if (righe[i].textContent.includes("MEDIA")) {
            righe[i].className = "riga-riepilogo";
            cellaMedia = righe[i].querySelector(".importo");
        } else if (righe[i].querySelector("hr")) {
            righe[i].className = "riga-riepilogo";
        }
    }
}

// 1. Aggiunge una nuova paga
function aggiungiPaga() {
    controllaRiepilogoEsistente();
    var tbody = document.querySelector("#paghe tbody");

    var dip = document.getElementById("dipartimento").value;
    var cog = document.getElementById("cognome").value;
    var nom = document.getElementById("nome").value;
    var mes = document.getElementById("mese").value;
    var imp = document.getElementById("importo").value;

    if (!dip || !cog || !nom || !mes || !imp) {
        alert("Compila tutti i campi!");
        return;
    }
    if (Number(imp) < 500) {
        alert("L'importo deve essere almeno 500 €!");
        return;
    }

    // Trasforma "2024-07" in "July 2024"
    var mesi = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
    var parti = mes.split("-");
    var meseTesto = mesi[Number(parti[1]) - 1] + " " + parti[0];

    var tr = document.createElement("tr");
    tr.innerHTML = "<td>" + dip + "</td>" +
                   "<td>" + cog + "</td>" +
                   "<td>" + nom + "</td>" +
                   "<td>" + meseTesto + "</td>" +
                   "<td class='importo'>" + Number(imp) + " €</td>";

    // Inserisce sopra a TOTALE/MEDIA se ci sono già
    var riepilogo = tbody.querySelector(".riga-riepilogo");
    if (riepilogo) {
        tbody.insertBefore(tr, riepilogo);
    } else {
        tbody.appendChild(tr);
    }

    // Svuota i campi
    document.getElementById("dipartimento").value = "";
    document.getElementById("cognome").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("mese").value = "";
    document.getElementById("importo").value = "";
}

// Calcola somma e numero di paghe presenti
function calcolaDati() {
    controllaRiepilogoEsistente();
    var tbody = document.querySelector("#paghe tbody");
    var righe = tbody.querySelectorAll("tr");
    var somma = 0;
    var quante = 0;

    for (var i = 2; i < righe.length; i++) {
        if (righe[i].className !== "riga-riepilogo") {
            var td = righe[i].querySelector(".importo");
            if (td) {
                somma += parseFloat(td.textContent);
                quante++;
            }
        }
    }
    return { somma: somma, quante: quante };
}

// Crea il blocco TOTALE o MEDIA con gli <hr>
function creaRiepilogo(nome, valore) {
    var tbody = document.querySelector("#paghe tbody");
    tbody.insertAdjacentHTML("beforeend",
        "<tr class='riga-riepilogo'><td colspan='5'><hr></td></tr>" +
        "<tr class='riga-riepilogo'><td colspan='4'>" + nome + "</td><td class='importo'>" + valore + " €</td></tr>" +
        "<tr class='riga-riepilogo'><td colspan='5'><hr></td></tr>"
    );
    var celle = tbody.querySelectorAll(".riga-riepilogo .importo");
    return celle[celle.length - 1];
}

// 2. Calcola e aggiorna TOTALE
function calcolaTotale() {
    var dati = calcolaDati();
    if (dati.quante < 2) {
        alert("Servono almeno 2 paghe!");
        return;
    }
    if (!cellaTotale) {
        cellaTotale = creaRiepilogo("TOTALE", dati.somma);
    } else {
        cellaTotale.textContent = dati.somma + " €";
    }
}

// 3. Calcola e aggiorna MEDIA
function calcolaMedia() {
    var dati = calcolaDati();
    if (dati.quante < 2) {
        alert("Servono almeno 2 paghe!");
        return;
    }
    var media = Math.round((dati.somma / dati.quante) * 100) / 100;
    if (!cellaMedia) {
        cellaMedia = creaRiepilogo("MEDIA", media);
    } else {
        cellaMedia.textContent = media + " €";
    }
}

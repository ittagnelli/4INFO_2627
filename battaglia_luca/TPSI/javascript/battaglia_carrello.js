// 1 e 2. Aggiunge un prodotto al carrello (NON calcola il totale)
function aggiungiProdotto() {
    var prodotto = document.getElementById("prodoo").value;
    var quantita = Number(document.getElementById("qty").value);
    var costo = Number(document.getElementById("costo").value);

    if (prodotto === "" || quantita < 1 || costo <= 0) {
        alert("Inserisci un prodotto valido, quantità almeno 1 e costo maggiore di 0!");
        return;
    }

    var prezzoFinale = Math.round((quantita * costo) * 100) / 100;
    var tbody = document.querySelector("#carrello tbody");

    var tr = document.createElement("tr");
    tr.innerHTML = "<td>" + prodotto + "</td>" +
                   "<td><input type='number' min='1' value='" + quantita + "' onchange='aggiornaRiga(this)'></td>" +
                   "<td>" + costo + " €</td>" +
                   "<td class='importo'>" + prezzoFinale + " €</td>" +
                   "<td><span class='material-icons icon-remove' onclick='rimuoviProdotto(this)'>remove_shopping_cart</span></td>";

    // Se il TOTALE è già stato creato in precedenza, inserisce il prodotto sopra di esso
    var rigaTotale = tbody.querySelector(".riga-totale");
    if (rigaTotale) {
        tbody.insertBefore(tr, rigaTotale);
    } else {
        tbody.appendChild(tr);
    }

    // Svuota i campi
    document.getElementById("prodoo").value = "";
    document.getElementById("qty").value = "";
    document.getElementById("costo").value = "";
}

// 3 e 4. Aggiorna il prezzo della singola riga (e il totale SOLO se già stato creato con Σ)
function aggiornaRiga(inputQty) {
    var quantita = Number(inputQty.value);

    if (quantita < 1) {
        quantita = 1;
        inputQty.value = 1;
    }

    var riga = inputQty.parentNode.parentNode;
    var celle = riga.querySelectorAll("td");

    var costoUnitario = parseFloat(celle[2].textContent);
    var nuovoImporto = Math.round((quantita * costoUnitario) * 100) / 100;

    celle[3].textContent = nuovoImporto + " €";

    // Aggiorna il totale SOLO se l'utente aveva già premuto Σ
    if (document.getElementById("valore-totale")) {
        calcolaTotale();
    }
}

// 6. Rimuove il prodotto (e aggiorna il totale SOLO se già stato creato con Σ)
function rimuoviProdotto(icona) {
    var riga = icona.parentNode.parentNode;
    riga.remove();

    if (document.getElementById("valore-totale")) {
        calcolaTotale();
    }
}

// 5. Crea e calcola il TOTALE quando premi il pulsante Σ (functions)
function calcolaTotale() {
    var tbody = document.querySelector("#carrello tbody");
    var righe = tbody.querySelectorAll("tr");
    var totale = 0;

    for (var i = 2; i < righe.length; i++) {
        if (righe[i].className !== "riga-totale") {
            var tdImporto = righe[i].querySelector(".importo");
            if (tdImporto) {
                totale += parseFloat(tdImporto.textContent);
            }
        }
    }

    totale = Math.round(totale * 100) / 100;

    var cellaTotale = document.getElementById("valore-totale");
    if (!cellaTotale) {
        tbody.insertAdjacentHTML("beforeend",
            "<tr class='riga-totale'><td colspan='4'><hr></td></tr>" +
            "<tr class='riga-totale'><td colspan='3'>TOTALE</td><td id='valore-totale' class='importo'>" + totale + " €</td></tr>"
        );
    } else {
        cellaTotale.textContent = totale + " €";
    }
}

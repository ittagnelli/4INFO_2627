let totaleCarrello = 0;
let contatoreProdotti = 0;
let totalePresente = false;

function aggiungi(){
    let prodotto = document.getElementById("prodoo").value;
    let qty = document.getElementById("qty").value;
    let costo = document.getElementById("costo").value;

    if(prodotto == "" || qty == "" || costo == ""){

        alert("inserisci tutti i valori");
        return;
    }

    qty = qty * 1;
    costo = costo * 1;

    if(qty <= 1){
        alert("inserisci un valore maggiore o uguale a 1");
        return;
    }

let contatoreProdotti = contatoreProdotti + 1;
let importo = qty * costo;
let totaleCarrello = totaleCarrello + importo;

let lista = document.getElementById("lista-prodotti");
let riga = document.createElement("tr");

let tdProdotto = document.createElement("td");
tdProdotto.innerText = prodotto;

let tdQty = document.createElement("td");
let inputQty = document.createElement("input");
inputQty.type = "number";
inputQty.min = "1";
inputQty.value = qty;
tdQty.append(inputQty);

let tdCosto = document.createElement("td");
tdCosto.innerText = costo + " €";




}
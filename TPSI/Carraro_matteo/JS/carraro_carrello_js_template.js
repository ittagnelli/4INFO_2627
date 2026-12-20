function getValue(oggetto){
    return document.getElementById(oggetto).value
}

function getClass(oggetto){
    return document.getElementsByClassName(oggetto)
}


function add() {
    const prodotto = getValue('prodotto')
    const quantità = getValue('qty')
    const costo = getValue('costo')
    const tbody = document.getElementById('tbody')
    const riga = document.createElement('tr')
    let rigaID = Date.now()
    riga.id = rigaID
    if (prodotto == '' || costo == '' || quantità < 1){
        alert("campi non validi")
    }
    else{
    const inp_quant = document.createElement('input')
    let cella = []
    tbody.prepend(riga)
    for(let i = 0; i < 4; i++){
        cella[i]= document.createElement('td')
        riga.append(cella[i])
    }
    cella[0].innerText = prodotto
    cella[1].append(inp_quant)
    inp_quant.type = 'number'
    inp_quant.value = quantità
    cella[2].innerText = costo + ' €'
    cella[3].classList.add('importo')
    cella[3].innerText = (costo*quantità)
    

}       
}

function totale() {
    let costi = getClass('importo')
    let sum = 0
    for (let i = 0; i < costi.length; i++) {
        sum = sum + Number(costi[i].innerText)
    }
    let complessivo = document.getElementById('complessivo')
    complessivo.innerText = sum + ' €'
    complessivo.style.fontWeight = 'bold'
}
function change(){
    let nome = document.getElementById('nome').value
    let media = document.getElementById('media').value
    let tabella = document.getElementById('tab')
    let riga = document.createElement('tr')
    let cella1 = document.createElement('td')
    let cella2 = document.createElement('td')
    cella1.innerText = nome
    cella2.innerText = media
    tabella.append(riga)
    riga.append(cella1)
    riga.append(cella2)
}

function colore(){
    righe = document.getElementsByTagName('tr')
    for (let i = 0; i < righe.length; i++) {
        if (i%2==0) {
            righe[i].style.backgroundColor='blue'
        }
        else
        {
            righe[i].style.backgroundColor='red'
        }
    }
}

function Grass() {
    let tb = document.getElementById('tab')
    tb.classList.toggle('grassetto')
}

function Blue(){
    let tb = document.getElementById('tab')
    tb.classList.toggle('colore')
    
}

function Bordo(){
    let tb = document.getElementById('tab')
    tb.classList.toggle('bordo')
}
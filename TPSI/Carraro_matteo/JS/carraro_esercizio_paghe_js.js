
    function getIm() {
        const valore = document.getElementById('importo').value
        return valore
    }

    function aggiungi(){
        const dep = document.getElementById('dipartimento').value;
        const cognome = document.getElementById('cognome').value;
        const nome = document.getElementById('nome').value;
        const mese = document.getElementById('mese').value;
        let importo = getIm()
        if ((dep != 'Finanza' && dep != 'Marketing' && dep != 'Legale' && dep != 'Produzione' && dep != 'Engineering') || (cognome == '' || nome == '' || mese == '' || importo == '')) {
            alert("Errore: campo mancante o non valido");
        }
        else{
            const tabella = document.getElementById('tb');
            let riga = document.createElement('tr');
            tabella.prepend(riga)
            let cella = []
            for (let i = 0; i < 5; i++) {       
                cella[i] = document.createElement('td');
                riga.append(cella[i])
            }
            cella[0].innerText = dep
            cella[1].innerText = cognome
            cella[2].innerText = nome
            cella[3].innerText = mese
            cella[4].innerText = importo
            cella[4].classList.add('importo')
            cella[4].classList.add('costi')

        }
    }

    function somma() {
        let costi = document.getElementsByClassName('costi')
        const totale = document.getElementById('tot')
        let importo = getIm()
        let sum = 0
        if (costi.length >= 2) {
            for (let i = 0; i < costi.length; i++) {
                sum += importo*1;
            }
            totale.innerText = sum
        }
    }

    function media() {
        const media = document.getElementById('media')
        let costi = document.getElementsByClassName('costi')
        let sum = 0
        let risultato
        for (let i = 0; i < costi.length; i++) {
            sum += costi[i].innerText*1
            risultato = sum/costi.length
        }
        media.innerText = risultato + ' €'

    }
function add() {
    let todo = document.getElementById("inp").value;
    let choice = document.getElementById("cho").value;
    
    if (todo == '') {
        alert("Non hai inserito niente!");
    }
    else {
        let tbody = document.getElementById("tb");
        let riga = document.createElement("tr");
        tbody.append(riga);
        
        let cella = [];
        for (let i = 0; i < 4; i++) {
            cella[i] = document.createElement("td");
            riga.append(cella[i]);
        }
        
        cella[0].innerText = todo;
        
        let idUnico = Date.now();
        
        // Bottone spunta dentro cella[2]
        let b1 = document.createElement("button");
        cella[2].append(b1);
        b1.innerText = "✔️";
        b1.classList.add("add");
        cella[0].id = "testo_" + idUnico;
        b1.id = cella[0].id;
        b1.addEventListener('click', check);
        
        // Bottone cestino dentro cella[3]
        let b2 = document.createElement("button");
        cella[3].append(b2);
        b2.innerText = "🗑️";
        b2.classList.add("add");
        riga.id = idUnico;
        b2.id = riga.id;
        b2.addEventListener('click', rm);
        
        // Priorità dentro cella[1]
        if (choice == 'Bassa') {
            cella[1].innerText = '⬇️';
        }
        else if (choice == 'Media') {
            cella[1].innerText = '➡️';
        }
        else if (choice == 'Alta') {
            cella[1].innerText = '⬆️';
        }
    }
}

function check(sender) {
    let testo = document.getElementById(sender.srcElement.id);
    testo.classList.toggle('barrato');
}

function rm(sender) {
    let rig = document.getElementById(sender.srcElement.id);
    rig.remove();
}

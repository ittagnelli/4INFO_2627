let animale1 = {
    tipo: "cane",
    nome: "oscar",
    anni: 33,
    verso: function abbaiare() {console.log(`${this.nome} sta abbaiando`);},
    nota: function razza() {console.log(`Questo ${this.tipo} è un aski`);},
    
    enumera: function enumera() {
        for (let i = 0; i < Object.keys(this).length - 3; i++) {
            console.log(`${Object.keys(this)[i]} : ${this[Object.keys(this)[i]]}`);
        }
    }
};

let animale2 = {
    tipo: "gatto",
    nome: "sped",
    anni: 5,
    verso: function miagolare() {console.log(`${this.nome} sta miagolando`);},
    nota: function razza() {console.log(`Questo ${this.tipo} è un siamese`);},
    
    enumera: function enumera() {
        for (let i = 0; i < Object.keys(this).length - 3; i++) {
            console.log(`${Object.keys(this)[i]} : ${this[Object.keys(this)[i]]}`);
        }
    }
};


let automobile1 = {
    colore: "rosso",
    marca: "mercedes",
    proprietario: "Joel",
    guida: function partire() {console.log(`La ${this.marca} di ${this.proprietario} è partita`);},
    aspetto: function vernice() {console.log(`Questa ${this.marca} è di colore ${this.colore}`);},
    
    enumera: function enumera() {
        for (let i = 0; i < Object.keys(this).length - 3; i++) {
            console.log(`${Object.keys(this)[i]} : ${this[Object.keys(this)[i]]}`);
        }
    }
};

let automobile2 = {
    colore: "nera",
    marca: "audi",
    proprietario: "Marco",
    guida: function partire() {console.log(`La ${this.marca} di ${this.proprietario} è partita`);},
    aspetto: function vernice() {console.log(`Questa ${this.marca} è di colore ${this.colore}`);},
    
    enumera: function enumera() {
        for (let i = 0; i < Object.keys(this).length - 3; i++) {
            console.log(`${Object.keys(this)[i]} : ${this[Object.keys(this)[i]]}`);
        }
    }
};


let poligono1 = {
    lati: 3,
    figura: "triangolo",
    tipo: "rettangolo",
    descrivi: function info() {console.log(`Questo ${this.figura} è ${this.tipo}`);},
    misura: function contaLati() {console.log(`Il ${this.figura} ha ${this.lati} lati`);},
    
    enumera: function enumera() {
        for (let i = 0; i < Object.keys(this).length - 3; i++) {
            console.log(`${Object.keys(this)[i]} : ${this[Object.keys(this)[i]]}`);
        }
    }
};

let poligono2 = {
    lati: 4,
    figura: "quadrilatero",
    tipo: "quadrato",
    descrivi: function info() {console.log(`Questo ${this.figura} è ${this.tipo}`);},
    misura: function contaLati() {console.log(`Il ${this.figura} ha ${this.lati} lati`);},
    
    enumera: function enumera() {
        for (let i = 0; i < Object.keys(this).length - 3; i++) {
            console.log(`${Object.keys(this)[i]} : ${this[Object.keys(this)[i]]}`);
        }
    }
};

animale1.enumera();
animale2.enumera();
automobile1.enumera();
automobile2.enumera();
poligono1.enumera();
poligono2.enumera();

let autombile = {
    colore:"nero",
    marca:"audi",
    targa:"FJ23LK932",
    anno:"2012",
    proprietario:"Marco",
    app: function app() {console.log(`Quest'auto è di ${this.proprietario}`) },
    speed: function vel(par){console.log(`Quest'auto va fino a ${par} km/h`)},
    color: function color() {console.log(`Quest'auto è di colore ${this.colore}`)}

}

autombile.app()
autombile.speed(200)
autombile.color()
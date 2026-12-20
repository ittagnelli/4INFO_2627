function somma(par){
    s = 0
    par = Number(par)
    for (let i = 0; i < par+1; i++) {
        s = s + i
    }
    return s
}

let t = prompt("inserisci numero")
console.log(somma(3))
console.log(somma(t))

function calcolaDifferenza(orario1, orario2) {
    let secondi = (orario1.h * 3600) + (orario1.m * 60) + orario1.s;
    let secondi1 = (orario2.h * 3600) + (orario2.m * 60) + orario2.s;

    
    let diff_s = Math.trunc(secondi - secondi1);

    let diffMs = diff_s * 1000;
    let diffMin = diff_s / 60;
    let diffOre = Math.trunc(diff_s / 3600);

    return {
        ms: diffMs,
        secondi: diff_s,
        minuti: diffMin,
        ore: diffOre
    };
}


let t1 = { h: 15, m: 30, s: 0 };
let t2 = { h: 12, m: 0, s: 0 };

let risultato1 = calcolaDifferenza(t1, t2);
console.log("Differenza tra 15:30:00 e 12:00:00:", risultato1);

let t3 = { h: 18, m: 45, s: 30 };
let t4 = { h: 16, m: 15, s: 0 };

let risultato2 = calcolaDifferenza(t3, t4);
console.log("Differenza tra 18:45:30 e 16:15:00:", risultato2);

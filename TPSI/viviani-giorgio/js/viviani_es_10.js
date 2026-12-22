const utente = {
    nome: "giug",
    cognome: "vivs",
    eta: "12",
    altezza: "274 cm",
    aura: "tutta"
}

let chiavi = Object.keys(utente);

for (let i = 0; i < chiavi.length; i++) {
  let chiave = chiavi[i];
  console.log(chiave + ": " + utente[chiave]);
}
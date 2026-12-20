utente = {
    nome : "marco",
    cognome : "rossi",
    eta : "15"
}

for (let i = 0; i < Object.keys(utente).length; i++) {
    console.log(`la chiave ${Object.keys(utente)[i]} è ${utente[Object.keys(utente)[i]]}`)
}
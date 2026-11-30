function addplayer() {
    const listaa= document.getElementById("lista")
    const cognus=document.getElementById("cognome").value
    const player=document.createElement("li")
    player.innerText= cognus
    listaa.append(player)
}
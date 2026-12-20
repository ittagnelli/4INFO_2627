function modifica_stile(){
    titoli_h1 = document.getElementsByTagName('h1')
    for (let i = 0; i < titoli_h1.length; i++) {
        titoli_h1[i].style.color='red';   
    }
    titoli_h2 = document.getElementsByTagName('h2')
    for(let i = 0; i < titoli_h2.length; i++){
        titoli_h2[i].style.color = 'blue';
        titoli_h2[i].style.backgroundColor = 'yellow';
        titoli_h2[i].style.fontSize = '40px';

    }

    document.getElementById('par1').style.color = 'red'
    document.getElementById('par4').style.color='red'
    document.getElementById("par2").style.color = "Green";
    document.getElementById("par5").style.color = "Green";
    document.getElementById("par8").style.color = "Green";
    document.getElementById("par3").style.textTransform = "Uppercase";
    document.getElementById("par3").style.backgroundColor = "Cyan";
    document.getElementById("par6").style.textTransform = "Uppercase";
    document.getElementById("par7").style.fontStyle = "Italic";
}
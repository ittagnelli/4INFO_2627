function modifica_stile() {
    let fun1 = document.querySelectorAll('h1')
    for (let i = 0; i < fun1.length; i++) {
        fun1[i].style.color='red'
    }
    
    let fun2 = document.querySelectorAll('h2')
    for (let i = 0; i < fun2.length; i++) {
        fun2[i].style.color='blue'
        fun2[i].style.backgroundColor='yellow'
        

    }
}
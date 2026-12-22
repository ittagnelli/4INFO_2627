function orario(){
    let ora={
        ore:12,
        minuti:25,
        secondi:45,
    }

    let ora2={
        ore:17,
        minuti:15,
        secondi:33,
    }

    let diff_ora=ora.ore-ora2.ore;
    let diff_min=ora.minuti-ora2.minuti;
    let diff_sec=ora.secondi-ora2.secondi;

    console.log('Il numero di ore che separa i due orari: ',diff_ora,' ore');
    console.log('Minuti che separa i due orari: ',diff_min,' minuti');
    console.log('I secondi che separano i due orari: ',diff_sec,'s');
}

orario()
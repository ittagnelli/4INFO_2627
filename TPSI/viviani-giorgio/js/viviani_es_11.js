function creaAutomobile(marca, modello, anno, colore, velocita) {
    return {
    
      marca: marca,
      modello: modello,
      anno: anno,
      colore: colore,
      velocita: velocita,
    accelera() {
        this.velocita += 10;
        console.log(`${this.marca} ${this.modello} accelera a ${this.velocita} km/h`);
      },
  
      frena() {
        this.velocita -= 10;
        if (this.velocita < 0) {
          this.velocita = 0;
        }
        console.log(`${this.marca} ${this.modello} rallenta a ${this.velocita} km/h`);
      },
  
      mostraInfo() {
        console.log(`Auto: ${this.marca} ${this.modello} (${this.anno}), colore ${this.colore}`);
      }
    };
  }

  S



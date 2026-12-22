function stampaAttributi(oggetto) {
    for (let chiave in oggetto) {
      if (typeof oggetto[chiave] !== "function") {
        console.log(chiave);
      }
    }
  }
  
  function creaAnimale(specie, nome, eta) {
    return {
  
      specie: specie,
      nome: nome,
      eta: eta,
  
      verso: function() {
        console.log(`${this.nome} (${this.specie}) fa un verso!`);
      },
      dormi: function() {
        console.log(`${this.nome} sta dormendo.`);
      },
  
      enumera: function() {
        console.log(`Attributi di Animale (${this.nome}):`);
        stampaAttributi(this);
      }
    };
  }
  
  
  function creaAutomobile(marca, modello, alimentazione) {
    return {
  
      marca: marca,
      modello: modello,
      alimentazione: alimentazione,
  
      accendi: function() {
        console.log(`${this.marca} ${this.modello} accesa.`);
      },
      rifornisci: function() {
        console.log(`Rifornimento di ${this.alimentazione} completato.`);
      },
  
      enumera: function() {
        console.log(`Attributi di Automobile (${this.marca} ${this.modello}):`);
        stampaAttributi(this);
      }
    };
  }
  
  function creaPoligono(tipo, numeroLati, lato) {
    return {
  
      tipo: tipo,
      numeroLati: numeroLati,
      lato: lato,
  
      calcolaPerimetro: function() {
        console.log(`Perimetro del ${this.tipo}: ${this.numeroLati * this.lato}`);
      },
      descrivi: function() {
        console.log(`Poligono: ${this.tipo} con ${this.numeroLati} lati.`);
      },
  
      enumera: function() {
        console.log(`Attributi di Poligono (${this.tipo}):`);
        stampaAttributi(this);
      }
    };
  }
  
  const animale1 = creaAnimale("Cane", "Rex", 4);
  const animale2 = creaAnimale("Gatto", "Micio", 2);
  
  const auto1 = creaAutomobile("Fiat", "500", "Benzina");
  const auto2 = creaAutomobile("Tesla", "Model 3", "Elettrica");
  
  const poligono1 = creaPoligono("Quadrato", 4, 5);
  const poligono2 = creaPoligono("Triangolo equilatero", 3, 6);
  
  const tuttiGliOggetti = [animale1, animale2, auto1, auto2, poligono1, poligono2];
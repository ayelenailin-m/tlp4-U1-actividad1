String.prototype.concatenarPalabra = function (palabra) {
  return `${this} ${palabra}`;
};

let hola = "que tal?";
let chau = hola.concatenarPalabra("cómo estás?");

console.log(chau);

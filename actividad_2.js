// ! propiedad privada
class CuentaBancaria {
  #saldo;

  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial >= 0 ? saldoInicial : 0;
  }

  setDepositar(monto) {
    if (monto > 0) {
      this.#saldo += monto;
      console.log(`depositaste: $${monto}, ahora tienes: $${this.#saldo}`);
    } else {
      console.log("no se puede depositar un monto negativo");
    }
  }

  setExtraer(monto) {
    if (monto <= this.#saldo) {
      this.#saldo -= monto;
      console.log(`sacaste $${monto}, ahora tenes: $${this.#saldo}`);
    } else {
      console.log("Fondo insuficiente");
    }
  }

  get saldo() {
    return this.#saldo;
  }

  set saldo(saldoNuevo) {
    if (saldoNuevo >= 0) {
      this.#saldo += saldoNuevo;
    } else {
      console.log("no se puede tener saldo negativo");
    }
  }

  getConsultarSaldo() {
    console.log(`Tu saldo actual es $${this.#saldo}`);
  }
}
// instanciación
const cuenta = new CuentaBancaria("Ayelen", 5000000);
console.log(
  `Cuenta creada para ${cuenta.titular} con saldo inicial de $${cuenta.saldo}`
);

// usando los métodos
cuenta.setDepositar(6900);
cuenta.setExtraer(193000);
cuenta.getConsultarSaldo();
cuenta.setExtraer(50000000);

// usando de getters y setters
console.log(cuenta.saldo);
cuenta.saldo = 1000;
console.log(cuenta.saldo);

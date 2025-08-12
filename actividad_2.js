// ! propiedad privada
class CuentaBancaria {
  #saldo;

  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial >= 0 ? saldoInicial : 0;
  }

  depositar(monto) {
    this.#saldo += monto;
    console.log(`depositaste: ${monto}, ahora tienes: ${this.#saldo}`);
  }

  extraer(monto) {
    if (monto <= this.#saldo) {
      this.#saldo -= monto;
      console.log(`sacaste ${monto}, ahora tenes: ${this.#saldo}`);
    } else {
      console.log("Fondo insuficiente");
    }
  }

  get saldo() {
    return this.#saldo;
  }

  set saldo(saldoNuevo) {
    if (saldoNuevo >= 0) {
      this.#saldo = saldoNuevo;
    } else {
      console.log("no se puede tener saldo negativo");
    }
  }

  consultarSaldo() {
    console.log(`Tu saldo actual es $${this.#saldo}`);
  }
}
// instanciación
const cuenta = new CuentaBancaria("Ayelen", 5000000);
cuenta.depositar(6900);
cuenta.extraer(193000);
cuenta.consultarSaldo();
cuenta.extraer(50000000);

console.log(cuenta.saldo);

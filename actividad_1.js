// ! funcion construtora
function CuentaBancaria(titular, saldoInicial) {
  this.titular = titular;
  this.saldo = saldoInicial;
}

// agrego métodos al prototipo
CuentaBancaria.prototype.depositar = function (monto) {
  this.saldo += monto;
  console.log(` depositaste: ${monto}, ahora tienes: ${this.saldo}`);
};

CuentaBancaria.prototype.extraer = function (monto) {
  if (monto <= this.saldo) {
    this.saldo -= monto;
    console.log(`sacaste ${monto}, ahora tenes: ${this.saldo}`);
  } else {
    console.log("Saldo insuficiente");
  }
};

CuentaBancaria.prototype.consultarSaldo = function () {
  console.log("Tu saldo actual es: " + this.saldo);
};

// instanciación
const cuenta = new CuentaBancaria("Ailin", 2000000);

cuenta.depositar(300500);
cuenta.extraer(149000);
cuenta.consultarSaldo();

function ConsultarSaldo() {
  console.log("Saldo actual:", Saldo);
  Movimientos.push(`Consulta de saldo - ${new Date().toLocaleString()}`);
}

function Consignar() {
  let Deposito = parseFloat(prompt("Ingrese el monto a consignar:"));
  if (Deposito > 0) {
    Saldo += Deposito;
    Movimientos.push(`Consignación de ${Deposito} - ${new Date().toLocaleString()}`);
    console.log("Consignación exitosa. Nuevo saldo:", Saldo);
  } else {
    console.log("Monto inválido.");
  }
}

function Retirar() {
  let Retiro = parseFloat(prompt("Ingrese el monto a retirar:"));
  if (Retiro > 0 && Retiro <= Saldo) {
    Saldo -= Retiro;
    Movimientos.push(`Retiro de ${Retiro} - ${new Date().toLocaleString()}`);
    console.log("Retiro exitoso. Nuevo saldo:", Saldo);
  } else {
    console.log("Fondos insuficientes o monto inválido.");
  }
}

function ConsultarMovimientos() {
  console.log("Historial de movimientos:");
  if (Movimientos.length === 0) {
    console.log("No hay movimientos registrados.");
  } else {
    Movimientos.forEach(mov => console.log(mov));
  }
}

function CambiarContrasena() {
  let actual = prompt("Ingrese su contraseña actual:");
  if (actual === Clave) {
    let nueva = prompt("Ingrese la nueva contraseña:");
    Clave = nueva;
    console.log("Contraseña cambiada con éxito.");
    Movimientos.push(`Cambio de contraseña - ${new Date().toLocaleString()}`);
  } else {
    console.log("Contraseña incorrecta.");
  }
}

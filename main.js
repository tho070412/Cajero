let Nombre = "paco";
let Clave = "1234";
let Saldo = 500;
let Movimientos = []; // historial de transacciones

function Registrar() {
  Nombre = prompt("Ingrese su nombre de usuario:");
  Clave = prompt("Cree una contraseña:");
  Saldo = parseFloat(prompt("Ingrese su saldo inicial:"));
  console.log("Usuario registrado con éxito.");
}

function Iniciar() {
  let Intentos = 3;
  while (Intentos > 0) {
    let usuarioIngresado = prompt("Ingrese el usuario: ");
    let ClaveIngresada = prompt("Ingrese la clave: ");
    if (usuarioIngresado === Nombre && ClaveIngresada === Clave) {
      console.log("Bienvenido,", Nombre);
      Menu();
      return;
    } else {
      Intentos--;
      console.log("Clave incorrecta. Intentos restantes:", Intentos);
    }
  }
  console.log("Cuenta bloqueada por 24 horas, comunícate con tu banco.");
}

function Menu() {
  let Opcion;
  do {
    Opcion = parseInt(prompt(`
      Elija una opción:
      1. Consultar saldo
      2. Consignar
      3. Retirar
      4. Consultar movimientos
      5. Cambiar contraseña
      6. Salir
    `));

    switch (Opcion) {
      case 1:
        ConsultarSaldo();
        break;
      case 2:
        Consignar();
        break;
      case 3:
        Retirar();
        break;
      case 4:
        ConsultarMovimientos();
        break;
      case 5:
        CambiarContrasena();
        break;
      case 6:
        console.log("Sesión cerrada.");
        break;
      default:
        console.log("Opción inválida.");
    }
  } while (Opcion !== 6);
}


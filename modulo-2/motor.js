const NOMBRE_EMPRESA = "Entre Vistas";
let nombreCliente = "Pedro Alvarez";
let servicioElegido = "Entrevista grupal";
let precioServicio = 25000;
let horarioElegido = "17:00"
let fechaElegida = "12/12/2026"
let horarioDisponible = true;
// let horarioDisponible = false;
let fechaDisponible = true;
// let fechaDisponible = false;
let codigoCupon = "PROMOV1STA";
// let codigoCupon = "PROM0V1ST1";
let reservaAprobada = false;

console.log(`\n--------------------------------`);
console.log(`¡Bienvenido a ${NOMBRE_EMPRESA}!`);
console.log(`Procesando solicitud de ${nombreCliente}...`);
console.log(`--------------------------------`);

// REGLA DE NEGOCIO 1: Si fechaDisponible y horarioDisponible son true, entonces se procede con la reserva del turno.
// Caso contrario, se informa al usuario que dicha opción no se encuentra disponible. 

if (!fechaDisponible) {
    console.log("\nLa fecha seleccionada no se encuentra disponible. Por favor, seleccione otra.")
} else if (!horarioDisponible) {
    console.log("\nEl horario seleccionado no se encuentra disponible. Por favor, seleccione otro.")
} else {
    console.log("\n¡Tenemos disponibilidad!");

    // REGLA DE NEGOCIO 2: Si se detecta un cupón válido, se aplica un descuento del 20% al precio del servicio.
    // Si no se encuentra un cupón válido, el servicio conserva su precio original y el programa continúa.

    console.log("Analizando si hay cupones...");
    if (codigoCupon == "PROMOV1STA") {
        console.log("\n¡Hemos encontrado un cupón válido!");
        console.log("\nAplicando descuento...");
        precioServicio *= 0.7;
        console.log("\nSe ha aplicado un descuento del 20%.");
    } else {
        console.log("\nNo hemos encontrado un cupón válido.");
    }
    reservaAprobada = true;
}

if (reservaAprobada) {
    console.log("\n¡Reserva aprobada con éxito!");
    console.log("\n----------------------------");
    console.log(`\nNombre: ${nombreCliente}\nServicio: ${servicioElegido}\nFecha: ${fechaElegida}\nHorario: ${horarioElegido}\nValor final: ${precioServicio}`);
    console.log("\n----------------------------");
}




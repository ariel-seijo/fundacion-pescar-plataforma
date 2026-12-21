
// ==========================================
// ENTRE VISTAS - Simulacros de Entrevista
// ==========================================

// Nombre comercial del negocio
const nombreEmpresa = "Entre Vistas";

// Precios de los servicios
const precioEntrevistaRRHH = 25000;
const precioEntrevistaTecnica = 30000;
const precioEntrevistaGrupal = 25000;

// Variables de la reserva en caja
let cliente = "Ariel";
let servicioElegido = "entrevista tecnica";
let dineroIngresado = 28000;
let cupon = "ENTREVISTAS10";

// Variables para calcular el pago
let precioServicio = 0;
let descuento = 0;
let precioFinal = 0;
let vuelto = 0;
let dineroFaltante = 0;

// ==========================================
// IDENTIFICACIÓN DEL SERVICIO
// ==========================================

// Verificamos qué servicio seleccionó el cliente
if (servicioElegido === "entrevista rrhh") {
    precioServicio = precioEntrevistaRRHH;

} else if (servicioElegido === "entrevista tecnica") {
    precioServicio = precioEntrevistaTecnica;

} else if (servicioElegido === "entrevista grupal") {
    precioServicio = precioEntrevistaGrupal;

} else {
    console.log("Error: el servicio seleccionado no existe.");
}

// ==========================================
// APLICACIÓN DE CUPÓN DE DESCUENTO
// ==========================================

// Aplicamos un 10% de descuento si el cupón es válido
if (precioServicio > 0) {

    if (cupon === "ENTREVISTAS10") {
        descuento = precioServicio * 0.10;
    }

    // Calculamos el precio final
    precioFinal = precioServicio - descuento;

    // ==========================================
    // VALIDACIÓN DEL PAGO
    // ==========================================

    if (dineroIngresado >= precioFinal) {

        // Calculamos el vuelto
        vuelto = dineroIngresado - precioFinal;

        console.log("¡Reserva confirmada en " + nombreEmpresa + "!");
        console.log("Cliente: " + cliente);
        console.log("Servicio: " + servicioElegido);
        console.log("Precio original: $" + precioServicio);
        console.log("Descuento aplicado: $" + descuento);
        console.log("Total a pagar: $" + precioFinal);
        console.log("Dinero recibido: $" + dineroIngresado);
        console.log("Vuelto: $" + vuelto);

    } else {

        // Calculamos cuánto dinero falta
        dineroFaltante = precioFinal - dineroIngresado;

        alert(
            "Dinero insuficiente. Faltan $" + dineroFaltante +
            " para completar el pago."
        );
    }
}

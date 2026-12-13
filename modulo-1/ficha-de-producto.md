# Entre Vistas — Aprende a venderte

## 1. Definición del producto

### 1.1. Ficha del emprendimiento

| Característica              | Descripción                                                                                                                                                                                                                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nombre de la plataforma** | Entre Vistas — Aprende a venderte.                                                                                                                                                                                                                                                |
| **Sector / Rubro**          | Desarrollo profesional y aprendizaje.                                                                                                                                                                                                                                             |
| **Propuesta de valor**      | Plataforma que permite a los clientes agendar y cancelar entrevistas con voluntarios según su disponibilidad, sin necesidad de intermediarios. Los voluntarios (entrevistadores) pueden publicar sus horarios, recibir reservas y gestionar sus entrevistas desde un único lugar. |

### 1.2. Cliente ideal (User Persona)

| Característica                | Descripción                                                                                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Edad aproximada y hábitos** | Adultos jóvenes y adultos de entre 18 y 60 años que buscan mejorar su empleabilidad, pero tienen dificultades para conseguir entrevistas laborales.                                                  |
| **Necesidad principal**       | Practicar entrevistas laborales en un entorno seguro y recibir orientación y devoluciones constructivas para mejorar su desempeño, ganar confianza y aumentar sus posibilidades de conseguir empleo. |

### 1.3. Catálogo inicial de servicios

| Servicio              |   Duración |  Precio |
| --------------------- | ---------: | ------: |
| Entrevista de RR. HH. | 30 minutos | $25.000 |
| Entrevista técnica    | 45 minutos | $30.000 |
| Entrevista grupal     | 30 minutos | $25.000 |

---

## 2. Diccionario de datos y variables del sistema

El siguiente diccionario describe las variables utilizadas en el algoritmo de reserva de entrevistas, sus tipos de datos y sus respectivas funciones.

| Nombre de variable | Tipo de dato          | Valor de ejemplo   | Descripción / Función                                                                   |
| ------------------ | --------------------- | ------------------ | --------------------------------------------------------------------------------------- |
| `nombreCliente`    | Texto (String)        | `"Facundo Torres"` | Nombre y apellido que el cliente ingresa en el formulario.                              |
| `servicioElegido`  | Texto (String)        | `"Técnica"`        | Servicio seleccionado por el cliente.                                                   |
| `precioServicio`   | Número (Number)       | `20000`            | Precio inicial del servicio. Puede modificarse si se aplica un descuento.               |
| `horarioElegido`   | Texto / Hora (String) | `"15:30"`          | Horario seleccionado por el cliente para realizar el servicio.                          |
| `fechaDeseada`     | Fecha (Date)          | `"2026-10-15"`     | Fecha seleccionada por el cliente para realizar el servicio.                            |
| `codigoCupon`      | Texto (String)        | `"PROMOV1STA"`     | Código opcional que permite aplicar un descuento del 20 % sobre el precio del servicio. |
| `disponibilidad`   | Booleano (Boolean)    | `VERDADERO`        | Indica si existe disponibilidad para la fecha y el horario seleccionados.               |

---

## 3. Diagrama de flujo

El siguiente diagrama representa la lógica del proceso de reserva, incluyendo la validación de disponibilidad, la aplicación de descuentos y la confirmación de la entrevista.

![Diagrama de flujo del algoritmo de reserva](/imagenes/diagrama-logica-inicial.png)

---

## 4. Pseudocódigo

### Algoritmo: Reserva de Entrevista

**4.1. Definición de variables**

```text
DEFINIR nombreCliente, servicioElegido, codigoCupon COMO TEXTO
DEFINIR precioServicio COMO NUMERO
DEFINIR horarioElegido COMO TEXTO
DEFINIR fechaDeseada COMO FECHA
DEFINIR disponibilidad COMO BOOLEANO
```

**4.2. Asignación de valores iniciales**

```text
disponibilidad <- VERDADERO
precioServicio <- 20000
```

**4.3. Captura de datos de entrada**

```text
IMPRIMIR "Por favor, ingrese su nombre:"
LEER nombreCliente

IMPRIMIR "Bienvenido, ", nombreCliente, ". Seleccione un servicio:"
LEER servicioElegido

IMPRIMIR "Seleccione el horario deseado:"
LEER horarioElegido

IMPRIMIR "Seleccione la fecha deseada:"
LEER fechaDeseada

IMPRIMIR "Ingrese su código de cupón. Si no tiene, ingrese 0:"
LEER codigoCupon
```

**4.4. Validación de disponibilidad**

```text
SI disponibilidad = VERDADERO ENTONCES

    IMPRIMIR "¡Tenemos disponibilidad!"

    // Aplicar descuento

    SI codigoCupon = "PROMOV1STA" ENTONCES
        precioServicio <- precioServicio * 0.80
        IMPRIMIR "Se aplicó un descuento del 20%"

    SINO SI codigoCupon = "0" ENTONCES
        IMPRIMIR "No se aplicaron descuentos"

    SINO
        IMPRIMIR "El cupón ingresado es inválido"

    FIN SI

    // Confirmación y salida

    IMPRIMIR "-----------------------------"
    IMPRIMIR "¡RESERVA CONFIRMADA!"
    IMPRIMIR "Cliente: ", nombreCliente
    IMPRIMIR "Servicio: ", servicioElegido
    IMPRIMIR "Precio: $", precioServicio
    IMPRIMIR "Fecha: ", fechaDeseada
    IMPRIMIR "Horario: ", horarioElegido
    IMPRIMIR "-----------------------------"

SINO

    // Rechazo por falta de disponibilidad

    IMPRIMIR "En este momento no tenemos disponibilidad."
    IMPRIMIR "Por favor, seleccione otra fecha u horario."

FIN SI

FIN ALGORITMO
```

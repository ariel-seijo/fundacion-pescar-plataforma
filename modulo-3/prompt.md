Actúa como un Ingeniero de Software experto en JavaScript y automatización de negocios.
Necesito que escribas el código de lógica principal para mi archivo app.js correspondiente a mi proyecto: [ENTRE VISTAS / Simulacros de Entrevista y Mentorías].

Contexto de Datos de Entrada:

- Declara una constante para el nombre comercial de la empresa.
- Declara variables mutables con let para simular una reserva en caja: cliente, servicioElegido, dineroIngresado, cupon, etc.
- Declara las constantes de precios fijos de los servicios que ofrece el negocio.

| Servicio              |   Duración |  Precio |
| --------------------- | ---------: | ------: |
| Entrevista de RR. HH. | 30 minutos | $25.000 |
| Entrevista técnica    | 45 minutos | $30.000 |
| Entrevista grupal     | 30 minutos | $25.000 |

Reglas Lógicas de Negocio (Algoritmo):

- Modela la evaluación condicional mediante if / else if / else para verificar qué servicio seleccionó el cliente.
- Realiza la comparación financiera para verificar si el dinero ingresado cubre el costo del servicio.
- Si el cupon ingresado es correcto, aplica un descuento en el precio final. Si no se ingresa un cupón o es incorrecto, no se modifica el precio.
- Si el dinero cubre el costo, calcula el vuelto y muestra un mensaje de confirmación en consola.
- Si no cubre, muestra una alerta indicando cuánto dinero falta.
- Si el servicio no existe, muestra un mensaje de error en el bloque else final.

Restricciones Técnicas:

- Devuélveme el código JavaScript puro, estructurado, bajo convención camelCase, con comentarios explicativos cortos y sin funciones avanzadas no vistas en los fundamentos.

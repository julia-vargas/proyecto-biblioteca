# Proyecto Biblioteca (DEC + DIW)

Página que enseña el catálogo de una biblioteca en varias vistas: completo, disponibles, prestados, uno por género, los 5 más antiguos, una combinada y una búsqueda. Arriba hay un índice y un panel con estadísticas. Todo lo pinta JavaScript al cargar. HTML, CSS y JS, sin librerías (tal y como pide el enunciado)

## Capturas

![Aplicación](img/captura-app.png)

![Consola con console.table y simulación de préstamos](img/captura-consola.PNG)

![Validador del W3C sin errores](img/captura-w3c.PNG)

## Arquitectura

Todo se ejecuta en el cliente, en el navegador (clases, filtros, simulación de préstamos y pintado). Los libros no se guardan en ningún sitio, así que al recargar se crea el catálogo otra vez desde el código y la simulación se repite. Para que los préstamos se quedaran guardados haría falta un servidor con base de datos al que el navegador le mandara cada préstamo

Usé JavaScript porque es el lenguaje que ejecutan los navegadores directamente (sin instalar nada) y porque permite modificar la página (el DOM). Otras tecnologías de cliente son TypeScript que se compila a JavaScript, WebAssembly, y frameworks como React, Angular o Vue.

Con los módulos, cada archivo tiene su propio ámbito y lo que no se exporta no lo ven los demás, por eso no puedo probar `catalogo` desde la consola si no lo asigno a `window`. Y como el navegador los pide por HTTP, abriendo el HTML con doble clic (o abriendolo con `C:\users\resto-de-la-ruta`) no cargan, por lo que hay que usar un servidor lcal, en mi caso Live Server.

Que JavaScript sea interpretado me ahorra compilar: guardo, recargo y lo veo, y puedo depurar en el navegador. A cambio, los errores se descubren al ejecutar, no antes, es mas lento que un programa compilado y cualquiera puede leer el código.

He utilizado Visual Studio Code con Live Server para programar, probé directamente en el navegador (en mi caso Chrome) y depuré con la consola y la pestaña Sources de las DevTools. Para el control de versiones he usado GitHub y para el HTML el validador del W3C (como se indica en el enunciado)

## Decisiones

Para combinar filtros aproveché que los métodos de `Biblioteca` devuelven arrays normales y lo que utilicé `filter` y `sort` sobre lo que devuelven. La vista "Fantasía disponible ordenada por páginas" sale de `filtrarPorGenero("Fantasía")`, un `filter` por disponibilidad y un `sort` por páginas. No usé novelas (el ejemplo del enunciado) porque tras los préstamos de la simulación no quedaba ninguna novela disponible y sin embargo de fantasía quedaban varias.

A la hora de ordenar sin tocar el original, el problema es que `sort` modifica el array sobre el que se llama, por lo que sobreescribiria el arrayo riginal. Por eso en `ordenarPor` primero hago una copia con `[...this.libros]` y ordeno esa. Para comparar uso `localeCompare` si el campo es texto y una resta si es número, y si piden orden descendente le cambio el signo al resultado (-orden).

En `cargarDesdeTexto`, para convertir los campos tengo en cuenta que todo llega como texto, parto el texto en líneas con `split("\n")`, salto las vacías y parto cada línea en cachitos con `split(";")`, quedándome con cada dato por separado del libro. El año y las páginas los convierto con `Number()` para que no se quede como String, y el último campo en booleano comparando con "si", así que cualquier otra cosa da `false`.

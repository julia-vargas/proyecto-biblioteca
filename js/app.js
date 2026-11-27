import { catalogo } from "./biblioteca.js";

console.table(catalogo.libros);

const contenedor = document.getElementById("contenedor");

const TEXTO_BUSQUEDA = "de";

let contadorSecciones = 0; //para darle un id distinto a cada sección

/**
 * Pinta una sección con un encabezado y una tarjeta por libro
 * @param {string} titulo título de la sección
 * @param {Libro[]} lista libros que se muestran
 * @returns {void}
 */
function pintarSeccion(titulo, lista) {
  const seccion = document.createElement("section"); //crea un elemento section
  seccion.classList.add("seccion"); //le añade la clase seccion
  contadorSecciones++;
  seccion.id = `seccion-${contadorSecciones}`; //id único por sección, que usará el índice

  const encabezado = document.createElement("h2"); //crea un elemento h2
  encabezado.textContent = titulo; //le añade el texto del título
  seccion.append(encabezado); //añade el h2 a la sección

  if (lista.length === 0) {
    //si no hay libros, muestra un mensaje
    const vacio = document.createElement("p");
    vacio.textContent = "No hay libros en esta sección";
    seccion.append(vacio);
    contenedor.append(seccion);
    return;
  }

  const tarjetas = document.createElement("div"); //crea un div para contener las tarjetas
  tarjetas.classList.add("tarjetas"); //añadimosla clase tarjetas

  for (const libro of lista) {
    //recorre la lista de libros y crea una tarjeta por cada uno
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    tarjeta.classList.add(libro.disponible ? "disponible" : "prestado"); //si esta disponible añade la clase disponible y si no añade prestado

    if (!libro.disponible) {
      //si no está disponible, añade una etiqueta de prestado (el rectangulo rojo/rosa)
      const etiqueta = document.createElement("span");
      etiqueta.classList.add("etiqueta");
      etiqueta.textContent = "Prestado";
      tarjeta.append(etiqueta);
    }
    //ahora añadimos el contenido de las tarjetas (los datos del libro)
    const nombre = document.createElement("h3");
    nombre.textContent = libro.titulo;

    const autor = document.createElement("p");
    autor.classList.add("autor");
    autor.textContent = libro.autor;

    const datos = document.createElement("p");
    datos.classList.add("datos");
    datos.textContent = `${libro.anio} · ${libro.paginas} páginas · ${libro.genero}`;

    const estado = document.createElement("p");
    estado.classList.add("datos");
    estado.textContent = libro.disponible ? "Disponible" : "Prestado";

    //metemos todos los datos
    tarjeta.append(nombre, autor, datos, estado);
    tarjetas.append(tarjeta); //metemos la tarjeta ya rellena
  }

  seccion.append(tarjetas);
  contenedor.append(seccion);
}

/**
 * Pinta el panel con las estadísticas del catálogo
 * @returns {void}
 */
function pintarEstadisticas() {
  const stats = catalogo.estadisticas();

  const panel = document.createElement("section");
  panel.classList.add("estadisticas");

  const encabezado = document.createElement("h2");
  encabezado.textContent = "Estadísticas";
  panel.append(encabezado);

  let porGenero = "";
  stats.porGenero.forEach((cantidad, genero) => {
    //primero cantidad y luego genero (es un map)
    porGenero += `${genero}: ${cantidad}. `;
  });

  const lineas = [
    `Total de libros: ${stats.total}`,
    `Disponibles: ${stats.disponibles}`,
    `Prestados: ${stats.prestados}`,
    `Media de páginas: ${stats.mediaPaginas}`,
    `Libro más antiguo: ${stats.masAntiguo.resumen()}`,
    `Libros por género: ${porGenero}`,
  ];

  for (const texto of lineas) {
    const linea = document.createElement("p");
    linea.textContent = texto;
    panel.append(linea);
  }

  contenedor.append(panel);
}

/**
 * Genera el índice con un enlace a cada sección ya pintada
 * @returns {void}
 */
function pintarIndice() {
  const indice = document.querySelector(".indice");
  const secciones = contenedor.querySelectorAll(".seccion");

  for (const seccion of secciones) {
    const enlace = document.createElement("a");
    enlace.href = `#${seccion.id}`; //con su id unico
    enlace.textContent = seccion.querySelector("h2").textContent;
    indice.append(enlace);
  }
}

// SIMULACION DE PRÉSTAMOS Y DEVOLUCIONES (RF6)
console.log("--- Simulación de préstamos ---");
console.log("Prestar El Quijote:", catalogo.libros[0].prestar());
console.log("Prestar Niebla:", catalogo.libros[2].prestar());
console.log("Prestar Diario de Greg:", catalogo.libros[4].prestar());
console.log(
  "Devolver La casa de Bernarda Alba:",
  catalogo.libros[1].devolver(),
);
console.log("Prestar Mafalda (ya prestado):", catalogo.libros[3].prestar()); //Este va a dar false

//pintamos las estadísitcas
pintarEstadisticas();

// TODAS LAS VISTAS DEL CATALOGO (RF5)
pintarSeccion("Catálogo completo", catalogo.ordenarPor("titulo"));

pintarSeccion("Libros disponibles", catalogo.filtrarPorDisponibilidad(true));
pintarSeccion("Libros prestados", catalogo.filtrarPorDisponibilidad(false));

for (const genero of catalogo.generos()) {
  //seccción por género
  pintarSeccion(`Género: ${genero}`, catalogo.filtrarPorGenero(genero));
}

pintarSeccion(
  "Los 5 libros más antiguos",
  catalogo.ordenarPor("anio").slice(0, 5),
);

const fantasiaDisponible = catalogo
  .filtrarPorGenero("Fantasía")
  .filter((libro) => libro.disponible)
  .sort((a, b) => a.paginas - b.paginas);
pintarSeccion("Fantasía disponible ordenada por páginas", fantasiaDisponible); //tengo más de fantasía que de novela, por eso el cambio

pintarSeccion(
  `Resultados de la búsqueda: "${TEXTO_BUSQUEDA}"`,
  catalogo.buscar(TEXTO_BUSQUEDA), //la constante "de" de arriba del todo
);

//Generamos el índice al final (para que ya estén todas las secciones pintadas)
pintarIndice();

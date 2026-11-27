import { Libro } from "./libro.js";

/**
 * Colección de libros con operaciones de consulta
 */
export class Biblioteca {
  //Exporta la clase Biblioteca
  /**
   * Crea la biblioteca con el array de libros vacío
   */
  constructor() {
    //Vacío, solo inicializa el array de libros
    this.libros = [];
  }

  /**
   * Añade un libro si es una instancia de Libro
   * @param {Libro} libro
   * @returns {boolean} true si se ha añadido, false en caso contrario
   */
  agregar(libro) {
    if (
      libro instanceof Libro
    ) // Si SÍ es instancia de Libro, lo mete y devuelve true
    {
      this.libros.push(libro);
      return true;
    }
    return false; // Si no lo es, devuelve false
  }

  /**
   * Crea libros a partir de un texto con una línea por libro y campos separados por ;
   * @param {string} texto
   * @returns {void}
   */
  cargarDesdeTexto(texto) {
    const lineas = texto.split("\n"); //Primero sacamos cada línea (cada libro)
    for (const linea of lineas) {
      if (linea.trim() === "") {
        //Por si hay líneas vacías, las saltamos
        continue;
      }
      const campos = linea.split(";"); //Separamos en cachitos por el ;
      const titulo = campos[0].trim();
      const autor = campos[1].trim();
      const anio = Number(campos[2]); //como es texto, lo pasamos a número
      const paginas = Number(campos[3]);
      const genero = campos[4].trim();
      const disponible = campos[5].trim().toLowerCase() === "si"; //si pone si, mete un true
      this.agregar(new Libro(titulo, autor, anio, paginas, genero, disponible));
    }
  }

  /**
   * Busca libros cuyo título o autor contienen el texto
   * @param {string} texto
   * @returns {Libro[]}
   */
  buscar(texto) {
    const buscado = texto.toLowerCase(); //para que no distinga mayúsculas y minúsculas
    return this.libros.filter(
      //recorre todo y crea un array con los que cumplan la condición
      (libro) =>
        libro.titulo.toLowerCase().includes(buscado) ||
        libro.autor.toLowerCase().includes(buscado), //ya sea por titulo o autor
    );
  }

  /**
   * Filtra por género
   * @param {string} genero
   * @returns {Libro[]}
   */
  filtrarPorGenero(genero) {
    return this.libros.filter(
      (libro) => libro.genero.toLowerCase() === genero.toLowerCase(), //por si acaso sin distinguit mayúsculas y minúsculas
    );
  }

  /**
   * Filtra por disponibilidad
   * @param {boolean} disponible
   * @returns {Libro[]}
   */
  filtrarPorDisponibilidad(disponible) {
    return this.libros.filter((libro) => libro.disponible === disponible); //por si acaso sin distinguit mayúsculas y minúsculas
  }

  /**
   * Ordena por un campo sin modificar el array original
   * @param {string} campo - titulo, autor, anio o paginas
   * @param {boolean} [ascendente=true]
   * @returns {Libro[]}
   */
  ordenarPor(campo, ascendente = true) {
    const copia = [...this.libros]; // lo copio para no modificar el original
    copia.sort((a, b) => {
      const orden =
        typeof a[campo] === "string"
          ? a[campo].localeCompare(b[campo])
          : a[campo] - b[campo]; //si es string, usa localeCompare, si es number, resta
      return ascendente ? orden : -orden; //si no es ascendente devuelve orden al reves
    });
    return copia;
  }

  /**
   * Lista de géneros sin repetir
   * @returns {string[]}
   */
  generos() {
    return [...new Set(this.libros.map((libro) => libro.genero))]; //Usando set para que no se repitan y map para sacar solo el genero de cada libro
  }

  /**
   * Calcula las estadísticas del catálogo
   * @returns {{total: number, disponibles: number, prestados: number, mediaPaginas: number, masAntiguo: Libro, porGenero: Map(string, number)}}
   */
  estadisticas() {
    const total = this.libros.length; //cantidad total de libros
    const disponibles = this.filtrarPorDisponibilidad(true).length; //Usamos nuestro método
    const sumaPaginas = this.libros.reduce(
      (acu, libro) => acu + libro.paginas,
      0,
    ); //acumulador que suma las páginas de cada libro
    const masAntiguo = this.libros.reduce((antiguo, libro) =>
      libro.anio < antiguo.anio ? libro : antiguo,
    ); //reduce para sacar el libro más antiguo comparando años
    const porGenero = new Map(); //map para ver cuántos librospor género hay
    for (const l of this.libros) {
      porGenero.set(l.genero, (porGenero.get(l.genero) ?? 0) + 1);
    } //si no hay, devuelve 0 y le suma 1, y si ya hay, le suma 1
    return {
      total,
      disponibles,
      prestados: total - disponibles,
      mediaPaginas: Math.round(sumaPaginas / total),
      masAntiguo,
      porGenero,
    };
  }
}

export const catalogo = new Biblioteca();

catalogo.agregar(
  new Libro("El Quijote", "Miguel de Cervantes", 1605, 1250, "Novela", true),
);
catalogo.agregar(
  new Libro(
    "La casa de Bernarda Alba",
    "Federico García Lorca",
    1945,
    120,
    "Teatro",
    false,
  ),
);
catalogo.agregar(
  new Libro("Niebla", "Miguel de Unamuno", 1914, 280, "Novela", true),
);
catalogo.agregar(new Libro("Mafalda", "Quino", 1964, 128, "Cómic", false));
catalogo.agregar(
  new Libro(
    "Diario de Greg: Un pringao total",
    "Jeff Kinney",
    2007,
    224,
    "Humor",
    true,
  ),
);
catalogo.agregar(
  new Libro(
    "Astérix el Galo",
    "René Goscinny y Albert Uderzo",
    1961,
    48,
    "Cómic",
    true,
  ),
);
catalogo.agregar(
  new Libro(
    "El diario de Ana Frank",
    "Ana Frank",
    1947,
    352,
    "Autobiografía",
    false,
  ),
);
catalogo.agregar(
  new Libro(
    "Las crónicas de Narnia: El león, la bruja y el armario",
    "C. S. Lewis",
    1950,
    240,
    "Fantasía",
    true,
  ),
);
catalogo.agregar(
  new Libro(
    "El Señor de los Anillos: La Comunidad del Anillo",
    "J. R. R. Tolkien",
    1954,
    576,
    "Fantasía",
    true,
  ),
);

catalogo.cargarDesdeTexto(`Los juegos del hambre;Suzanne Collins;2008;400;Distopía;si
Divergente;Veronica Roth;2011;464;Distopía;si
La reina roja;Victoria Aveyard;2015;448;Fantasía;no
Juego de tronos (Canción de hielo y fuego 1);George R. R. Martin;1996;800;Fantasía;si`);

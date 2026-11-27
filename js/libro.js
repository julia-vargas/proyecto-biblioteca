/**
 * Representa un libro de la biblioteca
 */
export class Libro {
  //exporta la clase Libro
  /**
   * @param {string} titulo
   * @param {string} autor
   * @param {number} anio
   * @param {number} paginas
   * @param {string} genero
   * @param {boolean} [disponible=true]
   */
  constructor(titulo, autor, anio, paginas, genero, disponible = true) {
    //AMPLIADO CON GENERO
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.paginas = paginas;
    this.genero = genero;
    this.disponible = disponible;
  }

  /**
   * Marca el libro como prestado
   * @returns {boolean} false si ya estaba prestado, true si se ha prestado
   */
  prestar() {
    if (
      this.disponible === false
    ) //si el libro ya está prestado, devuelve false
    {
      return false;
    }
    this.disponible = false; //Si no está presstado, lo quita de disponible y devuelve true
    return true;
  }

  /**
   * Marca el libro como disponible
   * @returns {boolean} false si ya estaba disponible, true si se ha devuelto
   */
  devolver() {
    if (this.disponible === true) //igual que antes
    {
      return false;
    }
    this.disponible = true;
    return true;
  }

  /**
   * Calcula los años desde la publicación
   * @returns {number}
   */
  antiguedad() {
    return new Date().getFullYear() - this.anio; //año actual - año de publicación
  }

  /**
   * Devuelve un texto resumen del libro
   * @returns {string}
   */
  resumen() {
    return `${this.titulo} - ${this.autor} (${this.anio})`; //Con plantilla
  }
}

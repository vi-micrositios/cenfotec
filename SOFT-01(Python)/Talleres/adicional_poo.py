
# Tema adicional: POO en Python

# La POO organiza el código en CLASES (plantillas) y OBJETOS (instancias).
#
# Conceptos clave:
#   - Clase:     plantilla o molde que define atributos y métodos.
#   - Objeto:    instancia concreta creada a partir de una clase.
#   - Atributo:  variable que pertenece a la clase/objeto.
#   - Método:    función que pertenece a la clase/objeto.
#   - __init__:  constructor; se ejecuta al crear el objeto.
#   - self:      referencia al objeto actual (siempre primer parámetro).
#   - Encapsulación: ocultar detalles internos usando _ o __.
#   - Herencia:  una clase hija reutiliza y extiende a la clase padre.
#   - Polimorfismo: objetos de distintas clases responden al mismo método.


# 1) CLASE Libro

class Libro:
    """Representa un libro en una biblioteca."""

    # Atributo de CLASE: se comparte entre TODOS los objetos.
    # Se usa para llevar un contador global.
    totalLibros = 0

    # ------------------------------------------------------------------------
    # Constructor: se ejecuta al crear un objeto con Libro(...)
    # ------------------------------------------------------------------------
    def __init__(self, titulo, autor, anio):
        # Atributos de INSTANCIA: cada objeto tiene su propio valor.
        self.titulo = titulo
        self.autor = autor
        self.anio = anio
        self.disponible = True   # atributo normal, sin _ ni __

        # Incrementa el contador de la clase (no del objeto)
        Libro.totalLibros += 1

    # ------------------------------------------------------------------------
    # Métodos de INSTANCIA: operan sobre un objeto concreto (self)
    # ------------------------------------------------------------------------
    def prestar(self):
        """Marca el libro como prestado. Devuelve True si se pudo prestar."""
        if not self.disponible:
            print(f"El libro '{self.titulo}' ya está prestado.")
            return False
        self.disponible = False
        return True

    def devolver(self):
        """Marca el libro como disponible."""
        self.disponible = True

    # ------------------------------------------------------------------------
    # __str__: representación "bonita" del objeto (la usa print()).
    # ------------------------------------------------------------------------
    def __str__(self):
        estado = "Disponible" if self.disponible else "Prestado"
        return f"Libro('{self.titulo}', {self.autor}, {self.anio}) - {estado}"

    # ------------------------------------------------------------------------
    # __repr__: representación técnica (la usa la consola o print(lista)).
    # ------------------------------------------------------------------------
    def __repr__(self):
        return f"Libro(titulo={self.titulo!r}, autor={self.autor!r})"

    # ------------------------------------------------------------------------
    # MÉTODO DE CLASE (@classmethod): recibe la clase, no el objeto.
    # Se usa para constructores alternativos o acciones globales.
    # ------------------------------------------------------------------------
    @classmethod
    def total_registrados(cls):
        return f"Libros registrados: {cls.totalLibros}"

    # ------------------------------------------------------------------------
    # MÉTODO ESTÁTICO (@staticmethod): no recibe ni self ni cls.
    # Es una función "de utilidad" dentro de la clase.
    # ------------------------------------------------------------------------
    @staticmethod
    def es_antiguo(anio):
        """Devuelve True si el libro tiene más de 100 años."""
        return (2026 - anio) > 100



# 2) CLASE Usuario

class Usuario:
    """Representa a un usuario de la biblioteca."""

    def __init__(self, nombre, cedula):
        self.nombre = nombre
        self.cedula = cedula
        self.librosPrestados = []   # lista de objetos Libro

    def prestar_libro(self, libro):
        """Intenta prestar un libro al usuario."""
        if libro.prestar():
            self.librosPrestados.append(libro)
            print(f"{self.nombre} tomó prestado '{libro.titulo}'.")
        else:
            print(f"{self.nombre} no pudo tomar '{libro.titulo}'.")

    def devolver_libro(self, libro):
        if libro in self.librosPrestados:
            libro.devolver()
            self.librosPrestados.remove(libro)
            print(f"{self.nombre} devolvió '{libro.titulo}'.")
        else:
            print(f"{self.nombre} no tiene prestado '{libro.titulo}'.")

    def __str__(self):
        return f"Usuario('{self.nombre}', cédula={self.cedula}, libros={len(self.librosPrestados)})"



# 3) PROGRAMA PRINCIPAL: demostración

if __name__ == "__main__":
    print("========== CREACIÓN DE OBJETOS ==========\n")

    # Crear objetos de la clase Libro (se ejecuta __init__ automáticamente)
    libro1 = Libro("El principito", "Antoine de Saint Exupery", 1943)
    libro2 = Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 1605)

    # Acceso a atributos de instancia
    print(f"libro1: {libro1.titulo} ({libro1.anio})")
    print(f"libro2: {libro2.titulo} ({libro2.anio})\n")

    # Uso de __str__
    print("--- print() usa __str__ ---")
    print(libro1)
    print(libro2)
    print()

    # Uso de método de clase
    print("--- @classmethod ---")
    print(Libro.total_registrados())
    print()

    # Uso de método estático
    print("--- @staticmethod ---")
    print("¿libro2 es antiguo?", Libro.es_antiguo(libro2.anio))
    print("¿libro1 es antiguo?", Libro.es_antiguo(libro1.anio))
    print()

    
    # 4) INTERACCIÓN ENTRE OBJETOS
    
    print("--- PRÉSTAMOS ---")
    usuario = Usuario("Mateo", "201010101")
    usuario.prestar_libro(libro1)   # éxito
    usuario.prestar_libro(libro2)   # éxito
    usuario.prestar_libro(libro1)   # ya prestado -> falla
    print()

    print("--- DEVOLUCIONES ---")
    usuario.devolver_libro(libro1)  # éxito
    usuario.devolver_libro(libro1)  # no lo tiene -> mensaje de error
    print()

    # Uso de __repr__ (por ejemplo, al imprimir una lista)
    print("--- __repr__ ---")
    catalogo = [libro1, libro2]
    print(catalogo)
# Tema adicional: Diccionarios 
# Un diccionario almacena pares clave:valor.
# - Las claves deben ser únicas e inmutables (str, int, tuple...).
# - Los valores pueden ser de cualquier tipo (incluso otros diccionarios).
# - Se definen con llaves {} y separando cada par con coma.
#
# Sintaxis:  nombre_diccionario = {clave1: valor1, clave2: valor2}
"""
Datos personales (clave)    |   dato (valor)
nombre                      |   Mateo                                   
celular                     |   84848484    
edad                        |   42
correos                     |   mateo@gmail.com, mmateo@gmail.net
direccion                   |   Alajuela
"""

# ----------------------------------------------------------------------------
# 1) Creación de diccionarios 
# ----------------------------------------------------------------------------
# Diccionario vacío
diccionarioVacio = {}
print("Diccionario vacío:", diccionarioVacio)

# Diccionario con datos simples
persona = {
    "Nombre": "Ana",
    "Edad": 30,
    "Direccion": "Cartago"
}
print("Diccionario persona:", persona)

# Diccionario con una lista como valor
datosPersonales = {
    "Nombre": "Mateo",
    "Celular": 84848484,
    "Edad": 45,
    "Correos": ["mateo@gmail.com", "mmateo@gmail.net"],
    "Dirección": "Puntarenas"
}
print("Datos personales:", datosPersonales)

# ----------------------------------------------------------------------------
# 2) Acceso a los valores
# ----------------------------------------------------------------------------
# Acceso directo con corchetes (KeyError si la clave no existe)
print("\nNombre:", datosPersonales["Nombre"])
print("Primer correo:", datosPersonales["Correos"][0])

# Acceso seguro con get(): devuelve None o un valor por defecto si no existe
print("Teléfono (get):", datosPersonales.get("Teléfono"))
print("Teléfono (get con default):", datosPersonales.get("Teléfono", "No registrado"))

# ----------------------------------------------------------------------------
# 3) Recorrer un diccionario
# ----------------------------------------------------------------------------
print("\n--- Valores (values) ---")
for valor in datosPersonales.values():
    print(valor)

print("\n--- Claves (keys) ---")
for clave in datosPersonales.keys():
    print(clave)

print("\n--- Clave: valor (items) ---")
for clave, valor in datosPersonales.items():
    print(clave, ":", valor)

# ----------------------------------------------------------------------------
# 4) Agregar / modificar / actualizar elementos
# ----------------------------------------------------------------------------
# Asignación directa: agrega si no existe, modifica si ya existe
datosPersonales["Nombre"] = "Josué"
datosPersonales["Edad"] = 46
datosPersonales["Nacionalidad"] = "Costarricense"
print("\nDespués de modificar/agregar:", datosPersonales)

# setdefault(): agrega la clave con su valor SOLO si no existe
datosPersonales.setdefault("Cédula", 201010101)
datosPersonales.setdefault("Nombre", "Otro Nombre")  # no lo cambia, ya existe
print("Después de setdefault:", datosPersonales)

# update(): actualiza/agrega múltiples pares a la vez
datosPersonales.update({"Edad": 47, "Profesión": "Docente"})
print("Después de update:", datosPersonales)

# ----------------------------------------------------------------------------
# 5) Eliminar elementos
# ----------------------------------------------------------------------------
# del: elimina una clave específica (KeyError si no existe)
copiaTemporal = datosPersonales.copy()
del copiaTemporal["Cédula"]
print("\ndel -> Cédula eliminada:", copiaTemporal)

# pop(): elimina y devuelve el valor de la clave indicada
valorEliminado = copiaTemporal.pop("Profesión", "No existía")
print("pop -> Valor eliminado:", valorEliminado)

# popitem(): elimina y devuelve el último par clave:valor
ultimoPar = copiaTemporal.popitem()
print("popitem -> Último par eliminado:", ultimoPar)

# clear(): vacía el diccionario
diccionarioVacio["x"] = 1
diccionarioVacio.clear()
print("clear -> Diccionario vacío:", diccionarioVacio)

# ----------------------------------------------------------------------------
# 6) Otras operaciones útiles
# ----------------------------------------------------------------------------
# len(): cantidad de pares clave:valor
print("\nCantidad de claves en datosPersonales:", len(datosPersonales))

# copy(): copia superficial del diccionario
copia = datosPersonales.copy()
copia["Nombre"] = "Cambiado"
print("Original:", datosPersonales["Nombre"], "| Copia:", copia["Nombre"])

# Operador | (Python 3.9+): fusiona diccionarios
dic1 = {"a": 1, "b": 2}
dic2 = {"b": 99, "c": 3}
print("Fusión con |:", dic1 | dic2)

# Comprobar si una clave existe con 'in'
print("'Nombre' en datosPersonales:", "Nombre" in datosPersonales)
print("'Salario' en datosPersonales:", "Salario" in datosPersonales)

# ----------------------------------------------------------------------------
# 7) Diccionarios anidados
# ----------------------------------------------------------------------------
libros = {
    "El principito": {
        "autor": "Antoine de Saint Exupery",
        "anio": "1943",
        "genero": "Infantil"
    },
    "Don Quijote de la Mancha": {
        "autor": "Miguel de Cervantes",
        "anio": "1900",
        "genero": "Novela"
    }
}

print("\n----------------------------------- Libros ----------------------------------------")
print("Lista de libros (claves):")
for libro in libros:
    print("-", libro)

print("\nInformación de cada libro:")
for libro, datosLibro in libros.items():
    print("-", libro)
    print("-- Autor:", datosLibro["autor"])
    print("-- Año:", datosLibro["anio"])
    print("-- Género:", datosLibro["genero"])

# Modificar un valor dentro de un diccionario anidado
libros["El principito"]["anio"] = "1943 (reimpresión 2020)"
print("\nAño actualizado:", libros["El principito"]["anio"])

# Buscar un libro por nombre
nombreLibroBuscar = "El gato negro"
if nombreLibroBuscar in libros:
    print("\nLibro encontrado:", nombreLibroBuscar)
    datosLibro = libros[nombreLibroBuscar]
    print("- Autor:", datosLibro["autor"])
    print("- Año:", datosLibro["anio"])
    print("- Género:", datosLibro["genero"])
else:
    print("\nLibro no encontrado:", nombreLibroBuscar)

# Eliminar un libro
nombreLibroEliminar = "El principito"
if nombreLibroEliminar in libros:
    print("\nLibro eliminado:", nombreLibroEliminar)
    del libros[nombreLibroEliminar]
    print("Diccionario actualizado:", libros)
else:
    print("\nLibro a eliminar no encontrado")

# Agregar un nuevo libro solo si no existe
nuevoLibro = "Plantas medicinales"
if nuevoLibro in libros:
    print("\nEl libro ya existe")
else:
    libros[nuevoLibro] = {
        "autor": "UNED",
        "anio": "2010",
        "genero": "Botánica"
    }
    print("\nLibro agregado:", libros)

# setdefault también sirve para agregar si no existe
libros.setdefault("Botánica", {
    "autor": "UNED",
    "anio": "2022",
    "genero": "Botánica"
})
print("\nDiccionario de libros:", libros)

# ----------------------------------------------------------------------------
# 8) Comprensión de diccionarios
# ----------------------------------------------------------------------------
precios = {"manzana": 500, "pera": 700, "uva": 1200}

preciosConIVA = {
    producto: round(precio * 1.13, 2)
    for producto, precio in precios.items()
}
print("\nPrecios con IVA:", preciosConIVA)

productosCaros = {
    producto: precio
    for producto, precio in precios.items()
    if precio > 600
}
print("Productos caros:", productosCaros)

# ----------------------------------------------------------------------------
# 9) EJERCICIO FINAL
# Agregar un nuevo libro y mostrar Nombre, Autor y Año de cada libro.
# ----------------------------------------------------------------------------
libros.setdefault("Plantae", {
    "autor": "Semillas Plantae",
    "anio": "2025",
    "genero": "Botánica"
})

print("\n------------ Solución del ejercicio: información de los libros ------------")
for libro, datosLibro in libros.items():
    print("\n-", libro)
    print("-- Autor:", datosLibro["autor"])
    print("-- Año:", datosLibro["anio"])
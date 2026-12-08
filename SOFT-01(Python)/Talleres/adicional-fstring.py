
# Tema adicional: f-strings (cadenas formateadas) EN PYTHON

# Un f-string es una cadena precedida por la letra 'f' (o 'F') que permite
# insertar expresiones Python directamente dentro de las llaves { }.
#
# Sintaxis:  f"texto {expresion} más texto"
#
# Ventajas frente a otras formas de formateo (%, .format()):
#   - Más legible: la variable va dentro del texto, no al final.
#   - Más rápido en ejecución.
#   - Permite expresiones completas dentro de las llaves.
#   - Disponible desde Python 3.6.



# ----------------------------------------------------------------------------
# 1) Uso básico: insertar variables
# ----------------------------------------------------------------------------
nombre = "Mateo"
edad = 45

# Sin f-string (concatenación): incómodo y propenso a errores
saludo1 = "Hola, " + nombre + ". Tienes " + str(edad) + " años."
print(saludo1)

# Con .format(): mejor, pero la variable queda lejos del texto
saludo2 = "Hola, {}. Tienes {} años.".format(nombre, edad)
print(saludo2)

# Con f-string: la variable va donde debe ir
saludo3 = f"Hola, {nombre}. Tienes {edad} años."
print(saludo3)
print()


# ----------------------------------------------------------------------------
# 2) Expresiones dentro de las llaves
# ----------------------------------------------------------------------------
# Dentro de { } se puede poner CUALQUIER expresión válida de Python.
a = 10
b = 3

print(f"Suma: {a + b}") 
print("Suma:", a + b)
print(f"Resta: {a - b}")
print(f"Multiplicación: {a * b}")
print(f"División: {a / b}")
print(f"División entera: {a // b}")
print(f"Módulo: {a % b}")
print(f"Potencia: {a ** b}")
print(f"¿a es mayor que b? {a > b}")
print()


# ----------------------------------------------------------------------------
# 3) Llamadas a funciones y métodos dentro de las llaves
# ----------------------------------------------------------------------------
texto = "hola mundo"

print(f"Mayúsculas: {texto.upper()}")
print(f"Longitud: {len(texto)}")
print(f"Primera letra: {texto[0]}")
print(f"Última letra: {texto[-1]}")
print()


# ----------------------------------------------------------------------------
# 4) Formato de números: decimales, separadores, alineación
# ----------------------------------------------------------------------------
# Se usa : seguido de un especificador de formato.
#   .2f  -> 2 decimales (float)
#   .0f  -> sin decimales (redondea)
#   ,    -> separador de miles
#   %    -> muestra como porcentaje
#   +    -> muestra el signo

precio = 1234.5678
porcentaje = 0.8567

print(f"Precio sin formato: {precio}")
print(f"Precio con 2 decimales: {precio:.2f}")
print(f"Precio sin decimales: {precio:.0f}")
print(f"Precio con separador de miles: {precio:,.2f}")
print(f"Porcentaje: {porcentaje:.1%}")
print(f"Número positivo con signo: {precio:+.2f}")
print()

# Alineación y relleno
#   <  -> alinear a la izquierda
#   >  -> alinear a la derecha
#   ^  -> centrar
#   ancho total después de los dos puntos
print(f"|{'izquierda':<15}|")
print(f"|{'derecha':>15}|")
print(f"|{'centrado':^15}|")
print(f"|{'relleno':*^15}|")   # rellena con *
print()

# Relleno con ceros (útil para cédulas, códigos, horas)
codigo = 42
print(f"Código con ceros: {codigo:05d}")   # 00042
print(f"Hora: {8:02d}:{5:02d}")            # 08:05
print()


# ----------------------------------------------------------------------------
# 5) Formato de enteros y bases numéricas
# ----------------------------------------------------------------------------
numero = 255

print(f"Decimal:      {numero:d}")
print(f"Binario:      {numero:b}")
print(f"Octal:        {numero:o}")
print(f"Hexadecimal:  {numero:x}")    # minúsculas
print(f"Hexadecimal:  {numero:X}")    # mayúsculas
print(f"Con prefijo:  {numero:#x}")   # 0xff
print()


# ----------------------------------------------------------------------------
# 6) Trabajar con diccionarios y listas
# ----------------------------------------------------------------------------
persona = {"nombre": "Ana", "edad": 30}
frutas = ["manzana", "pera", "uva"]

# Acceso a claves de diccionario (sin comillas extras)
print(f"Nombre: {persona['nombre']}, Edad: {persona['edad']}")

# Acceso a elementos de lista
print(f"Primera fruta: {frutas[0]}, Última fruta: {frutas[-1]}")
print()


# ----------------------------------------------------------------------------
# 7) f-string con múltiples líneas
# ----------------------------------------------------------------------------
# Se puede usar triple comilla con f para textos largos.
mensaje = f"""
--- REPORTE ---
Nombre: {nombre}
Edad:   {edad}
Precio: {precio:.2f}
"""
print(mensaje)


# ----------------------------------------------------------------------------
# 8) El operador = (Python 3.8+): muestra "variable=valor"
# ----------------------------------------------------------------------------
# Muy útil para depurar: imprime el nombre de la variable y su valor.
x = 25
y = "texto"
print(f"{x=}")          # x=25
print(f"{y=}")          # y='texto'
print(f"{x + 5 = }")    # x + 5 = 30
print()


# ----------------------------------------------------------------------------
# 9) LLAVES LITERALES: cómo imprimir { y }
# ----------------------------------------------------------------------------
# Para mostrar llaves reales, se duplican: {{ y }}
print(f"Esto muestra llaves: {{ }}")
print(f"Variable dentro: {{{nombre}}}")
print()


# ----------------------------------------------------------------------------
# 10) ERRORES COMUNES
# ----------------------------------------------------------------------------
# ❌ Olvidar la 'f' al inicio
# variable = "mundo"
# print("{variable}")   # imprime literalmente {variable}

# ❌ Comillas iguales anidadas
# print(f"Hola {persona["nombre"]}")   # SyntaxError
# ✔ Solución: usar comillas simples dentro de las llaves
print(f"Hola {persona['nombre']}")
print()


# ----------------------------------------------------------------------------
# 11) COMPARACIÓN DE LAS TRES FORMAS DE FORMATEO
# ----------------------------------------------------------------------------
producto = "café"
precioFinal = 3500.5

# a) Concatenación con str()
print("Producto: " + producto + ", precio: " + str(precioFinal))

# b) .format()
print("Producto: {}, precio: {:.2f}".format(producto, precioFinal))

# c) f-string (recomendado)
print(f"Producto: {producto}, precio: {precioFinal:.2f}")
print()


# ----------------------------------------------------------------------------
# 12) EJEMPLO PRÁCTICO: recibo de compra
# ----------------------------------------------------------------------------
print("========== RECIBO ==========")
print(f"{'Producto':<15}{'Cantidad':>10}{'Precio':>12}{'Subtotal':>12}")
print("-" * 49)

carrito = [
    {"nombre": "Arroz",   "cantidad": 2, "precio": 1200.0},
    {"nombre": "Frijoles", "cantidad": 3, "precio": 900.5},
    {"nombre": "Aceite",  "cantidad": 1, "precio": 3500.0},
]

total = 0
for item in carrito:
    subtotal = item["cantidad"] * item["precio"]
    total += subtotal
    print(f"{item['nombre']:<15}{item['cantidad']:>10}{item['precio']:>12.2f}{subtotal:>12.2f}")

print("-" * 49)
print(f"{'TOTAL':<37}{total:>12.2f}")
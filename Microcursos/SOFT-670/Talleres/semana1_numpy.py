"""
SOFT-670 Python para el Análisis de Datos
SEMANA 1: NumPy

Instalación (Windows): py -3.10 -m pip install numpy
Instalación (macOS):   python3.10 -m pip install numpy

Archivo de datos (carpeta datos, junto a este archivo):
    Teen_Mental_Health_Dataset.csv  Uso de redes sociales, sueño y bienestar
                                    de 2500 adolescentes
"""

# Importa NumPy con el alias np (la convención que se usa en todo el mundo)
import numpy as np
# Path sirve para construir rutas de archivos que funcionan en Windows y macOS
from pathlib import Path

# Ruta del archivo: carpeta de este .py, luego la carpeta datos, luego el archivo
URL_DATOS = Path(__file__).parent / "datos" / "Teen_Mental_Health_Dataset.csv"


# =============================================================================
# PASO 1. Listas y arreglos
# Una lista de Python puede mezclar tipos de datos; un arreglo de NumPy guarda
# un solo tipo y permite hacer cálculos con todos los valores a la vez.
# =============================================================================
# Crea una lista de Python
listaEjemplo = [1, 23, 65]
# Muestra la lista
print("Lista:", listaEjemplo)

# Crea un arreglo de una dimensión a partir de la lista
arregloUnaDimension = np.array([1, 23, 65])
# Muestra el arreglo (se imprime sin comas)
print("Arreglo una dimensión:", arregloUnaDimension)
# Multiplica todos los valores por 2: con una lista esto no funciona igual
print("Arreglo por 2:", arregloUnaDimension * 2)
# Con una lista, * 2 repite la lista en lugar de multiplicar
print("Lista por 2:", listaEjemplo * 2)

# Crea un arreglo de dos dimensiones (tabla): cada lista interna es una fila
arregloDosDimensiones = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
# Muestra la tabla; \n hace un salto de línea
print("Arreglo dos dimensiones:\n", arregloDosDimensiones)

# Crea un arreglo de tres dimensiones: 2 bloques de 2 filas y 3 columnas
arregloTresDimensiones = np.array([[[1, 2, 3], [4, 5, 6]], [[7, 8, 9], [10, 11, 12]]])
# Muestra el arreglo de tres dimensiones
print("Arreglo tres dimensiones:\n", arregloTresDimensiones)

# shape: forma (bloques, filas, columnas); ndim: dimensiones; dtype: tipo de dato
print("shape:", arregloTresDimensiones.shape, "| ndim:", arregloTresDimensiones.ndim,
      "| dtype:", arregloTresDimensiones.dtype)


# =============================================================================
# PASO 2. Acceder a los elementos
# Las posiciones empiezan en 0. En una tabla se indica [fila, columna].
# Los dos puntos (:) significan "todos".
# =============================================================================
# Fila en la posición 1 (la segunda fila)
print("Fila 1:", arregloDosDimensiones[1])
# Elemento de la fila 2, columna 0
print("Fila 2, columna 0:", arregloDosDimensiones[2, 0])
# Todas las filas de la columna 1
print("Columna 1:", arregloDosDimensiones[:, 1])
# Bloque 1, fila 0, columna 2 del arreglo de tres dimensiones
print("Bloque 1, fila 0, columna 2:", arregloTresDimensiones[1, 0, 2])

# Una condición crea una máscara: un arreglo de True y False
mascara = arregloDosDimensiones > 4
# Muestra la máscara
print("Máscara (> 4):\n", mascara)
# Al usar la máscara entre corchetes se obtienen solo los valores donde es True
print("Valores mayores que 4:", arregloDosDimensiones[mascara])


# =============================================================================
# PASO 3. Operaciones y estadísticas
# Las operaciones se hacen elemento por elemento. axis=0 calcula por columna
# y axis=1 por fila.
# =============================================================================
# Primer arreglo de 2 filas y 3 columnas
a = np.array([[1, 2, 3], [4, 5, 6]])
# Segundo arreglo con la misma forma
b = np.array([[1, 1, 1], [2, 2, 2]])

# Suma elemento por elemento
print("a + b:\n", a + b)
# División elemento por elemento
print("a / b:\n", a / b)
# Potencia: cada elemento de a elevado al elemento de b en la misma posición
print("a ** b:\n", a ** b)

# Valor mínimo de todo el arreglo
print("Mínimo:", a.min())
# Valor máximo de todo el arreglo
print("Máximo:", a.max())
# Promedio de todo el arreglo
print("Promedio:", a.mean())
# Suma de cada columna (axis=0)
print("Suma por columna:", a.sum(axis=0))
# Promedio de cada fila (axis=1)
print("Promedio por fila:", a.mean(axis=1))


# =============================================================================
# PASO 4. Leer un archivo CSV con NumPy
# np.genfromtxt lee el archivo y convierte las celdas vacías en nan
# ("no es un número"). usecols indica qué columnas leer: NumPy solo trabaja
# con números, así que no se leen las columnas de texto.
# Columnas: age (0), daily_social_media_hours (2), sleep_hours (4) y
# stress_level (9).
# =============================================================================
# Comprueba que el archivo existe antes de leerlo
print("¿Existe el archivo?", URL_DATOS.exists())

# Lee el archivo: separado por comas, sin la fila de encabezados y solo 4 columnas
adolescentes = np.genfromtxt(URL_DATOS, delimiter=",", skip_header=1, usecols=(0, 2, 4, 9))
# Nombres de las columnas, en el mismo orden de usecols
columnas = ["Edad", "Redes sociales (h)", "Sueño (h)", "Nivel de estrés"]

# Muestra la forma: 2500 filas (adolescentes) y 4 columnas
print("Forma (filas, columnas):", adolescentes.shape)
# Muestra las primeras 5 filas
print("Primeras 5 filas:\n", adolescentes[:5])


# =============================================================================
# PASO 5. Datos faltantes (limpieza de datos)
# Un solo nan hace que mean(), min() o max() den nan. Hay dos opciones:
# usar las funciones que ignoran los nan (nanmean, nanmin, nanmax) o
# eliminar las filas que tienen faltantes.
# =============================================================================
# isnan da True donde hay un faltante; sum(axis=0) los cuenta por columna
print("Faltantes por columna:", np.isnan(adolescentes).sum(axis=0))
# Con mean() normal, la columna que tiene un faltante da nan
print("Promedio con mean():", adolescentes.mean(axis=0))
# Con nanmean() se ignoran los faltantes
print("Promedio con nanmean():", np.nanmean(adolescentes, axis=0).round(2))

# any(axis=1) indica si cada fila tiene algún nan; ~ invierte la condición
filasCompletas = ~np.isnan(adolescentes).any(axis=1)
# Se conservan solo las filas completas
limpios = adolescentes[filasCompletas]
# Muestra cuántas filas quedaron
print("Filas sin faltantes:", len(limpios))

# Recorre cada columna para mostrar su mínimo, máximo y promedio
for i in range(len(columnas)):
    # :20 reserva 20 espacios para el nombre y :.2f muestra 2 decimales
    print(f"{columnas[i]:20} mín {limpios[:, i].min():5.2f}   máx {limpios[:, i].max():5.2f}   "
          f"promedio {limpios[:, i].mean():5.2f}")


# =============================================================================
# PASO 6. Filtrar y comparar grupos
# Con una máscara sobre una columna se filtran las filas que cumplen una
# condición, y se calcula sobre las otras columnas.
# =============================================================================
# Guarda cada columna en una variable con un nombre claro
redes = limpios[:, 1]
sueno = limpios[:, 2]
estres = limpios[:, 3]

# Máscara: adolescentes que usan redes sociales más de 6 horas
usoAlto = redes > 6
# Máscara: adolescentes que usan redes sociales menos de 2 horas
usoBajo = redes < 2

# sum() de una máscara cuenta los True
print("Más de 6 h en redes:", usoAlto.sum(), "| Menos de 2 h:", usoBajo.sum())
# Sueño promedio de cada grupo
print("Sueño promedio:", sueno[usoAlto].mean().round(2), "h vs", sueno[usoBajo].mean().round(2), "h")
# Estrés promedio de cada grupo
print("Estrés promedio:", estres[usoAlto].mean().round(2), "vs", estres[usoBajo].mean().round(2))


# =============================================================================
# PASO 7. Correlación
# La correlación va de -1 a 1. Cerca de 1: cuando una variable sube, la otra
# también. Cerca de -1: cuando una sube, la otra baja. Cerca de 0: no hay
# relación. corrcoef devuelve una tabla 2 x 2; el valor está en [0, 1].
# =============================================================================
# Correlación entre horas en redes y horas de sueño
print("Correlación redes - sueño:", np.corrcoef(redes, sueno)[0, 1].round(3))
# Correlación entre horas en redes y nivel de estrés
print("Correlación redes - estrés:", np.corrcoef(redes, estres)[0, 1].round(3))


# =============================================================================
# PASO 8. Guardar el resultado en un archivo
# np.savetxt guarda un arreglo en un archivo CSV. comments="" evita que el
# encabezado empiece con #.
# =============================================================================
# Ruta del archivo nuevo, en la misma carpeta datos
archivoSalida = URL_DATOS.parent / "adolescentes_limpios.csv"
# Guarda las filas limpias con 2 decimales y una fila de encabezados
np.savetxt(archivoSalida, limpios, delimiter=",", fmt="%.2f",
           header="edad,redes,sueno,estres", comments="")
# Confirma dónde se guardó
print("Archivo guardado:", archivoSalida)

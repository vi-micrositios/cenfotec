"""
SOFT-670 Python para el Análisis de Datos
TALLER DE PANDAS

Instalación (Windows): py -3.10 -m pip install pandas openpyxl
Instalación (macOS):   python3.10 -m pip install pandas openpyxl

CSV: Electric_Vehicle_Population_Data.csv  Vehículos eléctricos registrados en el estado de Washington, EE. UU. (280 mil filas)

Pandas: Biblioteca especializada en el manejo y análisis de estructuras de datos.
NumPy: Biblioteca especializada en el cálculo numérico y el análisis de datos.

"""

import pandas as pd # Importa Pandas con el alias pd 
from pathlib import Path # Path sirve para construir rutas de archivos

# Ruta de la carpeta datos, debe estar junto a este archivo .py
DATOS = Path(__file__).parent / "datos"

pd.set_option("display.max_columns", None) # Muestra todas las columnas al hacer print (si no, Pandas oculta algunas)


# #############################################################################
# PARTE I. SERIES
# Crear Series a partir de listas y diccionarios, operar con ellas,
# filtrarlas y acceder a sus datos por etiqueta.
# #############################################################################

# Series: Una Series es una columna de datos con un índice (tipo de dato de una dimensión). 

# Ejemplo 1: Crear una serie a partir de una lista
s = pd.Series(['Ciclos', 'Condicionales', 'Listas', 'Variables', 'Operadores'], dtype='string')
print(s)

#sNumeros = pd.Series([1, 5, 3, 4, "a"], dtype="int") # Error: Dos tipos de datos

# Ejemplo 2: Crear una serie a partir de un diccionario: las claves son el índice
autonomia = pd.Series({"Model 3": 308, "Leaf": 150, "Bolt": 259, "Niro": 239})
print(autonomia) # Muestra la Series: a la izquierda el índice, a la derecha los valores

# Operaciones sobre series
sNumerica = pd.Series([1, 5, 3, 4], dtype="int")
print("Operación * sobre los elementos:", sNumerica*2)
print("Max:", sNumerica.max()) # Valor máximo 
print("Serie ordenada:", sNumerica.sort_values(ascending=True)) # Ordenar los datos de forma ascendente

sStrings = pd.Series(['a', 'b', 'c'])
print("Operación * sobre los elementos:", sStrings*2)

# Filtrar datos sobre una serie
notas = pd.Series({'Ciclos': 80,  'Variables': 70, 'Condicionales': 95})
print("Filtrar las notas mayores a 75:\n", notas[notas > 75])
# Filtra con una condición, igual que en NumPy
print("Filtrar aquellos con autonomia >= 200 \n", autonomia[autonomia > 200])

# Acceder al dato por su etiqueta
print("Autonomía del Leaf:", autonomia["Leaf"])
print("Nota en variables:", notas["Variables"])

# Operaciones sobre todos los valores a la vez
print("En km:\n", (autonomia * 1.609).round(0)) # Convierte millas a kilómetros
print("Puntos extra:\n", (notas + 5)) # Suma 5 a cada nota


# #############################################################################
# PARTE II. DATAFRAMES E IMPORTACIÓN DE DATOS
# Leer un archivo CSV en un DataFrame, explorarlo y renombrar y
# seleccionar las columnas que se van a usar.
# #############################################################################

# DataFrame es una tabla: varias Series que comparten el mismo índice.
# Datos estructurados en forma de tabla: Formada por varias Series que comparten el mismo índice
#       Marca       Modelo        Tipo
#   1   NISSAN      LEAF          Battery Electric Vehicle  
#   2   FIAT        500E          Battery Electric Vehicle
#   3   CHEVROLET   BOLT EV       Battery Electric Vehicle


# Ejemplo 3: Leer el archivo CSV y convertirlo en un DataFrame
df = pd.read_csv(DATOS / "Electric_Vehicle_Population_Data.csv")

print("Filas y columnas:", df.shape) # shape: (filas, columnas)
print(df.head(3)) # head(n): las primeras n filas 

df.info() # info(): Muestra el índice de la columna, el nombre de la columna, cuántas celdas tienen datos, el tipo de dato. El archivo tiene 280 610 filas, así que si una columna tiene menos, le faltan datos.

# Recomendación: Renombrar y seleccionar columnas (evitar nombres con espacios) 

# Diccionario con los nombres nuevos de las columnas que se van a usar (nombre en el CSV, nuevo nombre de la columna)
nombres = {"County": "condado", "City": "ciudad", "Model Year": "anio", "Make": "marca", "Model": "modelo", "Electric Vehicle Type": "tipo", "Electric Range": "autonomia"}
# rename cambia los nombres; luego se seleccionan solo esas columnas
df = df.rename(columns=nombres)[list(nombres.values())]
# Muestra las primeras filas con los nombres nuevos
print(df.head())

# Una columna se selecciona con su nombre entre corchetes (devuelve una Serie)
print(df["marca"].head(3))

print(df[["marca", "modelo"]].head(3)) # Varias columnas: una lista de nombres entre corchetes dobles


# #############################################################################
# PARTE III. PRIMEROS ANÁLISIS
# Resumen estadístico de las columnas numéricas y conteo de valores de las columnas de texto.
# #############################################################################

print("Resumen de los datos")
# Resumen de los datos: cantidad, promedio, desviación, mínimo, cuartiles y máximo
#   describe() resume las columnas numéricas; 
#   value_counts() cuenta cuántas veces aparece cada valor de una columna de texto
print(df.describe().round(1))

print(df["tipo"].value_counts()) # Cantidad de vehículos de cada tipo

print("Marcas distintas:", df["marca"].nunique()) # Cantidad de marcas distintas


# #############################################################################
# PARTE IV. MANEJO Y PROCESAMIENTO DE DATOS
# Limpieza: textos escritos de varias formas, celdas vacías y valores
# que significan "dato desconocido".
# #############################################################################

# Obligatorio: Limpieza de datos
# Problemas frecuentes: el mismo valor escrito de varias formas, celdas vacías y valores que significan "dato desconocido".
print("Limpieza de datos")
# Muestra las marcas que contienen "TES": Tesla está escrita de varias formas
print([m for m in df["marca"].dropna().unique() if "TES" in m.upper()])
# strip quita espacios, upper pasa a mayúsculas y replace corrige errores puntuales
df["marca"] = df["marca"].str.strip().str.upper().replace({"TES LA": "TESLA", "NISAN": "NISSAN"})

print("Marcas distintas después de limpiar:", df["marca"].nunique()) # Volver a contar las marcas (verificar que son menos)

# isna() da True en las celdas vacías; sum() las cuenta por columna
# Obligatorio: Decidir qué hacer con las celdas vacías: Eliminar / usar el valor promedio / mínimo / usar un dato particular / dejar vacío 
print("Faltantes por columna:\n", df.isna().sum())

df = df.dropna(subset=["condado"]) # Elimina las filas que no tienen condado
df["autonomia"] = df["autonomia"].replace(0, float("nan")) # Una autonomía de 0 significa "no se ha investigado": se reemplaza por vacío (nan)

# Verificar si la limpieza de datos tuvo algún efecto
print("Después de la limpieza de datos")
print(df.describe().round(1)) # El promedio ahora solo usa las autonomías conocidas (mean() calcula el promedio e ignora los nan automáticamente)

# print("Autonomía promedio (millas):", round(df["autonomia"].mean(), 1)) 


# #############################################################################
# PARTE V. INDEXACIÓN Y SELECCIÓN
# Filtrar las filas que cumplen una o varias condiciones.
# #############################################################################

# Filtrar filas
# Una condición entre corchetes filtra las filas (notas[notas > 75]). Para combinar condiciones se usa & (y) o | (o), con cada condición entre paréntesis
teslas2024 = df[(df["marca"] == "TESLA") & (df["anio"] == 2024)] # Teslas modelo 2024
print("Teslas modelo 2024:", len(teslas2024)) # Muestra cuántos hay
seattle = df[df["ciudad"] == "Seattle"] # Vehículos registrados en Seattle
print("Modelos más comunes en Seattle:\n", seattle["modelo"].value_counts().head(5)) # Los 5 modelos más comunes en Seattle


# #############################################################################
# PARTE VI. FUNCIONES Y OPERACIONES EN COLUMNAS
# Crear columnas calculadas y transformar valores con map.
# #############################################################################

# Columnas nuevas
# Una columna nueva se calcula para todas las filas a la vez
df["antiguedad"] = 2026 - df["anio"] # Antigüedad del vehículo a partir del año del modelo
df["autonomia_km"] = (df["autonomia"] * 1.609).round(0) # Autonomía en kilómetros

df["tipo"] = df["tipo"].map({"Battery Electric Vehicle (BEV)": "BEV", "Plug-in Hybrid Electric Vehicle (PHEV)": "PHEV"}) # map cambia cada valor según un diccionario: nombres largos por cortos

print(df[["marca", "anio", "antiguedad", "tipo", "autonomia_km"]].head()) # Muestra las columnas nuevas


# #############################################################################
# PARTE VII. AGRUPAR, RESUMIR Y GUARDAR
# Resumir por grupos con groupby y crosstab, y guardar los resultados.
# #############################################################################

# Agrupar y resumir
#   groupby agrupa las filas que tienen el mismo valor 
#   agg calcula un resumen para cada grupo

# Por cada condado: cantidad de vehículos, año promedio y autonomía mediana
porCondado = df.groupby("condado").agg(
    vehiculos=("marca", "count"),
    anio_promedio=("anio", "mean"),
    autonomia_mediana=("autonomia_km", "median")
).sort_values("vehiculos", ascending=False).round(1)

print(porCondado.head(10)) # Muestra los 10 condados con más vehículos

# crosstab cuenta las combinaciones de dos columnas: marcas contra tipo
print(pd.crosstab(df["marca"], df["tipo"]).sort_values("BEV", ascending=False).head())

# Opcional: Guardar los resultados (con 280 mil filas no se exporta todo: se guardan los resúmenes)
porCondado.to_csv("vehiculos_por_condado.csv") # Guarda el resumen en CSV
# Guarda los 20 primeros en Excel (previamente se debe instalar openpyxl con pip)
porCondado.head(20).to_excel(DATOS / "top20_condados.xlsx", sheet_name="Top 20")

print("Archivos guardados en:", DATOS) # Confirmar dónde se guardaron
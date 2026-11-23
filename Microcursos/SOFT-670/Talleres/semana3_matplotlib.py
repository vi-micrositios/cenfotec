"""
SOFT-670 Python para el Análisis de Datos
SEMANA 3: Matplotlib

Instalación (Windows): py -3.10 -m pip install pandas matplotlib
Instalación (macOS):   python3.10 -m pip install pandas matplotlib

Archivo de datos (carpeta datos, junto a este archivo):
    Electric_Vehicle_Population_Data.csv  Vehículos eléctricos registrados en el
                                          estado de Washington, EE. UU. (280 mil filas)

Importante: plt.show() abre el gráfico en una ventana y el programa se detiene
hasta que se cierra. Cierre cada ventana para que el programa continúe.
"""

# Pandas para leer y resumir los datos
import pandas as pd
# pyplot es la parte de Matplotlib que se usa para graficar; el alias es plt
import matplotlib.pyplot as plt
# Path sirve para construir rutas de archivos
from pathlib import Path

# Ruta de la carpeta datos, junto a este archivo .py
DATOS = Path(__file__).parent / "datos"


# =============================================================================
# PASO 1. Preparar los datos con Pandas
# Antes de graficar, se calculan los resúmenes: no se grafican 280 mil filas
# una por una, sino los totales por año o por marca.
# =============================================================================
# Lee solo las columnas que se van a usar (es más rápido y ocupa menos memoria)
df = pd.read_csv(DATOS / "Electric_Vehicle_Population_Data.csv",
                 usecols=["Model Year", "Make", "Electric Vehicle Type", "Electric Range",
                          "Vehicle Location", "State"])
# Limpia las marcas escritas de varias formas
df["Make"] = df["Make"].str.strip().str.upper().replace({"TES LA": "TESLA", "NISAN": "NISSAN"})

# Vehículos por año del modelo, desde 2011 (size cuenta las filas de cada año)
porAnio = df[df["Model Year"].between(2011, 2026)].groupby("Model Year").size()
# Las 10 marcas con más vehículos, ordenadas de menor a mayor para el gráfico
topMarcas = df["Make"].value_counts().head(10).sort_values()
# Muestra los resúmenes
print(porAnio.tail())
print(topMarcas)


# =============================================================================
# PASO 2. Gráfico de líneas
# plt.subplots() crea la figura (la ventana) y los ejes (el área del gráfico).
# Las líneas muestran cómo cambia un valor en el tiempo.
# =============================================================================
# Crea la figura y los ejes; figsize es el tamaño en pulgadas (ancho, alto)
fig, ax = plt.subplots(figsize=(9, 4))
# Dibuja la línea: años en el eje X, cantidad en el eje Y; marker pone un punto en cada dato
ax.plot(porAnio.index, porAnio.values, marker="o", color="#164a98")
# Título del gráfico
ax.set_title("Vehículos eléctricos por año del modelo")
# Nombre del eje X
ax.set_xlabel("Año del modelo")
# Nombre del eje Y
ax.set_ylabel("Cantidad de vehículos")
# Rejilla horizontal punteada para leer mejor los valores
ax.grid(axis="y", linestyle="--", alpha=0.5)
# Muestra el gráfico
plt.show()


# =============================================================================
# PASO 3. Gráfico de barras horizontales
# Las barras comparan cantidades entre categorías. bar_label escribe el valor
# junto a cada barra.
# =============================================================================
# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(9, 5))
# Dibuja las barras horizontales: nombres de las marcas y sus cantidades
barras = ax.barh(topMarcas.index, topMarcas.values, color="#00928d")
# Escribe el valor de cada barra con separador de miles
ax.bar_label(barras, fmt="{:,.0f}")
# Título
ax.set_title("Las 10 marcas con más vehículos eléctricos")
# Nombre del eje X
ax.set_xlabel("Cantidad de vehículos")
# Ajusta los márgenes para que no se corten los nombres
plt.tight_layout()
# Guarda la imagen ANTES de show(): al cerrar la ventana, la figura se borra
plt.savefig(DATOS / "top_marcas.png", dpi=150)
# Muestra el gráfico
plt.show()


# =============================================================================
# PASO 4. Histograma
# Un histograma agrupa los valores en intervalos (bins) y muestra cuántos
# datos hay en cada uno: sirve para ver cómo se distribuyen los datos.
# =============================================================================
# Autonomías conocidas (mayores que 0; el 0 significa que no se investigó)
autonomia = df.loc[df["Electric Range"] > 0, "Electric Range"]
# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(9, 4))
# Dibuja el histograma con 30 intervalos
ax.hist(autonomia, bins=30, color="#9CC8FF", edgecolor="#164a98")
# Línea vertical en la mediana; label es el texto que aparece en la leyenda
ax.axvline(autonomia.median(), color="#c81f66", linestyle="--", label=f"Mediana: {autonomia.median():.0f} millas")
# Título
ax.set_title("Distribución de la autonomía")
# Nombre del eje X
ax.set_xlabel("Autonomía (millas)")
# Nombre del eje Y
ax.set_ylabel("Cantidad de vehículos")
# Muestra la leyenda
ax.legend()
# Muestra el gráfico
plt.show()


# =============================================================================
# PASO 5. Gráfico de dispersión: un mapa con 280 mil puntos
# El gráfico de dispersión dibuja un punto por cada par (x, y). Con la
# longitud y la latitud de cada vehículo se forma un mapa.
# =============================================================================
# La ubicación es un texto "POINT (longitud latitud)": extract obtiene los dos números
coordenadas = df["Vehicle Location"].str.extract(r"POINT \(([-\d.]+) ([-\d.]+)\)").astype(float)
# Solo los vehículos del estado de Washington
wa = coordenadas[df["State"] == "WA"]
# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(8, 6))
# Dibuja los puntos: s es el tamaño y alpha la transparencia (0 invisible, 1 opaco)
ax.scatter(wa[0], wa[1], s=1, alpha=0.05, color="#164a98")
# Título
ax.set_title("Ubicación de los vehículos eléctricos en Washington")
# Nombre del eje X
ax.set_xlabel("Longitud")
# Nombre del eje Y
ax.set_ylabel("Latitud")
# Muestra el gráfico
plt.show()


# =============================================================================
# PASO 6. Varios gráficos en una figura
# plt.subplots(1, 2) crea 1 fila y 2 columnas de gráficos. ejes es una lista:
# ejes[0] es el de la izquierda y ejes[1] el de la derecha.
# =============================================================================
# crosstab cuenta los vehículos de cada año por tipo (BEV y PHEV)
porTipo = pd.crosstab(df["Model Year"], df["Electric Vehicle Type"]).loc[2011:2026]
# Cambia los nombres largos de las columnas por nombres cortos
porTipo.columns = ["BEV", "PHEV"]

# Crea una figura con dos gráficos
fig, ejes = plt.subplots(1, 2, figsize=(14, 5))
# Gráfico izquierdo: una línea por tipo de vehículo
ejes[0].plot(porTipo.index, porTipo["BEV"], marker="o", label="100 % eléctrico (BEV)", color="#164a98")
ejes[0].plot(porTipo.index, porTipo["PHEV"], marker="s", label="Híbrido enchufable (PHEV)", color="#c81f66")
# Título y leyenda del gráfico izquierdo
ejes[0].set_title("Vehículos por tipo y año")
ejes[0].legend()
# Gráfico derecho: total de cada tipo en barras
totales = porTipo.sum()
ejes[1].bar(totales.index, totales.values, color=["#164a98", "#c81f66"])
# Título del gráfico derecho
ejes[1].set_title("Total por tipo (2011-2026)")
# Ajusta los espacios entre los gráficos
plt.tight_layout()
# Guarda la figura completa
plt.savefig(DATOS / "vehiculos_por_tipo.png", dpi=150)
# Muestra la figura
plt.show()

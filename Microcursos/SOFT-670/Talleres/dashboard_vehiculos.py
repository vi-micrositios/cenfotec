"""
SOFT-670 Python para el Análisis de Datos
EJEMPLO: TABLERO (DASHBOARD) AL ESTILO POWER BI CON MATPLOTLIB

Instalación (Windows): py -3.10 -m pip install pandas matplotlib
Instalación (macOS):   python3.10 -m pip install pandas matplotlib

Archivo de datos (carpeta datos, junto a este archivo):
    Electric_Vehicle_Population_Data.csv  Vehículos eléctricos de Washington, EE. UU.

Un tablero reúne en una sola pantalla los indicadores clave (KPI) y los
gráficos que responden las preguntas principales del análisis.
"""

# Pandas para leer y resumir los datos
import pandas as pd
# pyplot para graficar
import matplotlib.pyplot as plt
# FancyBboxPatch dibuja rectángulos con esquinas redondeadas (las tarjetas)
from matplotlib.patches import FancyBboxPatch
# Path construye rutas de archivos
from pathlib import Path

# Carpeta datos, junto a este archivo .py
DATOS = Path(__file__).parent / "datos"


# =============================================================================
# PASO 1. Preparar los datos (igual que en el taller de Pandas)
# =============================================================================
# Columnas que se usan y su nombre corto
nombres = {"County": "condado", "Model Year": "anio", "Make": "marca",
           "Electric Vehicle Type": "tipo", "Electric Range": "autonomia",
           "Vehicle Location": "ubicacion"}
# Lee solo esas columnas y les cambia el nombre
df = pd.read_csv(DATOS / "Electric_Vehicle_Population_Data.csv",
                 usecols=list(nombres.keys())).rename(columns=nombres)
# Limpia las marcas escritas de varias formas
df["marca"] = df["marca"].str.strip().str.upper()
df["marca"] = df["marca"].replace({"TES LA": "TESLA", "NISAN": "NISSAN"})
# Una autonomía de 0 significa "no se investigó": se cambia por vacío
df["autonomia"] = df["autonomia"].replace(0, float("nan"))
# Nombres cortos para los tipos
tiposCortos = {"Battery Electric Vehicle (BEV)": "BEV",
               "Plug-in Hybrid Electric Vehicle (PHEV)": "PHEV"}
df["tipo"] = df["tipo"].map(tiposCortos)
# Longitud y latitud a partir del texto "POINT (lon lat)"
patron = r"POINT \(([-\d.]+) ([-\d.]+)\)"
df[["lon", "lat"]] = df["ubicacion"].str.extract(patron).astype(float)


# =============================================================================
# PASO 2. Calcular los indicadores (KPI) y los resúmenes
# Un KPI es un número clave que se lee de un vistazo.
# =============================================================================
# Total de vehículos
totalVehiculos = len(df)
# Porcentaje de vehículos 100 % eléctricos (BEV)
pctBEV = (df["tipo"] == "BEV").mean() * 100
# Autonomía mediana (millas)
autonomiaMediana = df["autonomia"].median()
# Cantidad de marcas distintas
marcas = df["marca"].nunique()

# Vehículos por año del modelo, de 2011 a 2025 (años completos)
porAnio = df[df["anio"].between(2011, 2025)].groupby("anio").size()
# Las 8 marcas con más vehículos, de menor a mayor (la mayor queda arriba)
topMarcas = df["marca"].value_counts().head(8).sort_values()
# Cantidad de cada tipo de vehículo
porTipo = df["tipo"].value_counts()
# Los 8 condados con más vehículos, de menor a mayor
topCondados = df["condado"].value_counts().head(8).sort_values()


# =============================================================================
# PASO 3. Definir el estilo del tablero
# Power BI usa un fondo gris claro, tarjetas blancas y una paleta de colores
# propia. Se guardan en variables para usarlos en todos los gráficos.
# =============================================================================
# Colores parecidos a los de Power BI
FONDO = "#F3F2F1"
TEXTO = "#252423"
GRIS = "#605E5C"
AZUL = "#118DFF"
AZUL_OSCURO = "#12239E"
NARANJA = "#E66C37"
MORADO = "#6B007B"


# Función que dibuja el fondo blanco de una tarjeta detrás de una celda de la cuadrícula
def fondoTarjeta(celda):
    # Posición de la celda en la figura (izquierda, abajo, ancho, alto, de 0 a 1)
    caja = celda.get_position(fig)
    # Rectángulo blanco redondeado, un poco más grande que la celda para incluir título y nombres
    fig.patches.append(FancyBboxPatch((caja.x0 - 0.035, caja.y0 - 0.03),
                                      caja.width + 0.045, caja.height + 0.07,
                                      boxstyle="round,pad=0,rounding_size=0.008",
                                      transform=fig.transFigure, facecolor="white",
                                      edgecolor="none", zorder=-1))


# Función que da a un gráfico el aspecto de una tarjeta de Power BI
def estiloTarjeta(ax, titulo):
    # Fondo blanco del área del gráfico
    ax.set_facecolor("white")
    # Título alineado a la izquierda, en negrita
    ax.set_title(titulo, loc="left", fontsize=11, fontweight="bold", color=TEXTO, pad=10)
    # Quita los bordes de arriba, derecha e izquierda
    for borde in ["top", "right", "left"]:
        ax.spines[borde].set_visible(False)
    # Borde de abajo gris claro
    ax.spines["bottom"].set_color("#C8C6C4")
    # Números de los ejes en gris y pequeños
    ax.tick_params(colors=GRIS, labelsize=8, length=0)


# Función que dibuja una tarjeta de KPI en una celda: un número grande y su descripción
def tarjetaKPI(celda, valor, descripcion, color):
    # Posición de la celda en la figura
    caja = celda.get_position(fig)
    # Izquierda, ancho y centro de la tarjeta (alineada con las tarjetas de los gráficos)
    x0 = caja.x0 - 0.035
    ancho = caja.width + 0.045
    centro = x0 + ancho / 2
    # Rectángulo blanco redondeado
    fig.patches.append(FancyBboxPatch((x0, caja.y0), ancho, caja.height,
                                      boxstyle="round,pad=0,rounding_size=0.008",
                                      transform=fig.transFigure, facecolor="white",
                                      edgecolor="none", zorder=-1))
    # Franja de color a la izquierda de la tarjeta
    fig.patches.append(FancyBboxPatch((x0, caja.y0), 0.004, caja.height,
                                      boxstyle="square,pad=0", transform=fig.transFigure,
                                      facecolor=color, edgecolor="none"))
    # Valor del indicador, grande
    fig.text(centro, caja.y0 + caja.height * 0.6, valor, ha="center", va="center",
             fontsize=26, fontweight="bold", color=TEXTO)
    # Descripción del indicador, debajo
    fig.text(centro, caja.y0 + caja.height * 0.22, descripcion, ha="center", va="center",
             fontsize=10, color=GRIS)


# =============================================================================
# PASO 4. Armar la cuadrícula del tablero
# add_gridspec divide la figura en filas y columnas. Un gráfico puede ocupar
# varias celdas: cuadricula[1, 0:2] es la fila 1, columnas 0 y 1.
# =============================================================================
# Figura de 16 x 9 pulgadas (formato de pantalla) con fondo gris
fig = plt.figure(figsize=(16, 9), facecolor=FONDO)
# Cuadrícula de 3 filas y 4 columnas; la fila de los KPI es más baja
cuadricula = fig.add_gridspec(3, 4, height_ratios=[0.55, 1.4, 1.4],
                              hspace=0.55, wspace=0.45,
                              left=0.07, right=0.975, top=0.86, bottom=0.075)
# Fondo blanco detrás de cada gráfico de las filas 2 y 3
for celda in [cuadricula[1, 0:2], cuadricula[1, 2], cuadricula[1, 3],
              cuadricula[2, 0:2], cuadricula[2, 2], cuadricula[2, 3]]:
    fondoTarjeta(celda)
# Título del tablero, arriba a la izquierda
fig.text(0.035, 0.95, "Vehículos eléctricos en Washington", fontsize=20,
         fontweight="bold", color=TEXTO)
# Subtítulo con la fuente de los datos
fig.text(0.035, 0.915, "Registro del Departamento de Licencias del estado de Washington",
         fontsize=10, color=GRIS)


# =============================================================================
# PASO 5. Fila 1: tarjetas de KPI
# =============================================================================
# Una tarjeta en cada columna de la fila 0
tarjetaKPI(cuadricula[0, 0], f"{totalVehiculos:,}".replace(",", " "), "Vehículos registrados", AZUL)
tarjetaKPI(cuadricula[0, 1], f"{pctBEV:.1f} %".replace(".", ","), "100 % eléctricos (BEV)", AZUL_OSCURO)
tarjetaKPI(cuadricula[0, 2], f"{autonomiaMediana:.0f} mi", "Autonomía mediana", NARANJA)
tarjetaKPI(cuadricula[0, 3], f"{marcas}", "Marcas distintas", MORADO)


# =============================================================================
# PASO 6. Fila 2: tendencia por año, tipo de vehículo y marcas
# =============================================================================
# Gráfico de área: ocupa las columnas 0 y 1
ax = fig.add_subplot(cuadricula[1, 0:2])
# Línea y área rellena debajo
ax.plot(porAnio.index, porAnio.values, color=AZUL, linewidth=2.5)
ax.fill_between(porAnio.index, porAnio.values, color=AZUL, alpha=0.15)
# Rejilla horizontal suave
ax.grid(axis="y", color="#E1DFDD")
# Muestra el eje Y en miles: 60000 se lee "60 mil"
ax.yaxis.set_major_formatter(lambda valor, posicion: f"{valor / 1000:.0f} mil")
# Aplica el estilo de tarjeta
estiloTarjeta(ax, "Vehículos por año del modelo")

# Gráfico de dona: un gráfico de pastel con un hueco en el centro
ax = fig.add_subplot(cuadricula[1, 2])
# wedgeprops width=0.35 deja el hueco; pctdistance ubica los porcentajes
ax.pie(porTipo.values, labels=porTipo.index, colors=[AZUL, NARANJA],
       autopct="%1.0f %%", pctdistance=0.82, startangle=90,
       wedgeprops={"width": 0.35, "edgecolor": "white"},
       textprops={"color": TEXTO, "fontsize": 9})
# Total en el centro de la dona
ax.text(0, 0, f"{totalVehiculos / 1000:.0f} mil", ha="center", va="center",
        fontsize=13, fontweight="bold", color=TEXTO)
# Aplica el estilo de tarjeta
estiloTarjeta(ax, "Tipo de vehículo")

# Barras horizontales de las marcas
ax = fig.add_subplot(cuadricula[1, 3])
barras = ax.barh(topMarcas.index, topMarcas.values, color=AZUL_OSCURO)
# Valor al final de cada barra, en miles
ax.bar_label(barras, labels=[f"{v / 1000:.1f} mil" for v in topMarcas.values],
             fontsize=8, color=GRIS, padding=3)
# Deja espacio a la derecha para las etiquetas
ax.set_xlim(0, topMarcas.max() * 1.3)
# Oculta los números del eje X: los valores ya están en las barras
ax.set_xticks([])
# Aplica el estilo de tarjeta
estiloTarjeta(ax, "Marcas principales")


# =============================================================================
# PASO 7. Fila 3: mapa, condados y autonomía
# =============================================================================
# Mapa de puntos: ocupa las columnas 0 y 1
ax = fig.add_subplot(cuadricula[2, 0:2])
# Un punto por vehículo, pequeño y transparente
ax.scatter(df["lon"], df["lat"], s=2, alpha=0.08, color=AZUL)
# Solo la zona del estado de Washington
ax.set_xlim(-124.8, -116.9)
ax.set_ylim(45.5, 49.05)
# Oculta los números de los ejes: en un mapa no aportan
ax.set_xticks([])
ax.set_yticks([])
# Aplica el estilo de tarjeta
estiloTarjeta(ax, "Ubicación de los vehículos")

# Barras horizontales de los condados
ax = fig.add_subplot(cuadricula[2, 2])
barras = ax.barh(topCondados.index, topCondados.values, color=NARANJA)
ax.bar_label(barras, labels=[f"{v / 1000:.1f} mil" for v in topCondados.values],
             fontsize=8, color=GRIS, padding=3)
ax.set_xlim(0, topCondados.max() * 1.3)
ax.set_xticks([])
estiloTarjeta(ax, "Condados principales")

# Histograma de la autonomía
ax = fig.add_subplot(cuadricula[2, 3])
ax.hist(df["autonomia"].dropna(), bins=25, color=MORADO, edgecolor="white")
# Línea de la mediana
ax.axvline(autonomiaMediana, color=TEXTO, linestyle="--", linewidth=1)
ax.set_xlabel("Millas", fontsize=8, color=GRIS)
estiloTarjeta(ax, "Distribución de la autonomía")


# =============================================================================
# PASO 8. Guardar y mostrar
# facecolor=FONDO conserva el fondo gris en la imagen guardada.
# =============================================================================
# Guarda el tablero como imagen (antes de mostrarlo)
plt.savefig(DATOS / "tablero_power_bi.png", dpi=150, facecolor=FONDO)
# Muestra el tablero
plt.show()

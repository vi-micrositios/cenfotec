"""
SOFT-670 Python para el Análisis de Datos
TALLER DE MATPLOTLIB

Guía: Guía taller Matplotlib

Instalación (Windows): py -3.10 -m pip install matplotlib
Instalación (macOS):   python3.10 -m pip install matplotlib

Archivos de datos (carpeta datos, junto a este archivo):
    Electric_Vehicle_Population_Data.csv: vehículos eléctricos registrados en el estado de Washington, Estados Unidos (más de 280 mil filas, 68 MB).
"""


# PARTE I. VISUALIZACIÓN BÁSICA CON MATPLOTLIB
# Se crean los gráficos básicos: líneas, barras y dispersión, con título, nombres de los ejes y colores, y se guardan como imagen.

# 1. Importar las bibliotecas y preparar los datos
# Se repite la preparación: leer solo las columnas necesarias, ponerles nombres cortos y limpiar las marcas, la autonomía y el # tipo. pyplot es la parte de Matplotlib que se usa para graficar; por convención se importa como plt.

import pandas as pd # Pandas para leer y resumir los datos
import matplotlib.pyplot as plt # pyplot es la parte de Matplotlib para graficar

# Columnas que se van a usar y su nombre corto
nombres = {"County": "condado", "City": "ciudad", "Model Year": "anio",
           "Make": "marca", "Electric Vehicle Type": "tipo",
           "Electric Range": "autonomia", "Vehicle Location": "ubicacion"}
# Lee solo esas columnas (es más rápido) y les cambia el nombre
df = pd.read_csv("Microcursos\\SOFT-670\\Talleres\\datos\\Electric_Vehicle_Population_Data.csv", usecols=list(nombres.keys())).rename(columns=nombres)

# Limpia las marcas escritas de varias formas
df["marca"] = df["marca"].str.strip().str.upper()
df["marca"] = df["marca"].replace({"TES LA": "TESLA", "NISAN": "NISSAN"})

# Una autonomía de 0 significa "no se investigó": se cambia por vacío
df["autonomia"] = df["autonomia"].replace(0, float("nan"))

# Nombres cortos para los tipos de vehículo
tiposCortos = {"Battery Electric Vehicle (BEV)": "BEV", "Plug-in Hybrid Electric Vehicle (PHEV)": "PHEV"}
df["tipo"] = df["tipo"].map(tiposCortos) 

print("Filas y columnas:", df.shape) # Muestra cuántas filas y columnas quedaron


# 2. Crear un gráfico de líneas
# plt.subplots() crea la figura y los ejes
# ax.plot() dibuja la línea. Las líneas muestran cómo cambi a un valor en el tiempo.

# Antes de graficar se calcula el resumen: la cantidad de vehículos por año del modelo. 
porAnio = df[df["anio"] >= 2011].groupby("anio").size() # Cantidad de vehículos por año, de 2011 en adelante (size cuenta filas)

print("DF porAnio", porAnio.tail()) # Muestra los últimos años


fig, ax = plt.subplots() # Crea la figura y los ejes
# Gráfico de línea: años en X, cantidad de vehículos en Y
        # .index: Etiquetas/nombres de las filas
        # .values: Dato en la fila 
        # Ejemplo: En           2023    60299
        #                       2024    49504
        #                       2025    36838
        #                       2026    19660 
        # .index el año, .values el dato

ax.plot(porAnio.index, porAnio.values) 
plt.show() # Muestra el gráfico en una ventana



# 3. Agregar título, nombres de los ejes, color y rejilla
# Un gráfico siempre debe tener título y nombre en los ejes: quien lo vea debe entenderlo sin explicación. 
# figsize es el tamaño en pulgadas (ancho, alto), 
# marker pone un punto en cada dato y grid dibuja una rejilla que ayuda a leer los valores.


fig, ax = plt.subplots(figsize=(9, 4)) # Figura de 9 x 4 pulgadas
ax.plot(porAnio.index, porAnio.values, marker="o", color="#164a98") # Línea azul con un punto en cada año

ax.set_title("Vehículos eléctricos por año del modelo") # Título del gráfico
ax.set_xlabel("Año del modelo")# Nombre del eje X
ax.set_ylabel("Cantidad de vehículos") # Nombre del eje Y
ax.grid(axis="y", linestyle="--", alpha=0.5) # Rejilla horizontal punteada y transparente
plt.show() # Muestra el gráfico



# 4. Crear un gráfico de barras horizontales
# Las barras sirven para comparar cantidades entre categorías. Las horizontales funcionan mejor cuando los nombres son largos. 
# sort_values() ordena de menor a mayor para que la barra más grande quede arriba, y
# bar_label() escribe el valor de cada barra.

# Las 10 marcas con más vehículos, ordenadas de menor a mayor
topMarcas = df["marca"].value_counts().head(10).sort_values()

# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(9, 5))
barras = ax.barh(topMarcas.index, topMarcas.values, color="#00928d") # Dibuja las barras: nombres de las marcas y sus cantidades
ax.bar_label(barras, fmt="{:,.0f}") # Escribe el valor de cada barra con separador de miles (, como separador de miles, .0 muestra 0 decimales y f formatea como número de punto flotante)
ax.set_title("Las 10 marcas con más vehículos eléctricos") # Título 
ax.set_xlabel("Cantidad de vehículos") # Nombre del eje X
plt.tight_layout() # Ajusta los márgenes para que no se corten los nombres

# --------- Poner después de mostrar que se sale el texto 
ax.set_xlim(0, topMarcas.max() * 1.15)  # Amplía el eje X un 15 % para que los números quepan dentro del gráfico
plt.show() # Muestra el gráfico


# 5. Guardar el gráfico como imagen
# savefig() guarda la figura en un archivo PNG. Debe ir antes de plt.show(): al cerrar la ventana la figura se borra y, si se guarda después, la imagen queda en blanco. 
# dpi es la resolución.

# Mismo gráfico de barras
fig, ax = plt.subplots(figsize=(9, 5))
ax.barh(topMarcas.index, topMarcas.values, color="#00928d")
ax.set_title("Las 10 marcas con más vehículos eléctricos")
plt.tight_layout()
# Guarda la imagen ANTES de mostrarla
plt.savefig("Microcursos\\SOFT-670\\Talleres\\salidas\\top_marcas.png", dpi=150)
# Muestra el gráfico
plt.show()



# PARTE II. GRÁFICOS DE RESUMEN
# Los gráficos de resumen muestran cómo se distribuyen los datos y cómo se comparan los grupos. 

# Histograma: Agrupa los valores en intervalos (bins) y muestra cuántos datos hay en cada uno: sirve para ver la forma de los datos. 
# axvline() dibuja una línea vertical: ; aquí marca la media y la mediana.
autonomia = df["autonomia"].dropna()# Autonomías conocidas (sin los vacíos)

# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(9, 4))
# Histograma con 30 intervalos
ax.hist(autonomia, bins=30, color="#9CC8FF", edgecolor="#164a98")

# Línea de la media y de la mediana; label es el texto de la leyenda
ax.axvline(autonomia.mean(), color="#c81f66", label=f"Media: {autonomia.mean():.0f}")
ax.axvline(autonomia.median(), color="#00928d", linestyle="--", label=f"Mediana: {autonomia.median():.0f}")
# Título, nombres de los ejes y leyenda
ax.set_title("Distribución de la autonomía")
ax.set_xlabel("Autonomía (millas)")
ax.set_ylabel("Cantidad de vehículos")
ax.legend()
plt.show() # Muestra el gráfico



# Tabla de Pandas
# pd.crosstab(): Cuenta cuántas veces aparece cada combinación de los valores de dos columnas. El resultado es una tabla: los valores de la primera columna van en las filas y los de la segunda, en las columnas. Ejemplo: pd.crosstab(v["marca"], v["tipo"]) genera la tabla: 
        #       tipo    BEV  PHEV
        #       marca
        #       KIA       0     1
        #       NISSAN    2     0
        #       TESLA     3     0 

# Los DataFrames tienen el método plot(), que dibuja con Matplotlib. Con una tabla de crosstab() se obtiene un grupo de barras por cada fila.

# Las 6 marcas con más vehículos
top6 = df["marca"].value_counts().head(6).index
# Tabla: marcas en las filas, tipos en las columnas
principales = df[df["marca"].isin(top6)]
porMarcaTipo = pd.crosstab(principales["marca"], principales["tipo"])
print("------------ Tabla de marca por tipo \n", porMarcaTipo)# Muestra la tabla

# Barras agrupadas (rot=0 deja los nombres horizontales)
ax = porMarcaTipo.plot(kind="bar", figsize=(9, 4), rot=0, color=["#164a98", "#c81f66"])
"""
ax = porMarcaTipo.plot(kind="line", figsize=(9, 4), rot=0) # Gráfico de líneas
Tipo (kind=)	        Descripción
'line'          	Gráfico de líneas (es el valor por defecto)
'bar'           	Gráfico de barras verticales (el que ya usas)
'barh'          	Gráfico de barras horizontales
'hist'          	Histograma
'box'           	Diagrama de caja (boxplot)
'kde'           	Gráfico de densidad por Kernel (Kernel Density Estimation)
'density'               Alias de 'kde', produce el mismo gráfico
'area'          	Gráfico de área 
'pie'           	Gráfico de sectores 
'scatter'               Gráfico de dispersión (solo disponible para DataFrame)
'hexbin'                Gráfico de contenedores hexagonales (solo disponible para DataFrame)
"""
# Título y nombres de los ejes
ax.set_title("Vehículos BEV y PHEV de las 6 marcas principales")
ax.set_xlabel("Marca")
ax.set_ylabel("Cantidad de vehículos")
plt.show() # Muestra el gráfico



# Comparar grupos con varias líneas
# Para comparar cómo cambian dos grupos en el tiempo, se dibuja una línea por grupo en los mismos ejes. El parámetro label da el nombre de cada línea y legend() muestra la leyenda.

# Tabla: años en las filas, tipos en las columnas (de 2011 en adelante)
porAnioTipo = pd.crosstab(df["anio"], df["tipo"]).loc[2011:]

# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(9, 4))
# Una línea por tipo de vehículo
ax.plot(porAnioTipo.index, porAnioTipo["BEV"], marker="o", color="#164a98", label="BEV (100 % eléctrico)")
ax.plot(porAnioTipo.index, porAnioTipo["PHEV"], marker="s", color="#c81f66", label="PHEV (híbrido enchufable)")
# Título, nombres de los ejes y leyenda
ax.set_title("Vehículos por tipo y año del modelo")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Cantidad de vehículos")
ax.legend()
plt.show()# Muestra el gráfico


# Crear varios gráficos en una figura
# plt.subplots(2, 2) crea una figura con 2 filas y 2 columnas de gráficos
# ejes[fila, columna] indica en cuál se dibuja. Así se arma un tablero que resume el análisis en una sola imagen.


topCondados = df["condado"].value_counts().head(8).sort_values() # Los 8 condados con más vehículos, ordenados de menor a mayor

# Figura con 2 filas y 2 columnas de gráficos
fig, ejes = plt.subplots(2, 2, figsize=(13, 8))
# Arriba a la izquierda: líneas por año
ejes[0, 0].plot(porAnio.index, porAnio.values, marker="o", color="#164a98")
ejes[0, 0].set_title("Vehículos por año del modelo")
# Arriba a la derecha: barras de los condados
ejes[0, 1].barh(topCondados.index, topCondados.values, color="#00928d")
ejes[0, 1].set_title("Condados con más vehículos")
# Abajo a la izquierda: histograma de la autonomía
ejes[1, 0].hist(autonomia, bins=30, color="#9CC8FF", edgecolor="#164a98")
ejes[1, 0].set_title("Autonomía (millas)")
# Abajo a la derecha: total de cada tipo
totalTipo = df["tipo"].value_counts()
ejes[1, 1].bar(totalTipo.index, totalTipo.values, color=["#164a98", "#c81f66"])
ejes[1, 1].set_title("Vehículos por tipo")

fig.suptitle("Vehículos eléctricos en Washington", fontsize=15) # Título general de la figura
# Ajusta los espacios, guarda y muestra
plt.tight_layout()
plt.savefig("Microcursos\\SOFT-670\\Talleres\\salidas\\tablero_vehiculos.png", dpi=150)
plt.show()



# PARTE III. VALORES ATÍPICOS
# Un valor atípico es un dato muy alejado de los demás. Puede ser un error o un caso real y especial; en ambos casos hay que detectarlo antes de sacar  conclusiones. 
# El gráfico de caja es la herramienta visual para encontrar atípicos.


# 1. Preparar los datos: vehículos por ciudad
# Se cuenta cuántos vehículos hay en cada ciudad. describe() da una pista de los atípicos: si el máximo está muy lejos del 75%, hay valores extremos. 

# Recordatorio: El tercer cuartil (75%) indica que el 75% de las ciudades tiene 49 vehículos o menos, solo el 25% de las ciudades supera los 49 vehículos. Pero una sola ciudad tiene 43 201. Ahí está la pista de atípicos: el máximo está muy lejos del 75%. Si los datos fueran "normales" y homogéneos, esperaríamoss algo así: 75% → 49, máximo → quizá 100, 200, 300

# Cantidad de vehículos en cada ciudad
porCiudad = df["ciudad"].value_counts()
# Resumen: cantidad de ciudades, media, cuartiles y máximo
print("Resumen para identificar atípicos\n", porCiudad.describe().round(1))


# 2. Crear un diagrama de caja
# En el diagrama de caja (boxplot), la caja va del cuartil 1 (Q1) al cuartil 3 (Q3), la línea del centro es la mediana y los "bigotes" llegan hasta 1,5 veces el rango intercuartílico. Los puntos fuera de los bigotes son posibles atípicos. Como unas pocas ciudades tienen muchísimos vehículos, se usa una escala logarítmica en el eje Y, que comprime los valores grandes.

# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(5, 5))
# Diagrama de caja con la cantidad de vehículos de cada ciudad
ax.boxplot(porCiudad.values)

ax.set_yscale("log") # Escala logarítmica. Sin ella, Seattle aplasta la caja contra el piso
# En un gráfico normal (escala lineal), la distancia entre marcas es constante: 0, 100, 200, 300… Cada paso suma lo mismo. En una escala logarítmica, la distancia representa multiplicaciones, no sumas. Cada paso multiplica por 10 (o por la base que se use).
# Título y nombre del eje Y. Ejemplo: 1 → 10 → 100 → 1 000 → 10 000 → 100 000
ax.set_title("Vehículos por ciudad")
ax.set_ylabel("Cantidad de vehículos (escala log)")
plt.show()# Muestra el gráfico



# 3. Calcular los límites y encuentrar los atípicos
# Se calculan los mismos límites que usa el diagrama de caja: el rango intercuartílico (IQR = Q3 − Q1) y los límites Q1 − 1,5·IQR y Q3 + 1,5·IQR.
# Las ciudades por encima del límite superior son atípicas.

# Cuartil 1 y cuartil 3
q1 = porCiudad.quantile(0.25)
q3 = porCiudad.quantile(0.75)
# Rango intercuartílico
iqr = q3 - q1
# Límite superior: por encima de este valor, el dato es atípico
limiteSuperior = q3 + 1.5 * iqr
print("Q1:", q1, "| Q3:", q3, "| Límite superior:", limiteSuperior)

# Ciudades con más vehículos que el límite
atipicas = porCiudad[porCiudad > limiteSuperior]
print("Ciudades atípicas:", len(atipicas), "de", len(porCiudad))
# Las 5 más extremas
print(atipicas.head())


# 4. Comparar la distribución de dos grupos con cajas
# Un diagrama de caja por grupo permite comparar cómo se distribuyen los valores. Se pasa una lista con los datos de cada grupo y set_xticks() pone el nombre de cada caja.

# Autonomía de cada tipo de vehículo, sin vacíos
bev = df.loc[df["tipo"] == "BEV", "autonomia"].dropna()
phev = df.loc[df["tipo"] == "PHEV", "autonomia"].dropna()
# Mediana de cada grupo
print("Mediana BEV:", bev.median(), "| Mediana PHEV:", phev.median())

fig, ax = plt.subplots(figsize=(7, 4)) # Crear la figura y los ejes

ax.boxplot([bev, phev]) # Una caja por tipo de vehículo

ax.set_xticks([1, 2], ["BEV", "PHEV"]) # Nombre de cada caja (las cajas están en las posiciones 1 y 2), las posiciones inician en 1 no 0, porque Matplotlib (heredada de MATLAB) que tiene como convención iniciar en 1.

ax.set_title("Autonomía por tipo de vehículo")# Título 
ax.set_ylabel("Autonomía (millas)") # Nombre del eje Y

plt.show() # Muestra el gráfico

# 5. Decidir qué hacer con los atípicos
# Detectar atípicos sirve para no sacar conclusiones equivocadas. Antes de eliminarlos hay
# que preguntarse: ¿es un error o un dato real? ¿Cuánto cambian los resultados si se quitan?

# ¿Qué parte de los vehículos está en las ciudades atípicas?
pctVehiculos = atipicas.sum() / porCiudad.sum() * 100
print(f"Las {len(atipicas)} ciudades atípicas tienen el {pctVehiculos:.1f} % de los vehículos")

# Promedio y mediana con todas las ciudades
print("Con todas las ciudades -> media:", round(porCiudad.mean(), 1), "| mediana:", porCiudad.median())
# Promedio y mediana sin las atípicas
normales = porCiudad[porCiudad <= limiteSuperior]
print("Sin las atípicas       -> media:", round(normales.mean(), 1), "| mediana:", normales.median())

# Decisión: NO se eliminan. Son ciudades reales (Seattle, Bellevue...) y tienen casi todos
# los vehículos. Lo correcto es:
#   - Usar la mediana, y no la media, para describir la ciudad "típica" (3 vehículos).
#   - Analizar aparte las ciudades grandes, porque se comportan distinto al resto.


# 6. Conclusión de la comparación por tipo
# El diagrama de caja del paso 4 muestra dos grupos muy distintos. Por eso un promedio de
# todos los vehículos juntos no representa a ninguno de los dos.

print("Autonomía media de todos:", round(df["autonomia"].mean(), 1))
print("Autonomía media BEV:", round(bev.mean(), 1), "| PHEV:", round(phev.mean(), 1))

# Decisión: la autonomía se analiza por separado para cada tipo de vehículo.
import pandas as pd # Pandas para leer y resumir los datos
import matplotlib.pyplot as plt # pyplot para graficar

# Columnas que se usan y su nombre corto
nombres = {"County": "condado", "Postal Code": "codigo_postal", "Model Year": "anio",
           "Make": "marca", "Electric Vehicle Type": "tipo",
           "Electric Range": "autonomia", "Vehicle Location": "ubicacion"}
# Lee solo esas columnas y les cambia el nombre (ajuste la ruta a su carpeta)
df = pd.read_csv("Microcursos\\SOFT-670\\Talleres\\datos\\Electric_Vehicle_Population_Data.csv", usecols=list(nombres.keys())).rename(columns=nombres)

# Limpieza 

df["marca"] = df["marca"].str.strip().str.upper() # Marcas en mayúsculas, sin espacios y sin errores de escritura
df["marca"] = df["marca"].replace({"TES LA": "TESLA", "NISAN": "NISSAN"}) # Una autonomía de 0 significa "no se investigó": se cambia por vacío
df["autonomia"] = df["autonomia"].replace(0, float("nan")) # Nombres cortos para los tipos de vehículo
df["tipo"] = df["tipo"].map({"Battery Electric Vehicle (BEV)": "BEV", "Plug-in Hybrid Electric Vehicle (PHEV)": "PHEV"})

# Longitud y latitud a partir del texto "POINT (lon lat)"
df[["lon", "lat"]] = df["ubicacion"].str.extract(r"POINT \(([-\d.]+) ([-\d.]+)\)").astype(float)
# Solo los vehículos dentro del estado de Washington
df = df[df["lon"].between(-124.8, -116.9) & df["lat"].between(45.5, 49.05)]

# Resúmenes que usan varios gráficos
porAnio = df[df["anio"].between(2011, 2025)].groupby("anio").size() # Vehículos por año del modelo (de 2011 a 2025, años completos)
porAnioTipo = pd.crosstab(df["anio"], df["tipo"]).loc[2011:2025] # Vehículos por año y tipo: años en las filas, BEV y PHEV en las columnas
autonomia = df["autonomia"].dropna() # Autonomías conocidas
bev = df.loc[df["tipo"] == "BEV", "autonomia"].dropna() # Autonomía de cada tipo de vehículo
phev = df.loc[df["tipo"] == "PHEV", "autonomia"].dropna()

# Muestra aleatoria de 2000 vehículos con autonomía (para los gráficos de puntos)
muestra = df.dropna(subset=["autonomia"]).sample(2000, random_state=1)


# #############################################################################
# PARTE I. DATOS EN PARES (x, y)
# Cada dato tiene un valor en X y uno en Y. Sirven para ver cómo cambia una variable respecto de otra.
# #############################################################################

# =============================================================================
# 1. plot: gráfico de líneas
# CUÁNDO USARLO: para mostrar cómo cambia un valor a lo largo del tiempo o de
# una secuencia ordenada. La línea une los puntos y destaca la tendencia.
# =============================================================================
# Crea la figura y los ejes
fig, ax = plt.subplots(figsize=(8, 4))
# Línea con un punto en cada año
ax.plot(porAnio.index, porAnio.values, marker="o")
# Título y nombres de los ejes
ax.set_title("plot: vehículos por año del modelo")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Vehículos")
# Ajusta márgenes y muestra el gráfico
plt.tight_layout()
plt.show()

# =============================================================================
# 2. scatter: gráfico de dispersión
# CUÁNDO USARLO: para ver si dos variables numéricas están relacionadas, si
# forman grupos o si hay puntos alejados del resto (atípicos).
# =============================================================================
fig, ax = plt.subplots(figsize=(8, 4))
# Un punto por vehículo de la muestra, con un color por tipo
for tipo, color in [("BEV", "tab:blue"), ("PHEV", "tab:orange")]:
    # Filas de la muestra de ese tipo
    grupo = muestra[muestra["tipo"] == tipo]
    # Año en X, autonomía en Y; alpha da transparencia
    ax.scatter(grupo["anio"], grupo["autonomia"], alpha=0.4, color=color, label=tipo)
ax.set_title("scatter: autonomía según el año del modelo")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Autonomía (millas)")
ax.legend()
plt.tight_layout()
plt.show()

# =============================================================================
# 3. bar: gráfico de barras
# CUÁNDO USARLO: para comparar cantidades entre categorías (marcas, condados,
# productos). Con nombres largos conviene barh (barras horizontales).
# =============================================================================
# Las 8 marcas con más vehículos
topMarcas = df["marca"].value_counts().head(8)
fig, ax = plt.subplots(figsize=(8, 4))
# Una barra por marca
barras = ax.bar(topMarcas.index, topMarcas.values)
# Valor encima de cada barra y espacio arriba para que quepa
ax.bar_label(barras, fmt="{:,.0f}", fontsize=8)
ax.set_ylim(0, topMarcas.max() * 1.12)
ax.set_title("bar: las 8 marcas con más vehículos")
ax.set_ylabel("Vehículos")
# Gira los nombres para que no se encimen
ax.tick_params(axis="x", rotation=30)
plt.tight_layout()
plt.show()

# =============================================================================
# 4. stem: gráfico de tallos
# CUÁNDO USARLO: como las barras, pero más limpio cuando hay muchos valores
# discretos (por año, por día). Destaca el valor de cada punto sin rellenar áreas.
# =============================================================================
fig, ax = plt.subplots(figsize=(8, 4))
# Un tallo (línea vertical con un punto) por año
ax.stem(porAnio.index, porAnio.values)
ax.set_title("stem: vehículos por año del modelo")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Vehículos")
plt.tight_layout()
plt.show()

# =============================================================================
# 5. fill_between: área entre dos líneas
# CUÁNDO USARLO: para mostrar un rango o una banda, por ejemplo entre un mínimo
# y un máximo, o entre los percentiles 25 y 75 (dónde está la mitad central).
# =============================================================================
# Vehículos BEV de 2011 a 2021 (desde 2022 casi no se registra la autonomía)
bevAnio = df[(df["tipo"] == "BEV") & df["anio"].between(2011, 2021)]
# Percentiles 25, 50 y 75 de la autonomía BEV por año
percentiles = bevAnio.groupby("anio")["autonomia"].quantile([0.25, 0.5, 0.75]).unstack()
fig, ax = plt.subplots(figsize=(8, 4))
# Banda sombreada entre el percentil 25 y el 75
ax.fill_between(percentiles.index, percentiles[0.25], percentiles[0.75],
                alpha=0.3, label="50 % central")
# Línea de la mediana encima de la banda
ax.plot(percentiles.index, percentiles[0.5], label="Mediana")
ax.set_title("fill_between: autonomía de los BEV por año")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Autonomía (millas)")
ax.legend()
plt.tight_layout()
plt.show()

# =============================================================================
# 6. stackplot: áreas apiladas
# CUÁNDO USARLO: para ver cómo cambia un total en el tiempo y cuánto aporta
# cada parte. La altura total es la suma de todas las áreas.
# =============================================================================
fig, ax = plt.subplots(figsize=(8, 4))
# Una área por tipo, apiladas una sobre otra
ax.stackplot(porAnioTipo.index, porAnioTipo["BEV"], porAnioTipo["PHEV"],
             labels=["BEV", "PHEV"], alpha=0.8)
ax.set_title("stackplot: vehículos por año y tipo")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Vehículos")
ax.legend(loc="upper left")
plt.tight_layout()
plt.show()

# =============================================================================
# 7. stairs: gráfico escalonado
# CUÁNDO USARLO: cuando el valor es constante dentro de cada intervalo y cambia
# de golpe en los bordes, por ejemplo tarifas por rango o conteos por intervalo.
# =============================================================================
# Bordes de los intervalos de autonomía, de 50 en 50 millas
bordes = list(range(0, 401, 50))
# Cuenta los vehículos de cada intervalo (sort=False respeta el orden)
conteos = pd.cut(autonomia, bins=bordes).value_counts(sort=False)
fig, ax = plt.subplots(figsize=(8, 4))
# stairs recibe los conteos y los bordes (un borde más que conteos)
ax.stairs(conteos.values, bordes, fill=True, alpha=0.6)
ax.set_title("stairs: vehículos por intervalo de autonomía")
ax.set_xlabel("Autonomía (millas)")
ax.set_ylabel("Vehículos")
plt.tight_layout()
plt.show()


# #############################################################################
# PARTE II. DISTRIBUCIONES ESTADÍSTICAS
# Muestran cómo se reparten los valores de una variable: dónde se concentran,
# qué tan dispersos están y si hay valores extremos.
# #############################################################################

# =============================================================================
# 8. hist: histograma
# CUÁNDO USARLO: para ver la forma de una variable numérica: si es simétrica,
# si se carga hacia un lado o si tiene varios grupos (picos).
# =============================================================================
fig, ax = plt.subplots(figsize=(8, 4))
# Agrupa la autonomía en 30 intervalos
ax.hist(autonomia, bins=30, edgecolor="white")
ax.set_title("hist: distribución de la autonomía")
ax.set_xlabel("Autonomía (millas)")
ax.set_ylabel("Vehículos")
plt.tight_layout()
plt.show()

# =============================================================================
# 9. boxplot: diagrama de caja
# CUÁNDO USARLO: para resumir una distribución (mediana, cuartiles) y detectar
# valores atípicos, o para comparar varios grupos lado a lado.
# =============================================================================
fig, ax = plt.subplots(figsize=(6, 4))
# Una caja por tipo de vehículo
ax.boxplot([bev, phev])
# Nombre de cada caja (están en las posiciones 1 y 2)
ax.set_xticks([1, 2], ["BEV", "PHEV"])
ax.set_title("boxplot: autonomía por tipo")
ax.set_ylabel("Autonomía (millas)")
plt.tight_layout()
plt.show()

# =============================================================================
# 10. errorbar: barras de error
# CUÁNDO USARLO: para mostrar un promedio junto con su variación o su margen de
# error (por ejemplo, ± una desviación estándar).
# =============================================================================
# Media y desviación estándar de la autonomía BEV por año
resumen = bevAnio.groupby("anio")["autonomia"].agg(["mean", "std"])
fig, ax = plt.subplots(figsize=(8, 4))
# Punto en la media y una barra de ± 1 desviación estándar
ax.errorbar(resumen.index, resumen["mean"], yerr=resumen["std"], fmt="o", capsize=4)
ax.set_title("errorbar: autonomía media de los BEV (± 1 desviación)")
ax.set_xlabel("Año del modelo")
ax.set_ylabel("Autonomía (millas)")
plt.tight_layout()
plt.show()

# =============================================================================
# 11. violinplot: gráfico de violín
# CUÁNDO USARLO: como el diagrama de caja, pero muestra también la forma de la
# distribución: dónde hay más datos (la parte más ancha del violín).
# =============================================================================
fig, ax = plt.subplots(figsize=(6, 4))
# Un violín por tipo, con la mediana marcada
ax.violinplot([bev, phev], showmedians=True)
ax.set_xticks([1, 2], ["BEV", "PHEV"])
ax.set_title("violinplot: autonomía por tipo")
ax.set_ylabel("Autonomía (millas)")
plt.tight_layout()
plt.show()

# =============================================================================
# 12. eventplot: gráfico de eventos
# CUÁNDO USARLO: para ver en qué posiciones ocurre cada evento individual (una
# raya por dato), por ejemplo momentos de compra o fallas de un sistema.
# =============================================================================
# Autonomías de 150 vehículos de cada una de tres marcas
marcasEv = ["TESLA", "NISSAN", "TOYOTA"]
eventos = [muestra.loc[muestra["marca"] == m, "autonomia"].head(150) for m in marcasEv]
fig, ax = plt.subplots(figsize=(8, 3))
# Una fila de rayas por marca
ax.eventplot(eventos, linelengths=0.7)
ax.set_yticks([0, 1, 2], marcasEv)
ax.set_title("eventplot: autonomía de cada vehículo por marca")
ax.set_xlabel("Autonomía (millas)")
plt.tight_layout()
plt.show()

# =============================================================================
# 13. hist2d: histograma en dos dimensiones
# CUÁNDO USARLO: cuando hay tantos puntos que un scatter se satura. Divide el
# plano en rectángulos y colorea según cuántos datos caen en cada uno.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Cuadrícula de 60 x 40 rectángulos; cmin=1 deja en blanco los vacíos
_, _, _, imagen = ax.hist2d(df["lon"], df["lat"], bins=[60, 40], cmin=1, cmap="Blues")
# Escala de colores
fig.colorbar(imagen, ax=ax, label="Vehículos")
ax.set_title("hist2d: dónde se concentran los vehículos")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()

# =============================================================================
# 14. hexbin: histograma hexagonal
# CUÁNDO USARLO: igual que hist2d, pero con hexágonos, que se ven más naturales
# en mapas y densidades. bins="log" ayuda cuando unas zonas tienen muchísimos datos.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Hexágonos de color según la cantidad de vehículos (escala logarítmica)
imagen = ax.hexbin(df["lon"], df["lat"], gridsize=50, bins="log", cmap="viridis", mincnt=1)
fig.colorbar(imagen, ax=ax, label="Vehículos (escala log)")
ax.set_title("hexbin: densidad de vehículos")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()

# =============================================================================
# 15. pie: gráfico circular
# CUÁNDO USARLO: solo para mostrar partes de un total con pocas categorías (2 a
# 4). Con más categorías es difícil comparar; es mejor usar barras.
# =============================================================================
# Cantidad de cada tipo
porTipo = df["tipo"].value_counts()
fig, ax = plt.subplots(figsize=(5, 5))
# autopct escribe el porcentaje en cada porción
ax.pie(porTipo.values, labels=porTipo.index, autopct="%1.1f %%", startangle=90)
ax.set_title("pie: vehículos por tipo")
plt.tight_layout()
plt.show()

# =============================================================================
# 16. ecdf: función de distribución acumulada empírica
# CUÁNDO USARLO: para responder "¿qué porcentaje de los datos es menor o igual
# que X?". Permite comparar distribuciones sin elegir intervalos.
# Requiere Matplotlib 3.8 o posterior.
# =============================================================================
fig, ax = plt.subplots(figsize=(8, 4))
# Una curva por tipo de vehículo
ax.ecdf(bev, label="BEV")
ax.ecdf(phev, label="PHEV")
ax.set_title("ecdf: proporción de vehículos con autonomía menor o igual que X")
ax.set_xlabel("Autonomía (millas)")
ax.set_ylabel("Proporción acumulada")
ax.legend()
plt.tight_layout()
plt.show()


# #############################################################################
# PARTE III. DATOS EN CUADRÍCULA
# Los datos forman una tabla (filas x columnas) y cada celda se representa con
# un color. Con Pandas, la tabla se obtiene con crosstab o pivot_table.
# #############################################################################

# Tabla de vehículos por marca (8 principales) y año (2016 a 2025)
top8 = df["marca"].value_counts().head(8).index
recientes = df[df["marca"].isin(top8) & df["anio"].between(2016, 2025)]
tabla = pd.crosstab(recientes["marca"], recientes["anio"])

# =============================================================================
# 17. imshow: mapa de calor
# CUÁNDO USARLO: para ver patrones en una tabla de dos categorías (marca y año,
# día y hora, producto y sucursal): las celdas más oscuras tienen valores altos.
# =============================================================================
fig, ax = plt.subplots(figsize=(9, 5))
# Dibuja la tabla con colores
imagen = ax.imshow(tabla, cmap="Blues")
fig.colorbar(imagen, ax=ax, label="Vehículos")
# Nombres de las columnas (años) y de las filas (marcas)
ax.set_xticks(range(len(tabla.columns)), tabla.columns)
ax.set_yticks(range(len(tabla.index)), tabla.index)
ax.set_title("imshow: vehículos por marca y año")
plt.tight_layout()
plt.show()

# =============================================================================
# 18. pcolormesh: mapa de calor con celdas definidas por bordes
# CUÁNDO USARLO: como imshow, pero las celdas pueden tener distinto tamaño y se
# ubican con las coordenadas reales de los ejes. Útil para mapas y rangos.
# =============================================================================
fig, ax = plt.subplots(figsize=(9, 5))
# Bordes de las columnas (un año más) y de las filas (una fila más)
bordesX = list(tabla.columns) + [tabla.columns[-1] + 1]
bordesY = list(range(len(tabla.index) + 1))
imagen = ax.pcolormesh(bordesX, bordesY, tabla, cmap="Oranges", edgecolors="white")
fig.colorbar(imagen, ax=ax, label="Vehículos")
# Nombres de los años y de las marcas en el centro de cada celda
ax.set_xticks([anio + 0.5 for anio in tabla.columns], tabla.columns)
ax.set_yticks([i + 0.5 for i in range(len(tabla.index))], tabla.index)
ax.set_title("pcolormesh: vehículos por marca y año")
plt.tight_layout()
plt.show()

# Cuadrícula de densidad: cuenta vehículos en rectángulos de longitud y latitud
# pd.cut divide cada coordenada en 40 intervalos; crosstab cuenta los vehículos
cuadros = pd.crosstab(pd.cut(df["lat"], 40), pd.cut(df["lon"], 40))
# Centro de cada intervalo, para ubicar la cuadrícula en el mapa
centrosX = [intervalo.mid for intervalo in cuadros.columns]
centrosY = [intervalo.mid for intervalo in cuadros.index]
# Raíz cuadrada de los conteos: suaviza las diferencias entre zonas
densidad = cuadros ** 0.5

# =============================================================================
# 19. contour: curvas de nivel
# CUÁNDO USARLO: para mostrar una superficie con líneas que unen puntos del
# mismo valor, como las curvas de altura de un mapa topográfico.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Líneas de igual densidad; levels indica en qué valores se dibuja cada línea
lineas = ax.contour(centrosX, centrosY, densidad, levels=[10, 25, 50, 80, 120],
                    cmap="viridis")
# Escribe el valor sobre algunas líneas
ax.clabel(lineas, fontsize=7)
ax.set_title("contour: curvas de densidad de vehículos")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()

# =============================================================================
# 20. contourf: curvas de nivel rellenas
# CUÁNDO USARLO: igual que contour, pero rellena las zonas entre las curvas.
# Se lee más rápido para ver dónde están los valores altos.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Zonas rellenas de igual densidad
imagen = ax.contourf(centrosX, centrosY, densidad, levels=8, cmap="viridis")
fig.colorbar(imagen, ax=ax, label="Densidad (raíz de los vehículos)")
ax.set_title("contourf: zonas de densidad de vehículos")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()


# #############################################################################
# PARTE IV. DATOS EN CUADRÍCULA IRREGULAR
# Los puntos no forman una tabla ordenada, sino que están dispersos (como los
# códigos postales en un mapa). Matplotlib los une con triángulos.
# #############################################################################

# Por código postal: ubicación promedio y cantidad de vehículos
postales = df.groupby("codigo_postal").agg(lon=("lon", "mean"), lat=("lat", "mean"),
                                           vehiculos=("marca", "count"))
# Solo los códigos postales con al menos 20 vehículos
postales = postales[postales["vehiculos"] >= 20]

# =============================================================================
# 21. triplot: red de triángulos
# CUÁNDO USARLO: para ver cómo se conectan puntos dispersos. Es la base de
# tricontour y tripcolor, y sirve para revisar la cobertura de los datos.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Une los códigos postales con triángulos
ax.triplot(postales["lon"], postales["lat"], linewidth=0.4)
ax.set_title("triplot: red de códigos postales")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()

# =============================================================================
# 22. tricontourf: curvas de nivel con puntos dispersos
# CUÁNDO USARLO: como contourf, pero cuando los datos son puntos sueltos y no
# una tabla (mediciones de estaciones, sucursales, códigos postales).
# Existe también tricontour, que dibuja solo las líneas.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Zonas de igual cantidad de vehículos (raíz cuadrada para suavizar)
imagen = ax.tricontourf(postales["lon"], postales["lat"], postales["vehiculos"] ** 0.5,
                        levels=8, cmap="viridis")
fig.colorbar(imagen, ax=ax, label="Raíz de los vehículos")
ax.set_title("tricontourf: vehículos por zona")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()

# =============================================================================
# 23. tripcolor: triángulos coloreados
# CUÁNDO USARLO: como tricontourf, pero colorea cada triángulo sin suavizar; se
# ve el valor de cada zona tal como está.
# =============================================================================
fig, ax = plt.subplots(figsize=(7, 5))
# Cada triángulo toma el color según los vehículos de sus puntos
imagen = ax.tripcolor(postales["lon"], postales["lat"], postales["vehiculos"] ** 0.5,
                      cmap="viridis", shading="gouraud")
fig.colorbar(imagen, ax=ax, label="Raíz de los vehículos")
ax.set_title("tripcolor: vehículos por zona")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
plt.tight_layout()
plt.show()


# #############################################################################
# PARTE V. GRÁFICOS 3D
# Agregan un tercer eje (Z). Se ven llamativos, pero son difíciles de leer en
# una imagen fija: úselos solo cuando la tercera dimensión sea indispensable.
# #############################################################################

# =============================================================================
# 24. scatter en 3D
# CUÁNDO USARLO: para explorar la relación entre tres variables numéricas a la
# vez, sobre todo si se puede girar el gráfico con el mouse.
# =============================================================================
fig = plt.figure(figsize=(8, 6))
# projection="3d" crea ejes con X, Y y Z
ax = fig.add_subplot(projection="3d")
# Longitud, latitud y cantidad de vehículos de cada código postal
ax.scatter(postales["lon"], postales["lat"], postales["vehiculos"],
           c=postales["vehiculos"], cmap="viridis", s=10)
ax.set_title("scatter 3D: vehículos por código postal")
ax.set_xlabel("Longitud")
ax.set_ylabel("Latitud")
ax.set_zlabel("Vehículos")
plt.tight_layout()
plt.show()

# =============================================================================
# 25. bar3d: barras en 3D
# CUÁNDO USARLO: casi nunca en análisis de datos: las barras de atrás quedan
# tapadas. Una tabla de dos categorías se lee mejor con un mapa de calor (imshow).
# Se incluye para comparar con el ejemplo 17.
# =============================================================================
fig = plt.figure(figsize=(9, 6))
ax = fig.add_subplot(projection="3d")
# Tres marcas y cinco años de la tabla anterior
sub = tabla.loc[["TESLA", "CHEVROLET", "NISSAN"], 2021:2025]
# Un color por marca
colores = ["tab:blue", "tab:orange", "tab:green"]
# Recorre cada marca (fila) y cada año (columna)
for fila, marca in enumerate(sub.index):
    for columna, anio in enumerate(sub.columns):
        # Barra en la posición (columna, fila), con base 0 y alto = vehículos
        ax.bar3d(columna, fila, 0, 0.6, 0.6, sub.loc[marca, anio],
                 color=colores[fila], alpha=0.8)
# Nombres de los años y las marcas
ax.set_xticks([i + 0.3 for i in range(len(sub.columns))], sub.columns)
ax.set_yticks([i + 0.3 for i in range(len(sub.index))], sub.index)
ax.set_zlabel("Vehículos")
ax.set_title("bar3d: vehículos por marca y año")
plt.tight_layout()
plt.show()
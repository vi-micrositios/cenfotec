"""
SOFT-670 Python para el Análisis de Datos
TALLER DEL TEMA 2: Data Frames

Guía paso a paso de lo que se hace en clase.
Ejecute el archivo completo con el botón "Run Python File" de Visual Studio
Code, o comente los pasos que todavía no se han visto.

Archivos de datos (carpeta datos, junto a este archivo):
    - Electric_Vehicle_Population_Data.csv  Vehículos eléctricos registrados en el
                                            estado de Washington, EE. UU. (280 mil filas)
    - marcas.csv                            País de origen de cada marca de vehículos
    - Warehouse_and_Retail_Sales.csv        Ventas mensuales de bebidas de un
                                            distribuidor (307 mil filas)

Los resultados se guardan en la carpeta salidas.
"""

from pathlib import Path
import time

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

DATOS = Path(__file__).parent / "datos"
SALIDAS = Path(__file__).parent / "salidas"
SALIDAS.mkdir(exist_ok=True)

pd.set_option("display.max_columns", None)
pd.set_option("display.width", 150)

NOMBRES = {
    "VIN (1-10)": "vin", "County": "condado", "City": "ciudad", "State": "estado",
    "Postal Code": "codigo_postal", "Model Year": "anio_modelo", "Make": "marca",
    "Model": "modelo", "Electric Vehicle Type": "tipo",
    "Clean Alternative Fuel Vehicle (CAFV) Eligibility": "elegibilidad_cafv",
    "Electric Range": "autonomia_millas", "Legislative District": "distrito",
    "DOL Vehicle ID": "id_vehiculo", "Vehicle Location": "ubicacion",
    "Electric Utility": "empresa_electrica", "2020 Census Tract": "censo_2020"
}


# =============================================================================
# PASO 1. Cargar y explorar los datos
# Se carga la tabla, se renombran las columnas y se revisa la forma, los tipos
# de dato y la memoria. Con tablas grandes, info() es la primera revisión que
# se hace siempre.
# =============================================================================
df = pd.read_csv(DATOS / "Electric_Vehicle_Population_Data.csv").rename(columns=NOMBRES)

print("Forma:", df.shape)
print(df.head(3))
df.info(memory_usage="deep")


# =============================================================================
# PASO 2. Primeros análisis
# value_counts() cuenta cuántas veces aparece cada valor; con normalize=True
# devuelve proporciones. nunique() cuenta los valores distintos. describe()
# con include="all" resume también las columnas de texto.
# =============================================================================
print("Vehículos por tipo (%):\n", (df["tipo"].value_counts(normalize=True) * 100).round(1))
print("Estados distintos:", df["estado"].nunique(), "| Condados:", df["condado"].nunique(),
      "| Ciudades:", df["ciudad"].nunique())
print("Vehículos fuera de Washington:", (df["estado"] != "WA").sum())
print(df[["condado", "marca", "modelo", "tipo"]].describe())
print("Elegibilidad CAFV:\n", df["elegibilidad_cafv"].value_counts())


# =============================================================================
# PASO 3. Limpiar texto
# La columna marca tiene la misma marca escrita de varias formas: "Tesla",
# " TESLA", "tes la", "NISAN"... str.strip() quita espacios, str.upper() pasa
# todo a mayúsculas y replace() corrige los errores de escritura. Se compara
# la cantidad de marcas distintas antes y después.
# =============================================================================
print("Marcas distintas antes:", df["marca"].nunique())
print("Valores con minúsculas o espacios:",
      df.loc[df["marca"] != df["marca"].str.strip().str.upper(), "marca"].value_counts().to_dict())

df["marca"] = df["marca"].str.strip().str.upper().replace({"TES LA": "TESLA", "NISAN": "NISSAN"})
df["modelo"] = df["modelo"].str.strip().str.upper()
print("Marcas distintas después:", df["marca"].nunique())


# =============================================================================
# PASO 4. Valores faltantes y valores imposibles
# isna() detecta los faltantes. Pero no todos los problemas aparecen como
# faltantes: una autonomía de 0 millas significa "no se ha investigado", no
# que el vehículo no recorra distancia. Esos valores se convierten en NaN para
# que no afecten los promedios.
# =============================================================================
faltantes = pd.DataFrame({"cantidad": df.isna().sum(), "porcentaje": (df.isna().mean() * 100).round(3)})
print("Faltantes por columna:\n", faltantes[faltantes["cantidad"] > 0])

print("Autonomía promedio con los ceros:", round(df["autonomia_millas"].mean(), 1))
df["autonomia_millas"] = df["autonomia_millas"].replace(0, np.nan)
print("Autonomía promedio sin los ceros:", round(df["autonomia_millas"].mean(), 1))
print("Porcentaje con autonomía desconocida:", round(df["autonomia_millas"].isna().mean() * 100, 1), "%")
print("Autonomía conocida por año del modelo (últimos años):\n",
      df.groupby("anio_modelo")["autonomia_millas"].count().tail(8))


# =============================================================================
# PASO 5. Seleccionar columnas y filas
# loc selecciona por etiquetas e iloc por posición. Para filtrar con varias
# condiciones se usan & (y), | (o) y ~ (no), con cada condición entre
# paréntesis. query() permite escribir el filtro como texto.
# =============================================================================
print(df.loc[:4, ["marca", "modelo", "anio_modelo"]])
print(df.iloc[100:103, [5, 6, 7]])

seattleBEV = df[(df["ciudad"] == "Seattle") & (df["tipo"].str.contains("BEV"))]
print("Vehículos 100 % eléctricos en Seattle:", len(seattleBEV))

recientes = df[df["anio_modelo"].between(2023, 2025)]
print("Modelos 2023 a 2025:", len(recientes))

alemanes = df[df["marca"].isin(["BMW", "AUDI", "MERCEDES-BENZ", "PORSCHE", "VOLKSWAGEN"])]
print("Vehículos de cinco marcas alemanas:", len(alemanes))

anioMinimo = 2020
print(df.query("marca == 'RIVIAN' and anio_modelo >= @anioMinimo")["modelo"].value_counts())


# =============================================================================
# EJERCICIO 1. Filtros
# Muestre cuántos vehículos:
# a) Son Nissan LEAF del condado de King.
# b) Son anteriores a 2015 o posteriores a 2025.
# c) Son híbridos enchufables (PHEV) que no son Toyota ni Ford.
# d) Tienen autonomía conocida mayor a 300 millas. ¿De qué marcas son?
# =============================================================================
# --- Solución ---
print("a)", len(df[(df["marca"] == "NISSAN") & (df["modelo"] == "LEAF") & (df["condado"] == "King")]))
print("b)", len(df[(df["anio_modelo"] < 2015) | (df["anio_modelo"] > 2025)]))
esPHEV = df["tipo"].str.contains("PHEV")
print("c)", len(df[esPHEV & ~df["marca"].isin(["TOYOTA", "FORD"])]))
largas = df[df["autonomia_millas"] > 300]
print("d)", len(largas), largas["marca"].value_counts().to_dict())


# =============================================================================
# PASO 6. Agrupar y resumir
# groupby() divide los datos en grupos y calcula un resumen para cada uno.
# Con agg() se nombran varias medidas a la vez. transform() devuelve un
# resultado por fila (por ejemplo, el promedio de su grupo), y head(n) después
# de groupby() toma las primeras n filas de cada grupo.
# =============================================================================
resumenMarca = (df.groupby("marca")
                .agg(vehiculos=("id_vehiculo", "count"),
                     modelos=("modelo", "nunique"),
                     anio_promedio=("anio_modelo", "mean"),
                     autonomia_mediana=("autonomia_millas", "median"))
                .sort_values("vehiculos", ascending=False)
                .round(1))
print(resumenMarca.head(10))

print("Vehículos por condado y tipo (5 condados principales):\n",
      df.groupby(["condado", "tipo"]).size().unstack().sort_values(
          "Battery Electric Vehicle (BEV)", ascending=False).head())

df["anio_prom_modelo"] = df.groupby("modelo")["anio_modelo"].transform("mean").round(1)
print(df[["marca", "modelo", "anio_modelo", "anio_prom_modelo"]].head())

modelosPorMarca = df.groupby(["marca", "modelo"]).size().reset_index(name="vehiculos")
top3 = modelosPorMarca.sort_values("vehiculos", ascending=False).groupby("marca").head(3)
print("Los 3 modelos principales de Tesla, Ford y Kia:\n",
      top3[top3["marca"].isin(["TESLA", "FORD", "KIA"])].sort_values(["marca", "vehiculos"], ascending=[True, False]))


# =============================================================================
# PASO 7. Operaciones en columnas
# np.where crea una columna con dos opciones; np.select, con varias
# condiciones; map() reemplaza valores con un diccionario. Las operaciones
# vectorizadas trabajan con las 280 mil filas en milisegundos; apply() con una
# función propia es mucho más lento, como se comprueba midiendo el tiempo.
# =============================================================================
df["tipo_corto"] = df["tipo"].map({"Battery Electric Vehicle (BEV)": "BEV",
                                   "Plug-in Hybrid Electric Vehicle (PHEV)": "PHEV"})
df["es_tesla"] = np.where(df["marca"] == "TESLA", "Tesla", "Otra marca")

condiciones = [df["anio_modelo"] >= 2023, df["anio_modelo"] >= 2018]
df["generacion"] = np.select(condiciones, ["Reciente", "Intermedio"], default="Antiguo")

def generacion(anio):
    if anio >= 2023:
        return "Reciente"
    elif anio >= 2018:
        return "Intermedio"
    return "Antiguo"

inicio = time.perf_counter()
conApply = df["anio_modelo"].apply(generacion)
tiempoApply = time.perf_counter() - inicio
inicio = time.perf_counter()
conSelect = np.select(condiciones, ["Reciente", "Intermedio"], default="Antiguo")
tiempoSelect = time.perf_counter() - inicio
print(f"apply: {tiempoApply:.3f} s | np.select: {tiempoSelect:.3f} s | ¿Mismo resultado? {(conApply == conSelect).all()}")

print(df["generacion"].value_counts())
print(pd.crosstab(df["generacion"], df["tipo_corto"], normalize="index").round(3) * 100)


# =============================================================================
# EJERCICIO 2. Resúmenes
# a) ¿Qué porcentaje de los vehículos de cada condado es Tesla? Muestre los
#    10 condados con más vehículos.
# b) Para cada generación, muestre la cantidad de vehículos, la autonomía
#    mediana y la cantidad de marcas distintas.
# c) Agregue una columna con el lugar (rank) de cada marca según su cantidad
#    de vehículos dentro de cada condado y muestre las 3 primeras de Spokane.
# =============================================================================
# --- Solución ---
top10 = df["condado"].value_counts().head(10).index
print("a)\n", (df[df["condado"].isin(top10)].groupby("condado")["es_tesla"]
               .apply(lambda s: (s == "Tesla").mean() * 100).round(1).sort_values()))
print("b)\n", df.groupby("generacion").agg(
    vehiculos=("id_vehiculo", "count"),
    autonomia_mediana=("autonomia_millas", "median"),
    marcas=("marca", "nunique")))
marcaCondado = df.groupby(["condado", "marca"]).size().reset_index(name="vehiculos")
marcaCondado["lugar"] = marcaCondado.groupby("condado")["vehiculos"].rank(ascending=False, method="min")
print("c)\n", marcaCondado[(marcaCondado["condado"] == "Spokane") & (marcaCondado["lugar"] <= 3)]
      .sort_values("lugar"))


# =============================================================================
# PASO 8. Combinar tablas con merge
# marcas.csv tiene el país de origen de cada marca. merge() une las dos tablas
# por la columna marca. Con how="left" se conservan todos los vehículos;
# indicator=True agrega la columna _merge, que muestra si cada fila encontró
# su pareja; validate="many_to_one" comprueba que cada marca aparezca una sola
# vez en marcas.csv.
# =============================================================================
marcas = pd.read_csv(DATOS / "marcas.csv")
print(marcas.head())

dfMarcas = df.merge(marcas, on="marca", how="left", indicator=True, validate="many_to_one")
print("Resultado de la unión:\n", dfMarcas["_merge"].value_counts())
print("Marcas sin pareja en marcas.csv:",
      dfMarcas.loc[dfMarcas["_merge"] == "left_only", "marca"].unique().tolist())

print("Vehículos por país de origen:\n",
      dfMarcas["pais_origen"].fillna("Sin clasificar").value_counts())
print("Porcentaje por continente:\n",
      (dfMarcas["continente"].value_counts(normalize=True, dropna=False) * 100).round(2))


# =============================================================================
# PASO 9. Segundo conjunto de datos: ventas de un distribuidor
# El archivo tiene las ventas mensuales de cada producto: en tiendas (RETAIL
# SALES), traslados a tiendas (RETAIL TRANSFERS) y ventas del almacén
# (WAREHOUSE SALES). Se revisan errores comunes: textos con distinta
# escritura, filas sin fecha y valores negativos (devoluciones).
# =============================================================================
ventas = pd.read_csv(DATOS / "Warehouse_and_Retail_Sales.csv")
ventas.columns = ["anio", "mes", "proveedor", "codigo", "descripcion", "tipo",
                  "venta_tienda", "traslado_tienda", "venta_almacen"]
print("Forma:", ventas.shape)
print(ventas.head())
print("Tipos de producto:\n", ventas["tipo"].value_counts())

ventas["tipo"] = ventas["tipo"].str.upper().replace({"LIQUOUR": "LIQUOR"})
print("Filas sin año o mes:\n", ventas[ventas["anio"].isna() | ventas["mes"].isna()])
ventas = ventas.dropna(subset=["anio", "mes"])
ventas[["anio", "mes"]] = ventas[["anio", "mes"]].astype(int)

print("Valores negativos por columna:\n", (ventas[["venta_tienda", "traslado_tienda", "venta_almacen"]] < 0).sum())


# =============================================================================
# PASO 10. Faltantes con estrategias distintas y fechas
# Cada columna se rellena según su significado: un proveedor desconocido se
# marca como tal, un producto sin tipo se marca como "SIN TIPO" y una venta
# faltante se toma como 0. fillna() acepta un
# diccionario {columna: valor}. Con el año y el mes se construye una fecha
# real (el primer día de cada mes).
# =============================================================================
print("Faltantes antes:\n", ventas.isna().sum()[ventas.isna().sum() > 0])
ventas = ventas.fillna({"proveedor": "DESCONOCIDO", "descripcion": "SIN DESCRIPCIÓN",
                        "tipo": "SIN TIPO", "venta_tienda": 0})
print("Faltantes después:", ventas.isna().sum().sum())

ventas["fecha"] = pd.to_datetime(ventas[["anio", "mes"]].rename(columns={"anio": "year", "mes": "month"}).assign(day=1))
print("Periodo:", ventas["fecha"].min().date(), "a", ventas["fecha"].max().date())
print("Meses con datos:", ventas["fecha"].nunique())


# =============================================================================
# PASO 11. Reorganizar tablas: melt y pivot_table
# Las tres columnas de ventas están en formato ancho. melt() las convierte a
# formato largo (una fila por producto, mes y canal), que facilita agrupar y
# graficar. pivot_table() vuelve al formato ancho con el resumen que se
# necesite.
# =============================================================================
largo = ventas.melt(id_vars=["fecha", "tipo", "proveedor", "codigo"],
                    value_vars=["venta_tienda", "traslado_tienda", "venta_almacen"],
                    var_name="canal", value_name="unidades")
print("Formato ancho:", ventas.shape, "| Formato largo:", largo.shape)
print(largo.head())

tablaTipoCanal = pd.pivot_table(largo, values="unidades", index="tipo", columns="canal",
                                aggfunc="sum").round(0).sort_values("venta_almacen", ascending=False)
print(tablaTipoCanal)

print("10 proveedores con más ventas en tiendas:\n",
      ventas.groupby("proveedor")["venta_tienda"].sum().sort_values(ascending=False).head(10).round(0))


# =============================================================================
# PASO 12. Datos en el tiempo
# Se suman las ventas de cada mes. asfreq("MS") crea una fila para cada mes
# del periodo, aunque no tenga datos: así se ven los meses faltantes, que
# quedan como NaN. Un gráfico de líneas muestra los huecos.
# =============================================================================
porMes = ventas.groupby("fecha")[["venta_tienda", "venta_almacen"]].sum()
completo = porMes.asfreq("MS")
print("Meses en el periodo:", len(completo), "| Meses con datos:", completo["venta_tienda"].notna().sum())
print("Meses sin datos:", completo[completo["venta_tienda"].isna()].index.strftime("%Y-%m").tolist())

figura, eje = plt.subplots(figsize=(12, 4.5))
eje.plot(completo.index, completo["venta_tienda"], marker="o", color="#164a98", label="Ventas en tiendas")
eje.plot(completo.index, completo["venta_almacen"] / 10, marker="s", color="#c81f66",
         label="Ventas del almacén (÷ 10)")
eje.set_title("Ventas mensuales (los huecos son meses sin datos)")
eje.set_ylabel("Unidades")
eje.legend()
plt.tight_layout()
plt.show()


# =============================================================================
# PASO 13. Funciones de limpieza reutilizables y validación
# Un proceso de limpieza que se repite debe escribirse como funciones. pipe()
# encadena funciones que reciben y devuelven un DataFrame. La función validar
# usa assert para detener el programa si los datos no cumplen las reglas, en
# lugar de producir resultados incorrectos sin que nadie se dé cuenta.
# =============================================================================
def limpiar_vehiculos(datos):
    datos = datos.rename(columns=NOMBRES).copy()
    datos["marca"] = datos["marca"].str.strip().str.upper().replace({"TES LA": "TESLA", "NISAN": "NISSAN"})
    datos["modelo"] = datos["modelo"].str.strip().str.upper()
    datos["autonomia_millas"] = datos["autonomia_millas"].replace(0, np.nan)
    return datos.dropna(subset=["marca", "tipo", "condado"])

def agregar_variables(datos):
    return datos.assign(
        tipo_corto=datos["tipo"].str.extract(r"\((\w+)\)", expand=False),
        antiguedad=2026 - datos["anio_modelo"],
        autonomia_km=(datos["autonomia_millas"] * 1.609).round(0)
    )

def validar(datos):
    assert datos["id_vehiculo"].is_unique, "Hay vehículos repetidos"
    assert datos["anio_modelo"].between(1990, 2030).all(), "Hay años fuera de rango"
    assert set(datos["tipo_corto"]) <= {"BEV", "PHEV"}, "Tipos no válidos"
    assert (datos["marca"] == datos["marca"].str.upper()).all(), "Marcas sin normalizar"
    print("Validación correcta:", f"{len(datos):,}", "filas")
    return datos

vehiculos = (pd.read_csv(DATOS / "Electric_Vehicle_Population_Data.csv")
             .pipe(limpiar_vehiculos)
             .pipe(agregar_variables)
             .pipe(validar))


# =============================================================================
# PASO 14. Tipos category y uso de memoria
# Las columnas de texto con pocos valores distintos (condado, marca, tipo...)
# ocupan mucho menos memoria como category. Con 280 mil filas la diferencia es
# grande: es lo que permite trabajar con tablas de millones de filas.
# =============================================================================
antes = vehiculos.memory_usage(deep=True).sum()
columnasCategoria = ["condado", "ciudad", "estado", "marca", "modelo", "tipo",
                     "elegibilidad_cafv", "empresa_electrica", "tipo_corto"]
vehiculosCat = vehiculos.astype({c: "category" for c in columnasCategoria})
despues = vehiculosCat.memory_usage(deep=True).sum()
print(f"Memoria antes: {antes / 1e6:.0f} MB | después: {despues / 1e6:.0f} MB | "
      f"ahorro: {(1 - despues / antes) * 100:.0f} %")


# =============================================================================
# PASO 15. Exportar un reporte de varias hojas
# pd.ExcelWriter guarda varias tablas en un mismo archivo de Excel, cada una
# en su hoja. Se exportan los resúmenes, no las 280 mil filas.
# =============================================================================
with pd.ExcelWriter(SALIDAS / "reporte_vehiculos_ventas.xlsx") as archivo:
    resumenMarca.to_excel(archivo, sheet_name="Por marca")
    tablaTipoCanal.to_excel(archivo, sheet_name="Ventas por tipo")
    completo.to_excel(archivo, sheet_name="Ventas por mes")
print("Reporte guardado en:", SALIDAS / "reporte_vehiculos_ventas.xlsx")


# =============================================================================
# RETO 1. Proceso completo por país de origen
# Escriba una función resumen_por_pais(ruta_vehiculos, ruta_marcas) que:
# a) Lea los vehículos, los limpie, agregue variables y valide (paso 13).
# b) Los una con marcas.csv. Las marcas sin pareja deben quedar con el país
#    "Sin clasificar".
# c) Devuelva un resumen por país de origen con: cantidad de vehículos,
#    porcentaje del total, porcentaje BEV, autonomía mediana en km y marca más
#    común, ordenado de mayor a menor cantidad.
# Guarde el resumen en salidas/resumen_paises.csv y grafique el porcentaje BEV
# de cada país.
# =============================================================================
# --- Solución ---
def resumen_por_pais(ruta_vehiculos, ruta_marcas):
    datos = (pd.read_csv(ruta_vehiculos)
             .pipe(limpiar_vehiculos)
             .pipe(agregar_variables)
             .pipe(validar))
    datos = datos.merge(pd.read_csv(ruta_marcas), on="marca", how="left")
    datos["pais_origen"] = datos["pais_origen"].fillna("Sin clasificar")
    return (datos.assign(es_bev=datos["tipo_corto"] == "BEV")
            .groupby("pais_origen")
            .agg(vehiculos=("id_vehiculo", "count"),
                 pct_bev=("es_bev", "mean"),
                 autonomia_mediana_km=("autonomia_km", "median"),
                 marca_comun=("marca", lambda s: s.mode()[0]))
            .assign(pct_total=lambda t: (t["vehiculos"] / t["vehiculos"].sum() * 100).round(2),
                    pct_bev=lambda t: (t["pct_bev"] * 100).round(1))
            .sort_values("vehiculos", ascending=False))

resumenPaises = resumen_por_pais(DATOS / "Electric_Vehicle_Population_Data.csv", DATOS / "marcas.csv")
print(resumenPaises)
resumenPaises.to_csv(SALIDAS / "resumen_paises.csv")

pctBev = resumenPaises["pct_bev"].sort_values()
figura, eje = plt.subplots(figsize=(9, 5))
barras = eje.barh(pctBev.index, pctBev.values, color="#00928d")
eje.bar_label(barras, fmt="%.1f %%")
eje.set_title("Porcentaje 100 % eléctrico (BEV) por país de origen de la marca")
eje.set_xlabel("%")
plt.tight_layout()
plt.show()

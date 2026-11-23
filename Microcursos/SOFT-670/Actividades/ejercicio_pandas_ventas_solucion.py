"""
SOFT-670 Python para el Análisis de Datos
Ejercicio de Pandas: ventas de un distribuidor de bebidas
SOLUCIÓN PARA EL DOCENTE
"""
from pathlib import Path
import pandas as pd

# Ruta de la carpeta datos, junto a este archivo
DATOS = Path(__file__).parent / "datos"
# Muestra todas las columnas al imprimir
pd.set_option("display.max_columns", None)

# ---------- Parte 1. Cargar y explorar ----------
# Lee el archivo
df = pd.read_csv(DATOS / "Warehouse_and_Retail_Sales.csv")
# Filas y columnas
print("Filas y columnas:", df.shape)
# Columnas, tipos y valores no vacíos
df.info()
# Primeras filas
print(df.head())

# Nombres cortos en español
nombres = {"YEAR": "anio", "MONTH": "mes", "SUPPLIER": "proveedor", "ITEM CODE": "codigo",
           "ITEM DESCRIPTION": "descripcion", "ITEM TYPE": "tipo", "RETAIL SALES": "venta_tienda",
           "RETAIL TRANSFERS": "traslado_tienda", "WAREHOUSE SALES": "venta_almacen"}
df = df.rename(columns=nombres)
print(list(df.columns))

# ---------- Parte 2. Limpiar ----------
# Faltantes por columna
print("Faltantes por columna:\n", df.isna().sum())
# Tipos antes de limpiar
print("Tipos antes:", df["tipo"].value_counts(dropna=False).to_dict())

# Unifica mayúsculas y corrige el error de escritura
df["tipo"] = df["tipo"].str.upper().replace({"LIQUOUR": "LIQUOR"})
# Sin año, mes o tipo la fila no se puede analizar: se elimina
df = df.dropna(subset=["anio", "mes", "tipo"])
# El proveedor faltante se llena con un texto
df["proveedor"] = df["proveedor"].fillna("SIN PROVEEDOR")
# La descripción faltante se llena con un texto
df["descripcion"] = df["descripcion"].fillna("SIN DESCRIPCIÓN")
# La venta en tienda faltante se llena con 0
df["venta_tienda"] = df["venta_tienda"].fillna(0)
# STR_SUPPLIES, REF y DUNNAGE no son bebidas (suministros, ajustes y embalaje): se excluyen
df = df[~df["tipo"].isin(["STR_SUPPLIES", "REF", "DUNNAGE"])]
# Año y mes como números enteros
df["anio"] = df["anio"].astype(int)
df["mes"] = df["mes"].astype(int)

print("Tipos después:", df["tipo"].value_counts().to_dict())
print("Filas después de limpiar:", len(df))
print("Faltantes después:", df.isna().sum().sum())
# Valores negativos: devoluciones
print("Ventas en tienda negativas (devoluciones):", (df["venta_tienda"] < 0).sum())

# ---------- Parte 3. Analizar ----------
# Columna nueva: total vendido (tienda + almacén)
df["total"] = df["venta_tienda"] + df["venta_almacen"]

# Total por tipo, de mayor a menor
porTipo = df.groupby("tipo")[["venta_tienda", "venta_almacen", "total"]].sum().sort_values("total", ascending=False)
print(porTipo.round(0))

# Los 10 proveedores con más unidades vendidas en total
topProveedores = df.groupby("proveedor")["total"].sum().nlargest(10)
print(topProveedores.round(0))

# Filtro: vinos de 2019 con más de 100 unidades vendidas en tienda en el mes
vinos2019 = df[(df["tipo"] == "WINE") & (df["anio"] == 2019) & (df["venta_tienda"] > 100)]
print("Registros de vinos 2019 con más de 100 unidades en tienda:", len(vinos2019))
print(vinos2019.sort_values("venta_tienda", ascending=False)[["mes", "descripcion", "venta_tienda"]].head())

# Cantidad de meses con datos por año
print("Meses con datos por año:\n", df.groupby("anio")["mes"].nunique())
# Unidades vendidas en tienda por año y tipo (solo vino, licor y cerveza)
principales = df[df["tipo"].isin(["WINE", "LIQUOR", "BEER"])]
tabla = pd.crosstab(principales["anio"], principales["tipo"], values=principales["venta_tienda"], aggfunc="sum").round(0)
print(tabla)
# Promedio mensual por año: corrige el efecto de los meses faltantes
mensual = df.groupby(["anio", "mes"])["venta_tienda"].sum().groupby("anio").mean().round(0)
print("Venta en tienda promedio por mes:\n", mensual)

# Guarda los resultados
porTipo.round(0).to_csv(DATOS / "ventas_por_tipo.csv")
topProveedores.round(0).to_csv(DATOS / "top10_proveedores.csv")
print("Archivos guardados en:", DATOS)

# ---------- Conclusión ----------
# El vino es el tipo con más registros, pero la cerveza es la que más unidades vende en total,
# sobre todo desde el almacén; en las tiendas, el tipo más vendido es el licor.
# 2018 parece el año con menos ventas, pero solo tiene 2 meses de datos: para comparar
# años hay que usar el promedio por mes, no el total.

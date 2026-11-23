"""
SOFT-670 Python para el Análisis de Datos
TALLER DEL TEMA 3: Análisis descriptivo y resumen de datos

Guía paso a paso de lo que se hace en clase.
Ejecute el archivo completo con el botón "Run Python File" de Visual Studio
Code, o comente los pasos que todavía no se han visto.

Archivos de datos (carpeta datos, junto a este archivo):
    - multi_agency_violators.csv            Empresas de EE. UU. con infracciones ante
                                            varias agencias federales (76 mil filas)
    - Electric_Vehicle_Population_Data.csv  Vehículos eléctricos registrados en el
                                            estado de Washington, EE. UU. (280 mil filas)

Los resultados se guardan en la carpeta salidas.

Algunas columnas de multi_agency_violators.csv:
    osha_violations / osha_penalties   Infracciones y multas de seguridad laboral (OSHA)
    osha_fatalities                    Muertes laborales registradas por OSHA
    whd_cases / whd_backwages          Casos y salarios adeudados (división de salarios)
    epa_penalties                      Multas ambientales (EPA)
    nlrb_cases                         Casos ante la junta de relaciones laborales
    risk_score                         Puntaje de riesgo de 0 a 100
"""

from pathlib import Path

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

DATOS = Path(__file__).parent / "datos"
SALIDAS = Path(__file__).parent / "salidas"
SALIDAS.mkdir(exist_ok=True)

pd.set_option("display.max_columns", None)
pd.set_option("display.width", 150)
pd.set_option("display.float_format", "{:,.2f}".format)


# =============================================================================
# PASO 1. Cargar los datos de infractores
# Cada fila es una empresa con infracciones ante al menos dos agencias
# federales. Se limpian los espacios de los textos y se revisa el resumen de
# las columnas numéricas.
# =============================================================================
df = pd.read_csv(DATOS / "multi_agency_violators.csv")
df["naics_description"] = df["naics_description"].str.strip()
print("Forma:", df.shape)
print(df.head(3))

montos = ["osha_penalties", "whd_backwages", "msha_penalties", "epa_penalties"]
conteos = ["osha_violations", "osha_fatalities", "whd_cases", "msha_violations",
           "epa_noncompliance_quarters", "nlrb_cases"]
print(df[montos + ["risk_score"]].describe().T)


# =============================================================================
# PASO 2. Medidas de tendencia central
# La media es el promedio; la mediana, el valor del centro de los datos
# ordenados; y la moda, el valor más frecuente. En las multas de OSHA la media
# es varias veces la mediana: unas pocas multas enormes suben el promedio.
# La media recortada quita el 5 % más bajo y el 5 % más alto antes de promediar.
# =============================================================================
multas = df["osha_penalties"]
print(f"Media: {multas.mean():,.0f}")
print(f"Mediana: {multas.median():,.0f}")
print("Moda:", multas.mode().tolist())
p5, p95 = multas.quantile([0.05, 0.95])
print(f"Media recortada (5 % - 95 %): {multas[multas.between(p5, p95)].mean():,.0f}")
print(f"La media es {multas.mean() / multas.median():.1f} veces la mediana")


# =============================================================================
# PASO 3. Medidas de dispersión y percentiles
# Indican qué tan separados están los datos. Con ddof=0 se calcula la
# varianza de una población; con ddof=1 (valor por defecto) la de una muestra.
# Los percentiles altos (90, 99, 99,9) muestran qué tan larga es la cola de
# valores extremos.
# =============================================================================
print(f"Rango: {multas.max() - multas.min():,.0f}")
print(f"Desviación estándar: {multas.std():,.0f}")
q1, q3 = multas.quantile([0.25, 0.75])
print(f"Q1: {q1:,.0f} | Q3: {q3:,.0f} | IQR: {q3 - q1:,.0f}")
print("Percentiles 50, 90, 99 y 99,9:\n", multas.quantile([0.5, 0.9, 0.99, 0.999]))
print("Coeficiente de variación:", round(multas.std() / multas.mean(), 2))
top1 = multas.sort_values(ascending=False).head(int(len(multas) * 0.01)).sum()
print(f"El 1 % de las empresas con más multas acumula el {top1 / multas.sum() * 100:.1f} % del total")


# =============================================================================
# EJERCICIO 1. Salarios adeudados (whd_backwages)
# a) ¿Qué porcentaje de las empresas tiene 0 en salarios adeudados?
# b) Calcule la media y la mediana de whd_backwages. ¿Por qué la mediana es 0?
# c) Calcule la media y la mediana solo de las empresas con salarios
#    adeudados mayores que 0.
# =============================================================================
# --- Solución ---
salarios = df["whd_backwages"]
print("a)", round((salarios == 0).mean() * 100, 1), "%")
print(f"b) Media: {salarios.mean():,.0f} | Mediana: {salarios.median():,.0f}")
# La mediana es 0 porque más de la mitad de las empresas no adeuda salarios.
conDeuda = salarios[salarios > 0]
print(f"c) Media: {conDeuda.mean():,.0f} | Mediana: {conDeuda.median():,.0f} | Empresas: {len(conDeuda):,}")


# =============================================================================
# PASO 4. Forma de la distribución y transformación logarítmica
# La asimetría (skew) indica hacia dónde se alarga la cola y la curtosis (kurt)
# qué tan pesadas son las colas. Con asimetrías tan grandes, el histograma de
# los valores originales no muestra nada útil; con el logaritmo (np.log1p, que
# calcula log(1 + x) para aceptar ceros) la distribución se puede leer.
# =============================================================================
forma = pd.DataFrame({"asimetria": df[montos].skew(), "curtosis": df[montos].kurt()})
print(forma)

figura, ejes = plt.subplots(1, 2, figsize=(14, 4.5))
ejes[0].hist(multas, bins=60, color="#9CC8FF", edgecolor="#164a98")
ejes[0].set_title("Multas de OSHA (valores originales)")
ejes[0].set_xlabel("Monto")
ejes[1].hist(np.log1p(multas[multas > 0]), bins=60, color="#9CC8FF", edgecolor="#164a98")
ejes[1].axvline(np.log1p(multas.median()), color="#c81f66", linewidth=2, label="Mediana")
ejes[1].set_title("Multas de OSHA (escala logarítmica)")
ejes[1].set_xlabel("log(1 + monto)")
ejes[1].legend()
plt.tight_layout()
plt.show()


# =============================================================================
# PASO 5. Medidas robustas
# Las medidas robustas no se dejan afectar por los valores extremos: la
# mediana en lugar de la media, y el IQR o la desviación absoluta mediana
# (MAD) en lugar de la desviación estándar. La MAD es la mediana de las
# distancias a la mediana.
# =============================================================================
def mad(serie):
    return (serie - serie.median()).abs().median()

def iqr(serie):
    return serie.quantile(0.75) - serie.quantile(0.25)

def cv(serie):
    return serie.std() / serie.mean()

robustas = df[montos + ["risk_score"]].agg(["mean", "median", "std", iqr, mad, cv]).T
print(robustas)
# Observe que la MAD y el IQR de whd_backwages, msha_penalties y epa_penalties
# son 0: la mayoría de las empresas no tiene esos montos.


# =============================================================================
# PASO 6. Análisis por grupos
# El análisis descriptivo gana valor al comparar grupos. Se resumen las
# empresas por estado y por industria (naics_description).
# =============================================================================
porEstado = (df.groupby("state")
             .agg(empresas=("employer_name", "count"),
                  multas_totales=("osha_penalties", "sum"),
                  multa_mediana=("osha_penalties", "median"),
                  riesgo_mediano=("risk_score", "median"),
                  muertes=("osha_fatalities", "sum"))
             .sort_values("empresas", ascending=False))
print("10 estados con más empresas:\n", porEstado.head(10))

porIndustria = (df.dropna(subset=["naics_description"])
                .groupby("naics_description")
                .agg(empresas=("employer_name", "count"),
                     riesgo_promedio=("risk_score", "mean"),
                     muertes=("osha_fatalities", "sum"))
                .query("empresas >= 200")
                .sort_values("riesgo_promedio", ascending=False))
print("Industrias con más riesgo promedio (al menos 200 empresas):\n", porIndustria.head(10))

print("Empresas según la cantidad de agencias con infracciones:\n",
      df["agencies_with_violations"].value_counts().sort_index())


# =============================================================================
# PASO 7. Correlación
# corr() calcula la correlación de Pearson (relación lineal), que se ve muy
# afectada por los valores extremos. Con method="spearman" se usa el orden de
# los datos, que es más robusto. Con datos tan asimétricos, las dos medidas
# pueden ser muy distintas.
# =============================================================================
variables = ["osha_violations", "osha_penalties", "osha_fatalities", "whd_cases",
             "epa_noncompliance_quarters", "nlrb_cases", "risk_score"]
pearson = df[variables].corr()
spearman = df[variables].corr(method="spearman")
print("Correlación con risk_score:\n", pd.DataFrame({
    "pearson": pearson["risk_score"], "spearman": spearman["risk_score"]}).round(2))

figura, ejes = plt.subplots(1, 2, figsize=(15, 6))
for eje, matriz, titulo in [(ejes[0], pearson, "Pearson"), (ejes[1], spearman, "Spearman")]:
    imagen = eje.imshow(matriz, cmap="coolwarm", vmin=-1, vmax=1)
    eje.set_xticks(range(len(variables)), variables, rotation=45, ha="right")
    eje.set_yticks(range(len(variables)), variables)
    for i in range(len(variables)):
        for j in range(len(variables)):
            eje.text(j, i, f"{matriz.iloc[i, j]:.2f}", ha="center", va="center", fontsize=7)
    eje.set_title(f"Correlación de {titulo}")
figura.colorbar(imagen, ax=ejes, shrink=0.8)
plt.show()


# =============================================================================
# PASO 8. Categorizar datos numéricos
# pd.cut() crea categorías con límites que define el analista; pd.qcut()
# divide los datos en grupos con aproximadamente la misma cantidad de filas.
# Después se comparan los grupos con crosstab().
# =============================================================================
df["nivel_riesgo"] = pd.cut(df["risk_score"], bins=[-0.1, 5, 15, 40, 100],
                            labels=["Bajo", "Medio", "Alto", "Crítico"])
print("Empresas por nivel de riesgo:\n", df["nivel_riesgo"].value_counts(sort=False))

df["cuartil_multa"] = pd.qcut(df["osha_penalties"].rank(method="first"), q=4,
                              labels=["Q1", "Q2", "Q3", "Q4"])
print(df.groupby("cuartil_multa", observed=True)["osha_penalties"].agg(["min", "max", "count"]))

topEstados = porEstado.head(8).index
print("Nivel de riesgo (%) en los 8 estados con más empresas:\n",
      (pd.crosstab(df.loc[df["state"].isin(topEstados), "state"], df["nivel_riesgo"],
                   normalize="index") * 100).round(1))


# =============================================================================
# EJERCICIO 2. Categorizar los vehículos eléctricos
# Con Electric_Vehicle_Population_Data.csv:
# a) Clasifique el año del modelo en: "Hasta 2017", "2018 a 2021" y
#    "2022 o posterior".
# b) Para cada grupo, muestre la cantidad de vehículos, el porcentaje 100 %
#    eléctrico (BEV) y la autonomía mediana, sin contar las autonomías en 0.
# c) Divida las autonomías conocidas en cuatro grupos de igual tamaño con
#    pd.qcut y muestre el mínimo y el máximo de cada uno.
# =============================================================================
# --- Solución ---
ev = pd.read_csv(DATOS / "Electric_Vehicle_Population_Data.csv",
                 usecols=["Model Year", "Electric Vehicle Type", "Electric Range"])
ev.columns = ["anio", "tipo", "autonomia"]
ev["autonomia"] = ev["autonomia"].replace(0, np.nan)
ev["periodo"] = pd.cut(ev["anio"], bins=[0, 2017, 2021, 3000],
                       labels=["Hasta 2017", "2018 a 2021", "2022 o posterior"])
print("b)\n", ev.assign(es_bev=ev["tipo"].str.contains("BEV")).groupby("periodo", observed=True).agg(
    vehiculos=("anio", "count"), pct_bev=("es_bev", "mean"), autonomia_mediana=("autonomia", "median"))
    .assign(pct_bev=lambda t: (t["pct_bev"] * 100).round(1)))
ev["cuartil_autonomia"] = pd.qcut(ev["autonomia"], q=4, labels=["Q1", "Q2", "Q3", "Q4"])
print("c)\n", ev.groupby("cuartil_autonomia", observed=True)["autonomia"].agg(["min", "max", "count"]))


# =============================================================================
# PASO 9. Tablero de gráficos de resumen
# Una figura con varios gráficos resume los hallazgos principales: el
# diagrama de caja compara distribuciones entre grupos, las barras apiladas
# muestran la composición de cada grupo y la dispersión muestra la relación
# entre dos variables. Con datos tan asimétricos, se usan escalas logarítmicas.
# =============================================================================
figura, ejes = plt.subplots(2, 2, figsize=(15, 10))

grupos = sorted(df["agencies_with_violations"].unique())
datosCaja = [np.log1p(df.loc[df["agencies_with_violations"] == g, "osha_penalties"]) for g in grupos]
ejes[0, 0].boxplot(datosCaja, tick_labels=grupos)   # Matplotlib < 3.9: labels=
ejes[0, 0].set_title("Multas de OSHA según la cantidad de agencias")
ejes[0, 0].set_xlabel("Agencias con infracciones")
ejes[0, 0].set_ylabel("log(1 + multa)")

composicion = pd.crosstab(df.loc[df["state"].isin(topEstados), "state"], df["nivel_riesgo"],
                          normalize="index") * 100
izquierda = np.zeros(len(composicion))
for nivel, color in zip(composicion.columns, ["#4aa147", "#ffc63e", "#f05323", "#c81f66"]):
    ejes[0, 1].barh(composicion.index, composicion[nivel], left=izquierda, color=color, label=nivel)
    izquierda += composicion[nivel].values
ejes[0, 1].set_title("Nivel de riesgo por estado (%)")
ejes[0, 1].legend(title="Riesgo", loc="lower right")

ejes[1, 0].scatter(df["osha_violations"], df["risk_score"], s=4, alpha=0.15, color="#164a98")
ejes[1, 0].set_xscale("symlog")
ejes[1, 0].set_xlabel("Infracciones de OSHA (escala logarítmica)")
ejes[1, 0].set_ylabel("Puntaje de riesgo")
ejes[1, 0].set_title("Infracciones y riesgo")

ejes[1, 1].hist(df["risk_score"], bins=50, color="#2b93d1", edgecolor="white")
ejes[1, 1].axvline(df["risk_score"].median(), color="#c81f66", linewidth=2, label="Mediana")
ejes[1, 1].set_yscale("log")
ejes[1, 1].set_title("Distribución del puntaje de riesgo (eje Y logarítmico)")
ejes[1, 1].legend()

plt.tight_layout()
plt.savefig(SALIDAS / "tablero_infractores.png", dpi=150)
plt.show()


# =============================================================================
# PASO 10. Detectar valores atípicos
# Se comparan tres métodos en las multas de OSHA:
# - IQR: atípico si está a más de 1,5 IQR de Q1 o de Q3.
# - Puntaje Z: atípico si está a más de 3 desviaciones estándar de la media.
# - Z robusto: usa la mediana y la MAD; atípico si es mayor que 3,5.
# Con colas tan largas, los métodos dan resultados muy distintos. Sobre el
# logaritmo, donde la distribución es más simétrica, ningún método marca
# atípicos: las multas enormes son parte natural de una distribución muy
# asimétrica, no errores. Antes de eliminar un "atípico", hay que entender la
# forma de los datos.
# =============================================================================
def atipicos_iqr(serie):
    q1, q3 = serie.quantile([0.25, 0.75])
    return (serie < q1 - 1.5 * (q3 - q1)) | (serie > q3 + 1.5 * (q3 - q1))

def atipicos_z(serie):
    return ((serie - serie.mean()) / serie.std()).abs() > 3

def atipicos_z_robusto(serie):
    return (0.6745 * (serie - serie.median()) / mad(serie)).abs() > 3.5

logMultas = np.log1p(multas)
comparacion = pd.DataFrame({
    "original": [atipicos_iqr(multas).sum(), atipicos_z(multas).sum(), atipicos_z_robusto(multas).sum()],
    "logaritmo": [atipicos_iqr(logMultas).sum(), atipicos_z(logMultas).sum(), atipicos_z_robusto(logMultas).sum()]
}, index=["IQR", "Puntaje Z", "Z robusto"])
print("Cantidad de atípicos según el método:\n", comparacion)
print("Las 5 multas más altas:\n", df.nlargest(5, "osha_penalties")[["employer_name", "state", "osha_penalties"]])


# =============================================================================
# PASO 11. Atípicos dentro de cada grupo
# Una multa puede ser normal en una industria y extraordinaria en otra. Con
# transform() se calcula el puntaje Z de cada empresa respecto a su propio
# estado, sobre el logaritmo de la multa.
# =============================================================================
df["log_multa"] = np.log1p(df["osha_penalties"])
grupo = df.groupby("state")["log_multa"]
df["z_estado"] = (df["log_multa"] - grupo.transform("mean")) / grupo.transform("std")
df["atipico_estado"] = df["z_estado"].abs() > 3
print("Atípicos por estado (10 con más):\n",
      df.groupby("state")["atipico_estado"].sum().sort_values(ascending=False).head(10))


# =============================================================================
# PASO 12. Tratar los valores atípicos
# Una multa enorme puede ser real, así que no se elimina sin investigar. Para
# que no domine los promedios, se puede recortar con clip() al percentil 99
# (winsorizar) o trabajar en escala logarítmica. La tabla compara las medidas
# con cada tratamiento.
# =============================================================================
p99 = multas.quantile(0.99)
tratamientos = pd.DataFrame({
    "original": multas,
    "winsorizada_p99": multas.clip(upper=p99),
    "sin_top_1": multas[multas <= p99]
})
print(tratamientos.agg(["count", "mean", "median", "std", "max"]).T)


# =============================================================================
# EJERCICIO 3. Atípicos en las infracciones de OSHA
# a) Detecte los atípicos de osha_violations con el puntaje Z y con el Z
#    robusto. ¿Cuántos encuentra cada uno?
# b) Muestre las 5 empresas con más infracciones, su estado y su industria.
# c) Compare la media de osha_violations antes y después de winsorizar al
#    percentil 99.
# =============================================================================
# --- Solución ---
infracciones = df["osha_violations"]
print("a) Z:", atipicos_z(infracciones).sum(), "| Z robusto:", atipicos_z_robusto(infracciones).sum())
print("b)\n", df.nlargest(5, "osha_violations")[["employer_name", "state", "naics_description", "osha_violations"]])
print("c) Media:", round(infracciones.mean(), 2), "->",
      round(infracciones.clip(upper=infracciones.quantile(0.99)).mean(), 2))


# =============================================================================
# RETO 1. Informe descriptivo automático
# a) Escriba una función perfil(serie) que devuelva un diccionario con: media,
#    mediana, desviación estándar, IQR, MAD, asimetría, porcentaje de ceros,
#    percentil 99 y porcentaje de atípicos según el Z robusto del logaritmo.
# b) Aplíquela a las columnas de montos y conteos y arme un DataFrame con una
#    fila por variable. Guárdelo en salidas/perfil_infractores.csv.
# c) Imprima automáticamente tres hallazgos: la variable más correlacionada
#    con risk_score según Spearman, el estado con más muertes laborales y la
#    industria con más riesgo promedio.
# =============================================================================
# --- Solución ---
def perfil(serie):
    return {
        "media": serie.mean(), "mediana": serie.median(), "desv_estandar": serie.std(),
        "iqr": iqr(serie), "mad": mad(serie), "asimetria": serie.skew(),
        "pct_ceros": (serie == 0).mean() * 100, "p99": serie.quantile(0.99),
        "pct_atipicos_log": atipicos_z_robusto(np.log1p(serie.clip(lower=0))).mean() * 100
    }

tablaPerfil = pd.DataFrame({columna: perfil(df[columna]) for columna in montos + conteos}).T
print(tablaPerfil)
tablaPerfil.to_csv(SALIDAS / "perfil_infractores.csv")

corrRiesgo = spearman["risk_score"].drop("risk_score")
print(f"Hallazgo 1: la variable más relacionada con el riesgo es {corrRiesgo.abs().idxmax()} "
      f"(Spearman {corrRiesgo[corrRiesgo.abs().idxmax()]:.2f}).")
print(f"Hallazgo 2: el estado con más muertes laborales es {porEstado['muertes'].idxmax()} "
      f"({porEstado['muertes'].max():,} muertes).")
print(f"Hallazgo 3: la industria con más riesgo promedio es '{porIndustria.index[0]}' "
      f"({porIndustria['riesgo_promedio'].iloc[0]:.1f}).")

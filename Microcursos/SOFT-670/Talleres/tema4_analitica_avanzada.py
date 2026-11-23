"""
SOFT-670 Python para el Análisis de Datos
TALLER DEL TEMA 4: Métodos avanzados de analítica de datos

Guía paso a paso de lo que se hace en clase.
Ejecute el archivo completo con el botón "Run Python File" de Visual Studio
Code, o comente los pasos que todavía no se han visto. El entrenamiento de
las redes neuronales y la búsqueda de hiperparámetros pueden tardar algunos
segundos.

Archivos de datos (carpeta datos, junto a este archivo):
    - celsius_a_fahrenheit.csv          Temperaturas en Celsius y Fahrenheit
    - Gaming_Academic_Performance.csv   Hábitos de juego, estudio y notas de
                                        estudiantes (8 mil filas)
    - Teen_Mental_Health_Dataset.csv    Hábitos y bienestar de adolescentes
                                        (2500 filas)
    - multi_agency_violators.csv        Empresas de EE. UU. con infracciones ante
                                        varias agencias federales (76 mil filas)
    - Warehouse_and_Retail_Sales.csv    Ventas mensuales de bebidas de un
                                        distribuidor (307 mil filas)
    - ventasDiarias.csv                 Ventas diarias de un comercio, 2024-2025
                                        (datos simulados para pronóstico)

Los modelos y gráficos se guardan en la carpeta salidas.

Nota: los modelos de este taller son ejercicios académicos de análisis de
datos. No sirven para diagnosticar ni para tomar decisiones sobre personas.
"""

from pathlib import Path

import joblib
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import tensorflow as tf
from sklearn.model_selection import (train_test_split, cross_val_score, cross_validate,
                                     KFold, GridSearchCV, TimeSeriesSplit)
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LinearRegression, Ridge, LogisticRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier, GradientBoostingRegressor
from sklearn.inspection import permutation_importance
from sklearn.metrics import (mean_absolute_error, mean_squared_error, r2_score, accuracy_score,
                             confusion_matrix, classification_report, ConfusionMatrixDisplay)
from statsmodels.tsa.seasonal import seasonal_decompose

DATOS = Path(__file__).parent / "datos"
SALIDAS = Path(__file__).parent / "salidas"
SALIDAS.mkdir(exist_ok=True)

pd.set_option("display.max_columns", None)
pd.set_option("display.width", 150)
tf.random.set_seed(42)   # resultados de Keras reproducibles


# =============================================================================
# PASO 1. Primer modelo con Keras: de Celsius a Fahrenheit
# Una red con una sola neurona aprende la relación F = C × 1,8 + 32 a partir de
# ejemplos, sin que se le dé la fórmula. La tasa de aprendizaje (learning_rate)
# controla el tamaño de cada ajuste: si es muy grande, el modelo no converge;
# si es muy pequeña, aprende muy lento.
# =============================================================================
dfTemperaturas = pd.read_csv(DATOS / "celsius_a_fahrenheit.csv")
print(dfTemperaturas.head())

xTemperaturas = dfTemperaturas[["Celsius"]].values      # variable independiente
yTemperaturas = dfTemperaturas["Fahrenheit"].values     # variable objetivo

modeloTemperatura = tf.keras.Sequential([
    tf.keras.Input(shape=(1,)),
    tf.keras.layers.Dense(units=1)
])
modeloTemperatura.compile(optimizer=tf.keras.optimizers.Adam(learning_rate=0.1),
                          loss="mean_squared_error")
historialTemp = modeloTemperatura.fit(xTemperaturas, yTemperaturas, epochs=500, verbose=0)

peso, sesgo = modeloTemperatura.get_weights()
print(f"El modelo aprendió: F = C × {peso[0][0]:.3f} + {sesgo[0]:.3f}")
print("Predicción para -8 °C:", modeloTemperatura.predict(np.array([[-8.0]]), verbose=0)[0][0])

plt.plot(historialTemp.history["loss"])
plt.title("Pérdida durante el entrenamiento")
plt.xlabel("Época")
plt.ylabel("Error cuadrático medio")
plt.yscale("log")
plt.show()


# =============================================================================
# PASO 2. Cargar y limpiar los datos de los estudiantes
# Antes de entrenar un modelo, los datos deben estar limpios. En este archivo
# hay textos escritos de varias formas ("FPS" y "fps", "Casua"), filas con
# faltantes, notas mayores que 100 y puntajes de adicción negativos, que son
# imposibles. Las filas con notas imposibles se eliminan, porque la nota es lo
# que se quiere predecir; los puntajes negativos se recortan a 0.
# =============================================================================
df = pd.read_csv(DATOS / "Gaming_Academic_Performance.csv")
print("Forma:", df.shape)
print("Faltantes por columna:\n", df.isna().sum()[df.isna().sum() > 0])

for columna in ["gender", "gaming_genre", "stress_level"]:
    df[columna] = df[columna].str.strip().str.lower()
df["gaming_genre"] = df["gaming_genre"].replace({"casua": "casual"})

print("Notas mayores que 100:", (df["grades"] > 100).sum(),
      "| Puntajes de adicción negativos:", (df["addiction_score"] < 0).sum())
df = df.dropna()
df = df[df["grades"] <= 100].copy()
df["addiction_score"] = df["addiction_score"].clip(lower=0)

for columna in ["gender", "gaming_genre", "stress_level"]:
    print(columna, "->", df[columna].unique().tolist())
print("Filas después de limpiar:", len(df))


# =============================================================================
# PASO 3. Explorar las relaciones
# Antes de modelar, se grafica cada variable contra la nota para ver cuáles
# parecen relacionarse con ella, y se revisa la correlación. Con miles de
# puntos, alpha y s pequeños evitan que el gráfico se vuelva una mancha.
# =============================================================================
variables = ["gaming_hours", "study_hours", "sleep_hours", "device_usage"]

plt.figure(figsize=(11, 8))
for i, variable in enumerate(variables):
    plt.subplot(2, 2, i + 1)
    plt.scatter(df[variable], df["grades"], alpha=0.15, s=6, color="#164a98")
    plt.title(f"{variable} vs. nota")
    plt.xlabel(variable)
    plt.ylabel("Nota")
plt.tight_layout()
plt.show()

print("Correlación con la nota:\n",
      df.select_dtypes("number").drop(columns="student_id").corr()["grades"].sort_values().round(2))


# =============================================================================
# PASO 4. Preparar los datos para un modelo
# X contiene las variables independientes y y la variable objetivo. Se separa
# un 20 % de los datos para la prueba final. El escalador se ajusta solo con
# los datos de entrenamiento y después se aplica a los de prueba: si se
# ajustara con todos los datos, el modelo "vería" información de la prueba.
# =============================================================================
X = df[variables]
y = df["grades"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print("Entrenamiento:", X_train.shape, "| Prueba:", X_test.shape)

escalador = StandardScaler()
X_train_e = escalador.fit_transform(X_train)
X_test_e = escalador.transform(X_test)
print("Medias después de escalar (≈ 0):", X_train_e.mean(axis=0).round(3))


# =============================================================================
# PASO 5. Modelo de referencia: regresión lineal
# Se empieza con un modelo sencillo. Cualquier modelo más complejo debe
# superarlo para que valga la pena. MAE es el error promedio (en puntos de
# nota); RMSE castiga más los errores grandes; R² indica qué proporción de la
# variación de las notas explica el modelo.
# =============================================================================
def metricas_regresion(real, prediccion):
    return {"MAE": float(mean_absolute_error(real, prediccion)),
            "RMSE": float(np.sqrt(mean_squared_error(real, prediccion))),
            "R2": float(r2_score(real, prediccion))}

regresion = LinearRegression()
regresion.fit(X_train, y_train)
predLineal = regresion.predict(X_test)

print("Regresión lineal:", {k: round(v, 3) for k, v in metricas_regresion(y_test, predLineal).items()})
print("Coeficientes (cambio en la nota por cada unidad):\n", pd.Series(regresion.coef_, index=variables).round(3))
print("Predecir siempre la media daría R² =", round(r2_score(y_test, np.full(len(y_test), y_train.mean())), 3))


# =============================================================================
# PASO 6. Red neuronal para regresión
# La red tiene dos capas ocultas. summary() muestra las capas y la cantidad de
# parámetros. EarlyStopping detiene el entrenamiento cuando la pérdida de
# validación deja de mejorar y recupera los mejores pesos. Para predecir con
# datos nuevos, también hay que escalarlos.
# =============================================================================
red = tf.keras.Sequential([
    tf.keras.Input(shape=(len(variables),)),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(1)
])
red.compile(optimizer="adam", loss="mean_squared_error", metrics=["mae"])
red.summary()

parada = tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=15,
                                          restore_best_weights=True)
historial = red.fit(X_train_e, y_train.values, epochs=300, batch_size=64, validation_split=0.2,
                    callbacks=[parada], verbose=0)
print("Épocas entrenadas:", len(historial.history["loss"]))

predRed = red.predict(X_test_e, verbose=0).ravel()
print("Red neuronal:", {k: round(v, 3) for k, v in metricas_regresion(y_test, predRed).items()})

plt.plot(historial.history["loss"], label="Entrenamiento")
plt.plot(historial.history["val_loss"], label="Validación")
plt.title("Curva de entrenamiento")
plt.xlabel("Época")
plt.ylabel("Pérdida")
plt.legend()
plt.show()

nuevo = pd.DataFrame([[2.0, 7.5, 7.0, 5.0]], columns=variables)
print("Nota estimada (red):", round(float(red.predict(escalador.transform(nuevo), verbose=0)[0][0]), 1))
print("Nota estimada (lineal):", round(float(regresion.predict(nuevo)[0]), 1))


# =============================================================================
# EJERCICIO 1. Más variables
# Agregue reaction_time_ms y attendance a las variables de la regresión
# lineal. ¿Cuánto mejora el R² en los datos de prueba? ¿Por qué mejora poco?
# Pista: revise la correlación entre reaction_time_ms y gaming_hours.
# =============================================================================
# --- Solución ---
variables2 = variables + ["reaction_time_ms", "attendance"]
X2_train, X2_test, y2_train, y2_test = train_test_split(df[variables2], y, test_size=0.2, random_state=42)
regresion2 = LinearRegression().fit(X2_train, y2_train)
print("R² con 4 variables:", round(r2_score(y_test, predLineal), 3))
print("R² con 6 variables:", round(r2_score(y2_test, regresion2.predict(X2_test)), 3))
print(df[["gaming_hours", "reaction_time_ms", "device_usage"]].corr().round(2))
# Mejora poco: reaction_time_ms está casi totalmente correlacionado con
# gaming_hours (multicolinealidad), así que repite información que el modelo ya
# tenía. La asistencia sí aporta algo nuevo, pero su efecto es pequeño.


# =============================================================================
# PASO 7. Pipeline con variables numéricas y categóricas
# Un Pipeline encadena la preparación de los datos y el modelo en un solo
# objeto. ColumnTransformer aplica un tratamiento distinto a cada tipo de
# columna: escalado a las numéricas y codificación one-hot a las categóricas
# (una columna de 0 y 1 por cada categoría). Así no se olvida ningún paso al
# predecir y se evita usar información de la prueba durante el entrenamiento.
# =============================================================================
numericas = ["age", "gaming_hours", "study_hours", "sleep_hours", "attendance",
             "social_activity", "device_usage", "reaction_time_ms", "addiction_score"]
categoricas = ["gender", "gaming_genre"]

preparacion = ColumnTransformer([
    ("num", StandardScaler(), numericas),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categoricas)
])

pipelineRidge = Pipeline([
    ("preparacion", preparacion),
    ("modelo", Ridge(alpha=1.0))
])

Xp = df[numericas + categoricas]
Xp_train, Xp_test, yp_train, yp_test = train_test_split(Xp, y, test_size=0.2, random_state=42)

pipelineRidge.fit(Xp_train, yp_train)
print("Ridge con todas las variables:",
      {k: round(v, 3) for k, v in metricas_regresion(yp_test, pipelineRidge.predict(Xp_test)).items()})
print("Columnas después de la preparación:\n",
      list(pipelineRidge.named_steps["preparacion"].get_feature_names_out()))


# =============================================================================
# PASO 8. Comparar modelos con validación cruzada
# Una sola división entrenamiento/prueba puede dar un resultado con suerte.
# La validación cruzada (KFold con 5 divisiones) entrena y evalúa cada modelo
# cinco veces y promedia. Se comparan cuatro modelos dentro del mismo
# pipeline y se elige el mejor antes de tocar los datos de prueba.
# =============================================================================
modelos = {
    "Lineal": LinearRegression(),
    "Ridge": Ridge(alpha=1.0),
    "Bosque aleatorio": RandomForestRegressor(n_estimators=200, random_state=42, n_jobs=-1),
    "Gradient boosting": GradientBoostingRegressor(random_state=42)
}
divisiones = KFold(n_splits=5, shuffle=True, random_state=42)

filas = []
for nombre, modelo in modelos.items():
    pipe = Pipeline([("preparacion", preparacion), ("modelo", modelo)])
    resultado = cross_validate(pipe, Xp_train, yp_train, cv=divisiones,
                               scoring=["neg_mean_absolute_error", "r2"])
    filas.append({"modelo": nombre,
                  "MAE": -resultado["test_neg_mean_absolute_error"].mean(),
                  "R2": resultado["test_r2"].mean(),
                  "R2_desv": resultado["test_r2"].std()})
comparacionModelos = pd.DataFrame(filas).sort_values("MAE").round(4)
print(comparacionModelos)

mejorNombre = comparacionModelos.iloc[0]["modelo"]
mejorPipeline = Pipeline([("preparacion", preparacion), ("modelo", modelos[mejorNombre])])
mejorPipeline.fit(Xp_train, yp_train)
print(f"Mejor modelo: {mejorNombre}. En prueba:",
      {k: round(v, 3) for k, v in metricas_regresion(yp_test, mejorPipeline.predict(Xp_test)).items()})


# =============================================================================
# PASO 9. Sobreajuste: curva de complejidad
# Un árbol de decisión más profundo se ajusta cada vez mejor a los datos de
# entrenamiento, pero a partir de cierto punto empeora en los datos nuevos:
# memoriza en lugar de aprender. La curva muestra dónde empieza el
# sobreajuste.
# =============================================================================
profundidades = range(1, 21)
r2Entrenamiento, r2Prueba = [], []
for profundidad in profundidades:
    arbol = DecisionTreeRegressor(max_depth=profundidad, random_state=42).fit(X_train, y_train)
    r2Entrenamiento.append(arbol.score(X_train, y_train))
    r2Prueba.append(arbol.score(X_test, y_test))

mejorProfundidad = profundidades[int(np.argmax(r2Prueba))]
print("Profundidad con mejor R² en prueba:", mejorProfundidad)

plt.plot(profundidades, r2Entrenamiento, marker="o", label="Entrenamiento")
plt.plot(profundidades, r2Prueba, marker="o", label="Prueba")
plt.axvline(mejorProfundidad, color="gray", linestyle="--")
plt.title("Curva de complejidad de un árbol de decisión")
plt.xlabel("Profundidad máxima")
plt.ylabel("R²")
plt.legend()
plt.show()


# =============================================================================
# PASO 10. Clasificación con un bosque aleatorio
# Ahora se predice una categoría con los datos de adolescentes: el nivel de
# riesgo (low, medium o high). La exactitud se compara con la de un modelo que
# siempre responde la clase más frecuente. La matriz de confusión muestra en
# qué clases se equivoca.
# =============================================================================
teen = pd.read_csv(DATOS / "Teen_Mental_Health_Dataset.csv").dropna()
for columna in ["gender", "platform_usage", "social_interaction_level", "depression_risk"]:
    teen[columna] = teen[columna].str.strip().str.lower()
teen["platform_usage"] = teen["platform_usage"].replace({"instagra": "instagram", "nstagram": "instagram"})
print("Filas:", len(teen), "| Niveles de riesgo:", teen["depression_risk"].value_counts().to_dict())

variablesClase = ["daily_social_media_hours", "sleep_hours", "screen_time_before_sleep",
                  "physical_activity", "stress_level", "anxiety_level"]
clases = ["low", "medium", "high"]
Xc = teen[variablesClase]
yc = teen["depression_risk"]

Xc_train, Xc_test, yc_train, yc_test = train_test_split(
    Xc, yc, test_size=0.2, random_state=42, stratify=yc)

bosque = RandomForestClassifier(n_estimators=200, random_state=42, n_jobs=-1)
bosque.fit(Xc_train, yc_train)
predClase = bosque.predict(Xc_test)

print("Exactitud si siempre se responde la clase más frecuente:",
      round(yc_test.value_counts(normalize=True).max(), 3))
print("Exactitud del bosque aleatorio:", round(accuracy_score(yc_test, predClase), 3))
print(classification_report(yc_test, predClase, labels=clases))

ConfusionMatrixDisplay.from_predictions(yc_test, predClase, labels=clases, cmap="Blues")
plt.title("Matriz de confusión: bosque aleatorio")
plt.show()


# =============================================================================
# PASO 11. Clases desbalanceadas
# La clase "low" tiene el doble de casos que las demás, y el modelo tiende a
# favorecerla. class_weight="balanced" da más peso a las clases con menos
# casos. Se compara la sensibilidad (recall) de cada clase: qué porcentaje de
# los casos reales de esa clase detecta el modelo.
# =============================================================================
bosqueBalanceado = RandomForestClassifier(n_estimators=200, class_weight="balanced",
                                          random_state=42, n_jobs=-1)
bosqueBalanceado.fit(Xc_train, yc_train)
predBalanceado = bosqueBalanceado.predict(Xc_test)

reporteNormal = classification_report(yc_test, predClase, output_dict=True)
reporteBalanceado = classification_report(yc_test, predBalanceado, output_dict=True)
print("Sensibilidad (recall) por clase:\n", pd.DataFrame({
    "sin balancear": {c: reporteNormal[c]["recall"] for c in clases},
    "balanceado": {c: reporteBalanceado[c]["recall"] for c in clases}
}).round(3))


# =============================================================================
# PASO 12. La paradoja de la exactitud: desbalance extremo
# En los datos de infractores solo 60 de 76 mil empresas están inhabilitadas
# para contratar con el gobierno (debarred). Un "modelo" que siempre responde
# "no inhabilitada" tiene una exactitud de 99,9 %, pero no detecta ninguna.
# Con desbalances así, la exactitud no sirve: hay que mirar la sensibilidad y
# la precisión de la clase rara. Además, si las variables no contienen
# información sobre esa clase, ningún modelo puede inventarla.
# =============================================================================
infractores = pd.read_csv(DATOS / "multi_agency_violators.csv")
variablesInfr = ["agencies_with_violations", "osha_violations", "osha_penalties", "osha_fatalities",
                 "whd_cases", "whd_backwages", "msha_violations", "epa_noncompliance_quarters",
                 "epa_penalties", "nlrb_cases", "risk_score"]
yi = infractores["debarred"]
print("Empresas inhabilitadas:", yi.sum(), "de", f"{len(yi):,}", f"({yi.mean() * 100:.2f} %)")

Xi_train, Xi_test, yi_train, yi_test = train_test_split(
    infractores[variablesInfr], yi, test_size=0.25, random_state=42, stratify=yi)

siempreNo = np.zeros(len(yi_test), dtype=bool)
print("Exactitud de responder siempre 'no':", round(accuracy_score(yi_test, siempreNo), 4))

bosqueInfr = RandomForestClassifier(n_estimators=200, class_weight="balanced", min_samples_leaf=5,
                                    random_state=42, n_jobs=-1).fit(Xi_train, yi_train)
predInfr = bosqueInfr.predict(Xi_test)
print("Exactitud del bosque:", round(accuracy_score(yi_test, predInfr), 4))
print(classification_report(yi_test, predInfr, target_names=["no inhabilitada", "inhabilitada"],
                            zero_division=0))
print("Matriz de confusión:\n", confusion_matrix(yi_test, predInfr))


# =============================================================================
# PASO 13. Red neuronal para clasificación con varias clases
# Las clases se convierten en números (0, 1, 2). La capa de salida tiene una
# neurona por clase con activación softmax, que produce una probabilidad para
# cada clase. Dropout apaga neuronas al azar durante el entrenamiento para
# reducir el sobreajuste.
# =============================================================================
codigos = {clase: i for i, clase in enumerate(clases)}
ycNum_train = yc_train.map(codigos).values
ycNum_test = yc_test.map(codigos).values

escaladorClase = StandardScaler()
Xc_train_e = escaladorClase.fit_transform(Xc_train)
Xc_test_e = escaladorClase.transform(Xc_test)

redClase = tf.keras.Sequential([
    tf.keras.Input(shape=(len(variablesClase),)),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(len(clases), activation="softmax")
])
redClase.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
redClase.fit(Xc_train_e, ycNum_train, epochs=200, batch_size=32, validation_split=0.2,
             callbacks=[tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=15,
                                                         restore_best_weights=True)],
             verbose=0)

probabilidades = redClase.predict(Xc_test_e, verbose=0)
predRedClase = np.array(clases)[probabilidades.argmax(axis=1)]
print("Exactitud de la red neuronal:", round(accuracy_score(yc_test, predRedClase), 3))
print(confusion_matrix(yc_test, predRedClase, labels=clases))


# =============================================================================
# PASO 14. Optimizar e interpretar el modelo
# GridSearchCV prueba combinaciones de hiperparámetros con validación cruzada
# y elige la mejor. La importancia por permutación mide cuánto empeora el
# modelo si se desordena cada variable: cuanto más empeora, más importante es.
# A diferencia de feature_importances_, se calcula con los datos de prueba.
# =============================================================================
parametros = {
    "n_estimators": [100, 300],
    "max_depth": [5, 10, None],
    "min_samples_leaf": [1, 5]
}
busqueda = GridSearchCV(RandomForestClassifier(class_weight="balanced", random_state=42, n_jobs=-1),
                        parametros, cv=3, scoring="f1_macro")
busqueda.fit(Xc_train, yc_train)
print("Mejores hiperparámetros:", busqueda.best_params_)
print("F1 promedio en validación cruzada:", round(busqueda.best_score_, 3))
print("F1 en prueba del mejor modelo:", round(busqueda.score(Xc_test, yc_test), 3))

importancia = permutation_importance(busqueda.best_estimator_, Xc_test, yc_test,
                                     n_repeats=10, random_state=42, scoring="f1_macro")
tablaImportancia = pd.Series(importancia.importances_mean, index=variablesClase).sort_values()
print("Importancia por permutación:\n", tablaImportancia.round(4))

plt.barh(tablaImportancia.index, tablaImportancia.values, color="#00928d")
plt.title("Importancia de las variables (permutación)")
plt.xlabel("Disminución del F1")
plt.tight_layout()
plt.show()


# =============================================================================
# PASO 15. Guardar y cargar modelos
# Un modelo entrenado se guarda para usarlo después sin volver a entrenar:
# joblib para los modelos y pipelines de scikit-learn, y save() con extensión
# .keras para las redes de Keras. Al cargar, se comprueba que el modelo
# produce las mismas predicciones.
# =============================================================================
joblib.dump(mejorPipeline, SALIDAS / "modelo_notas.joblib")
redClase.save(SALIDAS / "red_riesgo.keras")
joblib.dump(escaladorClase, SALIDAS / "escalador_riesgo.joblib")

pipelineCargado = joblib.load(SALIDAS / "modelo_notas.joblib")
redCargada = tf.keras.models.load_model(SALIDAS / "red_riesgo.keras")
escaladorCargado = joblib.load(SALIDAS / "escalador_riesgo.joblib")

print("¿Mismas predicciones del pipeline?",
      np.allclose(pipelineCargado.predict(Xp_test), mejorPipeline.predict(Xp_test)))
print("¿Mismas predicciones de la red?",
      np.allclose(redCargada.predict(escaladorCargado.transform(Xc_test), verbose=0), probabilidades, atol=1e-5))

estudiante = pd.DataFrame([{
    "age": 20, "gaming_hours": 6.5, "study_hours": 3.0, "sleep_hours": 5.5, "attendance": 70,
    "social_activity": 2.0, "device_usage": 10.0, "reaction_time_ms": 230, "addiction_score": 15,
    "gender": "male", "gaming_genre": "fps"
}])
print("Nota estimada para el estudiante:", round(float(pipelineCargado.predict(estudiante)[0]), 1))


# =============================================================================
# PASO 16. Series de tiempo con datos reales: meses faltantes
# Las ventas del distribuidor son mensuales, pero el archivo no tiene todos
# los meses. asfreq("MS") crea una fila para cada mes del periodo y deja como
# NaN los meses sin datos. Con 16 de 40 meses vacíos, no se pueden calcular
# bien la tendencia ni la estacionalidad, y un pronóstico no sería confiable.
# interpolate() rellena los huecos uniendo los puntos con líneas rectas: sirve
# para graficar, pero inventa datos y no debe usarse para entrenar un modelo.
# =============================================================================
ventasMes = pd.read_csv(DATOS / "Warehouse_and_Retail_Sales.csv").dropna(subset=["YEAR", "MONTH"])
ventasMes["fecha"] = pd.to_datetime(ventasMes[["YEAR", "MONTH"]].astype(int)
                                    .rename(columns={"YEAR": "year", "MONTH": "month"}).assign(day=1))
serieMensual = ventasMes.groupby("fecha")["RETAIL SALES"].sum().asfreq("MS")
print("Meses en el periodo:", len(serieMensual), "| Meses sin datos:", serieMensual.isna().sum())

plt.figure(figsize=(12, 4))
plt.plot(serieMensual.interpolate(), linestyle="--", color="#9CC8FF", label="Interpolado")
plt.plot(serieMensual, marker="o", color="#164a98", label="Datos reales")
plt.title("Ventas mensuales en tiendas: los huecos son meses sin datos")
plt.legend()
plt.show()


# =============================================================================
# PASO 17. Series temporales: explorar una serie completa
# Para pronosticar se usa una serie diaria completa (datos simulados con
# tendencia, estacionalidad semanal y anual). Con la fecha como índice,
# resample() agrupa por periodo y rolling() calcula un promedio móvil que
# suaviza el ruido. seasonal_decompose() separa la tendencia, la
# estacionalidad semanal (period=7) y el ruido.
# =============================================================================
ventas = pd.read_csv(DATOS / "ventasDiarias.csv", parse_dates=["fecha"], index_col="fecha")["ventas"]
ventas = ventas.asfreq("D")   # frecuencia diaria explícita
print("Días:", len(ventas), "| Días sin dato:", ventas.isna().sum())

mensual = ventas.resample("ME").sum()
print("Crecimiento de diciembre 2025 respecto a diciembre 2024:",
      f"{(mensual['2025-12'].iloc[0] / mensual['2024-12'].iloc[0] - 1) * 100:.1f} %")
print("Ventas promedio por día de la semana:\n",
      ventas.groupby(ventas.index.day_name()).mean().round(0))

movil = ventas.rolling(window=7).mean()
plt.figure(figsize=(12, 4))
plt.plot(ventas, alpha=0.4, label="Diaria")
plt.plot(movil, label="Promedio móvil de 7 días")
plt.title("Ventas diarias")
plt.legend()
plt.show()

descomposicion = seasonal_decompose(ventas, model="additive", period=7)
descomposicion.plot()
plt.show()


# =============================================================================
# PASO 18. Series temporales: variables y validación temporal
# Se crean variables a partir de la propia serie: rezagos (ventas de días
# anteriores), promedios y desviaciones móviles, y variables del calendario.
# Todas usan solo información del pasado (shift). TimeSeriesSplit valida
# respetando el orden del tiempo: siempre entrena con el pasado y evalúa con
# el periodo siguiente.
# =============================================================================
def crear_variables(serie):
    datos = serie.to_frame("ventas")
    datos["lag_1"] = serie.shift(1)
    datos["lag_7"] = serie.shift(7)
    datos["lag_14"] = serie.shift(14)
    datos["media_7"] = serie.shift(1).rolling(7).mean()
    datos["desv_7"] = serie.shift(1).rolling(7).std()
    datos["mes"] = datos.index.month
    datos["diciembre"] = (datos.index.month == 12).astype(int)
    for dia in range(7):
        datos[f"dia_{dia}"] = (datos.index.dayofweek == dia).astype(int)
    return datos

datosSerie = crear_variables(ventas).dropna()
columnasSerie = [c for c in datosSerie.columns if c != "ventas"]
print(datosSerie.head())

corte = int(len(datosSerie) * 0.85)
entrenamiento = datosSerie.iloc[:corte]
prueba = datosSerie.iloc[corte:].copy()
print("Entrenamiento hasta:", entrenamiento.index.max().date(), "| Prueba desde:", prueba.index.min().date())

validacionTemporal = TimeSeriesSplit(n_splits=5)
modelosSerie = {
    "Lineal": LinearRegression(),
    "Bosque aleatorio": RandomForestRegressor(n_estimators=300, random_state=42, n_jobs=-1)
}
for nombre, modelo in modelosSerie.items():
    puntajes = cross_val_score(modelo, entrenamiento[columnasSerie], entrenamiento["ventas"],
                               cv=validacionTemporal, scoring="neg_mean_absolute_error")
    print(f"{nombre}: MAE en validación temporal = {-puntajes.mean():,.0f}")


# =============================================================================
# PASO 19. Series temporales: evaluar en el periodo de prueba
# Se entrena con todo el periodo de entrenamiento y se evalúa con los últimos
# meses. Los modelos se comparan con una referencia ingenua: "las ventas
# serán iguales a las del mismo día de la semana anterior". El error
# porcentual absoluto medio (MAPE) expresa el error en porcentaje.
# =============================================================================
def mape(real, prediccion):
    return (np.abs(real - prediccion) / real).mean() * 100

prueba["ingenua"] = prueba["lag_7"]
for nombre, modelo in modelosSerie.items():
    modelo.fit(entrenamiento[columnasSerie], entrenamiento["ventas"])
    prueba[nombre] = modelo.predict(prueba[columnasSerie])

for columna in ["ingenua"] + list(modelosSerie):
    print(f"{columna:17} MAE {mean_absolute_error(prueba['ventas'], prueba[columna]):>9,.0f}   "
          f"MAPE {mape(prueba['ventas'], prueba[columna]):5.2f} %")

plt.figure(figsize=(12, 4))
plt.plot(prueba["ventas"], label="Real", color="black")
plt.plot(prueba["Lineal"], label="Lineal")
plt.plot(prueba["Bosque aleatorio"], label="Bosque aleatorio", alpha=0.8)
plt.title("Predicción de ventas en el periodo de prueba")
plt.legend()
plt.show()


# =============================================================================
# PASO 20. Pronóstico de los próximos 14 días
# Para pronosticar varios días hacia adelante se usa un pronóstico recursivo:
# se predice el día siguiente, ese valor se agrega a la serie y se usa para
# calcular las variables del día que sigue. Los errores se acumulan, por eso
# el pronóstico es menos confiable cuanto más lejano.
# =============================================================================
modeloFinal = LinearRegression().fit(datosSerie[columnasSerie], datosSerie["ventas"])

historia = ventas.copy()
for _ in range(14):
    fechaSiguiente = historia.index[-1] + pd.Timedelta(days=1)
    extendida = pd.concat([historia, pd.Series([np.nan], index=[fechaSiguiente])])
    filaNueva = crear_variables(extendida).iloc[[-1]][columnasSerie]
    historia.loc[fechaSiguiente] = modeloFinal.predict(filaNueva)[0]

pronostico = historia.iloc[-14:].round(-2)
print("Pronóstico de los próximos 14 días:\n", pronostico.astype(int))
pronostico.rename("pronostico").to_csv(SALIDAS / "pronostico_ventas.csv")

plt.figure(figsize=(12, 4))
plt.plot(ventas["2025-11-01":], label="Ventas reales")
plt.plot(pronostico, label="Pronóstico", linestyle="--", marker="o")
plt.title("Pronóstico de ventas")
plt.legend()
plt.show()


# =============================================================================
# EJERCICIO 2. Estacionalidad anual
# Las ventas de diciembre suben cada año. Agregue a crear_variables un rezago
# de 364 días (el mismo día de la semana del año anterior) y compare el MAE
# del modelo lineal en el periodo de prueba con el del paso 19.
# Pista: al agregar lag_364 se pierden los primeros 364 días, así que el
# periodo de entrenamiento se reduce.
# =============================================================================
# --- Solución ---
datosAnual = crear_variables(ventas)
datosAnual["lag_364"] = ventas.shift(364)
datosAnual = datosAnual.dropna()
columnasAnual = columnasSerie + ["lag_364"]

entrenamientoAnual = datosAnual[datosAnual.index < prueba.index.min()]
pruebaAnual = datosAnual[datosAnual.index >= prueba.index.min()]
modeloAnual = LinearRegression().fit(entrenamientoAnual[columnasAnual], entrenamientoAnual["ventas"])
print("MAE sin lag_364:", f"{mean_absolute_error(prueba['ventas'], prueba['Lineal']):,.0f}")
print("MAE con lag_364:", f"{mean_absolute_error(pruebaAnual['ventas'], modeloAnual.predict(pruebaAnual[columnasAnual])):,.0f}")
print("Días de entrenamiento:", len(entrenamiento), "->", len(entrenamientoAnual))


# =============================================================================
# RETO 1. Modelo de riesgo alto listo para usar
# Con los datos de adolescentes, construya un modelo que prediga si un
# estudiante tiene riesgo "high" (sí o no) usando todas las variables
# numéricas y categóricas, excepto academic_performance:
# a) Compare con validación cruzada (cv=5) un pipeline con regresión
#    logística y otro con bosque aleatorio, ambos con class_weight="balanced".
#    Use como métricas el recall y el F1 de la clase positiva.
# b) Elija el mejor según el recall (es peor no detectar un caso de riesgo
#    que dar una falsa alarma), evalúelo con los datos de prueba y muestre la
#    matriz de confusión.
# c) Guarde el pipeline con joblib y escriba una función
#    probabilidad_riesgo(datos_estudiante) que cargue el modelo y devuelva la
#    probabilidad de riesgo alto de un estudiante descrito con un diccionario.
# =============================================================================
# --- Solución ---
numericasTeen = ["age", "daily_social_media_hours", "sleep_hours", "screen_time_before_sleep",
                 "physical_activity", "stress_level", "anxiety_level"]
categoricasTeen = ["gender", "platform_usage", "social_interaction_level"]
preparacionTeen = ColumnTransformer([
    ("num", StandardScaler(), numericasTeen),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categoricasTeen)
])

yReto = (teen["depression_risk"] == "high").astype(int)
Xr_train, Xr_test, yr_train, yr_test = train_test_split(
    teen[numericasTeen + categoricasTeen], yReto, test_size=0.2, random_state=42, stratify=yReto)

candidatos = {
    "Regresión logística": LogisticRegression(class_weight="balanced", max_iter=1000),
    "Bosque aleatorio": RandomForestClassifier(n_estimators=300, class_weight="balanced",
                                               random_state=42, n_jobs=-1)
}
resultadosReto = {}
for nombre, modelo in candidatos.items():
    pipe = Pipeline([("preparacion", preparacionTeen), ("modelo", modelo)])
    r = cross_validate(pipe, Xr_train, yr_train, cv=5, scoring=["recall", "f1"])
    resultadosReto[nombre] = {"recall": r["test_recall"].mean(), "f1": r["test_f1"].mean()}
tablaReto = pd.DataFrame(resultadosReto).T.round(3)
print("a)\n", tablaReto)

mejorReto = tablaReto["recall"].idxmax()
pipelineReto = Pipeline([("preparacion", preparacionTeen), ("modelo", candidatos[mejorReto])])
pipelineReto.fit(Xr_train, yr_train)
predReto = pipelineReto.predict(Xr_test)
print(f"b) Modelo elegido: {mejorReto}")
print(classification_report(yr_test, predReto, target_names=["no alto", "alto"]))
print(confusion_matrix(yr_test, predReto))

joblib.dump(pipelineReto, SALIDAS / "modelo_riesgo_alto.joblib")

def probabilidad_riesgo(datos_estudiante):
    modelo = joblib.load(SALIDAS / "modelo_riesgo_alto.joblib")
    return modelo.predict_proba(pd.DataFrame([datos_estudiante]))[0, 1]

adolescente = {
    "age": 16, "daily_social_media_hours": 6.5, "sleep_hours": 5.5, "screen_time_before_sleep": 2.0,
    "physical_activity": 0.5, "stress_level": 8, "anxiety_level": 7,
    "gender": "female", "platform_usage": "tiktok", "social_interaction_level": "low"
}
print("c) Probabilidad de riesgo alto:", round(probabilidad_riesgo(adolescente), 3))

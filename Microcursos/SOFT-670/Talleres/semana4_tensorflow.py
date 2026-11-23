"""
SOFT-670 Python para el Análisis de Datos
SEMANA 4: TensorFlow y Keras

Instalación (Windows): py -3.10 -m pip install tensorflow pandas matplotlib scikit-learn
Instalación (macOS):   python3.10 -m pip install tensorflow pandas matplotlib scikit-learn
Revise en tensorflow.org/install qué versiones de Python acepta TensorFlow.

Archivos de datos (carpeta datos, junto a este archivo):
    celsius_a_fahrenheit.csv          60 temperaturas en grados Celsius y Fahrenheit
    Gaming_Academic_Performance.csv   Hábitos de juego, estudio, sueño y notas
                                      de 8000 estudiantes

Las redes neuronales empiezan con valores al azar: los resultados cambian un
poco en cada ejecución.
"""

# TensorFlow es la biblioteca de Machine Learning; Keras (tf.keras) es la forma sencilla de usarla
import tensorflow as tf
# Pandas para leer los datos
import pandas as pd
# Matplotlib para graficar cómo aprende la red
import matplotlib.pyplot as plt
# Separa los datos en entrenamiento y prueba
from sklearn.model_selection import train_test_split
# Lleva las variables a una escala común
from sklearn.preprocessing import StandardScaler
# Path sirve para construir rutas de archivos
from pathlib import Path

# Ruta de la carpeta datos, junto a este archivo .py
DATOS = Path(__file__).parent / "datos"


# =============================================================================
# PARTE 1. Una red neuronal que aprende a convertir Celsius a Fahrenheit
# La fórmula es F = C * 1.8 + 32, pero a la red no se le da la fórmula:
# solo recibe ejemplos y descubre la relación por sí misma.
# =============================================================================

# PASO 1. Cargar los ejemplos
# Lee el archivo con las temperaturas
temperaturas = pd.read_csv(DATOS / "celsius_a_fahrenheit.csv")
# Muestra las primeras filas para ver los nombres de las columnas
print(temperaturas.head())
# Variable independiente (entrada): grados Celsius
celsius = temperaturas.iloc[:, 0].values
# Variable dependiente (salida que se quiere predecir): grados Fahrenheit
fahrenheit = temperaturas.iloc[:, 1].values

# PASO 2. Crear la red
# Sequential: las capas se conectan una detrás de otra
modelo = tf.keras.Sequential([
    # Capa de entrada: recibe 1 valor (los grados Celsius)
    tf.keras.Input(shape=(1,)),
    # Capa densa con 1 neurona: calcula salida = peso * entrada + sesgo
    tf.keras.layers.Dense(units=1)
])

# PASO 3. Compilar: indicar cómo aprende la red
# optimizer: método que ajusta el peso y el sesgo (Adam, con tasa de aprendizaje 0.1)
# loss: error que se quiere reducir (error cuadrático medio)
modelo.compile(optimizer=tf.keras.optimizers.Adam(0.1), loss="mean_squared_error")

# PASO 4. Entrenar
# epochs: cuántas veces la red revisa todos los ejemplos; verbose=0 no muestra el avance
historial = modelo.fit(celsius, fahrenheit, epochs=500, verbose=0)
# Muestra que terminó
print("Entrenamiento terminado")

# PASO 5. Ver cómo bajó el error
# Crea la figura y los ejes
fig, ax = plt.subplots()
# Dibuja el error de cada época (está guardado en historial.history["loss"])
ax.plot(historial.history["loss"], color="#164a98")
# Título y nombres de los ejes
ax.set_title("Error durante el entrenamiento")
ax.set_xlabel("Época")
ax.set_ylabel("Error (pérdida)")
# Muestra el gráfico
plt.show()

# PASO 6. Predecir y revisar lo que aprendió
# predict recibe una lista de valores; aquí se predice para 100 °C
prediccion = modelo.predict(tf.constant([[100.0]]), verbose=0)
# El resultado correcto es 212 °F
print("100 °C en Fahrenheit:", round(float(prediccion[0][0]), 2), "(correcto: 212)")
# get_weights devuelve el peso y el sesgo aprendidos: deberían acercarse a 1.8 y 32
peso, sesgo = modelo.layers[0].get_weights()
print("Peso aprendido:", round(float(peso[0][0]), 3), "| Sesgo aprendido:", round(float(sesgo[0]), 3))


# =============================================================================
# PARTE 2. Predecir las notas de 8000 estudiantes
# Con varias variables de entrada, la red estima la nota a partir de las horas
# de juego, de estudio, de sueño y de uso de dispositivos.
# =============================================================================

# PASO 7. Cargar y limpiar los datos
# Lee el archivo de estudiantes
df = pd.read_csv(DATOS / "Gaming_Academic_Performance.csv")
# Elimina las filas con datos faltantes
df = df.dropna()
# Elimina las notas mayores que 100, que son errores en los datos
df = df[df["grades"] <= 100]
# Muestra cuántos estudiantes quedaron
print("Estudiantes válidos:", len(df))

# PASO 8. Definir las variables
# Variables independientes (entradas)
variables = ["gaming_hours", "study_hours", "sleep_hours", "device_usage"]
# X: tabla con las entradas
X = df[variables]
# y: la variable dependiente (la nota)
y = df["grades"]

# PASO 9. Separar entrenamiento y prueba, y escalar
# El 80 % de los datos se usa para entrenar y el 20 % para probar con datos que la red no vio
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
# Crea el escalador: deja cada variable con promedio 0 y desviación estándar 1
escalador = StandardScaler()
# fit_transform aprende la escala SOLO con los datos de entrenamiento y los transforma
X_train = escalador.fit_transform(X_train)
# transform aplica esa misma escala a los datos de prueba
X_test = escalador.transform(X_test)

# PASO 10. Crear y compilar la red
red = tf.keras.Sequential([
    # Entrada con 4 valores (las 4 variables)
    tf.keras.Input(shape=(4,)),
    # Capa oculta de 16 neuronas; relu permite aprender relaciones que no son líneas rectas
    tf.keras.layers.Dense(16, activation="relu"),
    # Capa de salida con 1 neurona: la nota estimada
    tf.keras.layers.Dense(1)
])
# Compila con Adam, error cuadrático medio, y muestra también el error absoluto medio (mae)
red.compile(optimizer="adam", loss="mean_squared_error", metrics=["mae"])

# PASO 11. Entrenar
# validation_split=0.2 aparta el 20 % del entrenamiento para revisar si la red aprende o memoriza
historial = red.fit(X_train, y_train.values, epochs=100, batch_size=64, validation_split=0.2, verbose=0)

# PASO 12. Evaluar con los datos de prueba
# evaluate devuelve el error cuadrático y el error absoluto medio
perdida, mae = red.evaluate(X_test, y_test.values, verbose=0)
# El MAE indica cuántos puntos de nota se equivoca la red, en promedio
print("Error absoluto medio en prueba:", round(mae, 2), "puntos")

# Gráfico del error de entrenamiento y de validación
fig, ax = plt.subplots()
ax.plot(historial.history["loss"], label="Entrenamiento", color="#164a98")
ax.plot(historial.history["val_loss"], label="Validación", color="#c81f66")
ax.set_title("Error de la red por época")
ax.set_xlabel("Época")
ax.set_ylabel("Error (pérdida)")
ax.legend()
plt.show()

# PASO 13. Predecir la nota de un estudiante nuevo
# Datos del estudiante: juega 2 h, estudia 7.5 h, duerme 7 h y usa dispositivos 5 h
nuevo = pd.DataFrame([[2.0, 7.5, 7.0, 5.0]], columns=variables)
# Se escala con el mismo escalador antes de predecir
nota = red.predict(escalador.transform(nuevo), verbose=0)[0][0]
# Muestra la nota estimada
print("Nota estimada:", round(float(nota), 1))

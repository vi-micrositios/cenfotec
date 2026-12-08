"""
Instalación (Windows): py -3.10 -m pip install tensorflow pandas matplotlib scikit-learn
Instalación (macOS):   python3.10 -m pip install tensorflow pandas matplotlib scikit-learn
"""

import sys # sys da información sobre el Python que se está ejecutando
import os # os permite ajustar variables de entorno

# Oculta los mensajes informativos de TensorFlow 
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "2"

print("=" * 60)
print("VERIFICACIÓN DE LA INSTALACIÓN")
print("=" * 60)

# 1. Versión de Python y ubicación del intérprete
print("Python:", sys.version.split()[0])
print("Intérprete:", sys.executable)

# Lista para guardar las bibliotecas que no se pudieron importar
faltantes = []

# 2. Revisa cada biblioteca: si se importa, muestra su versión
for nombre in ["pandas", "matplotlib", "sklearn", "tensorflow"]:
    try:
        # Importa la biblioteca a partir de su nombre
        modulo = __import__(nombre)
        print(f"[OK]    {nombre:12} versión {modulo.__version__}")
    except ImportError:
        print(f"[ERROR] {nombre:12} no está instalada")
        faltantes.append(nombre)

# Si falta alguna biblioteca, explica qué hacer y termina
if faltantes:
    print("\nFaltan bibliotecas:", ", ".join(faltantes))
    print("1. Revise que el intérprete de VS Code sea el correcto (Ctrl + Shift + P > Python: Select Interpreter).")
    print("2. Ejecute el comando de instalación que está al inicio de este archivo.")
    print("3. Si TensorFlow no se instala, revise en https://www.tensorflow.org/install")
    print("   que su versión de Python sea compatible.")
    sys.exit(1)

# 3. Prueba TensorFlow: entrena una red pequeña que aprende la regla y = 2x + 1
import tensorflow as tf

print("\nProbando TensorFlow con una red neuronal pequeña...")
# Datos de ejemplo: x y su resultado según la regla y = 2x + 1
x = tf.constant([[0.0], [1.0], [2.0], [3.0], [4.0], [5.0]])
y = tf.constant([[1.0], [3.0], [5.0], [7.0], [9.0], [11.0]])

# Red con una sola neurona
modelo = tf.keras.Sequential([
    tf.keras.Input(shape=(1,)),
    tf.keras.layers.Dense(1)
])
# Indica cómo aprende la red y entrena sin mostrar el avance
modelo.compile(optimizer=tf.keras.optimizers.Adam(0.1), loss="mean_squared_error")
modelo.fit(x, y, epochs=300, verbose=0)

# Pide a la red el resultado para x = 10 (el valor correcto es 21)
prediccion = float(modelo.predict(tf.constant([[10.0]]), verbose=0)[0][0])
print(f"Predicción para x = 10: {prediccion:.2f} (el valor correcto es 21)")

# 4. Muestra si hay tarjeta gráfica disponible (no es obligatoria)
gpus = tf.config.list_physical_devices("GPU")
print("Tarjeta gráfica (GPU):", "disponible" if gpus else "no disponible, se usará el procesador (es normal)")

# 5. Resultado final
if abs(prediccion - 21) < 1:
    print("\n" + "=" * 60)
    print("Herramientas listas para la semana 4")
    print("=" * 60)
else:
    print("\nTensorFlow funciona, pero la red no aprendió bien. Ejecute el archivo de nuevo.")
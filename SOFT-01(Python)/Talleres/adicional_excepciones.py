# Tema adicional: Excepciones
# Una excepción es un error que ocurre DURANTE la ejecución del programa.
# Si no se controla, el programa se detiene abruptamente.
#
# Estructura de un bloque try/except:
#
#   try:
#       # código que puede fallar
#   except TipoDeError:
#       # qué hacer si ocurre ESE error
#   except OtroError as e:
#       # qué hacer con otro error (e guarda el mensaje)
#   except Exception as e:
#       # red de seguridad: atrapa CUALQUIER error no contemplado
#   else:
#       # se ejecuta SOLO si NO hubo excepción
#   finally:
#       # se ejecuta SIEMPRE (haya error o no)
#
# ----------------------------------------------------------------------------
# EXCEPCIONES MÁS COMUNES CON int(input())
# ----------------------------------------------------------------------------
#   - ValueError:      el texto ingresado no se puede convertir a int
#                      (ej. el usuario escribe "abc" o deja vacío).
#   - KeyboardInterrupt: el usuario presiona Ctrl+C durante el input().
#   - EOFError:        se llega al final de la entrada sin leer nada.
#   - ZeroDivisionError: división entre cero.
#   - IndexError:      se accede a una posición inexistente de una lista.
#   - KeyError:        se accede a una clave inexistente de un diccionario.
#   - TypeError:       se opera con tipos incompatibles.



# ----------------------------------------------------------------------------
# EJEMPLO 1: try/except básico con int(input())
# ----------------------------------------------------------------------------
# Si el usuario escribe "hola" o deja vacío, int() lanza ValueError.
try:
    edad = int(input("Ingrese su edad: "))
    print(f"Edad registrada: {edad}")
except ValueError:
    # Se ejecuta si la conversión a int falla
    print("ERROR: Debe ingresar un número entero.")
except KeyboardInterrupt:
    # Se ejecuta si el usuario presiona Ctrl+C
    print("\nEntrada cancelada por el usuario.")
except EOFError:
    # Se ejecuta si no hay más entrada disponible
    print("ERROR: No se recibió ningún dato.")
except Exception as e:
    # Red de seguridad: atrapa cualquier otra excepción
    print(f"Error inesperado: {e}")
else:
    # SOLO se ejecuta si el try terminó sin errores
    print("Conversión exitosa.")
finally:
    # SIEMPRE se ejecuta (haya error o no)
    print("Intento de lectura finalizado.\n")


# ----------------------------------------------------------------------------
# EJEMPLO 2: capturar el mensaje de la excepción con 'as e'
# ----------------------------------------------------------------------------
# 'e' es un objeto que contiene el mensaje original del error.
# Sirve para saber QUÉ falló exactamente (útil para depurar).
try:
    numero = int(input("Ingrese un número: "))
    
except Exception as e:
    print(f"Tipo de error: {type(e).__name__}")
    print(f"Mensaje del error: {e}\n")


# ----------------------------------------------------------------------------
# EJEMPLO 3: validar RANGO con raise (excepción propia)
# ----------------------------------------------------------------------------
# A veces el dato es un número válido, pero no cumple una regla del negocio.
# En ese caso lanzamos la excepción nosotros con 'raise'.
def validar_edad(edad):
    if edad < 0 or edad > 120:
        # ValueError es el tipo adecuado para un valor fuera de rango
        raise ValueError(f"Edad inválida: {edad}. Debe estar entre 0 y 120.")
    return edad

try:
    edad = int(input("Ingrese su edad: "))
    validar_edad(edad)
    print(f"Edad válida: {edad}")
except ValueError as e:
    print(f"ERROR de validación: {e}")
finally:
    print("Validación de edad finalizada.\n")


# ----------------------------------------------------------------------------
# EJEMPLO 4: ZeroDivisionError (división entre cero)
# ----------------------------------------------------------------------------
try:
    numerador = int(input("Ingrese el numerador: "))
    denominador = int(input("Ingrese el denominador: "))
    resultado = numerador / denominador
    print(f"Resultado: {resultado}")
except ValueError:
    print("ERROR: Debe ingresar solo números enteros.")
except ZeroDivisionError:
    print("ERROR: No se puede dividir entre cero.")
else:
    print("División realizada correctamente.")
finally:
    print("Operación finalizada.\n")


# ----------------------------------------------------------------------------
# EJEMPLO 5: IndexError y KeyError
# ----------------------------------------------------------------------------
# IndexError: se accede a una posición que no existe en una lista.
# KeyError:   se accede a una clave que no existe en un diccionario.
lista = [10, 20, 30]
diccionario = {"uno": 1, "dos": 2}

try:
    indice = int(input("Ingrese un índice (0-2): "))
    print("Valor en la lista:", lista[indice])
except ValueError:
    print("ERROR: Debe ingresar un número entero.")
except IndexError:
    print("ERROR: El índice está fuera del rango de la lista.")
finally:
    print("Acceso a lista finalizado.\n")

try:
    clave = input("Ingrese una clave del diccionario: ")
    print("Valor en el diccionario:", diccionario[clave])
except KeyError:
    print("ERROR: La clave no existe en el diccionario.")
finally:
    print("Acceso a diccionario finalizado.\n")


# ----------------------------------------------------------------------------
# EJEMPLO 6: función reutilizable para leer enteros de forma segura
# ----------------------------------------------------------------------------
# Encapsular la lectura permite reutilizar el manejo de errores en cualquier
# parte del programa y devolver un valor claro (None si falló).
def leer_entero(mensaje):
    """Pide un entero al usuario. Devuelve el entero o None si hubo error."""
    try:
        return int(input(mensaje))
    except ValueError:
        print("  [leer_entero] Debe ingresar un número entero.")
    except KeyboardInterrupt:
        print("\n  [leer_entero] Entrada cancelada.")
    except Exception as e:
        print(f"  [leer_entero] Error inesperado: {e}")
    return None


edad = leer_entero("Ingrese su edad: ")
if edad is not None:
    print(f"Edad leída correctamente: {edad}")
else:
    print("No se pudo leer la edad.")
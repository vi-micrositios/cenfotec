{
            id: 'modulo_007',
            label: 'Más sobre programación',
            subtemas: [
                {
                    id: 'm007-cadenas',
                    label: 'Operaciones con cadenas',
                    steps: [
                        {
                            title: 'Índices y longitud',
                            content: `<p>Una cadena (string) es una secuencia de caracteres. Como en las listas, cada carácter tiene una <strong>posición</strong> o índice que inicia en 0. Los índices negativos cuentan desde el final: <code>-1</code> es el último carácter.</p>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Carácter</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">P</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">y</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">t</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">h</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">o</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">n</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Índice</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">0</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">1</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">2</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">3</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">4</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">5</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Índice negativo</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">-6</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">-5</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">-4</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">-3</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">-2</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">-1</td>
</tr>
</tbody></table></div>
<pre class="codigo">lenguaje = "Python"

print(lenguaje[0])      # primer carácter
print(lenguaje[-1])     # último carácter
print(len(lenguaje))    # cantidad de caracteres

for letra in lenguaje:  # recorrer la cadena carácter por carácter
    print(letra, end=" ")</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">P
n
6
P y t h o n </pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Las cadenas son <strong>inmutables</strong>: no se puede cambiar un carácter con <code>lenguaje[0] = "J"</code> (produce <code>TypeError</code>). Para cambiarla se crea una cadena nueva.</p>
                            `,
                            nextButton: 'Siguiente: Rebanadas (slicing)'
                        },
                        {
                            title: 'Rebanadas (slicing)',
                            content: `<p>Una <strong>rebanada</strong> obtiene una parte de la cadena con la forma <code>cadena[inicio:fin]</code>. Incluye la posición <em>inicio</em> y <strong>no incluye</strong> la posición <em>fin</em>. Si se omite el inicio se toma desde el principio; si se omite el fin, hasta el final.</p>
<pre class="codigo">carne = "2026-0147"

anio = carne[0:4]       # posiciones 0, 1, 2 y 3
numero = carne[5:]      # desde la posición 5 hasta el final
print("Año:", anio)
print("Número:", numero)
print("Primeros dos:", carne[:2])
print("Al revés:", carne[::-1])</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Año: 2026
Número: 0147
Primeros dos: 20
Al revés: 7410-6202</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Las rebanadas funcionan igual en las listas y las tuplas: <code>notas[0:3]</code> devuelve una lista con los tres primeros elementos.</p>
                            `,
                            nextButton: 'Siguiente: Métodos de las cadenas'
                        },
                        {
                            title: 'Métodos de las cadenas',
                            content: `<p>Un <strong>método</strong> es una función que pertenece a un tipo de dato y se llama con un punto: <code>cadena.metodo()</code>. Como las cadenas son inmutables, los métodos <strong>devuelven una cadena nueva</strong>; la original no cambia.</p>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Método</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué hace</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ejemplo</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Resultado</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>upper()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Convierte a mayúsculas.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"hola".upper()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"HOLA"</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>lower()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Convierte a minúsculas.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"HOLA".lower()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"hola"</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>title()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Primera letra de cada palabra en mayúscula.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"ana mora".title()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"Ana Mora"</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>strip()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Quita los espacios al inicio y al final.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"  ana  ".strip()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"ana"</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>replace(a, b)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Reemplaza un texto por otro.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"1,5".replace(",", ".")</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"1.5"</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>split(sep)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Divide la cadena y devuelve una lista.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"a;b;c".split(";")</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>["a", "b", "c"]</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>sep.join(lista)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Une los elementos de una lista de cadenas.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"-".join(["a", "b"])</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"a-b"</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>count(t)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Cuenta cuántas veces aparece un texto.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"banana".count("a")</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>3</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>find(t)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Posición donde aparece un texto (-1 si no está).</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"banana".find("n")</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>2</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>startswith(t)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Indica si inicia con un texto.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"CR-01".startswith("CR")</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>True</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>isdigit()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Indica si todos los caracteres son dígitos.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>"123".isdigit()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>True</code></td>
</tr>
</tbody></table></div>
<pre class="codigo">nombre = "   maría   fernández  "
nombre = nombre.strip().title()   # se guarda el resultado en la variable
print(nombre)</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">María   Fernández</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Un error frecuente es escribir <code>nombre.strip()</code> sin asignar el resultado: la variable no cambia porque el método devuelve una cadena nueva.</p>
                            `,
                            nextButton: 'Siguiente: Formato con f-strings'
                        },
                        {
                            title: 'Formato con f-strings',
                            content: `<p>Una <strong>f-string</strong> es una cadena con una <code>f</code> antes de las comillas. Dentro de las llaves <code>{ }</code> se escriben variables o expresiones, y Python coloca su valor. Después de dos puntos se indica el formato.</p>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Formato</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Significado</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ejemplo</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Resultado</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{valor}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Muestra el valor.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>f"Hola {nombre}"</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>Hola Ana</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{valor:.2f}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Número con 2 decimales.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>f"{3.14159:.2f}"</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>3.14</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{valor:,}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Separador de miles.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>f"{1500000:,}"</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>1,500,000</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{valor:&lt;10}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Alinea a la izquierda en 10 espacios.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>f"{'ab':&lt;10}|"</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>ab        |</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{valor:&gt;10}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Alinea a la derecha en 10 espacios.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>f"{'ab':&gt;10}|"</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>        ab|</code></td>
</tr>
</tbody></table></div>
<pre class="codigo">producto = "Cuaderno"
cantidad = 3
precio = 1250.5

total = cantidad * precio
print(f"{producto:&lt;12}{cantidad:&gt;4}{total:&gt;12.2f}")
print(f"Total a pagar: ₡{total:,.2f}")</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Cuaderno       3     3751.50
Total a pagar: ₡3,751.50</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Las f-strings evitan concatenar con <code>+</code> y convertir con <code>str()</code>. Son la forma recomendada de construir mensajes en Python.</p>
                            `,
                            nextButton: 'Siguiente: Ejemplo: procesar texto'
                        },
                        {
                            title: 'Ejemplo: procesar texto',
                            content: `<p>Programa que recibe una oración y muestra cuántas palabras y cuántas vocales tiene.</p>
<pre class="codigo">VOCALES = "aeiouáéíóú"


def contar_vocales(texto):
    cantidad = 0
    for letra in texto.lower():
        if letra in VOCALES:
            cantidad = cantidad + 1
    return cantidad


def main():
    oracion = input("Escriba una oración: ").strip()
    palabras = oracion.split()
    print(f"Palabras: {len(palabras)}")
    print(f"Vocales: {contar_vocales(oracion)}")
    print(f"En mayúsculas: {oracion.upper()}")


main()</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Escriba una oración: La programación es divertida
Palabras: 4
Vocales: 11
En mayúsculas: LA PROGRAMACIÓN ES DIVERTIDA</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
El operador <code>in</code> también funciona con cadenas: <code>"a" in "casa"</code> es <code>True</code>.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-listas',
                    label: 'Más sobre listas',
                    steps: [
                        {
                            title: 'Métodos de las listas',
                            content: `<p>A diferencia de las cadenas, las listas son <strong>mutables</strong>: sus métodos modifican la lista original.</p>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Método o función</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué hace</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ejemplo con <code>notas = [80, 65, 90]</code></th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>append(x)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Agrega un elemento al final.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.append(75)</code> → <code>[80, 65, 90, 75]</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>insert(i, x)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Inserta un elemento en la posición i.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.insert(0, 100)</code> → <code>[100, 80, 65, 90]</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>remove(x)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Elimina la primera aparición del valor x.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.remove(65)</code> → <code>[80, 90]</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>pop(i)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Elimina y devuelve el elemento de la posición i (el último si no se indica).</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.pop()</code> devuelve <code>90</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>index(x)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Devuelve la posición del valor x.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.index(90)</code> → <code>2</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>count(x)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Cuenta cuántas veces aparece x.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.count(80)</code> → <code>1</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>sort()</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Ordena la misma lista.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>notas.sort()</code> → <code>[65, 80, 90]</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>sorted(lista)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Devuelve una lista nueva ordenada; la original no cambia.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>sorted(notas, reverse=True)</code> → <code>[90, 80, 65]</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>sum, min, max</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Suma, menor y mayor.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>sum(notas)</code> → <code>235</code></td>
</tr>
</tbody></table></div>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
<code>notas.sort()</code> devuelve <code>None</code>. Por eso <code>notas = notas.sort()</code> pierde la lista. Si se necesita conservar la original, use <code>sorted()</code>.</p>
                            `,
                            nextButton: 'Siguiente: Copiar una lista'
                        },
                        {
                            title: 'Copiar una lista',
                            content: `<p>Al asignar una lista a otra variable <strong>no se copia</strong>: las dos variables apuntan a la misma lista. Lo mismo ocurre al enviar una lista como argumento a una función.</p>
<pre class="codigo">original = [1, 2, 3]
misma = original          # NO es una copia: es otra referencia
copia = original.copy()   # lista nueva con los mismos elementos

misma.append(4)
print("original:", original)
print("misma:   ", misma)
print("copia:   ", copia)</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">original: [1, 2, 3, 4]
misma:    [1, 2, 3, 4]
copia:    [1, 2, 3]</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Use <code>lista.copy()</code> o <code>lista[:]</code> cuando necesite modificar una lista sin afectar la original.</p>
                            `,
                            nextButton: 'Siguiente: Listas por comprensión'
                        },
                        {
                            title: 'Listas por comprensión',
                            content: `<p>Una <strong>lista por comprensión</strong> crea una lista nueva a partir de otra en una sola línea. Tiene la forma <code>[expresión for elemento in lista if condición]</code>. Equivale a un ciclo <code>for</code> con <code>append()</code>.</p>
<pre class="codigo">notas = [80, 65, 90, 55, 100]

# Con un ciclo
aprobadas = []
for nota in notas:
    if nota &gt;= 70:
        aprobadas.append(nota)
print(aprobadas)

# Con una lista por comprensión (mismo resultado)
aprobadas = [nota for nota in notas if nota &gt;= 70]
print(aprobadas)

curvas = [nota + 5 for nota in notas]
print(curvas)</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">[80, 90, 100]
[80, 90, 100]
[85, 70, 95, 60, 105]</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Úsela solo cuando la expresión sea sencilla. Si la lógica tiene varias condiciones o pasos, un ciclo <code>for</code> normal se lee mejor.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-tuplas',
                    label: 'Tuplas',
                    steps: [
                        {
                            title: '¿Qué es una tupla?',
                            content: `<p>Una <strong>tupla</strong> es una colección ordenada de elementos, como una lista, pero <strong>inmutable</strong>: después de crearla no se pueden agregar, quitar ni cambiar sus elementos. Se escribe con paréntesis.</p>
<pre class="codigo">punto = (10, 25)
fecha = (23, "noviembre", 2026)
solo_uno = (5,)            # una tupla de un elemento lleva coma

print(fecha[1])            # acceso por índice, igual que en las listas
print(len(fecha))
print(2026 in fecha)

for dato in fecha:
    print(dato)</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">noviembre
3
True
23
noviembre
2026</pre>
<p>Si se intenta modificar una tupla, Python muestra un error:</p>
<pre class="codigo">fecha = (23, "noviembre", 2026)
fecha[0] = 24   # TypeError: 'tuple' object does not support item assignment</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Las tuplas sirven para datos que no deben cambiar: coordenadas, fechas, colores RGB, opciones fijas de un menú o los datos de configuración de un programa.</p>
                            `,
                            nextButton: 'Siguiente: Desempaquetar y retornar varios valores'
                        },
                        {
                            title: 'Desempaquetar y retornar varios valores',
                            content: `<p><strong>Desempaquetar</strong> es asignar cada elemento de una tupla a una variable, en una sola línea. Una función puede devolver varios valores separados por comas: Python los devuelve como una tupla.</p>
<pre class="codigo">def calcular_estadisticas(notas):
    menor = min(notas)
    mayor = max(notas)
    promedio = sum(notas) / len(notas)
    return menor, mayor, promedio      # devuelve una tupla


resultado = calcular_estadisticas([80, 65, 90])
print(resultado)

menor, mayor, promedio = calcular_estadisticas([80, 65, 90])   # desempaquetar
print(f"Menor: {menor}  Mayor: {mayor}  Promedio: {promedio:.1f}")</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">(65, 90, 78.33333333333333)
Menor: 65  Mayor: 90  Promedio: 78.3</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
La cantidad de variables a la izquierda debe ser igual a la cantidad de elementos de la tupla; si no, se produce <code>ValueError</code>.</p>
                            `,
                            nextButton: 'Siguiente: Listas de tuplas'
                        },
                        {
                            title: 'Listas de tuplas',
                            content: `<p>Una lista de tuplas permite guardar registros: cada tupla es un registro con varios datos. Para que el código sea legible se usan <strong>constantes de posición</strong> en lugar de números sueltos.</p>
<pre class="codigo">NOMBRE = 0
NOTA = 1

estudiantes = [("Ana", 85), ("Luis", 72), ("Sofía", 94)]


def obtener_nota(estudiante):
    return estudiante[NOTA]


def main():
    for estudiante in estudiantes:
        print(f"{estudiante[NOMBRE]:&lt;8}{estudiante[NOTA]}")

    ordenados = sorted(estudiantes, key=obtener_nota, reverse=True)
    print("Mejor nota:", ordenados[0][NOMBRE])


main()</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Ana     85
Luis    72
Sofía   94
Mejor nota: Sofía</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
La lista sí se puede modificar (agregar o quitar tuplas); lo que no se modifica es cada tupla. Para cambiar la nota de un registro se reemplaza la tupla completa: <code>estudiantes[1] = ("Luis", 80)</code>.</p>
                            `,
                            nextButton: 'Siguiente: ¿Lista o tupla?'
                        },
                        {
                            title: '¿Lista o tupla?',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Característica</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Lista</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Tupla</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sintaxis</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>[1, 2, 3]</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>(1, 2, 3)</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Se puede modificar</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí (mutable)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">No (inmutable)</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Métodos</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>append, insert, remove, pop, sort…</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Solo <code>count</code> e <code>index</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Uso típico</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Colección de datos que cambia: notas de un curso, inventario.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Registro con datos fijos: fecha, coordenada, configuración.</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Índices, rebanadas, <code>len</code>, <code>in</code>, <code>for</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
</tr>
</tbody></table></div>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Se pueden convertir: <code>list(tupla)</code> crea una lista y <code>tuple(lista)</code> crea una tupla.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-diccionarios',
                    label: 'Diccionarios',
                    steps: [
                        {
                            title: '¿Qué es un diccionario?',
                            content: `<p>Un <strong>diccionario</strong> guarda pares <strong>clave: valor</strong>. En lugar de acceder a los datos por posición (como en una lista), se accede por una clave con significado, por ejemplo el carné de un estudiante o el nombre de un producto. Se escribe con llaves.</p>
<pre class="codigo">estudiante = {
    "carne": "2026-0147",
    "nombre": "Ana Mora",
    "nota": 85
}

print(estudiante["nombre"])     # acceso por clave
print(len(estudiante))          # cantidad de pares clave: valor
print("nota" in estudiante)     # in busca entre las claves</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Ana Mora
3
True</pre>
<p><strong>Reglas</strong></p>
<ul>
<li>Las claves deben ser únicas: si se repite una clave, se conserva el último valor.</li>
<li>Las claves suelen ser cadenas o números; los valores pueden ser de cualquier tipo, incluso listas u otros diccionarios.</li>
<li>Si se pide una clave que no existe, <code>estudiante["edad"]</code>, se produce <code>KeyError</code>.</li>
</ul>
                            `,
                            nextButton: 'Siguiente: Agregar, modificar y eliminar'
                        },
                        {
                            title: 'Agregar, modificar y eliminar',
                            content: `<pre class="codigo">precios = {"cuaderno": 1250, "lápiz": 300}

precios["borrador"] = 200          # agregar: la clave no existía
precios["lápiz"] = 350             # modificar: la clave ya existía
del precios["cuaderno"]            # eliminar una clave
print(precios)

print(precios.get("regla"))        # get devuelve None si no existe
print(precios.get("regla", 0))     # o el valor por defecto que se indique

producto = "lápiz"
if producto in precios:
    print(f"El {producto} cuesta ₡{precios[producto]}")</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">{'lápiz': 350, 'borrador': 200}
None
0
El lápiz cuesta ₡350</pre>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Operación</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Sintaxis</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Leer (error si no existe)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>d[clave]</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Leer con valor por defecto</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>d.get(clave, defecto)</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Agregar o modificar</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>d[clave] = valor</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Eliminar</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>del d[clave]</code> o <code>d.pop(clave)</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Verificar si existe una clave</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>clave in d</code></td>
</tr>
</tbody></table></div>
                            `,
                            nextButton: 'Siguiente: Recorrer un diccionario'
                        },
                        {
                            title: 'Recorrer un diccionario',
                            content: `<p>Un ciclo <code>for</code> sobre un diccionario recorre sus <strong>claves</strong>. Los métodos <code>keys()</code>, <code>values()</code> e <code>items()</code> permiten recorrer las claves, los valores o los pares.</p>
<pre class="codigo">inventario = {"cuaderno": 40, "lápiz": 120, "borrador": 15}

for producto in inventario:                 # recorre las claves
    print(producto)

print("Total de unidades:", sum(inventario.values()))

for producto, cantidad in inventario.items():   # clave y valor
    if cantidad &lt; 20:
        print(f"Pedir más {producto}: quedan {cantidad}")</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">cuaderno
lápiz
borrador
Total de unidades: 175
Pedir más borrador: quedan 15</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
<code>items()</code> devuelve tuplas <code>(clave, valor)</code>; por eso se pueden desempaquetar en dos variables dentro del <code>for</code>.</p>
                            `,
                            nextButton: 'Siguiente: Ejemplo: contar frecuencias'
                        },
                        {
                            title: 'Ejemplo: contar frecuencias',
                            content: `<p>Un uso muy común de los diccionarios es contar cuántas veces aparece cada dato. La clave es el dato y el valor es el contador.</p>
<pre class="codigo">def contar_votos(votos):
    conteo = {}
    for candidato in votos:
        if candidato in conteo:
            conteo[candidato] = conteo[candidato] + 1
        else:
            conteo[candidato] = 1
    return conteo


def main():
    votos = ["Ana", "Luis", "Ana", "Sofía", "Ana", "Luis"]
    conteo = contar_votos(votos)
    for candidato, cantidad in conteo.items():
        print(f"{candidato}: {cantidad}")


main()</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Ana: 3
Luis: 2
Sofía: 1</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
La línea del <code>if</code>/<code>else</code> se puede abreviar con <code>conteo[candidato] = conteo.get(candidato, 0) + 1</code>.</p>
                            `,
                            nextButton: 'Siguiente: Listas de diccionarios'
                        },
                        {
                            title: 'Listas de diccionarios',
                            content: `<p>Para guardar varios registros se usa una lista en la que cada elemento es un diccionario. Cada registro se lee por el nombre de sus campos, sin necesidad de constantes de posición.</p>
<pre class="codigo">estudiantes = [
    {"nombre": "Ana", "nota": 85},
    {"nombre": "Luis", "nota": 62},
    {"nombre": "Sofía", "nota": 94},
]


def buscar_estudiante(lista, nombre):
    for estudiante in lista:
        if estudiante["nombre"] == nombre:
            return estudiante
    return None


def main():
    total = 0
    for estudiante in estudiantes:
        total = total + estudiante["nota"]
    print(f"Promedio del grupo: {total / len(estudiantes):.1f}")

    encontrado = buscar_estudiante(estudiantes, "Luis")
    if encontrado is not None:
        print(f"{encontrado['nombre']} tiene {encontrado['nota']}")


main()</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Promedio del grupo: 80.3
Luis tiene 62</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Dentro de una f-string con comillas dobles, las claves del diccionario se escriben con comillas simples: <code>f"{e['nombre']}"</code>.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-conjuntos',
                    label: 'Conjuntos y comparación de colecciones',
                    steps: [
                        {
                            title: 'Conjuntos',
                            content: `<p>Un <strong>conjunto</strong> (<code>set</code>) es una colección <strong>sin orden y sin elementos repetidos</strong>. Es útil para eliminar duplicados y para comparar grupos de datos. Se escribe con llaves o con <code>set()</code>.</p>
<pre class="codigo">correos = ["ana@mail.com", "luis@mail.com", "ana@mail.com"]
unicos = set(correos)               # elimina los repetidos
print(len(unicos))

curso_a = {"Ana", "Luis", "Sofía"}
curso_b = {"Luis", "Marco"}

print(sorted(curso_a | curso_b))    # unión: están en alguno
print(sorted(curso_a & curso_b))    # intersección: están en ambos
print(sorted(curso_a - curso_b))    # diferencia: solo en curso_a

curso_b.add("Ana")                  # agregar
print("Ana" in curso_b)</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">2
['Ana', 'Luis', 'Marco', 'Sofía']
['Luis']
['Ana', 'Sofía']
True</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Un conjunto vacío se crea con <code>set()</code>, porque <code>{}</code> crea un diccionario vacío. Como no tiene orden, un conjunto no admite índices.</p>
                            `,
                            nextButton: 'Siguiente: ¿Qué colección usar?'
                        },
                        {
                            title: '¿Qué colección usar?',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Colección</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Sintaxis</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ordenada</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Mutable</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Repetidos</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Se accede por</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Úsela para…</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Lista</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>[1, 2]</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Posición</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Datos del mismo tipo que cambian.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Tupla</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>(1, 2)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">No</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Posición</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Registros fijos o retornar varios valores.</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Diccionario</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{"a": 1}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí (orden de inserción)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Claves únicas</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Clave</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Buscar datos por un identificador.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Conjunto</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>{1, 2}</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">No</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sí</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">No</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Solo <code>in</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Eliminar duplicados y comparar grupos.</td>
</tr>
</tbody></table></div>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Las colecciones se pueden combinar: una lista de tuplas, una lista de diccionarios, un diccionario cuyos valores son listas. Elija la estructura que haga el código más fácil de leer.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-modulos',
                    label: 'Módulos y bibliotecas',
                    steps: [
                        {
                            title: '¿Qué es un módulo?',
                            content: `<p>Un <strong>módulo</strong> es un archivo <code>.py</code> que contiene funciones, constantes o clases que se pueden reutilizar en otros programas. Python incluye una <strong>biblioteca estándar</strong> con muchos módulos listos para usar. Se cargan con <code>import</code> al inicio del programa.</p>
<pre class="codigo">import math

print(math.sqrt(81))          # raíz cuadrada
print(math.pi)
print(math.ceil(4.2))         # redondea hacia arriba
print(math.floor(4.8))        # redondea hacia abajo</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">9.0
3.141592653589793
5
4</pre>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Forma</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ejemplo</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Uso</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>import modulo</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>import math</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Se escribe <code>math.sqrt(9)</code>.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>from modulo import nombre</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>from math import sqrt</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Se escribe <code>sqrt(9)</code>.</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>import modulo as alias</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>import statistics as st</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Se escribe <code>st.mean(notas)</code>.</td>
</tr>
</tbody></table></div>
                            `,
                            nextButton: 'Siguiente: Módulos útiles de la biblioteca estándar'
                        },
                        {
                            title: 'Módulos útiles de la biblioteca estándar',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Módulo</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Para qué sirve</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ejemplo</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>math</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Funciones matemáticas.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>math.sqrt(x)</code>, <code>math.pi</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>random</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Números y elecciones al azar.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>random.randint(1, 6)</code>, <code>random.choice(lista)</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>statistics</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Promedio, mediana, moda.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>statistics.mean(notas)</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>datetime</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Fechas y horas.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>datetime.date.today()</code></td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>time</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Pausas y medición de tiempo.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>time.sleep(1)</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>os</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Archivos y directorios.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>os.listdir()</code></td>
</tr>
</tbody></table></div>
<pre class="codigo">import random
import statistics

dado = random.randint(1, 6)                 # entero entre 1 y 6, incluidos
color = random.choice(["rojo", "verde", "azul"])
print("Dado:", dado, "Color:", color)

notas = [80, 65, 90, 75]
print("Promedio:", statistics.mean(notas))
print("Mediana:", statistics.median(notas))</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Dado: 2 Color: azul
Promedio: 77.5
Mediana: 77.5</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
El dado y el color cambian en cada ejecución, así que su resultado puede ser distinto. Con <code>random.seed(1)</code> al inicio, los números «al azar» se repiten igual en cada ejecución. Es útil para hacer casos de prueba con resultados predecibles.</p>
                            `,
                            nextButton: 'Siguiente: Crear un módulo propio'
                        },
                        {
                            title: 'Crear un módulo propio',
                            content: `<p>Cualquier archivo <code>.py</code> puede ser un módulo. Por ejemplo, el archivo <code>utilidades.py</code> contiene solo funciones:</p>
<pre class="codigo"># Archivo: utilidades.py
def mostrar_linea(caracter, cantidad):
    print(caracter * cantidad)


def calcular_promedio(numeros):
    return sum(numeros) / len(numeros)</pre>
<p>Otro programa, guardado en <strong>la misma carpeta</strong>, lo importa por el nombre del archivo, sin <code>.py</code>:</p>
<pre class="codigo"># Archivo: programa.py
import utilidades


def main():
    utilidades.mostrar_linea("=", 20)
    print("Promedio:", utilidades.calcular_promedio([80, 90, 70]))
    utilidades.mostrar_linea("=", 20)


main()</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">====================
Promedio: 80.0
====================</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
No nombre sus archivos igual que un módulo de Python (<code>math.py</code>, <code>random.py</code>): Python importaría su archivo en lugar del módulo estándar.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-poo',
                    label: 'Programación orientada a objetos',
                    steps: [
                        {
                            title: '¿Qué es la programación orientada a objetos?',
                            content: `<p>La <strong>programación orientada a objetos (POO)</strong> organiza el programa en <strong>objetos</strong> que combinan datos y comportamiento. Hasta ahora los datos (variables, listas) y las funciones estaban separados; en la POO viajan juntos.</p>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Concepto</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Significado</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ejemplo</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Clase</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Molde o plantilla que define cómo serán los objetos.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">La clase <code>CuentaBancaria</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Objeto</strong> (instancia)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Elemento concreto creado a partir de una clase.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">La cuenta de Ana con ₡50 000</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Atributo</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Dato que guarda cada objeto.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>titular</code>, <code>saldo</code></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Método</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Función que pertenece a la clase y opera sobre el objeto.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>depositar()</code>, <code>retirar()</code></td>
</tr>
</tbody></table></div>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Ya ha usado objetos sin saberlo: en Python, las cadenas y las listas son objetos. <code>"hola".upper()</code> llama al método <code>upper</code> del objeto cadena.</p>
                            `,
                            nextButton: 'Siguiente: Definir una clase y crear objetos'
                        },
                        {
                            title: 'Definir una clase y crear objetos',
                            content: `<p>Una clase se define con <code>class</code> y un nombre en <em>PascalCase</em>. El método especial <code>__init__</code> (constructor) se ejecuta al crear cada objeto y asigna sus atributos. El primer parámetro, <code>self</code>, representa al objeto que se está creando.</p>
<pre class="codigo">class Estudiante:
    def __init__(self, nombre, carne):
        self.nombre = nombre        # atributos del objeto
        self.carne = carne
        self.notas = []


ana = Estudiante("Ana Mora", "2026-0147")      # crear un objeto
luis = Estudiante("Luis Vega", "2026-0233")    # otro objeto de la misma clase

print(ana.nombre)
print(luis.carne)
print(ana.notas)</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Ana Mora
2026-0233
[]</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Al crear el objeto no se envía <code>self</code>: Python lo pasa automáticamente. <code>Estudiante("Ana Mora", "2026-0147")</code> llena <code>nombre</code> y <code>carne</code>.</p>
                            `,
                            nextButton: 'Siguiente: Métodos'
                        },
                        {
                            title: 'Métodos',
                            content: `<p>Los métodos se definen dentro de la clase y siempre reciben <code>self</code> como primer parámetro, para acceder a los atributos del objeto. Se llaman con <code>objeto.metodo()</code>.</p>
<pre class="codigo">class Estudiante:
    def __init__(self, nombre, carne):
        self.nombre = nombre
        self.carne = carne
        self.notas = []

    def agregar_nota(self, nota):
        self.notas.append(nota)

    def calcular_promedio(self):
        if len(self.notas) == 0:
            return 0
        return sum(self.notas) / len(self.notas)

    def __str__(self):
        return f"{self.nombre} ({self.carne}) - promedio {self.calcular_promedio():.1f}"


ana = Estudiante("Ana Mora", "2026-0147")
ana.agregar_nota(80)
ana.agregar_nota(95)
print(ana.calcular_promedio())
print(ana)              # usa el método __str__</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">87.5
Ana Mora (2026-0147) - promedio 87.5</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
El método especial <code>__str__</code> define el texto que se muestra al imprimir el objeto con <code>print()</code>. Sin él, Python muestra algo como <code>&lt;__main__.Estudiante object at 0x...&gt;</code>.</p>
                            `,
                            nextButton: 'Siguiente: Listas de objetos'
                        },
                        {
                            title: 'Listas de objetos',
                            content: `<p>Los objetos se pueden guardar en listas y recorrer como cualquier otro dato.</p>
<pre class="codigo">class Producto:
    def __init__(self, nombre, precio, cantidad):
        self.nombre = nombre
        self.precio = precio
        self.cantidad = cantidad

    def calcular_valor(self):
        return self.precio * self.cantidad


def main():
    inventario = [
        Producto("Cuaderno", 1250, 40),
        Producto("Lápiz", 300, 120),
        Producto("Mochila", 15000, 5),
    ]
    total = 0
    for producto in inventario:
        print(f"{producto.nombre:&lt;10}₡{producto.calcular_valor():&gt;8,}")
        total = total + producto.calcular_valor()
    print(f"{'Total':&lt;10}₡{total:&gt;8,}")


main()</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Cuaderno  ₡  50,000
Lápiz     ₡  36,000
Mochila   ₡  75,000
Total     ₡ 161,000</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Compare con una lista de diccionarios: el objeto, además de los datos, trae sus propios métodos (<code>calcular_valor</code>), así la regla de cálculo queda en un solo lugar.</p>
                            `,
                            nextButton: 'Siguiente: Encapsulamiento'
                        },
                        {
                            title: 'Encapsulamiento',
                            content: `<p>El <strong>encapsulamiento</strong> protege los datos de un objeto: en lugar de modificar los atributos directamente, se usan métodos que validan los cambios. En Python, un atributo que empieza con guion bajo (<code>_saldo</code>) indica, por convención, que es de uso interno de la clase.</p>
<pre class="codigo">class CuentaBancaria:
    def __init__(self, titular, saldo_inicial):
        self.titular = titular
        self._saldo = saldo_inicial

    def depositar(self, monto):
        if monto &gt; 0:
            self._saldo = self._saldo + monto

    def retirar(self, monto):
        if monto &gt; self._saldo:
            print("Fondos insuficientes")
            return False
        self._saldo = self._saldo - monto
        return True

    def obtener_saldo(self):
        return self._saldo


cuenta = CuentaBancaria("Ana", 50000)
cuenta.depositar(10000)
cuenta.retirar(80000)
print(cuenta.obtener_saldo())</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Fondos insuficientes
60000</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Gracias a <code>retirar()</code>, el saldo nunca queda negativo. Si el resto del programa escribiera <code>cuenta._saldo = -500</code>, esa regla se rompería.</p>
                            `,
                            nextButton: 'Siguiente: Herencia'
                        },
                        {
                            title: 'Herencia',
                            content: `<p>La <strong>herencia</strong> permite crear una clase nueva (hija) a partir de otra (padre). La clase hija recibe los atributos y métodos de la padre y puede agregar o cambiar los suyos. Se indica la clase padre entre paréntesis y se llama a su constructor con <code>super().__init__()</code>.</p>
<pre class="codigo">class Persona:
    def __init__(self, nombre):
        self.nombre = nombre

    def presentarse(self):
        return f"Hola, soy {self.nombre}"


class Docente(Persona):
    def __init__(self, nombre, curso):
        super().__init__(nombre)        # usa el constructor de Persona
        self.curso = curso

    def presentarse(self):              # redefine el método de Persona
        return f"Hola, soy {self.nombre} y enseño {self.curso}"


personas = [Persona("Ana"), Docente("Marco", "SOFT-01")]
for persona in personas:
    print(persona.presentarse())</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">Hola, soy Ana
Hola, soy Marco y enseño SOFT-01</pre>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
El mismo llamado <code>persona.presentarse()</code> se comporta distinto según el tipo de objeto. A esto se le llama <strong>polimorfismo</strong>.</p>
                            `,
                            nextButton: 'Siguiente: Los cuatro pilares de la POO'
                        },
                        {
                            title: 'Los cuatro pilares de la POO',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Pilar</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Idea</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">En los ejemplos</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Abstracción</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Representar solo las características importantes de algo real.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Un <code>Estudiante</code> tiene nombre, carné y notas; no se modela su estatura.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Encapsulamiento</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Proteger los datos y modificarlos solo por medio de métodos.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>CuentaBancaria.retirar()</code> valida el saldo.</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Herencia</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Reutilizar una clase para crear otra más específica.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>Docente</code> hereda de <code>Persona</code>.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><strong>Polimorfismo</strong></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Un mismo método se comporta distinto según el objeto.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>presentarse()</code> en <code>Persona</code> y en <code>Docente</code>.</td>
</tr>
</tbody></table></div>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
La POO se estudia a profundidad en cursos posteriores de programación. Aquí basta con entender qué es una clase, cómo se crea un objeto y cómo se usan sus atributos y métodos.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 'm007-recursion',
                    label: 'Recursión',
                    steps: [
                        {
                            title: '¿Qué es la recursión?',
                            content: `<p>Una función es <strong>recursiva</strong> cuando se llama a sí misma para resolver una versión más pequeña del mismo problema. Toda función recursiva necesita dos partes:</p>
<ul>
<li><strong>Caso base</strong>: la situación más simple, que se resuelve sin volver a llamar a la función. Detiene la recursión.</li>
<li><strong>Caso recursivo</strong>: la función se llama a sí misma con un problema más pequeño, que se acerca al caso base.</li>
</ul>
<p>Ejemplo: el factorial de n (n!) es n × (n − 1) × … × 1. Se puede definir así: 0! = 1 (caso base) y n! = n × (n − 1)! (caso recursivo).</p>
<pre class="codigo">def calcular_factorial(n):
    if n == 0:                                   # caso base
        return 1
    return n * calcular_factorial(n - 1)         # caso recursivo


print(calcular_factorial(4))
print(calcular_factorial(0))</pre>
<p><strong>Resultado en la terminal:</strong></p>
<pre class="codigo">24
1</pre>
                            `,
                            nextButton: 'Siguiente: Seguimiento de una función recursiva'
                        },
                        {
                            title: 'Seguimiento de una función recursiva',
                            content: `<p>Cada llamada queda en espera hasta que la siguiente devuelve su resultado. Al llegar al caso base, los resultados regresan en orden inverso.</p>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Llamada</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Calcula</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Devuelve</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>calcular_factorial(4)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">4 × calcular_factorial(3)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">4 × 6 = <strong>24</strong></td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>calcular_factorial(3)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">3 × calcular_factorial(2)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">3 × 2 = 6</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>calcular_factorial(2)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">2 × calcular_factorial(1)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">2 × 1 = 2</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>calcular_factorial(1)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">1 × calcular_factorial(0)</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">1 × 1 = 1</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;"><code>calcular_factorial(0)</code></td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Caso base</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">1</td>
</tr>
</tbody></table></div>
<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12); margin:14px 0;">
<table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
<thead><tr>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;"></th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Recursión</th>
<th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Ciclo (iteración)</th>
</tr></thead><tbody>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Idea</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">La función se llama a sí misma.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Se repite un bloque con <code>while</code> o <code>for</code>.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Se detiene con</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">El caso base.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">La condición del ciclo.</td>
</tr>
<tr>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Ventaja</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Código corto para problemas que se dividen en partes iguales (árboles, carpetas dentro de carpetas).</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Más eficiente en memoria y más fácil de seguir en problemas sencillos.</td>
</tr>
<tr style="background:#f3f9ff;">
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Riesgo</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sin caso base, <code>RecursionError</code>.</td>
<td style="padding:12px; border-bottom:1px solid #dceeff; vertical-align:top;">Sin actualización, ciclo infinito.</td>
</tr>
</tbody></table></div>
<p class="nota">
<i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
Si falta el caso base o la llamada no se acerca a él, Python detiene el programa con <code>RecursionError: maximum recursion depth exceeded</code>. Todo problema recursivo también se puede resolver con un ciclo.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                }
            ]
        }
const data = {
    // Pantalla de bienvenida
    welcome: {
        title: 'SINT-665 <br> Ciencia de Datos con Python',
        image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/logo.png',
        description: 'La ciencia de datos combina estadística, programación y conocimiento del negocio para convertir datos en decisiones. En el curso se aprende a recopilar, limpiar y explorar datos con Python, a consultarlos en bases de datos SQL, a construir modelos predictivos básicos y a comunicar los hallazgos con reportes visuales. Cada tema tiene un cuaderno de Google Colab con ejemplos y ejercicios.',
        instruction: 'Seleccione cada pestaña para acceder a la información'
    },
    // Temas, subtemas y pasos
    temas: [
        // =====================================================================
        // TEMA 1. CIENCIA DE DATOS Y PYTHON
        // =====================================================================
        {
            id: 'tema_001',
            label: 'Ciencia de datos y Python',
            subtemas: [
                {
                    id: 't1-ciencia',
                    label: 'Ciencia de datos y flujo de trabajo',
                    steps: [
                        {
                            title: '¿Qué es la ciencia de datos?',
                            content: `<p>La <strong>ciencia de datos</strong> es un campo que combina la estadística, la programación y el conocimiento del área que se estudia para obtener información útil a partir de los datos. Su propósito es apoyar decisiones con evidencia.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Componente</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué aporta</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Ejemplo en una empresa de mensajería</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Estadística</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Resumir los datos, medir relaciones y saber qué tan confiable es un resultado.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Comparar el tiempo de entrega entre centros de distribución.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Programación</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Obtener, limpiar y procesar los datos de forma repetible.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Un cuaderno que lee los envíos de todo un año y corrige sus errores.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Conocimiento del área</td>
                                <td style="padding:13px 12px;">Hacer las preguntas correctas e interpretar los resultados.</td>
                                <td style="padding:13px 12px;">Saber que en diciembre aumenta la demanda.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Algunas áreas cercanas se confunden con la ciencia de datos:</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Área</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Pregunta principal</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Análisis de datos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Qué pasó y por qué?</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Aprendizaje automático (Machine Learning)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Qué patrón permite predecir o agrupar casos nuevos?</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ingeniería de datos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cómo se recolectan, almacenan y mueven los datos?</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Ciencia de datos</td>
                                <td style="padding:13px 12px;">¿Qué decisión se puede apoyar con los datos? Usa las tres anteriores.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Flujo de trabajo típico'
                        },
                        {
                            title: 'Flujo de trabajo típico',
                            content: `<p>Un proyecto de ciencia de datos sigue, en general, seis etapas. No es un camino recto: lo que se descubre al explorar obliga muchas veces a volver a limpiar o a pedir otros datos.</p>
                            <svg viewBox="0 0 1070 90" aria-hidden="true" focusable="false" style="--ancho:1070px; display:block; width:100%; max-width:calc(var(--ancho) * var(--escala, 1)); height:auto; margin-top:16px; font-family:Poppins, Arial, sans-serif;">
                            <defs><marker id="fl107090" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c81f66"/></marker></defs>
                            <rect x="0" y="5" width="150" height="80" rx="12" fill="#164a98"/><text x="75.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Pregunta</text><text x="75.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">qué decidir</text><rect x="184" y="5" width="150" height="80" rx="12" fill="#1f6fa3"/><text x="259.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Recopilación</text><text x="259.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">CSV, SQL, API</text><path d="M153 45L180 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="368" y="5" width="150" height="80" rx="12" fill="#00734a"/><text x="443.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Limpieza</text><text x="443.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">errores, faltantes</text><path d="M337 45L364 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="552" y="5" width="150" height="80" rx="12" fill="#712c86"/><text x="627.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Exploración</text><text x="627.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">resumir, graficar</text><path d="M521 45L548 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="736" y="5" width="150" height="80" rx="12" fill="#164a98"/><text x="811.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Modelado</text><text x="811.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">predecir, agrupar</text><path d="M705 45L732 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="920" y="5" width="150" height="80" rx="12" fill="#1f6fa3"/><text x="995.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Comunicación</text><text x="995.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">reporte, decisión</text><path d="M889 45L916 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/>
                            </svg>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Etapa</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué se hace</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Dónde se estudia en el curso</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">1. Pregunta</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Definir qué decisión se quiere apoyar y con qué medida se responde.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Tema 1</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">2. Recopilación</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Obtener los datos de archivos o de bases de datos.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Temas 2 y 3</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">3. Limpieza</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Corregir formatos, duplicados, faltantes y valores imposibles.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Temas 2 y 3</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">4. Exploración</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Resumir, comparar grupos y buscar relaciones.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Temas 2, 4 y 5</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">5. Modelado</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Entrenar y evaluar un modelo, si la pregunta lo requiere.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Tema 4</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">6. Comunicación</td>
                                <td style="padding:13px 12px;">Presentar los hallazgos con gráficos y una recomendación.</td>
                                <td style="padding:13px 12px;">Tema 5</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            No todo proyecto necesita un modelo. Si un promedio por grupo responde la pregunta, el análisis está completo.</p>
                            `,
                            nextButton: 'Siguiente: De una pregunta general a una pregunta medible'
                        },
                        {
                            title: 'De una pregunta general a una pregunta medible',
                            content: `<p>Una pregunta general no se puede responder con datos hasta que se indica <strong>qué se mide</strong>, <strong>en qué grupo</strong> y <strong>en qué periodo</strong>.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Pregunta general</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Pregunta medible</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Datos que se necesitan</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Estamos entregando bien?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Qué porcentaje de los envíos exprés de 2025 se entregó en 18 horas o menos en cada centro?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Servicio, centro, fecha y horas de entrega</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Los clientes están contentos?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cuál es la satisfacción promedio según la cantidad de intentos de entrega?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Satisfacción e intentos</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">¿Hace falta más personal?</td>
                                <td style="padding:13px 12px;">¿Cuántos envíos por mensajero atiende cada centro al mes?</td>
                                <td style="padding:13px 12px;">Envíos por centro y mes, cantidad de mensajeros</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Antes de escribir código, anote la pregunta, la medida con que se responde y la decisión que depende de la respuesta.</p>
                            `,
                            nextButton: 'Siguiente: Ética y protección de los datos personales'
                        },
                        {
                            title: 'Ética y protección de los datos personales',
                            content: `<p>Los datos casi siempre describen a personas. En Costa Rica, la <strong>Ley 8968</strong> protege a las personas frente al tratamiento de sus datos personales, y la Prodhab es la agencia encargada de hacerla cumplir.</p>
                            <ul>
                                <li>Use solo los datos que la pregunta necesita y que tiene autorización para usar.</li>
                                <li>Elimine o reemplace nombres, cédulas, teléfonos y correos antes de analizar o compartir los datos.</li>
                                <li>No suba datos personales a repositorios públicos ni a herramientas de inteligencia artificial.</li>
                                <li>Revise si los datos representan a todos los grupos: un modelo entrenado con datos sesgados repite ese sesgo.</li>
                                <li>Indique las limitaciones del análisis junto con los resultados.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Los datos de mensajería, agua, clínica y alquileres de este curso son <strong>simulados</strong>. Los de Titanic, Iris y pingüinos son datos reales publicados para enseñanza.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/eticaDatos.png',
                            imageAlt: '',
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't1-entorno',
                    label: 'Configuración del entorno: Jupyter, Colab y librerías esenciales',
                    steps: [
                        {
                            title: 'Jupyter: cuadernos interactivos',
                            content: `<p><strong>Jupyter</strong> es un proyecto de acceso libre y gratuito que creó el <strong>cuaderno</strong> (notebook): un documento con extensión <code>.ipynb</code> que reúne texto, código, resultados y gráficos. Es el formato más usado en ciencia de datos porque el análisis y su explicación quedan juntos.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Parte del cuaderno</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Para qué sirve</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Celda de código</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Contiene código de Python. Al ejecutarla, el resultado aparece debajo.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Celda de texto</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Contiene títulos, explicaciones y conclusiones, escritos con Markdown.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Entorno de ejecución (kernel)</td>
                                <td style="padding:13px 12px;">Es el Python que ejecuta las celdas y recuerda las variables creadas.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Un cuaderno se puede abrir con distintas herramientas:</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Herramienta</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Dónde se ejecuta</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Características</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Google Colab</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">En servidores de Google, desde el navegador</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">No hay que instalar nada. Se guarda en Google Drive y se comparte con un enlace. <strong>Es la herramienta del curso.</strong></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Jupyter Notebook o JupyterLab</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">En la computadora, desde el navegador</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Funciona sin internet, pero hay que instalar Python y las librerías.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Visual Studio Code</td>
                                <td style="padding:13px 12px;">En la computadora</td>
                                <td style="padding:13px 12px;">Abre los mismos cuadernos con la extensión Jupyter.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Primeros pasos en Google Colab'
                        },
                        {
                            title: 'Primeros pasos en Google Colab',
                            content: `<ol>
                                <li>Entrar a <a href="https://colab.research.google.com" target="_blank" rel="noopener">colab.research.google.com</a> con su cuenta de Google.</li>
                                <li>Crear un cuaderno desde el menú <em>Archivo</em> y cambiarle el nombre en la parte superior.</li>
                                <li>Escribir este código en la primera celda y presionar <strong>Shift + Enter</strong>:</li>
                            </ol>
                            <pre class="codigo">
nombre = "Ciencia de datos"
print("Hola,", nombre)
</pre>
                            <p>La primera ejecución tarda unos segundos, mientras Colab se conecta a un servidor.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Acción</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cómo</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ejecutar la celda y pasar a la siguiente</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Shift + Enter</strong></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ejecutar la celda sin avanzar</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Ctrl + Enter</strong></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Agregar una celda</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Botones <em>+ Código</em> y <em>+ Texto</em></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Comentar o descomentar líneas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Ctrl + /</strong></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ver los archivos de la sesión</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ícono de carpeta, en el panel izquierdo</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Ejecutar todo el cuaderno</td>
                                <td style="padding:13px 12px;">Menú <em>Entorno de ejecución → Ejecutar todo</em></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>En una celda de texto se da formato con símbolos: <code># Título</code>, <code>## Subtítulo</code>, <code>**negrita**</code> y <code>- elemento de lista</code>.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            En un cuaderno, la última línea de una celda se muestra aunque no tenga <code>print()</code>. En el curso se usa <code>print()</code> para que el mismo código funcione también en un archivo <code>.py</code>.</p>
                            `,
                            nextButton: 'Siguiente: Librerías esenciales'
                        },
                        {
                            title: 'Librerías esenciales',
                            content: `<p>Una <strong>librería</strong> es un conjunto de herramientas ya programadas. Colab trae instaladas todas las del curso: solo hay que importarlas. Por convención, algunas se importan con un nombre corto.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Librería</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Para qué se usa</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cómo se importa</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Tema</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">NumPy</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cálculo numérico con arreglos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>import numpy as np</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">1</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Pandas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Leer, limpiar y resumir tablas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>import pandas as pd</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">2</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">sqlite3 y SQLAlchemy</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Consultar bases de datos SQL</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>import sqlite3</code>, <code>import sqlalchemy</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">3</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">scikit-learn</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Modelos de Machine Learning</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>from sklearn... import ...</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">4</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">SciPy</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Pruebas estadísticas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>from scipy import stats</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">4</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Matplotlib</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Gráficos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>import matplotlib.pyplot as plt</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">5</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Seaborn</td>
                                <td style="padding:13px 12px;">Gráficos estadísticos</td>
                                <td style="padding:13px 12px;"><code>import seaborn as sns</code></td>
                                <td style="padding:13px 12px;">5</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Este código muestra las versiones instaladas:</p>
                            <pre class="codigo">
import sys

import matplotlib
import numpy
import pandas
import seaborn
import sklearn
import sqlalchemy

print("Python", sys.version.split()[0])
for libreria in [numpy, pandas, sqlalchemy, sklearn, matplotlib, seaborn]:
    print(libreria.__name__, libreria.__version__)
</pre>
                            <p>Si alguna vez necesita una librería que Colab no incluye, se instala desde una celda:</p>
                            <pre class="codigo">
%pip install nombre-de-la-libreria
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Google actualiza las versiones de Colab cada cierto tiempo. Por eso un resultado puede verse un poco distinto al ejemplo de este material: por ejemplo, una columna de texto aparece como <code>object</code> en Pandas 2 y como <code>str</code> en Pandas 3.</p>
                            `,
                            nextButton: 'Siguiente: Buenas prácticas y problemas frecuentes'
                        },
                        {
                            title: 'Buenas prácticas y problemas frecuentes',
                            content: `<ul>
                                <li>Ejecute las celdas <strong>en orden</strong>, de arriba hacia abajo. El número entre corchetes indica en qué orden se ejecutaron.</li>
                                <li>Deje los <code>import</code> al inicio y use una celda para cada idea.</li>
                                <li>Antes de cada bloque, explique en una celda de texto qué pregunta responde; después, qué significa el resultado.</li>
                                <li>Antes de entregar, reinicie la sesión y ejecute todo desde el menú <em>Entorno de ejecución</em>. Si algo falla, el cuaderno dependía de una variable vieja.</li>
                            </ul>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Mensaje o problema</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Causa</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Solución</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>NameError: name 'pd' is not defined</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">La sesión se reinició o no se ejecutó la celda de los <code>import</code>.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ejecutar las celdas anteriores.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>FileNotFoundError: datos/envios.csv</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">La sesión es nueva y no tiene los datos.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ejecutar la celda que carga los datos.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Un resultado no coincide con el código</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Las celdas se ejecutaron en desorden.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Reiniciar la sesión y ejecutar todo.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Un archivo creado ya no aparece</td>
                                <td style="padding:13px 12px;">La sesión se cerró.</td>
                                <td style="padding:13px 12px;">Descargarlo al terminar, como se explica abajo.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Para conservar los gráficos y reportes que se guardan en la carpeta <code>salidas</code>, descárguelos en un solo archivo:</p>
                            <pre class="codigo">
import shutil
from google.colab import files

shutil.make_archive("salidas", "zip", "salidas")
files.download("salidas.zip")
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            No suba a Colab datos personales ni información confidencial de una empresa sin autorización.</p>
                            `,
                            nextButton: 'Siguiente: Adicional: Jupyter en la computadora'
                        },
                        {
                            title: 'Adicional: Jupyter en la computadora',
                            content: `<p>Los cuadernos del curso también funcionan en la computadora, con <strong>Python 3.10</strong> y <strong>Visual Studio Code (VSC)</strong>. Es opcional y sirve para trabajar sin internet.</p>
                            <ol>
                                <li>Instalar <a href="https://www.python.org/downloads/release/python-31011/" target="_blank" rel="noopener">Python 3.10.11</a>. En Windows, marcar <strong>Add python.exe to PATH</strong>.</li>
                                <li>Instalar <a href="https://code.visualstudio.com" target="_blank" rel="noopener">Visual Studio Code</a> y sus extensiones <strong>Python</strong> y <strong>Jupyter</strong>, de Microsoft.</li>
                                <li>Crear una carpeta, abrirla en VSC y guardar ahí el cuaderno. En Colab se descarga desde <em>Archivo → Descargar → Descargar .ipynb</em>.</li>
                                <li>En la terminal de VSC, crear un entorno virtual e instalar las librerías:</li>
                            </ol>
                            <pre class="codigo">
# Windows
py -3.10 -m venv .venv
.venv\\Scripts\\activate

# macOS y Linux
python3.10 -m venv .venv
source .venv/bin/activate

# En todos los sistemas
python -m pip install ipykernel numpy pandas openpyxl sqlalchemy scikit-learn matplotlib seaborn
</pre>
                            <ol start="5">
                                <li>Abrir el cuaderno, presionar <em>Seleccionar kernel</em> (Select Kernel) y elegir <code>.venv</code>.</li>
                            </ol>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Lo único que no funciona fuera de Colab es el código que empieza con <code>from google.colab</code>. En la computadora no hace falta: los archivos quedan guardados en la carpeta.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't1-estructuras',
                    label: 'Tipos de datos y estructuras de Python',
                    steps: [
                        {
                            title: 'Tipos de datos básicos',
                            content: `<p>Cada valor tiene un tipo que define qué operaciones acepta. Al leer datos, muchos números llegan como texto y hay que convertirlos.</p>
                            <pre class="codigo">
unidades = 12            # int: entero
peso = 2.75              # float: decimal
centro = "Heredia"       # str: texto
entregado = True         # bool: verdadero o falso
observacion = None       # None: no hay valor

for valor in [unidades, peso, centro, entregado, observacion]:
    print(type(valor).__name__, "-&gt;", valor)

# Convertir texto a número
texto = " 1 250,50 "
numero = float(texto.strip().replace(" ", "").replace(",", "."))
print(numero + 100)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
int -&gt; 12
float -&gt; 2.75
str -&gt; Heredia
bool -&gt; True
NoneType -&gt; None
1350.5
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Tipo de variable en estadística</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Ejemplo</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Tipo en Python</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cuantitativa continua</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Peso, distancia, costo</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>float</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cuantitativa discreta</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Intentos de entrega</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>int</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cualitativa nominal</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Centro, provincia</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>str</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Cualitativa ordinal</td>
                                <td style="padding:13px 12px;">Satisfacción: baja, media, alta</td>
                                <td style="padding:13px 12px;"><code>str</code> (con un orden definido en Pandas)</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Un código como <code>506</code> o un número de cédula se escribe con números, pero es una variable <strong>cualitativa</strong>: no tiene sentido calcular su promedio.</p>
                            `,
                            nextButton: 'Siguiente: Listas y comprensiones'
                        },
                        {
                            title: 'Listas y comprensiones',
                            content: `<p>Una <strong>lista</strong> guarda valores en orden y se puede modificar. Una <strong>comprensión de listas</strong> crea una lista nueva a partir de otra, en una sola línea.</p>
                            <pre class="codigo">
horas = [5.2, 18.0, 31.5, 7.8, 26.1]

print(horas[0], horas[-1])      # primero y último
print(horas[1:3])               # posiciones 1 y 2
horas.append(12.4)              # agregar al final
print(len(horas), max(horas), round(sum(horas) / len(horas), 2))

# Comprensión: transformar y filtrar
minutos = [h * 60 for h in horas]
tardios = [h for h in horas if h &gt; 24]
print(minutos)
print(tardios)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
5.2 26.1
[18.0, 31.5]
6 31.5 16.83
[312.0, 1080.0, 1890.0, 468.0, 1566.0, 744.0]
[31.5, 26.1]
</pre>
                            <p>Si los valores no deben cambiar se usa una <strong>tupla</strong>, <code>(9.93, -84.08)</code>. Para obtener los valores sin repetir se usa un <strong>conjunto</strong>, <code>set(lista)</code>.</p>
                            `,
                            nextButton: 'Siguiente: Diccionarios'
                        },
                        {
                            title: 'Diccionarios',
                            content: `<p>Un <strong>diccionario</strong> guarda pares de clave y valor. Es la forma natural de representar un registro: cada clave es una columna.</p>
                            <pre class="codigo">
envio = {"id": 101, "centro": "Cartago", "peso": 3.2}

print(envio["centro"])
print(envio.get("costo", "sin dato"))    # evita el error si falta la clave
envio["costo"] = 3850
for clave, valor in envio.items():
    print(clave, "=", valor)

# Contar cuántas veces aparece cada valor
centros = ["Cartago", "Heredia", "Cartago", "Limón", "Cartago"]
conteo = {}
for c in centros:
    conteo[c] = conteo.get(c, 0) + 1
print(conteo)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Cartago
sin dato
id = 101
centro = Cartago
peso = 3.2
costo = 3850
{'Cartago': 3, 'Heredia': 1, 'Limón': 1}
</pre>
                            `,
                            nextButton: 'Siguiente: De una lista de diccionarios a una tabla'
                        },
                        {
                            title: 'De una lista de diccionarios a una tabla',
                            content: `<p>Una lista de diccionarios equivale a una tabla: cada diccionario es una fila. Así llegan los datos de muchos servicios web y archivos JSON. Pandas la convierte directamente en un DataFrame.</p>
                            <pre class="codigo">
import pandas as pd

envios = [
    {"centro": "Cartago", "peso": 3.2, "costo": 3850},
    {"centro": "Heredia", "peso": 1.1, "costo": 2900},
    {"centro": "Cartago", "peso": 7.5, "costo": 5200},
]

# Con Python puro
total = sum(e["costo"] for e in envios if e["centro"] == "Cartago")
print("Total de Cartago:", total)

# Con Pandas
tabla = pd.DataFrame(envios)
print(tabla)
print(tabla.groupby("centro")["costo"].sum())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Total de Cartago: 9050
    centro  peso  costo
0  Cartago   3.2   3850
1  Heredia   1.1   2900
2  Cartago   7.5   5200
centro
Cartago    9050
Heredia    2900
Name: costo, dtype: int64
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Estructura</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Característica</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Uso en ciencia de datos</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Lista</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ordenada, acepta tipos mezclados</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Guardar resultados mientras se procesan</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Diccionario</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Clave y valor</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Registros, conteos, tablas de equivalencias</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Arreglo de NumPy</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Un solo tipo, cálculo rápido</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cálculo numérico y entrada de los modelos</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">DataFrame de Pandas</td>
                                <td style="padding:13px 12px;">Tabla con nombres de columnas</td>
                                <td style="padding:13px 12px;">Limpieza y análisis</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Funciones para reutilizar código'
                        },
                        {
                            title: 'Funciones para reutilizar código',
                            content: `<p>Cuando un mismo cálculo se repite, se escribe una vez en una función. Los tipos que se anotan, como <code>float</code>, son una ayuda para quien lee el código.</p>
                            <pre class="codigo">
def clasificar_entrega(horas: float, prometidas: float = 24) -&gt; str:
    """Indica si un envío llegó a tiempo según las horas prometidas."""
    if horas &lt;= prometidas:
        return "A tiempo"
    if horas &lt;= prometidas * 1.25:
        return "Retraso leve"
    return "Retraso grave"


for h in [20, 27, 40]:
    print(h, clasificar_entrega(h))

print(clasificar_entrega(20, prometidas=18))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
20 A tiempo
27 Retraso leve
40 Retraso grave
Retraso leve
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Una buena función hace una sola tarea, tiene un nombre que la explica y <strong>devuelve</strong> el resultado con <code>return</code> en lugar de imprimirlo.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't1-numpy',
                    label: 'NumPy: arreglos y álgebra lineal',
                    steps: [
                        {
                            title: '¿Por qué usar arreglos?',
                            content: `<p>Un <strong>arreglo</strong> (<code>ndarray</code>) guarda valores de un mismo tipo, uno junto al otro en la memoria. Eso permite operar sobre todos a la vez, sin ciclos. A esta forma de trabajo se le llama <strong>vectorización</strong>.</p>
                            <pre class="codigo">
import numpy as np

pesos = [1.2, 3.5, 0.8]
print(pesos * 2)                  # la lista se repite
print(np.array(pesos) * 2)        # el arreglo se multiplica
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
[1.2, 3.5, 0.8, 1.2, 3.5, 0.8]
[2.4 7.  1.6]
</pre>
                            <p>La diferencia se nota con muchos datos. Este código eleva al cuadrado un millón de números de las dos formas:</p>
                            <pre class="codigo">
import time

datos = np.arange(1_000_000, dtype=float)

inicio = time.perf_counter()
con_ciclo = [x ** 2 for x in datos]
print("Ciclo:   ", round(time.perf_counter() - inicio, 4), "s")

inicio = time.perf_counter()
vectorizado = datos ** 2
print("Arreglo: ", round(time.perf_counter() - inicio, 4), "s")
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            El tiempo exacto depende de la computadora, pero la versión con arreglos suele ser decenas de veces más rápida. Ejecute el código y compare.</p>
                            `,
                            nextButton: 'Siguiente: Crear arreglos y conocer su forma'
                        },
                        {
                            title: 'Crear arreglos y conocer su forma',
                            content: `<pre class="codigo">
consumo = np.array([[12.5, 14.1, 13.8],
                    [30.2, 28.7, 33.0]])      # 2 filas, 3 columnas

print(consumo.shape, consumo.ndim, consumo.dtype)

print(np.zeros(3))                  # ceros
print(np.arange(0, 10, 2))          # de 0 a 10 (sin incluirlo), de 2 en 2
print(np.linspace(0, 1, 5))         # 5 valores entre 0 y 1

secuencia = np.arange(1, 7)
print(secuencia.reshape(2, 3))      # mismos datos, otra forma

rng = np.random.default_rng(42)     # generador aleatorio con semilla
print(rng.integers(1, 7, size=5))   # 5 lanzamientos de un dado
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
(2, 3) 2 float64
[0. 0. 0.]
[0 2 4 6 8]
[0.   0.25 0.5  0.75 1.  ]
[[1 2 3]
 [4 5 6]]
[1 5 4 3 3]
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Atributo</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué indica</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>shape</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cantidad de elementos en cada dimensión: (filas, columnas)</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ndim</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cantidad de dimensiones</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>dtype</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Tipo de los valores</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>size</code></td>
                                <td style="padding:13px 12px;">Cantidad total de elementos</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La <strong>semilla</strong> (<code>42</code>) hace que los números aleatorios sean los mismos en cada ejecución. Es necesaria para que otra persona pueda reproducir los resultados.</p>
                            `,
                            nextButton: 'Siguiente: Selección y máscaras'
                        },
                        {
                            title: 'Selección y máscaras',
                            content: `<p>En una matriz se indica primero la fila y luego la columna. Los dos puntos significan «todas».</p>
                            <pre class="codigo">
ventas = np.array([[120,  95, 130, 110],
                   [ 80, 110, 105,  90],
                   [150, 160, 140, 170]])

print(ventas[0, 2])          # fila 0, columna 2
print(ventas[1])             # toda la fila 1
print(ventas[:, 0])          # toda la columna 0
print(ventas[0:2, 1:3])      # un bloque

# Máscara: arreglo de True y False que filtra
mascara = ventas &gt; 125
print(mascara)
print(ventas[mascara])       # los valores que cumplen
print(mascara.sum())         # cuántos cumplen
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
130
[ 80 110 105  90]
[120  80 150]
[[ 95 130]
 [110 105]]
[[False False  True False]
 [False False False False]
 [ True  True  True  True]]
[130 150 160 140 170]
5
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Un corte como <code>ventas[0:2]</code> es una <strong>vista</strong>: si se modifica, cambia también el arreglo original. Para trabajar aparte use <code>ventas[0:2].copy()</code>.</p>
                            `,
                            nextButton: 'Siguiente: Operaciones vectorizadas y broadcasting'
                        },
                        {
                            title: 'Operaciones vectorizadas y broadcasting',
                            content: `<p>Las operaciones se aplican elemento por elemento. Cuando las formas son distintas pero compatibles, NumPy extiende el arreglo más pequeño. A esto se le llama <strong>broadcasting</strong>.</p>
                            <pre class="codigo">
unidades = np.array([[10, 4, 7],
                     [ 6, 9, 3]])           # 2 tiendas, 3 productos
precios = np.array([1500, 2300, 980])       # un precio por producto

ingresos = unidades * precios               # precios se aplica a cada fila
print(ingresos)
print(ingresos * 1.13)                      # agregar el IVA

# Condición vectorizada
print(np.where(ingresos &gt;= 9000, "alto", "bajo"))

# Estandarizar cada columna: restar la media y dividir entre la desviación
z = (unidades - unidades.mean(axis=0)) / unidades.std(axis=0)
print(z)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
[[15000  9200  6860]
 [ 9000 20700  2940]]
[[16950.  10396.   7751.8]
 [10170.  23391.   3322.2]]
[['alto' 'alto' 'bajo']
 ['alto' 'alto' 'bajo']]
[[ 1. -1.  1.]
 [-1.  1. -1.]]
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Para que el broadcasting funcione, las dimensiones se comparan de derecha a izquierda: deben ser iguales o una debe ser 1. Aquí (2, 3) y (3,) son compatibles.</p>
                            `,
                            nextButton: 'Siguiente: Estadísticas por eje y valores faltantes'
                        },
                        {
                            title: 'Estadísticas por eje y valores faltantes',
                            content: `<pre class="codigo">
temp = np.array([[24.1, 25.3, np.nan, 26.0],
                 [29.8, 31.2, 30.5,   30.9]])

print(temp.mean())                       # un solo nan daña el resultado
print(np.nanmean(temp))                  # ignora los faltantes
print(np.nanmean(temp, axis=1))          # un resultado por fila
print(np.nanmax(temp, axis=0))           # un resultado por columna
print(np.isnan(temp).sum())              # cantidad de faltantes
print(np.percentile(temp[1], [25, 50, 75]))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
nan
28.25714285714286
[25.13333333 30.6       ]
[29.8 31.2 30.5 30.9]
1
[30.325 30.7   30.975]
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Parámetro</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Significado</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>axis=0</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Recorre las filas hacia abajo: un resultado por <strong>columna</strong>.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>axis=1</code></td>
                                <td style="padding:13px 12px;">Recorre las columnas hacia la derecha: un resultado por <strong>fila</strong>.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Álgebra lineal básica'
                        },
                        {
                            title: 'Álgebra lineal básica',
                            content: `<p>Los modelos de Machine Learning trabajan con matrices: los datos son una matriz y los coeficientes, un vector. Estas son las operaciones básicas:</p>
                            <pre class="codigo">
horas = np.array([8, 6, 4])              # horas en cada tarea
tarifa = np.array([3500, 5000, 9000])    # colones por hora
print(horas @ tarifa)                    # producto punto: pago total

A = np.array([[2, 1],
              [1, 3]])
B = np.array([[1, 0],
              [4, 2]])

print(A @ B)                  # producto de matrices
print(A * B)                  # elemento por elemento (es distinto)
print(A.T)                    # transpuesta
print(np.linalg.det(A))       # determinante
print(np.linalg.inv(A))       # inversa
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
94000
[[ 6  2]
 [13  6]]
[[2 0]
 [4 6]]
[[2 1]
 [1 3]]
5.000000000000001
[[ 0.6 -0.2]
 [-0.2  0.4]]
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Operación</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">En NumPy</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Condición</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Producto punto</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>u @ v</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Vectores del mismo tamaño</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Producto de matrices</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>A @ B</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Columnas de A = filas de B</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Inversa</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>np.linalg.inv(A)</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Matriz cuadrada con determinante distinto de 0</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Sistema de ecuaciones</td>
                                <td style="padding:13px 12px;"><code>np.linalg.solve(A, b)</code></td>
                                <td style="padding:13px 12px;">Igual que la inversa</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Aplicación: resolver un sistema de ecuaciones'
                        },
                        {
                            title: 'Aplicación: resolver un sistema de ecuaciones',
                            content: `<p>Un cliente pagó ₡11 200 por 2 envíos económicos y 3 estándar. Otro pagó ₡11 600 por 4 económicos y 2 estándar. ¿Cuánto cuesta cada tipo de envío?</p>
                            <p>Las ecuaciones son <code>2e + 3s = 11200</code> y <code>4e + 2s = 11600</code>. Los números que multiplican a las incógnitas forman la matriz:</p>
                            <pre class="codigo">
coeficientes = np.array([[2, 3],
                         [4, 2]])
pagos = np.array([11200, 11600])

economico, estandar = np.linalg.solve(coeficientes, pagos)
print("Económico:", round(economico))
print("Estándar:", round(estandar))

# Comprobación: debe dar los pagos originales
print(coeficientes @ np.array([economico, estandar]))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Económico: 1550
Estándar: 2700
[11200. 11600.]
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La regresión lineal del tema 4 usa la misma idea, pero con muchas más ecuaciones que incógnitas: busca los coeficientes que <strong>mejor se aproximan</strong> a todos los datos.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't1-ejercicios',
                    label: 'Ejercicios del tema 1',
                    steps: [
                        {
                            title: 'Ejercicio 1.1. De preguntas generales a preguntas medibles',
                            content: `<p><strong>Objetivo.</strong> Aplicar las etapas del flujo de trabajo de la ciencia de datos a un caso.</p>
                            <p><strong>Contexto.</strong> Una cafetería de San Pedro quiere «vender más». Guarda de cada venta la fecha, la hora, el producto, la cantidad, el precio y la forma de pago.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_1.ipynb</code>, buscar la celda del ejercicio 1.1.</li>
                                <li>Guardar en una lista de diccionarios <strong>tres preguntas medibles</strong>. Cada diccionario debe tener las claves <code>pregunta</code>, <code>medida</code>, <code>columnas</code> (una lista) y <code>decision</code>.</li>
                                <li>Verificar con código que todas las columnas que se mencionan existan en los datos de la cafetería.</li>
                                <li>Imprimir cada pregunta con su medida y su decisión.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
¿En qué horas se vende menos entre semana?
  Medida: Ingreso promedio por hora
  Decisión: En qué horario ofrecer una promoción
  ¿Hay datos para responderla? Sí
¿Qué productos generan el 80 % del ingreso del mes?
  Medida: Porcentaje acumulado del ingreso
  Decisión: Qué productos no deben faltar
  ¿Hay datos para responderla? Sí
¿La venta promedio es mayor con tarjeta que en efectivo?
  Medida: Monto promedio por forma de pago
  Decisión: Si conviene incentivar el pago con tarjeta
  ¿Hay datos para responderla? Sí
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <p>Esta solución es un ejemplo: sus preguntas deben ser distintas.</p>
                            <pre class="codigo">
disponibles = {"fecha", "hora", "producto", "cantidad", "precio", "forma_pago"}

preguntas = [
    {"pregunta": "¿En qué horas se vende menos entre semana?",
     "medida": "Ingreso promedio por hora",
     "columnas": ["fecha", "hora", "cantidad", "precio"],
     "decision": "En qué horario ofrecer una promoción"},
    {"pregunta": "¿Qué productos generan el 80 % del ingreso del mes?",
     "medida": "Porcentaje acumulado del ingreso",
     "columnas": ["fecha", "producto", "cantidad", "precio"],
     "decision": "Qué productos no deben faltar"},
    {"pregunta": "¿La venta promedio es mayor con tarjeta que en efectivo?",
     "medida": "Monto promedio por forma de pago",
     "columnas": ["cantidad", "precio", "forma_pago"],
     "decision": "Si conviene incentivar el pago con tarjeta"},
]

for p in preguntas:
    # &lt;= entre conjuntos: ¿todas las columnas están disponibles?
    valida = set(p["columnas"]) &lt;= disponibles
    print(p["pregunta"])
    print("  Medida:", p["medida"])
    print("  Decisión:", p["decision"])
    print("  ¿Hay datos para responderla?", "Sí" if valida else "No")
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 1.2'
                        },
                        {
                            title: 'Ejercicio 1.2. Inventario de una ferretería',
                            content: `<p><strong>Objetivo.</strong> Utilizar listas, diccionarios y funciones para procesar registros.</p>
                            <p><strong>Contexto.</strong> Una ferretería de Grecia exportó parte de su inventario, pero los precios llegaron como texto y hay existencias sin dato.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_1.ipynb</code>, buscar la celda del ejercicio 1.2.</li>
                                <li>Copiar esta lista en la celda: <code>inventario = [{"producto": "Martillo", "precio": "₡4 500", "existencias": 12}, {"producto": "Taladro", "precio": "₡38 900", "existencias": 3}, {"producto": "Brocha", "precio": "₡1 250", "existencias": None}, {"producto": "Sierra", "precio": "₡12 300", "existencias": 5}]</code></li>
                                <li>Escribir la función <code>limpiar_precio(texto)</code>, que devuelva el precio como entero.</li>
                                <li>Crear una lista nueva con el precio limpio, las existencias faltantes como 0 y una clave <code>valor</code> (precio por existencias).</li>
                                <li>Imprimir los productos con 5 unidades o menos y el valor total del inventario.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Por reponer: ['Taladro', 'Brocha', 'Sierra']
Valor del inventario: 232200
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
inventario = [
    {"producto": "Martillo", "precio": "₡4 500", "existencias": 12},
    {"producto": "Taladro", "precio": "₡38 900", "existencias": 3},
    {"producto": "Brocha", "precio": "₡1 250", "existencias": None},
    {"producto": "Sierra", "precio": "₡12 300", "existencias": 5},
]


def limpiar_precio(texto):
    """Convierte un texto como '₡4 500' en el entero 4500."""
    return int(texto.replace("₡", "").replace(" ", ""))


limpio = []
for e in inventario:
    precio = limpiar_precio(e["precio"])
    existencias = e["existencias"] or 0      # None se convierte en 0
    limpio.append({"producto": e["producto"], "precio": precio,
                   "existencias": existencias, "valor": precio * existencias})

por_reponer = [p["producto"] for p in limpio if p["existencias"] &lt;= 5]
total = sum(p["valor"] for p in limpio)

print("Por reponer:", por_reponer)
print("Valor del inventario:", total)
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 1.3'
                        },
                        {
                            title: 'Ejercicio 1.3. Temperaturas de estaciones meteorológicas',
                            content: `<p><strong>Objetivo.</strong> Aplicar selección, máscaras y estadísticas por eje con NumPy.</p>
                            <p><strong>Contexto.</strong> Cuatro estaciones registraron la temperatura máxima durante 30 días. Algunos sensores fallaron y dejaron días sin dato.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_1.ipynb</code>, buscar la celda del ejercicio 1.3.</li>
                                <li>Generar los datos con este código, para que todos tengan los mismos valores: <code>rng = np.random.default_rng(10)</code>, <code>temp = rng.normal([[24], [31], [19], [33]], 2, size=(4, 30)).round(1)</code>, <code>temp[0, 5] = temp[2, 11] = temp[3, 20] = np.nan</code>.</li>
                                <li>Mostrar la forma del arreglo y la cantidad de faltantes por estación.</li>
                                <li>Calcular la media y el máximo de cada estación sin que los faltantes afecten el resultado.</li>
                                <li>Contar cuántos días superó los 33 °C cada estación.</li>
                                <li>Reemplazar cada faltante por la media de su estación y comprobar que ya no queden.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Forma: (4, 30)
Faltantes por estación: [1 0 1 1]
Media: [23.43 30.66 18.41 33.47]
Máximo: [26.  34.1 22.4 37.1]
Días sobre 33 °C: [ 0  2  0 15]
Faltantes al final: 0
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import numpy as np

rng = np.random.default_rng(10)
temp = rng.normal([[24], [31], [19], [33]], 2, size=(4, 30)).round(1)
temp[0, 5] = temp[2, 11] = temp[3, 20] = np.nan

print("Forma:", temp.shape)
print("Faltantes por estación:", np.isnan(temp).sum(axis=1))
print("Media:", np.nanmean(temp, axis=1).round(2))
print("Máximo:", np.nanmax(temp, axis=1))

# Comparar con nan da False, así que los faltantes no se cuentan
print("Días sobre 33 °C:", (temp &gt; 33).sum(axis=1))

# keepdims conserva la forma (4, 1) para que se aplique a cada fila
medias = np.nanmean(temp, axis=1, keepdims=True)
completo = np.where(np.isnan(temp), medias, temp)
print("Faltantes al final:", np.isnan(completo).sum())
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 1.4'
                        },
                        {
                            title: 'Ejercicio 1.4. Planilla con producto de matrices',
                            content: `<p><strong>Objetivo.</strong> Resolver un problema con operaciones vectorizadas y álgebra lineal.</p>
                            <p><strong>Contexto.</strong> Un taller paga a 3 personas según las horas dedicadas a 3 tareas. Quiere probar dos tablas de tarifas antes de decidir cuál usar.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_1.ipynb</code>, buscar la celda del ejercicio 1.4.</li>
                                <li>Crear la matriz de horas (filas: personas Ana, Luis y Sofía; columnas: corte, costura y acabado): <code>[[20, 15, 5], [10, 25, 5], [8, 12, 20]]</code>.</li>
                                <li>Crear la matriz de tarifas por hora (filas: tareas; columnas: opción A y opción B): <code>[[2500, 2800], [3000, 2900], [3500, 3300]]</code>.</li>
                                <li>Obtener con <strong>una sola operación</strong> el pago de cada persona con cada opción.</li>
                                <li>Indicar cuánto paga en total cada opción y cuál conviene a cada persona.</li>
                                <li>Encontrar las tarifas de corte, costura y acabado con las que Ana ganaría ₡120 000, Luis ₡124 000 y Sofía ₡130 000.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
[[112500 116000]
 [117500 117000]
 [126000 123200]]
Total por opción: [356000 356200]
Ana gana más con la opción B
Luis gana más con la opción A
Sofía gana más con la opción A
Tarifas necesarias: [2757. 3157. 3503.]
Comprobación: [120000. 124000. 130000.]
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import numpy as np

personas = ["Ana", "Luis", "Sofía"]
horas = np.array([[20, 15, 5], [10, 25, 5], [8, 12, 20]])
tarifas = np.array([[2500, 2800], [3000, 2900], [3500, 3300]])

pagos = horas @ tarifas                  # (3, 3) @ (3, 2) = (3, 2)
print(pagos)
print("Total por opción:", pagos.sum(axis=0))

opciones = np.array(["A", "B"])
for persona, mejor in zip(personas, opciones[pagos.argmax(axis=1)]):
    print(persona, "gana más con la opción", mejor)

deseados = np.array([120000, 124000, 130000])
nuevas = np.linalg.solve(horas, deseados)
print("Tarifas necesarias:", nuevas.round(0))
print("Comprobación:", (horas @ nuevas).round(0))
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 1.5'
                        },
                        {
                            title: 'Ejercicio 1.5. Simular antes de decidir',
                            content: `<p><strong>Objetivo.</strong> Utilizar números aleatorios con semilla y percentiles para estimar un riesgo.</p>
                            <p><strong>Contexto.</strong> Un food truck vende en promedio 80 almuerzos por día, con una desviación de 15. Cada almuerzo cuesta ₡1800 prepararlo y se vende a ₡3500. Lo que sobra se pierde. ¿Cuántos conviene preparar?</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_1.ipynb</code>, buscar la celda del ejercicio 1.5.</li>
                                <li>Crear un generador con semilla <code>665</code> y simular la demanda de 10 000 días con <code>rng.normal(80, 15, 10_000)</code>, redondeada y sin negativos.</li>
                                <li>Escribir la función <code>ganancia(preparados)</code>, que devuelva un arreglo con la ganancia de cada día simulado. Las ventas del día son el menor valor entre la demanda y lo preparado.</li>
                                <li>Comparar 70, 80, 90 y 100 almuerzos: ganancia promedio y percentil 5 (un día malo).</li>
                                <li>Escribir en un comentario cuántos recomienda preparar y por qué.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
70: promedio 110,954  percentil 5 66,500
80: promedio 114,689  percentil 5 48,500
90: promedio 109,485  percentil 5 30,500
100: promedio 97,175  percentil 5 12,500
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import numpy as np

rng = np.random.default_rng(665)
demanda = np.clip(rng.normal(80, 15, 10_000).round(), 0, None)


def ganancia(preparados):
    """Ganancia de cada día simulado si se prepara esa cantidad."""
    ventas = np.minimum(demanda, preparados)
    return ventas * 3500 - preparados * 1800


for cantidad in [70, 80, 90, 100]:
    g = ganancia(cantidad)
    print(f"{cantidad}: promedio {g.mean():,.0f}  percentil 5 {np.percentile(g, 5):,.0f}")

# Recomendación: 80. Da el mayor promedio de las cuatro opciones. Preparar 70
# reduce poco el promedio y protege más en un día malo, así que sería la
# opción si se quiere evitar el riesgo.
</pre>
                            </details>
                            `,
                            nextButton: ''
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // TEMA 2. EXPLORACIÓN CON PANDAS
        // =====================================================================
        {
            id: 'tema_002',
            label: 'Exploración con Pandas',
            subtemas: [
                {
                    id: 't2-importacion',
                    label: 'Importación de datos',
                    steps: [
                        {
                            title: 'Series y DataFrames',
                            content: `<p>Pandas trabaja con dos estructuras: la <strong>Series</strong>, que es una columna con un índice, y el <strong>DataFrame</strong>, que es una tabla formada por varias Series con el mismo índice.</p>
                            <pre class="codigo">
import pandas as pd

mensajeros = pd.Series([38, 24, 18], index=["San José", "Alajuela", "Cartago"])
print(mensajeros["Alajuela"])
print(mensajeros[mensajeros &gt; 20])

tabla = pd.DataFrame({
    "centro": ["San José", "Alajuela", "Cartago"],
    "mensajeros": [38, 24, 18],
    "envios": [1920, 1200, 840]
})
tabla["envios_por_mensajero"] = tabla["envios"] / tabla["mensajeros"]
print(tabla)
print(tabla.shape, list(tabla.columns))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
24
San José    38
Alajuela    24
dtype: int64
     centro  mensajeros  envios  envios_por_mensajero
0  San José          38    1920             50.526316
1  Alajuela          24    1200             50.000000
2   Cartago          18     840             46.666667
(3, 4) ['centro', 'mensajeros', 'envios', 'envios_por_mensajero']
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Cada columna de un DataFrame se apoya en un arreglo: por eso las operaciones vectorizadas de NumPy funcionan igual.</p>
                            `,
                            nextButton: 'Siguiente: El conjunto de datos de los ejemplos'
                        },
                        {
                            title: 'El conjunto de datos de los ejemplos',
                            content: `<p>Los ejemplos usan <code>envios.csv</code>: los envíos de 2025 de una empresa de mensajería con seis centros de distribución. Cada fila es un envío.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Columna</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Descripción</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Ejemplo</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>id_envio</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Número único del envío</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">3572</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>fecha</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Fecha de recepción</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">2025-08-28</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>centro</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Centro que hizo la entrega</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">San José</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>servicio</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Económico, Estándar o Exprés</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Estándar</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>peso_kg</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Peso del paquete</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">3.36</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>distancia_km</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Distancia hasta el destino</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">14.1</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>lluvia</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Si llovió durante la entrega</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">No</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>intentos</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Intentos de entrega (1 a 3)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">1</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>horas_entrega</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Horas entre la recepción y la entrega</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">16.9</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>costo</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Costo en colones</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">3470</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>satisfaccion</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Calificación del cliente (1 a 5)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">5</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>estado</code></td>
                                <td style="padding:13px 12px;">Entregado o Devuelto</td>
                                <td style="padding:13px 12px;">Entregado</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            El archivo tiene errores a propósito: textos mal escritos, duplicados, faltantes y valores imposibles. En este tema se encuentran y se corrigen.</p>
                            `,
                            nextButton: 'Siguiente: Leer un archivo CSV'
                        },
                        {
                            title: 'Leer un archivo CSV',
                            content: `<p>El CSV es texto separado por comas. Es el formato más común para compartir tablas.</p>
                            <pre class="codigo">
from pathlib import Path

import numpy as np
import pandas as pd

DATOS = Path("datos")

df = pd.read_csv(DATOS / "envios.csv", parse_dates=["fecha"])
print(df.shape)
print(df.iloc[:3, :6])
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
(6075, 12)
   id_envio      fecha    centro   servicio peso_kg  distancia_km
0      3572 2025-08-28  San José   Estándar    3.36          14.1
1      1743 2025-04-29  San José     Exprés    1.29          33.5
2      4431 2025-10-24   Cartago  Económico    1.71          21.8
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Parámetro</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cuándo se usa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sep=";"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Las columnas se separan con punto y coma, como en muchos archivos de Excel en español.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>decimal=","</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Los decimales usan coma.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>encoding="latin-1"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Las tildes se ven mal o aparece un <code>UnicodeDecodeError</code>.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>parse_dates=["fecha"]</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Convierte la columna a fecha.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>na_values=["N/D"]</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Indica qué textos se deben leer como faltantes.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>usecols=[...]</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Lee solo algunas columnas.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>dtype={"codigo": str}</code></td>
                                <td style="padding:13px 12px;">Evita que un código como 00506 pierda los ceros.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Leer archivos de Excel'
                        },
                        {
                            title: 'Leer archivos de Excel',
                            content: `<p>Un libro de Excel puede tener varias hojas. Con <code>sheet_name</code> se elige una; con <code>sheet_name=None</code> se leen todas en un diccionario.</p>
                            <pre class="codigo">
tarifas = pd.read_excel(DATOS / "tarifas.xlsx", sheet_name="Tarifas")
print(tarifas)

hojas = pd.read_excel(DATOS / "tarifas.xlsx", sheet_name=None)
print(list(hojas.keys()))

metas = hojas["Metas"]
print(metas.head(3))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
    servicio  tarifa_base  horas_prometidas
0  Económico         1400                48
1   Estándar         2000                30
2     Exprés         3400                18
['Tarifas', 'Metas']
     centro  mes  meta_envios
0  San José    1          160
1  San José    2          160
2  San José    3          160
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Si el encabezado de la hoja no está en la primera fila, use <code>skiprows=</code> para saltar las filas de arriba. Para leer <code>.xlsx</code> debe estar instalado <code>openpyxl</code>.</p>
                            `,
                            nextButton: 'Siguiente: Leer archivos JSON'
                        },
                        {
                            title: 'Leer archivos JSON',
                            content: `<p>JSON es el formato habitual de los servicios web. Puede tener datos anidados: un diccionario dentro de otro. <code>json_normalize()</code> los convierte en columnas.</p>
                            <pre class="codigo">
import json

with open(DATOS / "clientes.json", encoding="utf-8") as archivo:
    contenido = json.load(archivo)

print(json.dumps(contenido[0], ensure_ascii=False, indent=2))

clientes = pd.json_normalize(contenido)
print(clientes.head(3))

# Acortar los nombres que creó json_normalize
clientes = clientes.rename(columns={"contacto.provincia": "provincia",
                                    "contacto.canal": "canal"})
print(clientes["canal"].value_counts())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
{
  "id_cliente": 1001,
  "cliente": "Ana Castro",
  "tipo": "Persona",
  "contacto": {
    "provincia": "Alajuela",
    "canal": "teléfono"
  }
}
   id_cliente           cliente      tipo contacto.provincia contacto.canal
0        1001        Ana Castro   Persona           Alajuela       teléfono
1        1002      María Castro   Persona           San José       WhatsApp
2        1003  Óptica Tres Ríos  Comercio           San José         correo
canal
correo      84
WhatsApp    80
teléfono    76
Name: count, dtype: int64
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Formato</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Función para leer</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Método para guardar</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">CSV</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pd.read_csv()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df.to_csv(ruta, index=False)</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Excel</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pd.read_excel()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df.to_excel(ruta, index=False)</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">JSON simple</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pd.read_json()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df.to_json(ruta, orient="records")</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">SQL (tema 3)</td>
                                <td style="padding:13px 12px;"><code>pd.read_sql()</code></td>
                                <td style="padding:13px 12px;"><code>df.to_sql(tabla, conexion)</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Primera exploración'
                        },
                        {
                            title: 'Primera exploración',
                            content: `<p>Antes de calcular, conozca los datos: cuántas filas hay, qué tipo tiene cada columna y cuántos valores faltan.</p>
                            <pre class="codigo">
df.info()
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
&lt;class 'pandas.core.frame.DataFrame'&gt;
RangeIndex: 6075 entries, 0 to 6074
Data columns (total 12 columns):
 #   Column         Non-Null Count  Dtype
---  ------         --------------  -----
 0   id_envio       6075 non-null   int64
 1   fecha          6075 non-null   datetime64[ns]
 2   centro         6075 non-null   object
 3   servicio       6075 non-null   object
 4   peso_kg        5864 non-null   object
 5   distancia_km   6075 non-null   float64
 6   lluvia         6075 non-null   object
 7   intentos       6075 non-null   int64
 8   horas_entrega  6075 non-null   float64
 9   costo          6075 non-null   int64
 10  satisfaccion   4958 non-null   float64
 11  estado         6075 non-null   object
dtypes: datetime64[ns](1), float64(3), int64(3), object(5)
memory usage: 569.7+ KB
</pre>
                            <pre class="codigo">
print(df[["distancia_km", "horas_entrega", "costo"]].describe().round(1))
print(df["servicio"].value_counts())
print(df["centro"].nunique(), "centros distintos")
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
       distancia_km  horas_entrega     costo
count        6075.0         6075.0    6075.0
mean           26.8           29.2    4995.4
std            20.3           13.2   18807.7
min             1.1           -1.0    1370.0
25%            12.5           19.6    3150.0
50%            21.2           27.6    3930.0
75%            34.9           37.5    4940.0
max           159.9           87.3  672000.0
servicio
Estándar     3043
Económico    1787
Exprés       1245
Name: count, dtype: int64
16 centros distintos
</pre>
                            <p>Estos resultados ya muestran cuatro problemas:</p>
                            <ul>
                                <li><code>peso_kg</code> aparece como <code>object</code> o <code>str</code> (texto), aunque debería ser un número.</li>
                                <li>El mínimo de <code>horas_entrega</code> es −1: no existe un tiempo negativo.</li>
                                <li>El máximo de <code>costo</code> es de cientos de miles de colones, muy lejos del percentil 75.</li>
                                <li>Hay muchos más de 6 centros distintos: los nombres están escritos de varias formas.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Use siempre la misma rutina al recibir datos: <code>shape</code>, <code>head()</code>, <code>info()</code>, <code>describe()</code> y <code>value_counts()</code> de las columnas de texto.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't2-seleccion',
                    label: 'Selección y filtrado',
                    steps: [
                        {
                            title: 'Seleccionar columnas y filas',
                            content: `<pre class="codigo">
print(df["centro"].head(2))                    # una columna: Series
print(df[["centro", "costo"]].head(2))         # varias: DataFrame

# loc: por etiquetas (incluye el final)
print(df.loc[0:2, ["servicio", "costo"]])

# iloc: por posiciones (no incluye el final)
print(df.iloc[0:2, [3, 9]])
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
0    San José
1    San José
Name: centro, dtype: object
     centro  costo
0  San José   3470
1  San José   5340
    servicio  costo
0   Estándar   3470
1     Exprés   5340
2  Económico   3080
   servicio  costo
0  Estándar   3470
1    Exprés   5340
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Selector</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Selecciona por</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">¿Incluye el final del rango?</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>loc</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Etiquetas del índice y nombres de columnas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sí: <code>0:2</code> son 3 filas</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>iloc</code></td>
                                <td style="padding:13px 12px;">Posiciones, desde 0</td>
                                <td style="padding:13px 12px;">No: <code>0:2</code> son 2 filas</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Filtrar con condiciones'
                        },
                        {
                            title: 'Filtrar con condiciones',
                            content: `<p>Una condición produce una columna de <code>True</code> y <code>False</code>; al ponerla entre corchetes, quedan solo las filas que cumplen.</p>
                            <pre class="codigo">
caros = df[df["costo"] &gt; 8000]
print(len(caros))

# Varias condiciones: &amp; (y), | (o), ~ (no), cada una entre paréntesis
filtro = (df["servicio"] == "Exprés") &amp; (df["horas_entrega"] &gt; 24)
print(df.loc[filtro, ["id_envio", "distancia_km", "horas_entrega"]].head(3))

print(len(df[df["centro"].isin(["Heredia", "Cartago"])]))
print(len(df[df["distancia_km"].between(10, 20)]))
print(len(df[df["fecha"] &gt;= "2025-12-01"]))

# La misma idea escrita como texto
print(len(df.query("servicio == 'Exprés' and horas_entrega &gt; 24")))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
97
    id_envio  distancia_km  horas_entrega
32      1371          72.9           24.5
34       687          54.6           33.8
47      5911          89.1           35.0
1703
1827
831
319
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Entre condiciones de columnas no se usa <code>and</code> ni <code>or</code>, sino <code>&amp;</code> y <code>|</code>. Si olvida los paréntesis, Python evalúa en otro orden y da un error.</p>
                            `,
                            nextButton: 'Siguiente: Ordenar y obtener los primeros'
                        },
                        {
                            title: 'Ordenar y obtener los primeros',
                            content: `<pre class="codigo">
columnas = ["id_envio", "centro", "distancia_km", "horas_entrega"]

print(df.sort_values("horas_entrega", ascending=False)[columnas].head(3))

# Equivalente más corto
print(df.nlargest(3, "distancia_km")[columnas])

# Ordenar por dos columnas
print(df.sort_values(["servicio", "costo"], ascending=[True, False])
        [["servicio", "costo"]].head(3))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
      id_envio    centro  distancia_km  horas_entrega
5416      5102   Liberia          99.4           87.3
24        2116  Alajuela          17.5           79.4
4362       523   Heredia          30.4           79.3
      id_envio   centro  distancia_km  horas_entrega
2512      5069  Liberia         159.9           72.8
4586      1765  Liberia         132.5           68.9
310       2001    Limón         132.1           63.2
       servicio   costo
6031  Económico  509000
4392  Económico  485000
1122  Económico  435000
</pre>
                            `,
                            nextButton: 'Siguiente: Modificar valores seleccionados'
                        },
                        {
                            title: 'Modificar valores seleccionados',
                            content: `<p>Para cambiar valores según una condición se usa <code>loc</code> con la condición y la columna en <strong>una sola</strong> instrucción.</p>
                            <pre class="codigo">
copia = df.copy()                      # para no tocar los datos originales

copia.loc[copia["horas_entrega"] &lt; 0, "horas_entrega"] = np.nan
print(copia["horas_entrega"].min())

copia = copia.rename(columns={"peso_kg": "peso"})
copia = copia.drop(columns=["lluvia"])
print(list(copia.columns))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
1.5
['id_envio', 'fecha', 'centro', 'servicio', 'peso', 'distancia_km', 'intentos', 'horas_entrega', 'costo', 'satisfaccion', 'estado']
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            No encadene corchetes para asignar, como <code>df[df["costo"] &gt; 8000]["costo"] = 0</code>: el cambio se hace sobre una copia temporal y se pierde.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La mayoría de los métodos de Pandas devuelven un DataFrame nuevo. Para conservar el cambio hay que asignarlo: <code>df = df.rename(...)</code>.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't2-limpieza',
                    label: 'Limpieza y creación de variables',
                    steps: [
                        {
                            title: 'Diagnóstico de calidad',
                            content: `<p>Antes de corregir, haga un inventario de los problemas. Así se sabe cuántas filas afecta cada uno.</p>
                            <pre class="codigo">
print("Duplicados:", df.duplicated().sum())

faltantes = pd.DataFrame({
    "cantidad": df.isna().sum(),
    "porcentaje": (df.isna().mean() * 100).round(1)
})
print(faltantes[faltantes["cantidad"] &gt; 0])

print(df["centro"].value_counts())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Duplicados: 75
              cantidad  porcentaje
peso_kg            211         3.5
satisfaccion      1117        18.4
centro
San José     1756
Alajuela     1151
Heredia       932
Cartago       771
Liberia       516
Limón         418
alajuela      112
CARTAGO        67
 San José      62
SAN JOSÉ       59
 Heredia       50
heredia        49
san jose       49
liberia        42
LIMÓN          21
limon          20
Name: count, dtype: int64
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Dimensión</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Pregunta</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cómo se revisa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Completitud</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Faltan valores?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>isna().sum()</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Unicidad</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Hay registros repetidos?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>duplicated().sum()</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Validez</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Los valores son posibles?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>describe()</code>, reglas con condiciones</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Consistencia</td>
                                <td style="padding:13px 12px;">¿Lo mismo se escribe igual?</td>
                                <td style="padding:13px 12px;"><code>unique()</code>, <code>value_counts()</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Duplicados y textos inconsistentes'
                        },
                        {
                            title: 'Duplicados y textos inconsistentes',
                            content: `<pre class="codigo">
print("Filas antes:", len(df))
df = df.drop_duplicates()
print("Filas después:", len(df))
print("¿Se repite algún id?", df["id_envio"].duplicated().any())

# Quitar espacios y unificar mayúsculas
df["centro"] = df["centro"].str.strip().str.title()

# Corregir las variantes sin tilde
df["centro"] = df["centro"].replace({"San Jose": "San José", "Limon": "Limón"})
print(df["centro"].value_counts())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Filas antes: 6075
Filas después: 6000
¿Se repite algún id? False
centro
San José    1904
Alajuela    1248
Heredia     1015
Cartago      826
Liberia      554
Limón        453
Name: count, dtype: int64
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>drop_duplicates()</code> elimina filas idénticas. Si el identificador se repite con datos distintos, use <code>drop_duplicates(subset=["id_envio"], keep="last")</code> solo después de averiguar cuál registro es el correcto.</p>
                            `,
                            nextButton: 'Siguiente: Corregir tipos y valores imposibles'
                        },
                        {
                            title: 'Corregir tipos y valores imposibles',
                            content: `<p><code>peso_kg</code> es texto porque algunas celdas dicen <code>N/D</code>. Con <code>errors="coerce"</code>, lo que no se puede convertir queda como faltante.</p>
                            <pre class="codigo">
df["peso_kg"] = pd.to_numeric(df["peso_kg"], errors="coerce")
print(df["peso_kg"].dtype, df["peso_kg"].isna().sum())

# Regla de validez: las horas deben ser positivas
print("Horas inválidas:", (df["horas_entrega"] &lt;= 0).sum())
df.loc[df["horas_entrega"] &lt;= 0, "horas_entrega"] = np.nan

# Costos sospechosos
sospechosos = df[df["costo"] &gt; 50000]
print(sospechosos[["servicio", "distancia_km", "peso_kg", "costo"]].head(4))
print(len(sospechosos))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
float64 330
Horas inválidas: 18
       servicio  distancia_km  peso_kg   costo
102    Estándar           2.7     0.99  233000
861    Estándar           6.8     4.01  332000
1122  Económico          59.5     1.66  435000
1449  Económico          22.4     2.56  310000
12
</pre>
                            <p>Un envío de pocos kilómetros no cuesta cientos de miles de colones. Al dividirlos entre 100 quedan en el rango normal: se digitaron con dos ceros de más. Como se conoce el error, se <strong>corrigen</strong>:</p>
                            <pre class="codigo">
df.loc[df["costo"] &gt; 50000, "costo"] = df["costo"] / 100
print(df["costo"].max())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
17580
</pre>
                            `,
                            nextButton: 'Siguiente: Tratar los valores faltantes'
                        },
                        {
                            title: 'Tratar los valores faltantes',
                            content: `<p>No hay una sola respuesta correcta: depende de <strong>por qué</strong> falta el dato y de para qué se usa.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Estrategia</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Código</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cuándo conviene</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Eliminar la fila</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df.dropna(subset=["col"])</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Son pocas y el dato es indispensable.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Rellenar con la mediana</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>s.fillna(s.median())</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Numérica, con pocos faltantes.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Rellenar con la mediana de su grupo</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df.groupby("g")["col"].transform("median")</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El valor cambia mucho entre grupos.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Rellenar con la moda</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>s.fillna(s.mode()[0])</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Categórica, con pocos faltantes.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Dejar el faltante</td>
                                <td style="padding:13px 12px;">No hacer nada</td>
                                <td style="padding:13px 12px;">La ausencia tiene significado o rellenar engañaría.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <pre class="codigo">
# horas_entrega es lo que se quiere estudiar: sin ella la fila no sirve
df = df.dropna(subset=["horas_entrega"])

# peso_kg: pocos faltantes, se usa la mediana
mediana = df["peso_kg"].median()
df["peso_kg"] = df["peso_kg"].fillna(mediana)

# satisfaccion: no responder no es una calificación, se deja como está
print(df.isna().sum()[lambda s: s &gt; 0])
print(len(df), "filas; mediana del peso:", mediana)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
satisfaccion    1104
dtype: int64
5982 filas; mediana del peso: 2.48
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Rellenar la satisfacción con el promedio inventaría la opinión de cientos de clientes y haría parecer que todos piensan parecido. <code>mean()</code> ya ignora los faltantes.</p>
                            `,
                            nextButton: 'Siguiente: Crear variables nuevas'
                        },
                        {
                            title: 'Crear variables nuevas',
                            content: `<p>Muchas respuestas necesitan columnas que no están en los datos, pero que se calculan a partir de ellos.</p>
                            <pre class="codigo">
# Partes de la fecha
df["mes"] = df["fecha"].dt.month
df["dia_semana"] = df["fecha"].dt.dayofweek        # 0 = lunes

# Operación entre columnas
df["costo_por_km"] = (df["costo"] / df["distancia_km"]).round(1)

# Equivalencias con un diccionario
prometidas = {"Económico": 48, "Estándar": 30, "Exprés": 18}
df["horas_prometidas"] = df["servicio"].map(prometidas)

# Condición con dos resultados
df["a_tiempo"] = np.where(df["horas_entrega"] &lt;= df["horas_prometidas"], 1, 0)

# Intervalos
df["rango_distancia"] = pd.cut(df["distancia_km"], bins=[0, 10, 30, 60, np.inf],
                               labels=["Corta", "Media", "Larga", "Muy larga"])

print(df[["horas_entrega", "horas_prometidas", "a_tiempo", "rango_distancia"]].head(3))
print(f"Entregas a tiempo: {df['a_tiempo'].mean():.1%}")
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
   horas_entrega  horas_prometidas  a_tiempo rango_distancia
0            9.7                30         1           Media
1           18.9                18         0           Larga
2           42.5                48         1           Media
Entregas a tiempo: 69.7%
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Herramienta</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Para qué</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>np.where(cond, a, b)</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Dos resultados posibles</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>np.select(condiciones, valores, default=)</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Más de dos resultados</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>map(diccionario)</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Reemplazar valores por equivalencias</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pd.cut()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Intervalos con límites que define usted</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pd.qcut()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Grupos con la misma cantidad de filas</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>apply(funcion)</code></td>
                                <td style="padding:13px 12px;">Cálculos sin versión vectorizada (es más lento)</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Si <code>a_tiempo</code> vale 1 o 0, su promedio es la <strong>proporción</strong> de entregas a tiempo. Es un truco muy útil para calcular porcentajes por grupo.</p>
                            `,
                            nextButton: 'Siguiente: Reunir la limpieza en una función'
                        },
                        {
                            title: 'Reunir la limpieza en una función',
                            content: `<p>Una función documenta las decisiones y permite repetir la limpieza cuando llegue el archivo del próximo año. El resultado se guarda en un archivo nuevo; el original no se toca.</p>
                            <pre class="codigo">
def limpiar_envios(ruta):
    """Lee envios.csv, corrige sus errores y devuelve una tabla lista para analizar."""
    datos = pd.read_csv(ruta, parse_dates=["fecha"], na_values=["N/D", "N/D "])
    datos = datos.drop_duplicates()

    datos["centro"] = (datos["centro"].str.strip().str.title()
                       .replace({"San Jose": "San José", "Limon": "Limón"}))

    # Horas imposibles: se eliminan, porque es la variable en estudio
    datos = datos[datos["horas_entrega"] &gt; 0].copy()

    # Costos digitados con dos ceros de más
    datos["costo"] = np.where(datos["costo"] &gt; 50000, datos["costo"] / 100, datos["costo"])
    datos["peso_kg"] = datos["peso_kg"].fillna(datos["peso_kg"].median())

    datos["mes"] = datos["fecha"].dt.month
    prometidas = {"Económico": 48, "Estándar": 30, "Exprés": 18}
    datos["horas_prometidas"] = datos["servicio"].map(prometidas)
    datos["a_tiempo"] = (datos["horas_entrega"] &lt;= datos["horas_prometidas"]).astype(int)
    return datos.sort_values("id_envio").reset_index(drop=True)


limpio = limpiar_envios(DATOS / "envios.csv")

# Comprobaciones: si alguna falla, la celda se detiene con un error
assert limpio["id_envio"].is_unique
assert limpio["centro"].nunique() == 6
assert limpio["horas_entrega"].min() &gt; 0

limpio.to_csv(DATOS / "envios_limpios.csv", index=False)
print(limpio.shape)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
(5982, 15)
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Los temas 4 y 5 usan <code>envios_limpios.csv</code>. Como Colab borra los archivos al cerrar la sesión, los datos del curso ya incluyen una copia idéntica a la que se crea aquí.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't2-descriptiva',
                    label: 'Estadística descriptiva',
                    steps: [
                        {
                            title: 'Medidas de tendencia central',
                            content: `<p>Indican el valor típico de los datos.</p>
                            <pre class="codigo">
horas = limpio["horas_entrega"]
costo = limpio["costo"]

print("Media:  ", round(costo.mean()))
print("Mediana:", costo.median())
print("Moda:   ", limpio["servicio"].mode()[0])
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Media:   4168
Mediana: 3930.0
Moda:    Estándar
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Medida</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué indica</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cuándo usarla</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Media</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">La suma entre la cantidad</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Datos simétricos, sin extremos</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Mediana</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El valor del centro al ordenar</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Datos con valores muy altos o muy bajos</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Moda</td>
                                <td style="padding:13px 12px;">El valor más frecuente</td>
                                <td style="padding:13px 12px;">Variables cualitativas</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Si la media es mayor que la mediana, como aquí, hay valores altos que la empujan hacia arriba: pocos envíos muy caros y muchos económicos. La mediana describe mejor el envío típico.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/estadisticaDescriptiva.png',
                            imageAlt: '',
                            nextButton: 'Siguiente: Medidas de dispersión'
                        },
                        {
                            title: 'Medidas de dispersión',
                            content: `<p>Dos grupos pueden tener el mismo promedio y comportarse distinto. La dispersión mide qué tan separados están los datos.</p>
                            <pre class="codigo">
print("Rango:      ", horas.max() - horas.min())
print("Varianza:   ", round(horas.var(), 1))
print("Desviación: ", round(horas.std(), 1))
print("IQR:        ", round(horas.quantile(0.75) - horas.quantile(0.25), 1))

por_servicio = limpio.groupby("servicio")["horas_entrega"].agg(["mean", "std"])
por_servicio["cv"] = por_servicio["std"] / por_servicio["mean"]
print(por_servicio.round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Rango:       85.8
Varianza:    172.9
Desviación:  13.2
IQR:         17.9
            mean    std    cv
servicio
Económico  41.23  10.31  0.25
Estándar   26.66  10.05  0.38
Exprés     18.43  10.21  0.55
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Medida</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué indica</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Rango</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Distancia entre el mínimo y el máximo. Depende solo de dos valores.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Varianza</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Promedio de las distancias a la media, al cuadrado.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Desviación estándar</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Raíz de la varianza. Está en las mismas unidades que los datos.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Rango intercuartílico (IQR)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ancho del 50 % central. No lo afectan los extremos.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Coeficiente de variación (CV)</td>
                                <td style="padding:13px 12px;">Desviación entre media. Permite comparar grupos con promedios distintos.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Las tres desviaciones son parecidas, pero el exprés tiene el CV más alto: en un servicio que promete rapidez, 10 horas de variación pesan mucho más que en el económico.</p>
                            `,
                            nextButton: 'Siguiente: Comparar grupos con groupby'
                        },
                        {
                            title: 'Comparar grupos con groupby',
                            content: `<p><code>groupby()</code> separa los datos en grupos, calcula una medida en cada uno y une los resultados.</p>
                            <pre class="codigo">
resumen = limpio.groupby("centro").agg(
    envios=("id_envio", "count"),
    horas_mediana=("horas_entrega", "median"),
    a_tiempo=("a_tiempo", "mean"),
    satisfaccion=("satisfaccion", "mean")
).sort_values("a_tiempo")
resumen["a_tiempo"] = (resumen["a_tiempo"] * 100).round(1)
print(resumen.round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
          envios  horas_mediana  a_tiempo  satisfaccion
centro
Limón        450          37.50      26.9          3.77
Liberia      553          36.10      31.3          3.81
Cartago      826          25.45      76.9          4.42
San José    1901          26.10      77.2          4.37
Heredia     1012          26.10      78.3          4.38
Alajuela    1240          25.90      79.0          4.42
</pre>
                            <p><strong>Interpretación.</strong> Limón y Liberia son los centros con menos entregas a tiempo y también los de menor satisfacción. Antes de culpar al personal hay que revisar otra variable: sus distancias son mucho mayores.</p>
                            <pre class="codigo">
print(limpio.groupby("centro")["distancia_km"].median().sort_values())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
centro
San José    17.70
Alajuela    18.10
Heredia     18.35
Cartago     18.80
Limón       53.65
Liberia     54.20
Name: distancia_km, dtype: float64
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Un grupo con pocos datos puede tener un promedio engañoso. Incluya siempre la cantidad (<code>count</code>) junto al promedio.</p>
                            `,
                            nextButton: 'Siguiente: Tablas dinámicas y porcentajes'
                        },
                        {
                            title: 'Tablas dinámicas y porcentajes',
                            content: `<pre class="codigo">
# Porcentaje a tiempo por centro y servicio
tabla = pd.pivot_table(limpio, values="a_tiempo", index="centro",
                       columns="servicio", aggfunc="mean") * 100
print(tabla.round(1))

# Composición: cada fila suma 100 %
print((pd.crosstab(limpio["servicio"], limpio["estado"], normalize="index") * 100).round(1))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
servicio  Económico  Estándar  Exprés
centro
Alajuela       83.7      78.7    72.1
Cartago        83.6      76.8    68.5
Heredia        85.7      78.8    65.5
Liberia        45.9      31.2    14.5
Limón          38.2      24.7    17.3
San José       83.1      77.7    67.2
estado     Devuelto  Entregado
servicio
Económico       5.1       94.9
Estándar        4.3       95.7
Exprés          3.5       96.5
</pre>
                            <p><strong>Interpretación.</strong> En Liberia y Limón fallan los tres servicios, pero el exprés es el más crítico: menos de 2 de cada 10 envíos llegan a tiempo. El promedio general de cada centro no permitía verlo.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Función</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué hace</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pivot_table()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Calcula una medida para cada combinación de dos categorías.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>crosstab()</code></td>
                                <td style="padding:13px 12px;">Cuenta cuántas filas hay en cada combinación. Con <code>normalize="index"</code> da porcentajes por fila.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Detectar valores atípicos'
                        },
                        {
                            title: 'Detectar valores atípicos',
                            content: `<p>Un <strong>valor atípico</strong> está muy lejos del resto. La regla del IQR marca los valores que quedan a más de 1,5 veces el IQR fuera de los cuartiles.</p>
                            <pre class="codigo">
q1, q3 = limpio["distancia_km"].quantile([0.25, 0.75])
limite = q3 + 1.5 * (q3 - q1)

atipicos = limpio[limpio["distancia_km"] &gt; limite]
print(f"Límite: {limite:.1f} km. Atípicos: {len(atipicos)}")
print(atipicos["centro"].value_counts())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Límite: 68.1 km. Atípicos: 318
centro
Liberia     154
Limón       126
Alajuela     12
San José     11
Cartago       8
Heredia       7
Name: count, dtype: int64
</pre>
                            <p><strong>Interpretación.</strong> Casi todos son de Liberia y Limón. No son errores: son envíos rurales reales. Eliminarlos ocultaría justo el grupo con más problemas.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Origen del atípico</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué hacer</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Error que se puede corregir</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Corregirlo, como los costos con dos ceros de más</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Error que no se puede corregir</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Convertirlo en faltante o eliminar la fila</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Valor real</td>
                                <td style="padding:13px 12px;">Conservarlo; usar la mediana o analizarlo por separado</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't2-ejercicios',
                    label: 'Ejercicios del tema 2',
                    steps: [
                        {
                            title: 'Ejercicio 2.1. Leer y diagnosticar un archivo',
                            content: `<p><strong>Objetivo.</strong> Importar un archivo con formato regional y diagnosticar su calidad.</p>
                            <p><strong>Contexto.</strong> Una municipalidad registró el consumo mensual de 500 medidores de agua durante un año.</p>
                            <p><strong>Datos.</strong> <code>consumo_agua.csv</code>: medidor, distrito, tipo, mes, consumo_m3.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_2.ipynb</code>, buscar la celda del ejercicio 2.1.</li>
                                <li>Leer <code>consumo_agua.csv</code>. Antes, ejecute <code>!head -3 datos/consumo_agua.csv</code> para ver qué separador y qué signo decimal usa.</li>
                                <li>Comprobar que <code>consumo_m3</code> sea numérica.</li>
                                <li>Imprimir la cantidad de filas, de duplicados y de faltantes.</li>
                                <li>Imprimir las distintas formas en que está escrito <code>distrito</code>.</li>
                                <li>Escribir en comentarios la lista de problemas que encontró.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Tipo de consumo_m3: float64
Filas: 6060
Duplicados: 60
Faltantes: 185
' CURRIDABAT'
' Curridabat'
' GRANADILLA'
' Granadilla'
' SÁNCHEZ'
' Sánchez'
' TIRRASES'
' Tirrases'
'CURRIDABAT'
'Curridabat'
'GRANADILLA'
'Granadilla'
'SÁNCHEZ'
'Sánchez'
'TIRRASES'
'Tirrases'
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd

DATOS = Path("datos")
agua = pd.read_csv(DATOS / "consumo_agua.csv", sep=";", decimal=",")

print("Tipo de consumo_m3:", agua["consumo_m3"].dtype)
print("Filas:", len(agua))
print("Duplicados:", agua.duplicated().sum())
print("Faltantes:", agua["consumo_m3"].isna().sum())
for nombre in sorted(agua["distrito"].unique()):
    print(repr(nombre))          # repr muestra los espacios

# Problemas: filas duplicadas, consumos faltantes y distritos escritos
# en mayúscula o con un espacio al inicio.
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 2.2'
                        },
                        {
                            title: 'Ejercicio 2.2. Limpiar el consumo de agua',
                            content: `<p><strong>Objetivo.</strong> Corregir duplicados, textos, faltantes y valores atípicos, y justificar las decisiones.</p>
                            <p><strong>Contexto.</strong> Una municipalidad registró el consumo mensual de 500 medidores de agua durante un año. En el ejercicio anterior se encontraron sus problemas.</p>
                            <p><strong>Datos.</strong> <code>consumo_agua.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_2.ipynb</code>, buscar la celda del ejercicio 2.2.</li>
                                <li>Escribir la función <code>limpiar_agua(ruta)</code>.</li>
                                <li>Eliminar los duplicados y unificar los nombres de los distritos.</li>
                                <li>Rellenar cada consumo faltante con la mediana <strong>del mismo medidor</strong>.</li>
                                <li>Algunos consumos se digitaron multiplicados por 10. Marcar los que superan 5 veces la mediana de su medidor y dividirlos entre 10.</li>
                                <li>Comprobar con <code>assert</code> que no queden faltantes y que haya 4 distritos.</li>
                                <li>Guardar el resultado en <code>datos/agua_limpia.csv</code>.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Faltantes rellenados: 180
Consumos corregidos: 14
(6000, 5)
distrito
Curridabat    2052
Granadilla    1776
Tirrases      1104
Sánchez       1068
Name: count, dtype: int64
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import numpy as np
import pandas as pd

DATOS = Path("datos")


def limpiar_agua(ruta):
    agua = pd.read_csv(ruta, sep=";", decimal=",").drop_duplicates()
    agua["distrito"] = agua["distrito"].str.strip().str.title()

    # transform repite la mediana del medidor en cada una de sus filas
    mediana = agua.groupby("medidor")["consumo_m3"].transform("median")
    print("Faltantes rellenados:", agua["consumo_m3"].isna().sum())
    agua["consumo_m3"] = agua["consumo_m3"].fillna(mediana)

    error = agua["consumo_m3"] &gt; 5 * mediana
    print("Consumos corregidos:", error.sum())
    agua.loc[error, "consumo_m3"] = agua["consumo_m3"] / 10
    return agua


agua = limpiar_agua(DATOS / "consumo_agua.csv")
assert agua["consumo_m3"].isna().sum() == 0
assert agua["distrito"].nunique() == 4

agua.to_csv(DATOS / "agua_limpia.csv", index=False)
print(agua.shape)
print(agua["distrito"].value_counts())
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 2.3'
                        },
                        {
                            title: 'Ejercicio 2.3. Crear variables para la tarifa',
                            content: `<p><strong>Objetivo.</strong> Crear variables con condiciones e intervalos.</p>
                            <p><strong>Contexto.</strong> La municipalidad cobra según el tramo de consumo: ₡450 por m³ hasta 15 m³, ₡700 por m³ hasta 30 m³ y ₡1100 por m³ si el consumo es mayor. El precio del tramo se aplica a todo el consumo.</p>
                            <p><strong>Datos.</strong> <code>agua_limpia.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_2.ipynb</code>, buscar la celda del ejercicio 2.3.</li>
                                <li>Leer <code>agua_limpia.csv</code>, que se crea en el ejercicio 2.2.</li>
                                <li>Crear la columna <code>tramo</code> con los valores Bajo, Medio y Alto.</li>
                                <li>Crear la columna <code>cobro</code> según el precio del tramo.</li>
                                <li>Crear la columna <code>trimestre</code> a partir del mes.</li>
                                <li>Mostrar cuántos recibos hay en cada tramo y el cobro total por trimestre.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
tramo
Bajo     1775
Medio    2712
Alto     1513
Name: count, dtype: int64
trimestre
1    40440940
2    38095165
3    34740518
4    34788948
Name: cobro, dtype: int64
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import numpy as np
import pandas as pd

DATOS = Path("datos")
agua = pd.read_csv(DATOS / "agua_limpia.csv")

# El -1 permite incluir los consumos de 0 m³
agua["tramo"] = pd.cut(agua["consumo_m3"], bins=[-1, 15, 30, np.inf],
                       labels=["Bajo", "Medio", "Alto"])
precio = agua["tramo"].map({"Bajo": 450, "Medio": 700, "Alto": 1100}).astype(float)
agua["cobro"] = agua["consumo_m3"] * precio
agua["trimestre"] = (agua["mes"] - 1) // 3 + 1

print(agua["tramo"].value_counts(sort=False))
print(agua.groupby("trimestre")["cobro"].sum().round(0).astype(int))
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 2.4'
                        },
                        {
                            title: 'Ejercicio 2.4. Resumir y comparar grupos',
                            content: `<p><strong>Objetivo.</strong> Utilizar medidas de tendencia central y de dispersión para comparar grupos.</p>
                            <p><strong>Contexto.</strong> El concejo municipal quiere saber dónde enfocar una campaña de ahorro de agua.</p>
                            <p><strong>Datos.</strong> <code>agua_limpia.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_2.ipynb</code>, buscar la celda del ejercicio 2.4.</li>
                                <li>Calcular por <code>tipo</code> de medidor: cantidad, media, mediana, desviación estándar y coeficiente de variación.</li>
                                <li>Crear una tabla dinámica con la mediana del consumo por distrito y tipo.</li>
                                <li>Encontrar los tres meses con mayor consumo total.</li>
                                <li>Calcular qué porcentaje del consumo total corresponde al 10 % de los medidores que más gastan.</li>
                                <li>Escribir en comentarios una recomendación de dos oraciones.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
             count   mean  median    std    cv
tipo
Comercial     1176  64.63   58.15  32.09  0.50
Residencial   4824  18.96   17.35   7.95  0.42
tipo        Comercial  Residencial
distrito
Curridabat       61.4         17.1
Granadilla       61.8         17.4
Sánchez          51.7         19.0
Tirrases         47.5         16.6
mes
4    15860.0
3    15762.0
2    15608.0
Name: consumo_m3, dtype: float64
El 10 % de los medidores consume el 31.4 % del agua
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import numpy as np
import pandas as pd

DATOS = Path("datos")
agua = pd.read_csv(DATOS / "agua_limpia.csv")

resumen = agua.groupby("tipo")["consumo_m3"].agg(["count", "mean", "median", "std"])
resumen["cv"] = resumen["std"] / resumen["mean"]
print(resumen.round(2))

print(pd.pivot_table(agua, values="consumo_m3", index="distrito",
                     columns="tipo", aggfunc="median").round(1))

print(agua.groupby("mes")["consumo_m3"].sum().nlargest(3).round(0))

por_medidor = agua.groupby("medidor")["consumo_m3"].sum().sort_values(ascending=False)
porcentaje = por_medidor.head(50).sum() / por_medidor.sum() * 100
print(f"El 10 % de los medidores consume el {porcentaje:.1f} % del agua")

# Recomendación: enfocar la campaña en los locales comerciales, que consumen
# cerca de tres veces más que las viviendas. Conviene hacerla antes de
# febrero, porque el consumo más alto ocurre de febrero a abril.
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 2.5'
                        },
                        {
                            title: 'Ejercicio 2.5. Combinar CSV, Excel y JSON',
                            content: `<p><strong>Objetivo.</strong> Integrar archivos de distintos formatos en un mismo análisis.</p>
                            <p><strong>Contexto.</strong> La gerencia de la empresa de mensajería quiere saber qué centros cumplieron la meta de envíos de diciembre, y cómo prefieren comunicarse sus clientes.</p>
                            <p><strong>Datos.</strong> <code>envios_limpios.csv</code> (se crea en <em>Reunir la limpieza en una función</em>), <code>tarifas.xlsx</code> y <code>clientes.json</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_2.ipynb</code>, buscar la celda del ejercicio 2.5.</li>
                                <li>Leer <code>envios_limpios.csv</code>, la hoja <code>Metas</code> de <code>tarifas.xlsx</code> y <code>clientes.json</code>.</li>
                                <li>Contar los envíos de diciembre de cada centro.</li>
                                <li>Unir ese conteo con las metas de diciembre.</li>
                                <li>Calcular el porcentaje de cumplimiento e indicar quién cumplió.</li>
                                <li>Mostrar el porcentaje de clientes que prefiere cada canal según su tipo.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
     centro  envios  meta_envios  cumplimiento cumplio
3   Liberia      78           70         111.4      Sí
4     Limón      65           60         108.3      Sí
5  San José     270          260         103.8      Sí
0  Alajuela     166          160         103.8      Sí
2   Heredia     135          140          96.4      No
1   Cartago     103          110          93.6      No
contacto.canal  WhatsApp  correo  teléfono
tipo
Comercio            34.4    37.6      28.0
Institución         32.3    32.3      35.5
Persona             32.1    32.1      35.7
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import json
from pathlib import Path

import numpy as np
import pandas as pd

DATOS = Path("datos")

envios = pd.read_csv(DATOS / "envios_limpios.csv")
metas = pd.read_excel(DATOS / "tarifas.xlsx", sheet_name="Metas")
with open(DATOS / "clientes.json", encoding="utf-8") as archivo:
    clientes = pd.json_normalize(json.load(archivo))

diciembre = envios[envios["mes"] == 12].groupby("centro").size().reset_index(name="envios")
tabla = diciembre.merge(metas[metas["mes"] == 12], on="centro")
tabla["cumplimiento"] = (tabla["envios"] / tabla["meta_envios"] * 100).round(1)
tabla["cumplio"] = np.where(tabla["cumplimiento"] &gt;= 100, "Sí", "No")
print(tabla.drop(columns="mes").sort_values("cumplimiento", ascending=False))

canal = pd.crosstab(clientes["tipo"], clientes["contacto.canal"], normalize="index")
print((canal * 100).round(1))
</pre>
                            </details>
                            `,
                            nextButton: ''
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // TEMA 3. PYTHON Y BASES DE DATOS SQL
        // =====================================================================
        {
            id: 'tema_003',
            label: 'Python y bases de datos SQL',
            subtemas: [
                {
                    id: 't3-sql',
                    label: 'Bases de datos relacionales y SQL',
                    steps: [
                        {
                            title: '¿Por qué usar una base de datos?',
                            content: `<p>En las empresas, la mayoría de los datos no está en archivos sueltos sino en <strong>bases de datos relacionales</strong>: conjuntos de tablas conectadas entre sí. <strong>SQL</strong> es el lenguaje para consultarlas.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;"></th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Archivo CSV o Excel</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Base de datos SQL</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cantidad de datos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Se lee el archivo completo</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Se extrae solo lo que se necesita</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Usuarios</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Una persona a la vez; circulan copias distintas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Muchas personas sobre los mismos datos</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Reglas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cualquier valor en cualquier celda</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Tipos, claves y restricciones</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Repetición</td>
                                <td style="padding:13px 12px;">El nombre del cliente se repite en cada fila</td>
                                <td style="padding:13px 12px;">Cada dato se guarda una sola vez</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>En este tema Python se conecta a la base, SQL extrae los datos y Pandas los analiza:</p>
                            <svg viewBox="0 0 702 90" aria-hidden="true" focusable="false" style="--ancho:702px; display:block; width:100%; max-width:calc(var(--ancho) * var(--escala, 1)); height:auto; margin-top:16px; font-family:Poppins, Arial, sans-serif;">
                            <defs><marker id="fl70290" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c81f66"/></marker></defs>
                            <rect x="0" y="5" width="150" height="80" rx="12" fill="#164a98"/><text x="75.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Base de datos</text><text x="75.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">tablas</text><rect x="184" y="5" width="150" height="80" rx="12" fill="#1f6fa3"/><text x="259.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">SQL</text><text x="259.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">filtrar, unir</text><path d="M153 45L180 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl70290)"/><rect x="368" y="5" width="150" height="80" rx="12" fill="#00734a"/><text x="443.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Pandas</text><text x="443.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">limpiar, resumir</text><path d="M337 45L364 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl70290)"/><rect x="552" y="5" width="150" height="80" rx="12" fill="#712c86"/><text x="627.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Resultado</text><text x="627.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">tabla, gráfico</text><path d="M521 45L548 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl70290)"/>
                            </svg>
                            `,
                            nextButton: 'Siguiente: Tablas, claves y relaciones'
                        },
                        {
                            title: 'Tablas, claves y relaciones',
                            content: `<p>Los ejemplos usan <code>mensajeria.db</code>, la base de la empresa de mensajería. Tiene tres tablas:</p>
                            <svg viewBox="0 0 900 240" aria-hidden="true" focusable="false" style="--ancho:900px; display:block; width:100%; max-width:calc(var(--ancho) * var(--escala, 1)); height:auto; margin-top:16px; font-family:Poppins, Arial, sans-serif;">
                            <defs><marker id="fl900240" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c81f66"/></marker></defs>
                            <rect x="2" y="30" width="230" height="182" rx="10" fill="#ffffff" stroke="#164a98" stroke-width="2"/><path d="M2 66v-26a10 10 0 0 1 10 -10h210a10 10 0 0 1 10 10v26z" fill="#164a98"/><text x="117" y="55" text-anchor="middle" font-size="17" font-weight="600" fill="#ffffff">clientes</text><text x="18" y="90" font-size="15" fill="#333333" font-weight="600">id_cliente</text><text x="216" y="90" text-anchor="end" font-size="13" font-weight="600" fill="#c81f66">PK</text><text x="18" y="116" font-size="15" fill="#333333">cliente</text><text x="18" y="142" font-size="15" fill="#333333">tipo</text><text x="18" y="168" font-size="15" fill="#333333">provincia</text><text x="18" y="194" font-size="15" fill="#333333">fecha_registro</text><rect x="335" y="2" width="230" height="234" rx="10" fill="#ffffff" stroke="#712c86" stroke-width="2"/><path d="M335 38v-26a10 10 0 0 1 10 -10h210a10 10 0 0 1 10 10v26z" fill="#712c86"/><text x="450" y="27" text-anchor="middle" font-size="17" font-weight="600" fill="#ffffff">envios</text><text x="351" y="62" font-size="15" fill="#333333" font-weight="600">id_envio</text><text x="549" y="62" text-anchor="end" font-size="13" font-weight="600" fill="#c81f66">PK</text><text x="351" y="88" font-size="15" fill="#333333" font-weight="600">id_cliente</text><text x="549" y="88" text-anchor="end" font-size="13" font-weight="600" fill="#c81f66">FK</text><text x="351" y="114" font-size="15" fill="#333333" font-weight="600">id_centro</text><text x="549" y="114" text-anchor="end" font-size="13" font-weight="600" fill="#c81f66">FK</text><text x="351" y="140" font-size="15" fill="#333333">fecha, servicio</text><text x="351" y="166" font-size="15" fill="#333333">peso_kg, distancia_km</text><text x="351" y="192" font-size="15" fill="#333333">intentos, horas_entrega</text><text x="351" y="218" font-size="15" fill="#333333">costo, estado</text><rect x="668" y="30" width="230" height="156" rx="10" fill="#ffffff" stroke="#00734a" stroke-width="2"/><path d="M668 66v-26a10 10 0 0 1 10 -10h210a10 10 0 0 1 10 10v26z" fill="#00734a"/><text x="783" y="55" text-anchor="middle" font-size="17" font-weight="600" fill="#ffffff">centros</text><text x="684" y="90" font-size="15" fill="#333333" font-weight="600">id_centro</text><text x="882" y="90" text-anchor="end" font-size="13" font-weight="600" fill="#c81f66">PK</text><text x="684" y="116" font-size="15" fill="#333333">centro</text><text x="684" y="142" font-size="15" fill="#333333">region</text><text x="684" y="168" font-size="15" fill="#333333">mensajeros</text><path d="M232 84H331" stroke="#c81f66" stroke-width="2.5" fill="none"/><text x="240" y="76" font-size="15" font-weight="600" fill="#c81f66">1</text><path d="M232 84H331" stroke="#c81f66" stroke-width="2.5" fill="none"/><text x="314" y="76" font-size="15" font-weight="600" fill="#c81f66">N</text><path d="M668 84H569" stroke="#c81f66" stroke-width="2.5" fill="none"/><text x="652" y="76" font-size="15" font-weight="600" fill="#c81f66">1</text><path d="M668 84H569" stroke="#c81f66" stroke-width="2.5" fill="none"/><text x="576" y="76" font-size="15" font-weight="600" fill="#c81f66">N</text>
                            </svg>
                            <ul>
                                <li>La <strong>clave primaria (PK)</strong> identifica cada fila y no se repite: <code>id_cliente</code> en la tabla clientes.</li>
                                <li>La <strong>clave foránea (FK)</strong> apunta a la clave primaria de otra tabla: <code>id_cliente</code> en la tabla envios.</li>
                                <li>La relación es de <strong>uno a muchos (1 a N)</strong>: un cliente tiene muchos envíos, pero cada envío es de un solo cliente.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La base es de tipo <strong>SQLite</strong>: está completa en un solo archivo y no necesita servidor. Para practicar no hay que instalar nada.</p>
                            `,
                            nextButton: 'Siguiente: Consultar una tabla: SELECT'
                        },
                        {
                            title: 'Consultar una tabla: SELECT',
                            content: `<p>Una consulta indica <strong>qué</strong> datos se quieren. La base de datos decide cómo obtenerlos. Para ejecutar las consultas en el cuaderno se usa esta función; su código se explica en <em>Conexión desde Python</em>.</p>
                            <pre class="codigo">
import sqlite3
from pathlib import Path

import pandas as pd

DATOS = Path("datos")


def consultar(sql):
    """Ejecuta una consulta en mensajeria.db y devuelve una tabla."""
    conexion = sqlite3.connect(DATOS / "mensajeria.db")
    tabla = pd.read_sql_query(sql, conexion)
    conexion.close()
    return tabla


print(consultar("SELECT * FROM centros"))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
   id_centro    centro      region  mensajeros
0          1  San José     Central          38
1          2  Alajuela     Central          24
2          3   Cartago     Central          18
3          4   Heredia     Central          20
4          5   Liberia  Guanacaste          11
5          6     Limón      Caribe           9
</pre>
                            <p>En adelante se muestra solo la consulta. En el cuaderno va dentro de <code>consultar("""...""")</code>:</p>
                            <pre class="codigo">
SELECT id_envio, servicio, distancia_km, horas_entrega
FROM envios
WHERE servicio = 'Exprés'
  AND horas_entrega &gt; 24
ORDER BY horas_entrega DESC
LIMIT 5;
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
 id_envio servicio  distancia_km  horas_entrega
     5753   Exprés          84.7           67.1
     3669   Exprés          35.3           60.9
     5927   Exprés          36.5           60.4
     1584   Exprés         120.5           58.9
     2413   Exprés          65.6           57.9
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">SQL</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué hace</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Equivalente en Pandas</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>SELECT columnas</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Elige las columnas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df[[...]]</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>FROM tabla</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Indica la tabla</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El DataFrame</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>WHERE condición</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Filtra las filas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>df[condición]</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ORDER BY col DESC</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ordena de mayor a menor</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sort_values(ascending=False)</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>LIMIT 5</code></td>
                                <td style="padding:13px 12px;">Primeras filas</td>
                                <td style="padding:13px 12px;"><code>head(5)</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Otras condiciones útiles: <code>IN ('Exprés', 'Estándar')</code>, <code>BETWEEN 10 AND 20</code>, <code>LIKE '%Librería%'</code> (contiene ese texto) e <code>IS NULL</code> (no tiene valor).</p>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            En SQL los textos van entre comillas simples y los faltantes se buscan con <code>IS NULL</code>. La condición <code>= NULL</code> nunca se cumple.</p>
                            `,
                            nextButton: 'Siguiente: Resumir: GROUP BY'
                        },
                        {
                            title: 'Resumir: GROUP BY',
                            content: `<p>Las funciones <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> y <code>MAX</code> resumen filas. Con <code>GROUP BY</code> se calculan por grupo y con <code>HAVING</code> se filtran los grupos ya calculados.</p>
                            <pre class="codigo">
SELECT servicio,
       COUNT(*)                     AS envios,
       ROUND(AVG(horas_entrega), 1) AS horas_promedio,
       SUM(costo)                   AS ingresos
FROM envios
GROUP BY servicio
HAVING COUNT(*) &gt; 1500
ORDER BY ingresos DESC;
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
 servicio  envios  horas_promedio  ingresos
 Estándar    3000            26.6  12151570
Económico    1766            41.3   6067340
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>WHERE</code> filtra filas <strong>antes</strong> de agrupar; <code>HAVING</code> filtra grupos <strong>después</strong> de agrupar. Aquí el servicio Exprés no aparece porque tiene menos de 1500 envíos.</p>
                            `,
                            nextButton: 'Siguiente: Unir tablas: JOIN'
                        },
                        {
                            title: 'Unir tablas: JOIN',
                            content: `<p>La tabla envios solo guarda el número del cliente y del centro. Para ver sus nombres se unen las tablas por las claves.</p>
                            <pre class="codigo">
SELECT e.id_envio, c.cliente, t.centro, e.costo
FROM envios AS e
INNER JOIN clientes AS c ON c.id_cliente = e.id_cliente
INNER JOIN centros  AS t ON t.id_centro = e.id_centro
ORDER BY e.costo DESC
LIMIT 4;
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
 id_envio             cliente   centro  costo
     2928   Vivero Las Brisas  Cartago  17580
     5232       Carmen Vargas    Limón  14450
     5110 Florería Monteverde  Liberia  11910
     5617    Vivero Del Valle San José  11700
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Unión</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Filas que devuelve</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>INNER JOIN</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Solo las que tienen coincidencia en ambas tablas</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>LEFT JOIN</code></td>
                                <td style="padding:13px 12px;">Todas las de la tabla izquierda; si no hay coincidencia, quedan en <code>NULL</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Un <code>LEFT JOIN</code> permite encontrar lo que <strong>no</strong> ocurrió. Esta consulta cuenta los clientes sin envíos:</p>
                            <pre class="codigo">
SELECT COUNT(*) AS clientes_sin_envios
FROM clientes AS c
LEFT JOIN envios AS e ON e.id_cliente = c.id_cliente
WHERE e.id_envio IS NULL;
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
 clientes_sin_envios
                   6
</pre>
                            `,
                            nextButton: 'Siguiente: Adicional: subconsultas con WITH'
                        },
                        {
                            title: 'Adicional: subconsultas con WITH',
                            content: `<p>Cuando una pregunta tiene varios pasos, <code>WITH</code> les pone nombre a los resultados intermedios. Esta consulta encuentra los centros con más envíos por mensajero:</p>
                            <pre class="codigo">
WITH por_centro AS (
    SELECT id_centro, COUNT(*) AS envios
    FROM envios
    GROUP BY id_centro
)
SELECT t.centro, t.mensajeros, p.envios,
       ROUND(1.0 * p.envios / t.mensajeros, 1) AS envios_por_mensajero
FROM por_centro AS p
JOIN centros AS t ON t.id_centro = p.id_centro
ORDER BY envios_por_mensajero DESC;
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
  centro  mensajeros  envios  envios_por_mensajero
Alajuela          24    1248                  52.0
 Heredia          20    1015                  50.8
 Liberia          11     554                  50.4
   Limón           9     453                  50.3
San José          38    1904                  50.1
 Cartago          18     826                  45.9
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            En SQLite, dividir dos enteros da un entero. Multiplicar por <code>1.0</code> obliga a que el resultado tenga decimales.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't3-conexion',
                    label: 'Conexión desde Python',
                    steps: [
                        {
                            title: 'Conectarse con sqlite3',
                            content: `<p><code>sqlite3</code> viene incluida en Python. El proceso siempre es el mismo: conectar, ejecutar, obtener los resultados y cerrar.</p>
                            <pre class="codigo">
import sqlite3
from pathlib import Path

import pandas as pd

DATOS = Path("datos")

conexion = sqlite3.connect(DATOS / "mensajeria.db")
cursor = conexion.cursor()

# ¿Qué tablas hay?
cursor.execute("SELECT name FROM sqlite_master WHERE type = 'table'")
print(cursor.fetchall())

# Cada fila llega como una tupla
cursor.execute("SELECT centro, mensajeros FROM centros WHERE region = 'Central'")
for centro, mensajeros in cursor.fetchall():
    print(centro, mensajeros)

conexion.close()
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
[('centros',), ('clientes',), ('envios',)]
San José 38
Alajuela 24
Cartago 18
Heredia 20
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Método</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué devuelve</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>fetchone()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Una fila</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>fetchmany(n)</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Las siguientes n filas</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>fetchall()</code></td>
                                <td style="padding:13px 12px;">Todas las filas, en una lista</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Si el nombre del archivo está mal escrito, <code>sqlite3.connect()</code> no da error: crea una base vacía y luego aparece <code>no such table</code>. Revise primero la ruta.</p>
                            `,
                            nextButton: 'Siguiente: Consultas con parámetros'
                        },
                        {
                            title: 'Consultas con parámetros',
                            content: `<p>Cuando un valor viene de una variable, no se pega en el texto de la consulta: se envía como <strong>parámetro</strong> con <code>?</code>.</p>
                            <pre class="codigo">
from contextlib import closing


def envios_de(centro, minimo_horas):
    consulta = """
        SELECT COUNT(*)
        FROM envios AS e
        JOIN centros AS t ON t.id_centro = e.id_centro
        WHERE t.centro = ? AND e.horas_entrega &gt;= ?
    """
    # closing cierra la conexión aunque ocurra un error
    with closing(sqlite3.connect(DATOS / "mensajeria.db")) as con:
        return con.execute(consulta, (centro, minimo_horas)).fetchone()[0]


print(envios_de("Cartago", 48))
print(envios_de("Limón", 48))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
51
117
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Nunca arme consultas con f-strings, como <code>f"... WHERE centro = '{texto}'"</code>. Si el texto lo escribe un usuario, podría incluir instrucciones SQL que lean o borren datos. A este ataque se le llama <strong>inyección SQL</strong> y los parámetros lo evitan.</p>
                            `,
                            nextButton: 'Siguiente: Conectarse con SQLAlchemy'
                        },
                        {
                            title: 'Conectarse con SQLAlchemy',
                            content: `<p><strong>SQLAlchemy</strong> permite usar el mismo código con distintos motores de bases de datos. Se crea un <strong>motor</strong> (engine) con una dirección que indica a qué base conectarse.</p>
                            <pre class="codigo">
from sqlalchemy import create_engine, inspect, text

motor = create_engine(f"sqlite:///{DATOS / 'mensajeria.db'}")

inspector = inspect(motor)
print(inspector.get_table_names())
for columna in inspector.get_columns("centros"):
    print(columna["name"], columna["type"])

with motor.connect() as con:
    # Los parámetros llevan nombre y dos puntos
    consulta = text("SELECT COUNT(*) FROM envios WHERE servicio = :servicio")
    print(con.execute(consulta, {"servicio": "Exprés"}).scalar())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
['centros', 'clientes', 'envios']
id_centro INTEGER
centro TEXT
region TEXT
mensajeros INTEGER
1234
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Motor</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Dirección de conexión</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Paquete adicional</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">SQLite</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sqlite:///datos/mensajeria.db</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ninguno</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">PostgreSQL</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>postgresql+psycopg2://usuario:clave@servidor:5432/base</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>psycopg2-binary</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">MySQL</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>mysql+pymysql://usuario:clave@servidor:3306/base</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pymysql</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">SQL Server</td>
                                <td style="padding:13px 12px;"><code>mssql+pyodbc://usuario:clave@servidor/base?driver=ODBC+Driver+18+for+SQL+Server</code></td>
                                <td style="padding:13px 12px;"><code>pyodbc</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;"></th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">sqlite3</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">SQLAlchemy</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Motores</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Solo SQLite</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Casi todos</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Parámetros</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>?</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>:nombre</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Cuándo usarla</td>
                                <td style="padding:13px 12px;">Bases locales y análisis pequeños</td>
                                <td style="padding:13px 12px;">Proyectos que podrían cambiar de motor; es la opción recomendada con Pandas</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Proteger las credenciales'
                        },
                        {
                            title: 'Proteger las credenciales',
                            content: `<p>Las bases con servidor piden usuario y contraseña. Esos datos <strong>no se escriben en el cuaderno</strong>, porque los vería cualquier persona con quien se comparta. En Colab se guardan en <strong>Secretos</strong>:</p>
                            <ol>
                                <li>Presionar el ícono de llave en el panel izquierdo.</li>
                                <li>Agregar un secreto por cada dato, por ejemplo <code>BD_USUARIO</code>, <code>BD_CLAVE</code> y <code>BD_SERVIDOR</code>.</li>
                                <li>Activar el acceso del cuaderno a cada secreto.</li>
                                <li>Leerlos en el código con <code>userdata.get()</code>:</li>
                            </ol>
                            <pre class="codigo">
from google.colab import userdata
from sqlalchemy import URL, create_engine

direccion = URL.create(
    "postgresql+psycopg2",
    username=userdata.get("BD_USUARIO"),
    password=userdata.get("BD_CLAVE"),
    host=userdata.get("BD_SERVIDOR"),
    database="mensajeria",
)
motor_empresa = create_engine(direccion)
</pre>
                            <p>Este código es solo una muestra: necesita un servidor real. Fuera de Colab se usan variables de entorno, que se leen con <code>os.environ["BD_CLAVE"]</code>.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Para analizar datos, pida un usuario con permiso de <strong>solo lectura</strong>. Así un error en el código no puede modificar la base.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/credenciales.png',
                            imageAlt: '',
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't3-extraccion',
                    label: 'Extracción de datos a Pandas',
                    steps: [
                        {
                            title: 'De SQL a un DataFrame',
                            content: `<p><code>pd.read_sql()</code> ejecuta la consulta y devuelve directamente un DataFrame, con los nombres de las columnas.</p>
                            <pre class="codigo">
consulta = text("""
    SELECT e.id_envio, e.fecha, c.cliente, c.tipo, t.centro, t.region,
           e.servicio, e.peso_kg, e.distancia_km, e.horas_entrega, e.costo, e.estado
    FROM envios AS e
    JOIN clientes AS c ON c.id_cliente = e.id_cliente
    JOIN centros  AS t ON t.id_centro = e.id_centro
""")

with motor.connect() as con:
    envios = pd.read_sql(consulta, con)

print(envios.shape)
print(envios[["id_envio", "fecha", "cliente", "centro", "costo"]].head(3))
print(envios.dtypes["fecha"])
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
(6000, 12)
   id_envio       fecha             cliente    centro  costo
0         1  2025-01-01      Andrés Jiménez   Cartago   4880
1         2  2025-01-01   Óptica Las Brisas  Alajuela   3090
2         3  2025-01-01  Farmacia Del Valle  Alajuela   3110
object
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Use nombres claros en la consulta con <code>AS</code>: serán los nombres de las columnas del DataFrame.</p>
                            `,
                            nextButton: 'Siguiente: Parámetros y fechas'
                        },
                        {
                            title: 'Parámetros y fechas',
                            content: `<p>El argumento <code>params</code> envía los valores y <code>parse_dates</code> convierte las fechas, que en SQLite se guardan como texto.</p>
                            <pre class="codigo">
consulta = text("""
    SELECT fecha, servicio, costo
    FROM envios
    WHERE fecha BETWEEN :inicio AND :fin AND servicio = :servicio
""")

with motor.connect() as con:
    diciembre = pd.read_sql(
        consulta, con,
        params={"inicio": "2025-12-01", "fin": "2025-12-31", "servicio": "Exprés"},
        parse_dates=["fecha"]
    )

print(len(diciembre), diciembre["fecha"].dtype)
print(diciembre["costo"].describe().round(0))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
154 datetime64[ns]
count      154.0
mean      5517.0
std       1361.0
min       3740.0
25%       4552.0
50%       5190.0
75%       6168.0
max      11700.0
Name: costo, dtype: float64
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Comparar fechas como texto funciona solo si tienen el formato <code>AAAA-MM-DD</code>, porque el orden alfabético coincide con el orden del tiempo. Con <code>DD/MM/AAAA</code> el resultado sería incorrecto.</p>
                            `,
                            nextButton: 'Siguiente: ¿Calcular en SQL o en Pandas?'
                        },
                        {
                            title: '¿Calcular en SQL o en Pandas?',
                            content: `<p>La misma pregunta se puede responder de las dos formas. Con la primera, la base envía 6 filas; con la segunda, 6000.</p>
                            <pre class="codigo">
# Opción 1: resumir en la base de datos
consulta = """
    SELECT t.centro, COUNT(*) AS envios, ROUND(AVG(e.horas_entrega), 2) AS horas
    FROM envios AS e JOIN centros AS t ON t.id_centro = e.id_centro
    GROUP BY t.centro ORDER BY horas
"""
with motor.connect() as con:
    en_sql = pd.read_sql(text(consulta), con)
print(en_sql)

# Opción 2: resumir en Pandas
en_pandas = envios.groupby("centro")["horas_entrega"].agg(["count", "mean"])
print(en_pandas.sort_values("mean").round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
     centro  envios  horas
0   Cartago     826  27.21
1  Alajuela    1248  27.40
2  San José    1904  27.40
3   Heredia    1015  27.69
4   Liberia     554  37.79
5     Limón     453  38.92
          count   mean
centro
Cartago     826  27.21
Alajuela   1248  27.40
San José   1904  27.40
Heredia    1015  27.69
Liberia     554  37.79
Limón       453  38.92
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Conviene SQL</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Conviene Pandas</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Filtrar filas y elegir columnas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Limpiar textos y rellenar faltantes</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Unir tablas de la misma base</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Unir con archivos u otras fuentes</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sumas y promedios sobre millones de filas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Medianas, percentiles, atípicos</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Reducir los datos antes de traerlos</td>
                                <td style="padding:13px 12px;">Graficar y modelar</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Regla práctica: <strong>reducir en SQL, analizar en Pandas</strong>.</p>
                            `,
                            nextButton: 'Siguiente: Adicional: tablas muy grandes'
                        },
                        {
                            title: 'Adicional: tablas muy grandes',
                            content: `<p>Si los datos no caben en la memoria, <code>chunksize</code> los entrega por partes y se acumula el resultado.</p>
                            <pre class="codigo">
total = 0
partes = 0
with motor.connect() as con:
    for parte in pd.read_sql(text("SELECT costo FROM envios"), con, chunksize=2000):
        total += parte["costo"].sum()
        partes += 1

print(partes, "partes; ingreso total:", total)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
3 partes; ingreso total: 25023020
</pre>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't3-integracion',
                    label: 'Limpieza, normalización e integración',
                    steps: [
                        {
                            title: 'Revisar los datos que vienen de SQL',
                            content: `<p>Una base de datos define tipos y claves, pero no impide que las personas escriban lo mismo de varias formas.</p>
                            <pre class="codigo">
print(envios["estado"].value_counts())
print(envios[["tipo", "peso_kg"]].isna().sum())

with motor.connect() as con:
    clientes = pd.read_sql(text("SELECT * FROM clientes"), con)
print(clientes["fecha_registro"].head(2).tolist())
print([c for c in clientes["cliente"] if c != c.strip()][:3])
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
estado
Entregado     4640
ENTREGADO      701
entregado      398
Devuelto       210
DEVUELTO        32
devuelto        19
Name: count, dtype: int64
tipo       331
peso_kg    150
dtype: int64
['18/07/2024', '21/08/2021']
['  REPUESTOS LA COLINA', '  SOFÍA ARAYA', '  MARÍA JIMÉNEZ']
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Problema frecuente</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Causa</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Solución en Pandas</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Fechas como texto</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">SQLite no tiene tipo fecha</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pd.to_datetime(..., format="%d/%m/%Y")</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>NULL</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Dato no registrado</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Llega como <code>NaN</code> o <code>None</code>; se trata igual que en el tema 2</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Variantes de un texto</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Digitación libre</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>str.strip()</code>, <code>str.capitalize()</code>, <code>replace()</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Columnas repetidas</td>
                                <td style="padding:13px 12px;"><code>SELECT *</code> con <code>JOIN</code></td>
                                <td style="padding:13px 12px;">Escribir las columnas y usar <code>AS</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/revisarDatos.png',
                            imageAlt: '',
                            nextButton: 'Siguiente: Normalizar formatos'
                        },
                        {
                            title: 'Normalizar formatos',
                            content: `<p><strong>Normalizar</strong> los valores es llevarlos a una forma única: el mismo tipo, la misma escritura y la misma unidad.</p>
                            <pre class="codigo">
envios["estado"] = envios["estado"].str.strip().str.capitalize()
envios["fecha"] = pd.to_datetime(envios["fecha"], format="%Y-%m-%d")
envios["tipo"] = envios["tipo"].fillna("Sin clasificar")
envios["peso_kg"] = envios["peso_kg"].fillna(envios["peso_kg"].median())

clientes["cliente"] = clientes["cliente"].str.strip().str.title()
clientes["fecha_registro"] = pd.to_datetime(clientes["fecha_registro"], format="%d/%m/%Y")

print(envios["estado"].value_counts())
print(envios["tipo"].value_counts())
print(clientes["fecha_registro"].min().date(), "a", clientes["fecha_registro"].max().date())
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
estado
Entregado    5739
Devuelto      261
Name: count, dtype: int64
tipo
Comercio          3058
Persona           2063
Institución        548
Sin clasificar     331
Name: count, dtype: int64
2021-01-01 a 2024-10-31
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Indique siempre el <code>format</code> de las fechas. Sin él, <code>05/03/2024</code> se interpreta como 3 de mayo y no como 5 de marzo.</p>
                            `,
                            nextButton: 'Siguiente: Adicional: normalizar tablas'
                        },
                        {
                            title: 'Adicional: normalizar tablas',
                            content: `<p>En bases de datos, <strong>normalizar</strong> también significa dividir una tabla para que cada dato se guarde una sola vez. Es lo contrario de un <code>JOIN</code>.</p>
                            <pre class="codigo">
# Tabla "ancha": los datos del cliente se repiten en cada pedido
pedidos = pd.DataFrame({
    "pedido": [1, 2, 3, 4],
    "cliente": ["Vivero Orosi", "Óptica Irazú", "Vivero Orosi", "Vivero Orosi"],
    "telefono": ["2533-0000", "2551-0000", "2533-0000", "2533-0000"],
    "monto": [12000, 45000, 8000, 23000]
})

# 1. Tabla de clientes: cada uno aparece una vez y recibe un id
tabla_clientes = pedidos[["cliente", "telefono"]].drop_duplicates().reset_index(drop=True)
tabla_clientes.insert(0, "id_cliente", tabla_clientes.index + 1)

# 2. Tabla de pedidos: el id reemplaza los datos repetidos
tabla_pedidos = pedidos.merge(tabla_clientes, on=["cliente", "telefono"])
tabla_pedidos = tabla_pedidos[["pedido", "id_cliente", "monto"]]

print(tabla_clientes)
print(tabla_pedidos)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
   id_cliente       cliente   telefono
0           1  Vivero Orosi  2533-0000
1           2  Óptica Irazú  2551-0000
   pedido  id_cliente  monto
0       1           1  12000
1       2           2  45000
2       3           1   8000
3       4           1  23000
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Si el cliente cambia de teléfono, en la tabla ancha hay que corregir tres filas; en las normalizadas, solo una.</p>
                            `,
                            nextButton: 'Siguiente: Integrar SQL con archivos'
                        },
                        {
                            title: 'Integrar SQL con archivos',
                            content: `<p>Las metas de envíos están en un Excel y los envíos en la base. <code>merge()</code> une las dos fuentes por las columnas que comparten.</p>
                            <pre class="codigo">
metas = pd.read_excel(DATOS / "tarifas.xlsx", sheet_name="Metas")

reales = (envios.assign(mes=envios["fecha"].dt.month)
          .groupby(["centro", "mes"]).size().reset_index(name="envios"))

comparacion = reales.merge(metas, on=["centro", "mes"], how="left", validate="one_to_one")
comparacion["cumplio"] = comparacion["envios"] &gt;= comparacion["meta_envios"]
print(comparacion.head(3))

meses_cumplidos = comparacion.groupby("centro")["cumplio"].sum()
print(meses_cumplidos.sort_values(ascending=False))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
     centro  mes  envios  meta_envios  cumplio
0  Alajuela    1     106          100     True
1  Alajuela    2      77          100    False
2  Alajuela    3      93          100    False
centro
Liberia     8
Alajuela    5
Cartago     3
Limón       3
San José    2
Heredia     1
Name: cumplio, dtype: int64
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Argumento de merge</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Uso</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>on=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Columnas con el mismo nombre en ambas tablas</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>left_on=</code>, <code>right_on=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cuando los nombres son distintos</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>how=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>inner</code>, <code>left</code>, <code>right</code> u <code>outer</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>validate=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Da un error si las claves se repiten cuando no deberían</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>indicator=True</code></td>
                                <td style="padding:13px 12px;">Agrega una columna que dice de qué tabla vino cada fila</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Compare la cantidad de filas antes y después de cada <code>merge()</code>. Si aumenta sin esperarlo, la clave está repetida en una de las tablas y los totales quedarán duplicados.</p>
                            `,
                            nextButton: 'Siguiente: Guardar resultados en la base'
                        },
                        {
                            title: 'Guardar resultados en la base',
                            content: `<p><code>to_sql()</code> escribe un DataFrame como tabla. Aquí se usa una base aparte para no modificar la original.</p>
                            <pre class="codigo">
salida = create_engine(f"sqlite:///{DATOS / 'resultados.db'}")

comparacion.to_sql("cumplimiento", salida, if_exists="replace", index=False)

with salida.connect() as con:
    print(pd.read_sql(text("SELECT COUNT(*) AS filas FROM cumplimiento"), con))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
   filas
0     72
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;"><code>if_exists=</code></th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué ocurre si la tabla ya existe</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>"fail"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Da un error (es la opción por defecto)</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>"replace"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Borra la tabla y la crea de nuevo</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>"append"</code></td>
                                <td style="padding:13px 12px;">Agrega las filas al final</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>replace</code> elimina la tabla completa sin preguntar. Nunca lo use sobre una tabla original de la empresa.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't3-ejercicios',
                    label: 'Ejercicios del tema 3',
                    steps: [
                        {
                            title: 'Ejercicio 3.1. Conocer una base de datos nueva',
                            content: `<p><strong>Objetivo.</strong> Conectarse a una base SQL desde Python e identificar su estructura.</p>
                            <p><strong>Contexto.</strong> Una clínica guarda sus citas de 2025 en una base de datos. La administración quiere reducir las ausencias de pacientes.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>: tablas medicos, pacientes y citas.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_3.ipynb</code>, buscar la celda del ejercicio 3.1.</li>
                                <li>Conectarse a <code>clinica.db</code> con <code>sqlite3</code>.</li>
                                <li>Mostrar el nombre de cada tabla y su cantidad de filas.</li>
                                <li>Mostrar las columnas de cada tabla.</li>
                                <li>Escribir en comentarios cuál es la clave primaria y cuáles son las claves foráneas de <code>citas</code>.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
medicos: 12 filas
   id_medico, medico, especialidad
pacientes: 700 filas
   id_paciente, anio_nacimiento, provincia, seguro
citas: 4000 filas
   id_cita, id_paciente, id_medico, fecha, hora, dias_anticipacion, estado, monto
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import sqlite3
from contextlib import closing
from pathlib import Path

DATOS = Path("datos")

with closing(sqlite3.connect(DATOS / "clinica.db")) as con:
    tablas = [f[0] for f in con.execute(
        "SELECT name FROM sqlite_master WHERE type = 'table'")]
    for tabla in tablas:
        # El f-string es seguro aquí: los nombres de las tablas vienen de la misma
        # base, no de un usuario. Con datos de un usuario se usan parámetros.
        filas = con.execute(f"SELECT COUNT(*) FROM {tabla}").fetchone()[0]
        columnas = [c[1] for c in con.execute(f"PRAGMA table_info({tabla})")]
        print(f"{tabla}: {filas} filas")
        print("  ", ", ".join(columnas))

# citas: la clave primaria es id_cita. Las claves foráneas son id_paciente
# (tabla pacientes) e id_medico (tabla medicos).
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 3.2'
                        },
                        {
                            title: 'Ejercicio 3.2. Consultas para la administración',
                            content: `<p><strong>Objetivo.</strong> Extraer y resumir datos con SELECT, JOIN y GROUP BY.</p>
                            <p><strong>Contexto.</strong> Una clínica guarda sus citas de 2025 en una base de datos. La administración quiere reducir las ausencias de pacientes.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_3.ipynb</code>, buscar la celda del ejercicio 3.2.</li>
                                <li>Usar SQLAlchemy y <code>pd.read_sql()</code>. Los cálculos deben hacerse <strong>en SQL</strong>.</li>
                                <li>Consulta 1: cantidad de citas e ingreso total por especialidad, de mayor a menor ingreso.</li>
                                <li>Consulta 2: los 3 médicos con más citas, con su especialidad.</li>
                                <li>Consulta 3: cantidad de pacientes registrados que nunca han tenido una cita.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Ingreso por especialidad
    especialidad  citas    ingreso
Medicina general   1386 23800000.0
     Cardiología    649 23136000.0
       Pediatría    976 21888000.0
    Dermatología    673 18440000.0
       Nutrición    316  5992000.0
Médicos con más citas
            medico     especialidad  citas
 Dra. Mora Jiménez Medicina general    359
Dr. Jiménez Solano        Pediatría    346
   Dr. Vargas Mora Medicina general    346
Pacientes sin citas
 pacientes
         2
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sqlalchemy import create_engine, text

DATOS = Path("datos")
motor = create_engine(f"sqlite:///{DATOS / 'clinica.db'}")

consultas = {
    "Ingreso por especialidad": """
        SELECT m.especialidad, COUNT(*) AS citas, SUM(c.monto) AS ingreso
        FROM citas AS c
        JOIN medicos AS m ON m.id_medico = c.id_medico
        GROUP BY m.especialidad
        ORDER BY ingreso DESC""",
    "Médicos con más citas": """
        SELECT m.medico, m.especialidad, COUNT(*) AS citas
        FROM citas AS c
        JOIN medicos AS m ON m.id_medico = c.id_medico
        GROUP BY m.id_medico
        ORDER BY citas DESC
        LIMIT 3""",
    "Pacientes sin citas": """
        SELECT COUNT(*) AS pacientes
        FROM pacientes AS p
        LEFT JOIN citas AS c ON c.id_paciente = p.id_paciente
        WHERE c.id_cita IS NULL""",
}

with motor.connect() as con:
    for titulo, consulta in consultas.items():
        print(titulo)
        print(pd.read_sql(text(consulta), con).to_string(index=False))
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 3.3'
                        },
                        {
                            title: 'Ejercicio 3.3. Buscador de citas seguro',
                            content: `<p><strong>Objetivo.</strong> Utilizar parámetros para evitar la inyección SQL.</p>
                            <p><strong>Contexto.</strong> Una clínica guarda sus citas de 2025 en una base de datos. La administración quiere reducir las ausencias de pacientes. La recepción necesita buscar citas por especialidad y hora.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_3.ipynb</code>, buscar la celda del ejercicio 3.3.</li>
                                <li>Escribir la función <code>buscar_citas(especialidad, hora_desde)</code>, que devuelva un DataFrame con fecha, hora, médico y estado.</li>
                                <li>Usar parámetros con nombre, no f-strings.</li>
                                <li>Probarla con Cardiología desde las 14 horas: mostrar cuántas citas hay y las primeras 3.</li>
                                <li>Probarla con el texto <code>Cardiología' OR '1'='1</code> y explicar en un comentario por qué no devuelve toda la tabla.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Citas encontradas: 219
        fecha  hora             medico    estado
0  23/04/2025    14   Dr. Vargas Rojas  Atendida
1  29/12/2025    14   Dr. Vargas Rojas  Atendida
2  31/05/2025    15  Dra. Salas Chaves  Atendida
Con el texto malicioso: 0
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sqlalchemy import create_engine, text

DATOS = Path("datos")
motor = create_engine(f"sqlite:///{DATOS / 'clinica.db'}")


def buscar_citas(especialidad, hora_desde):
    consulta = text("""
        SELECT c.fecha, c.hora, m.medico, c.estado
        FROM citas AS c
        JOIN medicos AS m ON m.id_medico = c.id_medico
        WHERE m.especialidad = :esp AND c.hora &gt;= :hora
        ORDER BY c.id_cita
    """)
    with motor.connect() as con:
        return pd.read_sql(consulta, con, params={"esp": especialidad, "hora": hora_desde})


resultado = buscar_citas("Cardiología", 14)
print("Citas encontradas:", len(resultado))
print(resultado.head(3))

ataque = buscar_citas("Cardiología' OR '1'='1", 14)
print("Con el texto malicioso:", len(ataque))

# El parámetro se trata como un texto completo, no como parte de la consulta:
# se busca una especialidad que se llame exactamente así, y no existe.
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 3.4'
                        },
                        {
                            title: 'Ejercicio 3.4. ¿Qué se relaciona con las ausencias?',
                            content: `<p><strong>Objetivo.</strong> Limpiar y normalizar datos de SQL, y analizarlos con Pandas.</p>
                            <p><strong>Contexto.</strong> Una clínica guarda sus citas de 2025 en una base de datos. La administración quiere reducir las ausencias de pacientes.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_3.ipynb</code>, buscar la celda del ejercicio 3.4.</li>
                                <li>Extraer las citas con la especialidad del médico y con el seguro y el año de nacimiento del paciente.</li>
                                <li>Normalizar <code>estado</code> y convertir <code>fecha</code>, que tiene el formato día/mes/año.</li>
                                <li>Comprobar que queden solo tres estados.</li>
                                <li>Crear la columna <code>ausente</code> (1 o 0) y calcular el porcentaje general de ausencias.</li>
                                <li>Calcular el porcentaje de ausencias según los días de anticipación (0–7, 8–21, 22–35 y más de 35) y según el seguro.</li>
                                <li>Escribir en un comentario una recomendación.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Ausencias: 23.4%
anticipacion
0-7           8.1
8-21         16.5
22-35        27.2
Más de 35    41.9
Name: ausente, dtype: float64
seguro
No    28.0
Sí    20.9
Name: ausente, dtype: float64
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sqlalchemy import create_engine, text

DATOS = Path("datos")
motor = create_engine(f"sqlite:///{DATOS / 'clinica.db'}")

consulta = text("""
    SELECT c.*, m.especialidad, p.seguro, p.anio_nacimiento
    FROM citas AS c
    JOIN medicos   AS m ON m.id_medico = c.id_medico
    JOIN pacientes AS p ON p.id_paciente = c.id_paciente
""")
with motor.connect() as con:
    citas = pd.read_sql(consulta, con)

citas["estado"] = citas["estado"].str.strip().str.capitalize()
citas["fecha"] = pd.to_datetime(citas["fecha"], format="%d/%m/%Y")
assert citas["estado"].nunique() == 3

citas["ausente"] = (citas["estado"] == "Ausente").astype(int)
print(f"Ausencias: {citas['ausente'].mean():.1%}")

citas["anticipacion"] = pd.cut(citas["dias_anticipacion"], bins=[-1, 7, 21, 35, 100],
                               labels=["0-7", "8-21", "22-35", "Más de 35"])
print((citas.groupby("anticipacion", observed=True)["ausente"].mean() * 100).round(1))
print((citas.groupby("seguro")["ausente"].mean() * 100).round(1))

# Recomendación: enviar un recordatorio dos días antes a las citas que se
# programaron con más de 21 días de anticipación, porque son las que
# más se pierden.
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 3.5'
                        },
                        {
                            title: 'Ejercicio 3.5. Integrar SQL, CSV y guardar el resultado',
                            content: `<p><strong>Objetivo.</strong> Integrar datos de SQL con archivos y escribir el resultado en una base.</p>
                            <p><strong>Contexto.</strong> Una clínica guarda sus citas de 2025 en una base de datos. La administración quiere reducir las ausencias de pacientes. Las metas mensuales de citas atendidas están en un archivo CSV.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code> y <code>metas_clinica.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_3.ipynb</code>, buscar la celda del ejercicio 3.5.</li>
                                <li>Contar en SQL las citas atendidas por especialidad. Recuerde que el estado tiene variantes de escritura.</li>
                                <li>Leer <code>metas_clinica.csv</code> y unirlo con el conteo.</li>
                                <li>Calcular el promedio mensual de citas atendidas y el porcentaje de cumplimiento de la meta.</li>
                                <li>Guardar la tabla como <code>cumplimiento</code> en <code>datos/resultados_clinica.db</code>.</li>
                                <li>Leerla de nuevo desde la base para comprobar que se guardó.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
       especialidad  meta_citas_mes  atendidas  promedio_mes  cumplimiento
0  Medicina general              95        977          81.4          85.7
1       Cardiología              50        491          40.9          81.8
2         Pediatría              75        699          58.2          77.6
3      Dermatología              55        474          39.5          71.8
4         Nutrición              30        216          18.0          60.0
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sqlalchemy import create_engine, text

DATOS = Path("datos")
motor = create_engine(f"sqlite:///{DATOS / 'clinica.db'}")

consulta = text("""
    SELECT m.especialidad, COUNT(*) AS atendidas
    FROM citas AS c
    JOIN medicos AS m ON m.id_medico = c.id_medico
    WHERE UPPER(TRIM(c.estado)) = 'ATENDIDA'
    GROUP BY m.especialidad
""")
with motor.connect() as con:
    atendidas = pd.read_sql(consulta, con)

metas = pd.read_csv(DATOS / "metas_clinica.csv")
tabla = metas.merge(atendidas, on="especialidad", how="left", validate="one_to_one")
tabla["promedio_mes"] = (tabla["atendidas"] / 12).round(1)
tabla["cumplimiento"] = (tabla["promedio_mes"] / tabla["meta_citas_mes"] * 100).round(1)

salida = create_engine(f"sqlite:///{DATOS / 'resultados_clinica.db'}")
tabla.to_sql("cumplimiento", salida, if_exists="replace", index=False)

with salida.connect() as con:
    print(pd.read_sql(text("SELECT * FROM cumplimiento ORDER BY cumplimiento DESC"), con))
</pre>
                            </details>
                            `,
                            nextButton: ''
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // TEMA 4. ESTADÍSTICA Y MODELADO
        // =====================================================================
        {
            id: 'tema_004',
            label: 'Estadística y modelado',
            subtemas: [
                {
                    id: 't4-ml',
                    label: 'Introducción a Machine Learning',
                    steps: [
                        {
                            title: '¿Qué es Machine Learning?',
                            content: `<p><strong>Machine Learning</strong> (aprendizaje automático) es la rama de la inteligencia artificial en la que un programa aprende patrones <strong>a partir de ejemplos</strong>, en lugar de seguir reglas escritas por una persona.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Tipo</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cómo aprende</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Ejemplos</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Supervisado</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Con ejemplos que incluyen la respuesta correcta.</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Predecir las horas de entrega; detectar si un paciente faltará a su cita.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><strong>No supervisado</strong></td>
                                <td style="padding:13px 12px;">Sin respuestas: busca grupos o estructuras.</td>
                                <td style="padding:13px 12px;">Agrupar clientes con hábitos parecidos.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>El aprendizaje supervisado se divide según lo que se predice:</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;"></th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Regresión</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Clasificación</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Predice</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Un número</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Una categoría</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Ejemplo</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cuántas horas tardará?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Sobrevivió o no?</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Modelos básicos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Regresión lineal, árbol, bosque aleatorio</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Regresión logística, árbol, bosque aleatorio</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Métricas</td>
                                <td style="padding:13px 12px;">MAE, RMSE, R²</td>
                                <td style="padding:13px 12px;">Exactitud, precisión, sensibilidad, F1</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            En los datos, las columnas que se usan para predecir se llaman <strong>variables predictoras</strong> (<code>X</code>) y la columna que se quiere predecir, <strong>variable objetivo</strong> (<code>y</code>).</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/machineLearning.png',
                            imageAlt: '',
                            nextButton: 'Siguiente: Flujo de trabajo de un modelo'
                        },
                        {
                            title: 'Flujo de trabajo de un modelo',
                            content: `<svg viewBox="0 0 1070 90" aria-hidden="true" focusable="false" style="--ancho:1070px; display:block; width:100%; max-width:calc(var(--ancho) * var(--escala, 1)); height:auto; margin-top:16px; font-family:Poppins, Arial, sans-serif;">
                            <defs><marker id="fl107090" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c81f66"/></marker></defs>
                            <rect x="0" y="5" width="150" height="80" rx="12" fill="#164a98"/><text x="75.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Separar</text><text x="75.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">entrenar y probar</text><rect x="184" y="5" width="150" height="80" rx="12" fill="#1f6fa3"/><text x="259.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Preparar</text><text x="259.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">codificar, escalar</text><path d="M153 45L180 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="368" y="5" width="150" height="80" rx="12" fill="#00734a"/><text x="443.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Entrenar</text><text x="443.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">fit</text><path d="M337 45L364 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="552" y="5" width="150" height="80" rx="12" fill="#712c86"/><text x="627.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Predecir</text><text x="627.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">predict</text><path d="M521 45L548 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="736" y="5" width="150" height="80" rx="12" fill="#164a98"/><text x="811.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Evaluar</text><text x="811.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">métricas</text><path d="M705 45L732 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/><rect x="920" y="5" width="150" height="80" rx="12" fill="#1f6fa3"/><text x="995.0" y="41.0" text-anchor="middle" font-size="16" font-weight="600" fill="#ffffff">Decidir</text><text x="995.0" y="62.0" text-anchor="middle" font-size="13" fill="#ffffff">usar o mejorar</text><path d="M889 45L916 45" stroke="#c81f66" stroke-width="3" fill="none" marker-end="url(#fl107090)"/>
                            </svg>
                            <p><strong>scikit-learn</strong> usa la misma forma con todos sus modelos: crear, entrenar con <code>fit()</code> y predecir con <code>predict()</code>. Por eso se puede cambiar de modelo modificando una sola línea.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Conjunto</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Para qué se usa</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Proporción habitual</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Entrenamiento</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El modelo aprende de estos datos</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">80 %</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Prueba</td>
                                <td style="padding:13px 12px;">Se evalúa con datos que el modelo nunca vio</td>
                                <td style="padding:13px 12px;">20 %</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Evaluar un modelo con los mismos datos con que aprendió es como dar a un estudiante el examen con las respuestas: el resultado se ve muy bien, pero no dice si aprendió.</p>
                            `,
                            nextButton: 'Siguiente: Sobreajuste y subajuste'
                        },
                        {
                            title: 'Sobreajuste y subajuste',
                            content: `<p>Un modelo debe aprender el patrón general, no memorizar los ejemplos.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Situación</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Error en entrenamiento</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Error en prueba</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué hacer</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Subajuste</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Alto</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Alto</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Usar un modelo más flexible o mejores variables</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Buen ajuste</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Bajo</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Bajo y parecido</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Conservar el modelo</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Sobreajuste</td>
                                <td style="padding:13px 12px;">Muy bajo</td>
                                <td style="padding:13px 12px;">Mucho más alto</td>
                                <td style="padding:13px 12px;">Simplificar el modelo o conseguir más datos</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Siempre se comparan los dos errores. La diferencia entre ellos revela el sobreajuste.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/sobreajuste.png',
                            imageAlt: '',
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't4-titanic',
                    label: 'Análisis exploratorio: Titanic',
                    steps: [
                        {
                            title: 'Conocer los datos',
                            content: `<p>El conjunto <strong>Titanic</strong> tiene datos reales de 891 pasajeros del barco que naufragó en 1912. La pregunta es: <strong>¿qué características se relacionan con haber sobrevivido?</strong></p>
                            <pre class="codigo">
from pathlib import Path

import numpy as np
import pandas as pd

DATOS = Path("datos")

titanic = pd.read_csv(DATOS / "titanic.csv")
print(titanic.shape)
print(titanic[["survived", "pclass", "sex", "age", "fare", "embarked"]].head(3))

faltantes = titanic.isna().sum()
print(faltantes[faltantes &gt; 0])
print(f"Sobrevivió el {titanic['survived'].mean():.1%}")
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
(891, 15)
   survived  pclass     sex   age     fare embarked
0         0       3    male  22.0   7.2500        S
1         1       1  female  38.0  71.2833        C
2         1       3  female  26.0   7.9250        S
age            177
embarked         2
deck           688
embark_town      2
dtype: int64
Sobrevivió el 38.4%
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Columna</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Significado</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>survived</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">1 = sobrevivió, 0 = no sobrevivió</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pclass</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Clase del boleto: 1, 2 o 3</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sex</code>, <code>age</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sexo y edad</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sibsp</code>, <code>parch</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Hermanos o cónyuge, y padres o hijos a bordo</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>fare</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Precio del boleto, en libras</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>embarked</code></td>
                                <td style="padding:13px 12px;">Puerto: C = Cherbourg, Q = Queenstown, S = Southampton</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            En <code>deck</code> (cubierta) falta más del 75 % de los datos: no es razonable rellenarla, así que no se usa. En <code>age</code> falta cerca del 20 % y sí se puede estimar.</p>
                            `,
                            nextButton: 'Siguiente: Comparar grupos'
                        },
                        {
                            title: 'Comparar grupos',
                            content: `<pre class="codigo">
print((titanic.groupby("sex")["survived"].mean() * 100).round(1))
print((titanic.groupby("pclass")["survived"].mean() * 100).round(1))

tabla = pd.pivot_table(titanic, values="survived", index="sex",
                       columns="pclass", aggfunc=["mean", "count"])
print(tabla.round(2))

titanic["grupo_edad"] = pd.cut(titanic["age"], bins=[0, 12, 18, 60, 100],
                               labels=["Niñez", "Adolescencia", "Adultez", "Vejez"])
print(titanic.groupby("grupo_edad", observed=True)["survived"].agg(["mean", "count"]).round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
sex
female    74.2
male      18.9
Name: survived, dtype: float64
pclass
1    63.0
2    47.3
3    24.2
Name: survived, dtype: float64
        mean             count
pclass     1     2     3     1    2    3
sex
female  0.97  0.92  0.50    94   76  144
male    0.37  0.16  0.14   122  108  347
              mean  count
grupo_edad
Niñez         0.58     69
Adolescencia  0.43     70
Adultez       0.39    553
Vejez         0.23     22
</pre>
                            <p><strong>Interpretación.</strong> El sexo y la clase se relacionan mucho con la supervivencia: sobrevivió casi toda mujer de primera clase, pero solo la mitad de las de tercera. La niñez también tuvo ventaja. El grupo de vejez tiene muy pocas personas para sacar conclusiones.</p>
                            `,
                            nextButton: 'Siguiente: Adicional: ¿la diferencia puede ser casualidad?'
                        },
                        {
                            title: 'Adicional: ¿la diferencia puede ser casualidad?',
                            content: `<p>Una <strong>prueba de hipótesis</strong> mide si una diferencia podría deberse al azar. Se parte de que no hay diferencia (hipótesis nula) y se calcula el <strong>valor p</strong>: la probabilidad de ver una diferencia así, o mayor, si la hipótesis nula fuera cierta.</p>
                            <pre class="codigo">
from scipy import stats

# Dos variables cualitativas: chi cuadrado
tabla = pd.crosstab(titanic["pclass"], titanic["survived"])
chi2, p, _, _ = stats.chi2_contingency(tabla)
print(f"Clase y supervivencia: p = {p:.2g}")

# Un promedio en dos grupos: prueba t de Welch
si = titanic.loc[titanic["survived"] == 1, "age"].dropna()
no = titanic.loc[titanic["survived"] == 0, "age"].dropna()
t, p = stats.ttest_ind(si, no, equal_var=False)
print(f"Edad promedio: {si.mean():.1f} y {no.mean():.1f}, p = {p:.3f}")
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Clase y supervivencia: p = 4.5e-23
Edad promedio: 28.3 y 30.6, p = 0.041
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Valor p</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Interpretación (con nivel de 0,05)</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Menor que 0,05</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Es poco probable que la diferencia sea solo azar.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">0,05 o mayor</td>
                                <td style="padding:13px 12px;">Los datos no bastan para afirmar que hay diferencia.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Un valor p pequeño no significa que la diferencia sea <strong>importante</strong>. Aquí la de la edad es de unos 2 años: es detectable, pero sirve poco para predecir. Reporte siempre el tamaño de la diferencia.</p>
                            `,
                            nextButton: 'Siguiente: Preparar los datos para un modelo'
                        },
                        {
                            title: 'Preparar los datos para un modelo',
                            content: `<p>Los modelos solo aceptan números y no admiten faltantes. Hay que elegir las variables, crear las que aporten información y descartar las que <strong>revelan la respuesta</strong>.</p>
                            <pre class="codigo">
titanic["familia"] = titanic["sibsp"] + titanic["parch"] + 1

numericas = ["age", "fare", "familia"]
categoricas = ["sex", "pclass", "embarked"]

X = titanic[numericas + categoricas]
y = titanic["survived"]
print(X.isna().sum())

# Las categorías se convierten en columnas de 0 y 1
print(pd.get_dummies(X[["sex"]], dtype=int).head(3))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
age         177
fare          0
familia       0
sex           0
pclass        0
embarked      2
dtype: int64
   sex_female  sex_male
0           0         1
1           1         0
2           1         0
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            <strong>Fuga de información.</strong> La columna <code>alive</code> dice «yes» o «no»: es la misma respuesta con otro nombre. Si se incluye, el modelo acierta el 100 % y no sirve para nada. No use variables que solo se conocen <strong>después</strong> de lo que se quiere predecir.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't4-modelos',
                    label: 'Modelos con scikit-learn',
                    steps: [
                        {
                            title: 'Regresión lineal: predecir un número',
                            content: `<p>Se quiere estimar cuántas horas tardará un envío en el momento de recibirlo. La regresión lineal busca los coeficientes que dejan el menor error: <code>horas = b + m1·distancia + m2·peso + ...</code></p>
                            <pre class="codigo">
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

envios = pd.read_csv(DATOS / "envios_limpios.csv")

X_env = pd.get_dummies(envios[["distancia_km", "peso_kg", "servicio", "lluvia"]],
                       columns=["servicio", "lluvia"], drop_first=True, dtype=int)
y_env = envios["horas_entrega"]

X_ent, X_pru, y_ent, y_pru = train_test_split(X_env, y_env, test_size=0.2, random_state=42)

regresion = LinearRegression()
regresion.fit(X_ent, y_ent)

print("Intercepto:", round(regresion.intercept_, 1))
print(pd.Series(regresion.coef_, index=X_env.columns).round(2))

prediccion = regresion.predict(X_pru)
print("R²: ", round(regresion.score(X_pru, y_pru), 3))
print("MAE:", round(mean_absolute_error(y_pru, prediccion), 2), "horas")
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Intercepto: 31.1
distancia_km          0.27
peso_kg               0.35
servicio_Estándar   -14.49
servicio_Exprés     -23.00
lluvia_Sí             4.74
dtype: float64
R²:  0.617
MAE: 5.87 horas
</pre>
                            <p><strong>Interpretación.</strong> Si lo demás no cambia, cada kilómetro suma 0,27 horas (unos 16 minutos) y la lluvia, casi 5 horas. El servicio Exprés tarda 23 horas menos que el Económico, que es la categoría de referencia porque <code>drop_first=True</code> quitó su columna. En promedio, el modelo se equivoca por 5,9 horas.</p>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>intentos</code> se relaciona mucho con las horas, pero no se incluyó: al recibir el paquete todavía no se sabe cuántos intentos harán falta. Usarla sería una fuga de información. La lluvia sí se puede estimar antes, con el pronóstico del tiempo.</p>
                            `,
                            nextButton: 'Siguiente: Pipeline: preparar y entrenar en un solo objeto'
                        },
                        {
                            title: 'Pipeline: preparar y entrenar en un solo objeto',
                            content: `<p>Un <strong>pipeline</strong> une la preparación y el modelo. Así, las medianas y las escalas se calculan <strong>solo con los datos de entrenamiento</strong> y se aplican igual a los datos nuevos.</p>
                            <pre class="codigo">
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

preparacion = ColumnTransformer([
    ("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), numericas),
    ("cat", make_pipeline(SimpleImputer(strategy="most_frequent"),
                          OneHotEncoder(handle_unknown="ignore")), categoricas)
])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
print(X_train.shape, "-&gt;", preparacion.fit_transform(X_train).shape)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
(712, 6) -&gt; (712, 11)
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Componente</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué hace</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>SimpleImputer</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Rellena los faltantes.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>StandardScaler</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Deja cada columna con media 0 y desviación 1, para que todas pesen parecido.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>OneHotEncoder</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Convierte cada categoría en una columna de 0 y 1.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>ColumnTransformer</code></td>
                                <td style="padding:13px 12px;">Aplica una preparación distinta a cada grupo de columnas.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>stratify=y</code> mantiene la misma proporción de sobrevivientes en los dos conjuntos.</p>
                            `,
                            nextButton: 'Siguiente: Clasificación: predecir una categoría'
                        },
                        {
                            title: 'Clasificación: predecir una categoría',
                            content: `<p>Con la preparación lista, se prueban tres modelos. Solo cambia la última pieza del pipeline.</p>
                            <pre class="codigo">
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier

modelos = {
    "Logística": LogisticRegression(max_iter=1000),
    "Árbol": DecisionTreeClassifier(random_state=42),
    "Bosque aleatorio": RandomForestClassifier(n_estimators=300, max_depth=6, random_state=42)
}

entrenados = {}
for nombre, modelo in modelos.items():
    entrenados[nombre] = make_pipeline(preparacion, modelo).fit(X_train, y_train)
    en_entrenamiento = entrenados[nombre].score(X_train, y_train)
    en_prueba = entrenados[nombre].score(X_test, y_test)
    print(f"{nombre:17} entrenamiento {en_entrenamiento:.3f}  prueba {en_prueba:.3f}")

print("Referencia (responder siempre «no sobrevivió»):", round((y_test == 0).mean(), 3))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Logística         entrenamiento 0.808  prueba 0.799
Árbol             entrenamiento 0.983  prueba 0.804
Bosque aleatorio  entrenamiento 0.865  prueba 0.799
Referencia (responder siempre «no sobrevivió»): 0.615
</pre>
                            <p><strong>Interpretación.</strong> El árbol sin límite acierta casi todo en entrenamiento y baja mucho en prueba: está <strong>sobreajustado</strong>. Los tres superan la referencia.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Modelo</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cómo decide</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Ventaja</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Regresión logística</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Calcula una probabilidad a partir de una suma ponderada</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sencilla y fácil de explicar</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Árbol de decisión</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Hace preguntas sucesivas: ¿es hombre?, ¿tiene más de 12 años?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sus reglas se pueden leer</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Bosque aleatorio</td>
                                <td style="padding:13px 12px;">Vota entre cientos de árboles distintos</td>
                                <td style="padding:13px 12px;">Reduce el sobreajuste de un solo árbol</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Interpretar y usar el modelo'
                        },
                        {
                            title: 'Interpretar y usar el modelo',
                            content: `<pre class="codigo">
logistica = entrenados["Logística"]

nombres = logistica[0].get_feature_names_out()
pesos = pd.Series(logistica[-1].coef_[0], index=nombres).sort_values()
print(pesos.round(2))

# Dos pasajeros que no están en los datos
nuevos = pd.DataFrame({
    "age": [29, 40], "fare": [80, 8], "familia": [2, 1],
    "sex": ["female", "male"], "pclass": [1, 3], "embarked": ["C", "S"]
})
print(logistica.predict_proba(nuevos)[:, 1].round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
cat__sex_male     -1.25
cat__pclass_3     -1.05
num__age          -0.48
cat__embarked_S   -0.32
num__familia      -0.27
cat__embarked_C    0.11
num__fare          0.14
cat__pclass_2      0.14
cat__embarked_Q    0.34
cat__pclass_1      1.03
cat__sex_female    1.37
dtype: float64
[0.94 0.06]
</pre>
                            <p><strong>Interpretación.</strong> Un peso positivo aumenta la probabilidad de sobrevivir y uno negativo la reduce. Los más fuertes son el sexo y la clase, igual que en el análisis exploratorio.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>predict()</code> da la categoría y <code>predict_proba()</code> la <strong>probabilidad</strong>. Con la probabilidad se puede elegir un umbral distinto de 0,5 según el costo de cada error.</p>
                            `,
                            nextButton: 'Siguiente: Aprendizaje no supervisado: K-means'
                        },
                        {
                            title: 'Aprendizaje no supervisado: K-means',
                            content: `<p><strong>K-means</strong> agrupa registros parecidos sin que nadie le diga cuáles son los grupos. Aquí se agrupan los clientes de la empresa de mensajería según sus hábitos.</p>
                            <pre class="codigo">
import sqlite3

from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

conexion = sqlite3.connect(DATOS / "mensajeria.db")
clientes = pd.read_sql("""
    SELECT id_cliente, COUNT(*) AS envios, AVG(costo) AS costo_promedio
    FROM envios GROUP BY id_cliente
""", conexion)
conexion.close()

# Escalar: si no, el costo (miles) pesaría más que los envíos (decenas)
columnas = ["envios", "costo_promedio"]
escalados = StandardScaler().fit_transform(clientes[columnas])

for k in [2, 3, 4, 5]:
    grupos = KMeans(n_clusters=k, n_init=10, random_state=42).fit_predict(escalados)
    print(k, "grupos, silueta:", round(silhouette_score(escalados, grupos), 3))

clientes["grupo"] = KMeans(n_clusters=3, n_init=10, random_state=42).fit_predict(escalados)
print(clientes.groupby("grupo")[columnas].agg(["mean", "count"]).round(0))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
2 grupos, silueta: 0.406
3 grupos, silueta: 0.462
4 grupos, silueta: 0.381
5 grupos, silueta: 0.421
      envios       costo_promedio
        mean count           mean count
grupo
0       57.0    63         4164.0    63
1        3.0    16         5794.0    16
2       15.0   155         4128.0   155
</pre>
                            <p><strong>Interpretación.</strong> La mejor silueta es la de 3 grupos, y los tres tienen sentido: 63 clientes <strong>frecuentes</strong> (unos 57 envíos al año), 155 <strong>habituales</strong> (unos 15) y 16 <strong>ocasionales</strong> con envíos más caros (unos 3). La empresa podría ofrecer un contrato mensual a los primeros. Los números de grupo (0, 1 y 2) no tienen significado.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La <strong>silueta</strong> va de −1 a 1 y mide qué tan separados están los grupos: más alto es mejor. La decisión final también depende de que los grupos tengan sentido para la empresa.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't4-evaluacion',
                    label: 'Evaluación y validación cruzada',
                    steps: [
                        {
                            title: 'Métricas de regresión',
                            content: `<pre class="codigo">
from sklearn.metrics import r2_score, root_mean_squared_error

print("MAE: ", round(mean_absolute_error(y_pru, prediccion), 2))
print("RMSE:", round(root_mean_squared_error(y_pru, prediccion), 2))
print("R²:  ", round(r2_score(y_pru, prediccion), 3))

# Referencia: predecir siempre el promedio
promedio = np.full(len(y_pru), y_ent.mean())
print("MAE de la referencia:", round(mean_absolute_error(y_pru, promedio), 2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
MAE:  5.87
RMSE: 8.07
R²:   0.617
MAE de la referencia: 10.47
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Métrica</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué indica</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Mejor valor</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">MAE</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Error promedio, en las unidades de los datos (horas)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cercano a 0</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">RMSE</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Parecido al MAE, pero castiga más los errores grandes</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cercano a 0</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">R²</td>
                                <td style="padding:13px 12px;">Parte de la variación que el modelo explica</td>
                                <td style="padding:13px 12px;">Cercano a 1</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p><strong>Interpretación.</strong> El modelo se equivoca por 5,9 horas en promedio; si siempre se respondiera el promedio, el error sería de 10,5 horas. El RMSE es mayor que el MAE porque hay algunos errores grandes: los envíos que necesitaron varios intentos.</p>
                            `,
                            nextButton: 'Siguiente: Métricas de clasificación'
                        },
                        {
                            title: 'Métricas de clasificación',
                            content: `<p>La <strong>matriz de confusión</strong> cuenta los aciertos y los dos tipos de error. Las filas son la realidad y las columnas, la predicción.</p>
                            <pre class="codigo">
from sklearn.metrics import classification_report, confusion_matrix

estimado = logistica.predict(X_test)
matriz = confusion_matrix(y_test, estimado)
print(pd.DataFrame(matriz, index=["Real: no", "Real: sí"], columns=["Pred.: no", "Pred.: sí"]))

print(classification_report(y_test, estimado, target_names=["No", "Sí"]))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
          Pred.: no  Pred.: sí
Real: no         97         13
Real: sí         23         46
              precision    recall  f1-score   support

          No       0.81      0.88      0.84       110
          Sí       0.78      0.67      0.72        69

    accuracy                           0.80       179
   macro avg       0.79      0.77      0.78       179
weighted avg       0.80      0.80      0.80       179
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Métrica</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Pregunta que responde</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Exactitud (accuracy)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Qué parte de todas las predicciones fue correcta?</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Precisión (precision)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">De los que el modelo marcó como «sí», ¿cuántos lo eran?</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sensibilidad (recall)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">De los que eran «sí», ¿cuántos encontró el modelo?</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">F1</td>
                                <td style="padding:13px 12px;">Promedio armónico de precisión y sensibilidad</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Si solo el 5 % de los clientes abandona, un modelo que siempre responde «no abandona» tiene 95 % de exactitud y no detecta a nadie. Con clases desbalanceadas, revise la sensibilidad y el F1.</p>
                            `,
                            nextButton: 'Siguiente: Validación cruzada'
                        },
                        {
                            title: 'Validación cruzada',
                            content: `<p>Con una sola separación, el resultado depende de qué filas cayeron en la prueba. La <strong>validación cruzada</strong> divide los datos de entrenamiento en partes, por ejemplo 5. En cada ronda se entrena con 4 y se valida con la restante.</p>
                            <svg viewBox="0 0 700 196" aria-hidden="true" focusable="false" style="--ancho:700px; display:block; width:100%; max-width:calc(var(--ancho) * var(--escala, 1)); height:auto; margin-top:16px; font-family:Poppins, Arial, sans-serif;">
                            <defs><marker id="fl700196" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c81f66"/></marker></defs>
                            <text x="0" y="26" font-size="15" font-weight="600" fill="#164a98">Ronda 1</text><rect x="90" y="6" width="114" height="30" rx="6" fill="#c81f66"/><text x="147" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Validación</text><rect x="212" y="6" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="269" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="334" y="6" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="391" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="456" y="6" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="513" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="578" y="6" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="635" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><text x="0" y="64" font-size="15" font-weight="600" fill="#164a98">Ronda 2</text><rect x="90" y="44" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="147" y="64" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="212" y="44" width="114" height="30" rx="6" fill="#c81f66"/><text x="269" y="64" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Validación</text><rect x="334" y="44" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="391" y="64" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="456" y="44" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="513" y="64" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="578" y="44" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="635" y="64" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><text x="0" y="102" font-size="15" font-weight="600" fill="#164a98">Ronda 3</text><rect x="90" y="82" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="147" y="102" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="212" y="82" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="269" y="102" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="334" y="82" width="114" height="30" rx="6" fill="#c81f66"/><text x="391" y="102" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Validación</text><rect x="456" y="82" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="513" y="102" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="578" y="82" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="635" y="102" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><text x="0" y="140" font-size="15" font-weight="600" fill="#164a98">Ronda 4</text><rect x="90" y="120" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="147" y="140" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="212" y="120" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="269" y="140" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="334" y="120" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="391" y="140" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="456" y="120" width="114" height="30" rx="6" fill="#c81f66"/><text x="513" y="140" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Validación</text><rect x="578" y="120" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="635" y="140" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><text x="0" y="178" font-size="15" font-weight="600" fill="#164a98">Ronda 5</text><rect x="90" y="158" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="147" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="212" y="158" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="269" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="334" y="158" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="391" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="456" y="158" width="114" height="30" rx="6" fill="#1f6fa3"/><text x="513" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Entrenamiento</text><rect x="578" y="158" width="114" height="30" rx="6" fill="#c81f66"/><text x="635" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">Validación</text>
                            </svg>
                            <pre class="codigo">
from sklearn.model_selection import cross_val_score

for nombre, modelo in modelos.items():
    puntajes = cross_val_score(make_pipeline(preparacion, modelo),
                               X_train, y_train, cv=5, scoring="f1")
    print(f"{nombre:17} F1 {puntajes.mean():.3f} ± {puntajes.std():.3f}")
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Logística         F1 0.733 ± 0.045
Árbol             F1 0.693 ± 0.053
Bosque aleatorio  F1 0.735 ± 0.053
</pre>
                            <p><strong>Interpretación.</strong> El bosque aleatorio y la regresión logística dan resultados casi iguales, con diferencias menores que su variación (±). Cuando hay empate conviene el modelo más sencillo: aquí, la regresión logística.</p>
                            `,
                            nextButton: 'Siguiente: Adicional: ajustar hiperparámetros'
                        },
                        {
                            title: 'Adicional: ajustar hiperparámetros',
                            content: `<p>Los <strong>hiperparámetros</strong> son las opciones que se eligen antes de entrenar, como la profundidad de un árbol. <code>GridSearchCV</code> prueba todas las combinaciones con validación cruzada.</p>
                            <pre class="codigo">
from sklearn.model_selection import GridSearchCV

bosque = make_pipeline(preparacion, RandomForestClassifier(random_state=42))
opciones = {
    "randomforestclassifier__n_estimators": [100, 300],
    "randomforestclassifier__max_depth": [4, 6, 8],
    "randomforestclassifier__min_samples_leaf": [1, 4]
}
busqueda = GridSearchCV(bosque, opciones, cv=5, scoring="f1")
busqueda.fit(X_train, y_train)

for opcion, valor in busqueda.best_params_.items():
    print(opcion.split("__")[1], "=", valor)
print("F1 en validación:", round(busqueda.best_score_, 3))
print("F1 en prueba:    ", round(busqueda.score(X_test, y_test), 3))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
max_depth = 8
min_samples_leaf = 1
n_estimators = 100
F1 en validación: 0.75
F1 en prueba:     0.752
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Los datos de prueba se usan <strong>una sola vez</strong>, al final. Si se prueban muchas opciones con ellos y se elige la mejor, dejan de ser datos nuevos.</p>
                            `,
                            nextButton: 'Siguiente: Adicional: guardar el modelo'
                        },
                        {
                            title: 'Adicional: guardar el modelo',
                            content: `<p>Un modelo entrenado se guarda en un archivo para usarlo después sin volver a entrenarlo. Como se guarda el pipeline completo, incluye la preparación de los datos.</p>
                            <pre class="codigo">
import joblib

SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)

joblib.dump(logistica, SALIDAS / "modelo_titanic.joblib")
cargado = joblib.load(SALIDAS / "modelo_titanic.joblib")
print(cargado.predict(nuevos))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
[1 0]
</pre>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Abra solo archivos <code>.joblib</code> de confianza: al cargarlos se puede ejecutar código. Además, deben abrirse con la misma versión de scikit-learn con que se crearon.</p>
                            <p><strong>Lista de verificación de un modelo</strong></p>
                            <ol>
                                <li>¿La pregunta y la métrica se definieron antes de entrenar?</li>
                                <li>¿Se descartaron las variables que revelan la respuesta?</li>
                                <li>¿Los datos se separaron antes de calcular medianas y escalas?</li>
                                <li>¿El modelo supera a una referencia simple?</li>
                                <li>¿Se comparó el error de entrenamiento con el de prueba?</li>
                                <li>¿Se puede explicar el resultado a quien tomará la decisión?</li>
                            </ol>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't4-ejercicios',
                    label: 'Ejercicios del tema 4',
                    steps: [
                        {
                            title: 'Ejercicio 4.1. Iris: del análisis al modelo',
                            content: `<p><strong>Objetivo.</strong> Realizar un análisis exploratorio y entrenar un primer modelo de clasificación.</p>
                            <p><strong>Contexto.</strong> <strong>Iris</strong> es un conjunto clásico con medidas de 150 flores de tres especies. Viene incluido en scikit-learn.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_4.ipynb</code>, buscar la celda del ejercicio 4.1.</li>
                                <li>Cargar los datos con <code>load_iris(as_frame=True)</code>.</li>
                                <li>Mostrar la media de cada medida por especie y anotar en un comentario cuál medida las separa mejor.</li>
                                <li>Separar el 30 % para prueba, con <code>stratify</code> y <code>random_state=42</code>.</li>
                                <li>Entrenar un árbol de decisión con <code>max_depth=2</code> y mostrar sus reglas con <code>export_text</code>.</li>
                                <li>Mostrar la exactitud y la matriz de confusión.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
especie            setosa  versicolor  virginica
sepal length (cm)    5.01        5.94       6.59
sepal width (cm)     3.43        2.77       2.97
petal length (cm)    1.46        4.26       5.55
petal width (cm)     0.25        1.33       2.03
|--- petal length (cm) &lt;= 2.45
|   |--- class: 0
|--- petal length (cm) &gt;  2.45
|   |--- petal width (cm) &lt;= 1.55
|   |   |--- class: 1
|   |--- petal width (cm) &gt;  1.55
|   |   |--- class: 2

Exactitud: 0.889
[[15  0  0]
 [ 0 12  3]
 [ 0  2 13]]
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from sklearn.datasets import load_iris
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text

iris = load_iris(as_frame=True)
datos = iris.frame
datos["especie"] = datos["target"].map(dict(enumerate(iris.target_names)))
print(datos.groupby("especie")[iris.feature_names].mean().T.round(2))

# El largo del pétalo separa mejor: 1.46, 4.26 y 5.55 cm.

X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target, test_size=0.3, stratify=iris.target, random_state=42
)
arbol = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X_train, y_train)
print(export_text(arbol, feature_names=iris.feature_names))
print("Exactitud:", round(arbol.score(X_test, y_test), 3))
print(confusion_matrix(y_test, arbol.predict(X_test)))
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 4.2'
                        },
                        {
                            title: 'Ejercicio 4.2. Estimar el precio de un alquiler',
                            content: `<p><strong>Objetivo.</strong> Entrenar y evaluar un modelo de regresión con scikit-learn.</p>
                            <p><strong>Contexto.</strong> Una aplicación de vivienda para estudiantes quiere sugerir un precio justo a quien publica un apartamento.</p>
                            <p><strong>Datos.</strong> <code>alquileres.csv</code>: zona, area_m2, habitaciones, amueblado, parqueos, antiguedad, km_universidad, alquiler_miles.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_4.ipynb</code>, buscar la celda del ejercicio 4.2.</li>
                                <li>Leer <code>alquileres.csv</code>. La variable objetivo es <code>alquiler_miles</code> (miles de colones por mes).</li>
                                <li>Convertir <code>zona</code> y <code>amueblado</code> con <code>get_dummies</code> y separar el 20 % para prueba (<code>random_state=42</code>).</li>
                                <li>Entrenar una regresión lineal y mostrar sus coeficientes.</li>
                                <li>Calcular MAE y R² en prueba, y comparar el MAE con el de predecir siempre el promedio.</li>
                                <li>Estimar el precio de un apartamento de 60 m² en San Pedro, 2 habitaciones, sin amueblar, 1 parqueo, 10 años y a 1 km de la universidad.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
area_m2                3.4
habitaciones          21.9
parqueos              23.1
antiguedad            -2.2
km_universidad        -6.1
zona_Desamparados    -83.4
zona_Escazú          106.7
zona_Heredia         -22.9
zona_San Pedro        10.9
amueblado_Sí          61.5
dtype: float64
R²:  0.938
MAE: 24.8
MAE de la referencia: 100.2
Alquiler estimado (miles de colones): 427
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

DATOS = Path("datos")
alquileres = pd.read_csv(DATOS / "alquileres.csv")

y = alquileres["alquiler_miles"]
X = pd.get_dummies(alquileres.drop(columns="alquiler_miles"),
                   columns=["zona", "amueblado"], drop_first=True, dtype=int)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

modelo = LinearRegression().fit(X_train, y_train)
print(pd.Series(modelo.coef_, index=X.columns).round(1))

print("R²: ", round(modelo.score(X_test, y_test), 3))
print("MAE:", round(mean_absolute_error(y_test, modelo.predict(X_test)), 1))
print("MAE de la referencia:", round(mean_absolute_error(y_test, [y_train.mean()] * len(y_test)), 1))

nuevo = pd.DataFrame(0.0, index=[0], columns=X.columns)
nuevo[["area_m2", "habitaciones", "parqueos", "antiguedad", "km_universidad"]] = [60, 2, 1, 10, 1]
nuevo["zona_San Pedro"] = 1
print("Alquiler estimado (miles de colones):", round(modelo.predict(nuevo)[0]))
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 4.3'
                        },
                        {
                            title: 'Ejercicio 4.3. Clasificar pingüinos con un pipeline',
                            content: `<p><strong>Objetivo.</strong> Construir un pipeline con datos faltantes y comparar modelos con validación cruzada.</p>
                            <p><strong>Contexto.</strong> Un equipo de biología quiere identificar la especie de un pingüino a partir de sus medidas, sin intervención de especialistas.</p>
                            <p><strong>Datos.</strong> <code>penguins.csv</code>: species, island, bill_length_mm y bill_depth_mm (pico), flipper_length_mm (aleta), body_mass_g (masa), sex.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_4.ipynb</code>, buscar la celda del ejercicio 4.3.</li>
                                <li>Leer <code>penguins.csv</code> y revisar los faltantes.</li>
                                <li>Usar como predictoras las 4 medidas numéricas y <code>sex</code>. <strong>No</strong> use <code>island</code>: explique en un comentario por qué podría engañar.</li>
                                <li>Crear un <code>ColumnTransformer</code> que rellene y escale las numéricas, y que rellene y codifique <code>sex</code>.</li>
                                <li>Comparar la regresión logística y un bosque aleatorio con validación cruzada de 5 partes y la métrica <code>f1_macro</code>.</li>
                                <li>Evaluar el mejor en el 20 % de prueba con <code>classification_report</code>.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
species               0
island                0
bill_length_mm        2
bill_depth_mm         2
flipper_length_mm     2
body_mass_g           2
sex                  11
dtype: int64
Logística: 0.983 ± 0.015
Bosque: 0.980 ± 0.019
Mejor: LogisticRegression
              precision    recall  f1-score   support

      Adelie       1.00      1.00      1.00        30
   Chinstrap       1.00      1.00      1.00        14
      Gentoo       1.00      1.00      1.00        25

    accuracy                           1.00        69
   macro avg       1.00      1.00      1.00        69
weighted avg       1.00      1.00      1.00        69
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

DATOS = Path("datos")
pinguinos = pd.read_csv(DATOS / "penguins.csv")
print(pinguinos.isna().sum())

# island no se usa: algunas especies viven en una sola isla. El modelo
# aprendería el lugar y no las características del animal.
numericas = ["bill_length_mm", "bill_depth_mm", "flipper_length_mm", "body_mass_g"]
X = pinguinos[numericas + ["sex"]]
y = pinguinos["species"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

preparacion = ColumnTransformer([
    ("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), numericas),
    ("cat", make_pipeline(SimpleImputer(strategy="most_frequent"), OneHotEncoder()), ["sex"])
])
modelos = {"Logística": LogisticRegression(max_iter=1000),
           "Bosque": RandomForestClassifier(random_state=42)}

mejor_puntaje = 0
for nombre, modelo in modelos.items():
    flujo = make_pipeline(preparacion, modelo)
    puntajes = cross_val_score(flujo, X_train, y_train, cv=5, scoring="f1_macro")
    print(f"{nombre}: {puntajes.mean():.3f} ± {puntajes.std():.3f}")
    if puntajes.mean() &gt; mejor_puntaje:
        mejor_puntaje, mejor = puntajes.mean(), flujo

mejor.fit(X_train, y_train)
print("Mejor:", mejor[-1].__class__.__name__)
print(classification_report(y_test, mejor.predict(X_test)))
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 4.4'
                        },
                        {
                            title: 'Ejercicio 4.4. Predecir ausencias con datos de SQL',
                            content: `<p><strong>Objetivo.</strong> Integrar una consulta SQL con un modelo de clasificación y elegir un umbral según el costo del error.</p>
                            <p><strong>Contexto.</strong> La clínica del tema 3 quiere llamar a los pacientes con mayor riesgo de faltar a su cita. Una llamada cuesta poco; una cita perdida cuesta mucho.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_4.ipynb</code>, buscar la celda del ejercicio 4.4.</li>
                                <li>Extraer de <code>clinica.db</code> los días de anticipación, la hora, el seguro, el año de nacimiento y el estado de cada cita.</li>
                                <li>Crear el objetivo <code>ausente</code> (1 si el estado es Ausente) y la variable <code>edad</code> en 2025. Excluir las citas canceladas.</li>
                                <li>Entrenar una regresión logística con pipeline (20 % de prueba, <code>stratify</code>, <code>random_state=42</code>).</li>
                                <li>Mostrar la exactitud y la sensibilidad con los umbrales 0,5, 0,3 y 0,2, y cuántas llamadas requiere cada uno.</li>
                                <li>Escribir en un comentario qué umbral recomienda y por qué.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Citas de prueba: 759  ausencias: 188
Umbral 0.5: exactitud 0.76  sensibilidad 0.09  llamadas 27
Umbral 0.3: exactitud 0.69  sensibilidad 0.55  llamadas 256
Umbral 0.2: exactitud 0.57  sensibilidad 0.71  llamadas 403
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import sqlite3
from pathlib import Path

import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

DATOS = Path("datos")

conexion = sqlite3.connect(DATOS / "clinica.db")
citas = pd.read_sql("""
    SELECT c.dias_anticipacion, c.hora, UPPER(TRIM(c.estado)) AS estado,
           p.seguro, p.anio_nacimiento
    FROM citas AS c JOIN pacientes AS p ON p.id_paciente = c.id_paciente
""", conexion)
conexion.close()

citas = citas[citas["estado"] != "CANCELADA"]
y = (citas["estado"] == "AUSENTE").astype(int)

# No se usa el monto: solo se cobra si la persona asistió (fuga de información)
X = pd.DataFrame({"dias_anticipacion": citas["dias_anticipacion"], "hora": citas["hora"],
                  "sin_seguro": (citas["seguro"] == "No").astype(int),
                  "edad": 2025 - citas["anio_nacimiento"]})
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)

modelo = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
probabilidad = modelo.predict_proba(X_test)[:, 1]

print("Citas de prueba:", len(y_test), " ausencias:", y_test.sum())
for umbral in [0.5, 0.3, 0.2]:
    prediccion = (probabilidad &gt;= umbral).astype(int)
    print(f"Umbral {umbral}: exactitud {accuracy_score(y_test, prediccion):.2f}  "
          f"sensibilidad {recall_score(y_test, prediccion):.2f}  llamadas {prediccion.sum()}")

# Recomendación: 0.3. Con 0.5 la exactitud es la más alta, pero se escapa la
# gran mayoría de las ausencias. Como una llamada cuesta poco, conviene
# aceptar llamadas de más para detectar muchas más ausencias.
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 4.5'
                        },
                        {
                            title: 'Ejercicio 4.5. Grupos sin etiquetas',
                            content: `<p><strong>Objetivo.</strong> Aplicar un modelo no supervisado y contrastarlo con la realidad.</p>
                            <p><strong>Contexto.</strong> Suponga que nadie ha identificado todavía las especies de los pingüinos. ¿Los grupos naturales de los datos coinciden con ellas?</p>
                            <p><strong>Datos.</strong> <code>penguins.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_4.ipynb</code>, buscar la celda del ejercicio 4.5.</li>
                                <li>Leer <code>penguins.csv</code>, conservar las 4 medidas numéricas y eliminar las filas incompletas.</li>
                                <li>Escalar los datos.</li>
                                <li>Calcular la silueta de K-means para k de 2 a 6 (<code>n_init=10</code>, <code>random_state=42</code>).</li>
                                <li>Agrupar con k = 3 y cruzar los grupos con la especie real usando <code>crosstab</code>.</li>
                                <li>Explicar en un comentario por qué la mejor silueta no está en k = 3.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
2 0.532
3 0.447
4 0.4
5 0.379
6 0.368
grupo       0    1    2
species
Adelie     24    0  127
Chinstrap  63    0    5
Gentoo      0  123    0
</pre>
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import pandas as pd
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

DATOS = Path("datos")
medidas = ["bill_length_mm", "bill_depth_mm", "flipper_length_mm", "body_mass_g"]
pinguinos = pd.read_csv(DATOS / "penguins.csv").dropna(subset=medidas)
escalados = StandardScaler().fit_transform(pinguinos[medidas])

for k in range(2, 7):
    grupos = KMeans(n_clusters=k, n_init=10, random_state=42).fit_predict(escalados)
    print(k, round(silhouette_score(escalados, grupos), 3))

pinguinos["grupo"] = KMeans(n_clusters=3, n_init=10, random_state=42).fit_predict(escalados)
print(pd.crosstab(pinguinos["species"], pinguinos["grupo"]))

# Con k = 2 la silueta es mayor porque Gentoo es muy distinta, mientras que
# Adelie y Chinstrap se parecen entre sí. Aun así, con k = 3 cerca del
# 92 % de los pingüinos queda en el grupo de su especie.
</pre>
                            </details>
                            `,
                            nextButton: ''
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // TEMA 5. VISUALIZACIÓN DE DATOS
        // =====================================================================
        {
            id: 'tema_005',
            label: 'Visualización de datos',
            subtemas: [
                {
                    id: 't5-transformacion',
                    label: 'Transformación de datos',
                    steps: [
                        {
                            title: 'Formato largo y formato ancho',
                            content: `<p>Los mismos datos se pueden organizar de dos formas. En el formato <strong>ancho</strong> hay una columna por categoría y es cómodo para leer. En el <strong>largo</strong> hay una fila por observación y es el que esperan Seaborn y <code>groupby()</code>.</p>
                            <pre class="codigo">
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns

DATOS = Path("datos")
SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)

envios = pd.read_csv(DATOS / "envios_limpios.csv", parse_dates=["fecha"])

# Largo a ancho
ancho = envios.pivot_table(values="horas_entrega", index="centro",
                           columns="servicio", aggfunc="mean").round(1)
print(ancho.head(2))

# Ancho a largo
largo = ancho.reset_index().melt(id_vars="centro", var_name="servicio", value_name="horas")
print(largo.head(3))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
servicio  Económico  Estándar  Exprés
centro
Alajuela       39.2      24.9    15.4
Cartago        40.1      24.9    16.5
     centro   servicio  horas
0  Alajuela  Económico   39.2
1   Cartago  Económico   40.1
2   Heredia  Económico   39.5
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Método</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Dirección</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>pivot_table()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Largo → ancho (resume si hay varias filas por combinación)</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>melt()</code></td>
                                <td style="padding:13px 12px;">Ancho → largo</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Transformar series de tiempo'
                        },
                        {
                            title: 'Transformar series de tiempo',
                            content: `<p>Con la fecha como índice, <code>resample()</code> agrupa por periodos y <code>rolling()</code> calcula un promedio móvil, que suaviza las variaciones diarias y deja ver la tendencia.</p>
                            <pre class="codigo">
diarios = envios.set_index("fecha").resample("D").size()
semanales = diarios.resample("W").sum()
movil = diarios.rolling(window=7).mean()

print(diarios.head(3))
print("Semana con más envíos:", semanales.idxmax().date(), semanales.max())
print(movil.dropna().head(2).round(1))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
fecha
2025-01-01    18
2025-01-02    19
2025-01-03    15
Freq: D, dtype: int64
Semana con más envíos: 2025-12-14 192
fecha
2025-01-07    15.7
2025-01-08    15.4
Freq: D, dtype: float64
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Código</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Periodo</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>"D"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Día</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>"W"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Semana, terminada en domingo</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>"ME"</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Mes, con la fecha del último día</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><code>"QE"</code></td>
                                <td style="padding:13px 12px;">Trimestre</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Cambiar la escala de una variable'
                        },
                        {
                            title: 'Cambiar la escala de una variable',
                            content: `<pre class="codigo">
costo = envios["costo"]
escalas = pd.DataFrame({
    "original": costo,
    "min_max": (costo - costo.min()) / (costo.max() - costo.min()),
    "estandar": (costo - costo.mean()) / costo.std(),
    "logaritmo": np.log10(costo)
})
print(escalas.describe().loc[["mean", "std", "min", "max"]].round(2))
print(escalas[["original", "logaritmo"]].skew().round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
      original  min_max  estandar  logaritmo
mean   4168.38     0.17      0.00       3.60
std    1389.87     0.09      1.00       0.14
min    1370.00     0.00     -2.01       3.14
max   17580.00     1.00      9.65       4.25
original     1.21
logaritmo    0.15
dtype: float64
</pre>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Transformación</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Resultado</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Cuándo se usa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Mínimo-máximo</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Valores entre 0 y 1</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Comparar variables con unidades distintas</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Estandarización (puntaje Z)</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Media 0 y desviación 1</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Modelos que dependen de distancias, como K-means</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Logaritmo</td>
                                <td style="padding:13px 12px;">Reduce los valores muy altos</td>
                                <td style="padding:13px 12px;">Variables con una cola larga a la derecha</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La asimetría (<code>skew</code>) mide qué tan cargada hacia un lado está la distribución; 0 es simétrica. El logaritmo la reduce y facilita ver patrones en los gráficos.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't5-matplotlib',
                    label: 'Visualización con Matplotlib',
                    steps: [
                        {
                            title: 'Anatomía de un gráfico',
                            content: `<p>En Matplotlib, la <strong>figura</strong> (<code>fig</code>) es el lienzo y los <strong>ejes</strong> (<code>ax</code>) son el área donde se dibuja. Todo gráfico debe tener título, nombre en los ejes y unidades.</p>
                            <pre class="codigo">
meses = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]
por_mes = envios.groupby("mes").size()

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(por_mes.index, por_mes.values, marker="o", color="#164a98")
ax.set_title("Envíos por mes, 2025")
ax.set_xlabel("Mes")
ax.set_ylabel("Cantidad de envíos")
ax.set_xticks(range(1, 13), meses)
ax.set_ylim(0)
ax.grid(axis="y", alpha=0.3)

fig.savefig(SALIDAS / "envios_mes.png", dpi=150, bbox_inches="tight")
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_lineas.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> La demanda es estable hasta octubre y crece en noviembre y diciembre.</p>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Guarde el gráfico con <code>savefig()</code> <strong>antes</strong> de <code>plt.show()</code>. Si se hace después, el archivo puede quedar en blanco.</p>
                            `,
                            nextButton: 'Siguiente: Barras: comparar categorías'
                        },
                        {
                            title: 'Barras: comparar categorías',
                            content: `<pre class="codigo">
a_tiempo = (envios.groupby("centro")["a_tiempo"].mean() * 100).sort_values()
colores = ["#c81f66" if v &lt; 50 else "#9aa5b1" for v in a_tiempo]

fig, ax = plt.subplots(figsize=(8, 4))
barras = ax.barh(a_tiempo.index, a_tiempo.values, color=colores)
ax.bar_label(barras, fmt="%.0f %%", padding=4)
ax.set_xlim(0, 100)
ax.set_title("Limón y Liberia entregan a tiempo menos de un tercio de sus envíos")
ax.set_xlabel("Entregas a tiempo (%)")
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_barras.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <ul>
                                <li>Ordene las barras por valor, salvo que las categorías tengan un orden propio.</li>
                                <li>Use barras horizontales si los nombres son largos.</li>
                                <li>Use un color fuerte solo para lo que quiere destacar.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            El eje de un gráfico de barras debe empezar en 0. Si se corta, una diferencia pequeña parece enorme.</p>
                            `,
                            nextButton: 'Siguiente: Histograma y dispersión'
                        },
                        {
                            title: 'Histograma y dispersión',
                            content: `<pre class="codigo">
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4))

# Histograma: cómo se distribuye una variable
ax1.hist(envios["horas_entrega"], bins=30, color="#1f6fa3", edgecolor="white")
ax1.axvline(envios["horas_entrega"].median(), color="#c81f66", linestyle="--", label="Mediana")
ax1.set_title("Distribución de las horas de entrega")
ax1.set_xlabel("Horas")
ax1.set_ylabel("Envíos")
ax1.legend()

# Dispersión: relación entre dos variables
ax2.scatter(envios["distancia_km"], envios["costo"], s=8, alpha=0.3, color="#164a98")
ax2.set_title("Distancia y costo")
ax2.set_xlabel("Distancia (km)")
ax2.set_ylabel("Costo (₡)")

fig.tight_layout()
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_histograma_dispersion.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> La mayoría de los envíos tarda entre 15 y 45 horas, y unos pocos pasan de 60. El costo sube con la distancia, pero a una misma distancia hay costos muy distintos: influyen otras variables, como el servicio y el peso.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Con miles de puntos, use <code>alpha</code> (transparencia) y un tamaño pequeño (<code>s</code>). Las zonas oscuras muestran dónde se concentran los datos.</p>
                            `,
                            nextButton: 'Siguiente: ¿Qué gráfico usar?'
                        },
                        {
                            title: '¿Qué gráfico usar?',
                            content: `<div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Pregunta</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Gráfico</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Matplotlib</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Seaborn</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cómo cambia en el tiempo?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Líneas</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ax.plot()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.lineplot()</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Qué categoría es mayor?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Barras</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ax.barh()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.barplot()</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cómo se distribuye?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Histograma</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ax.hist()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.histplot()</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cómo se compara la distribución entre grupos?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Caja o violín</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ax.boxplot()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.boxplot()</code></td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Se relacionan dos variables?</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Dispersión</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>ax.scatter()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.scatterplot()</code></td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">¿Cómo se cruzan dos categorías?</td>
                                <td style="padding:13px 12px;">Mapa de calor</td>
                                <td style="padding:13px 12px;"><code>ax.imshow()</code></td>
                                <td style="padding:13px 12px;"><code>sns.heatmap()</code></td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Evite los gráficos circulares con más de tres categorías y los efectos 3D: dificultan comparar.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Los catálogos oficiales muestran todos los tipos con su código: <a href="https://matplotlib.org/stable/plot_types/index.html" target="_blank" rel="noopener">Matplotlib</a> y <a href="https://seaborn.pydata.org/examples/index.html" target="_blank" rel="noopener">Seaborn</a>.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/tiposGraficos.png',
                            imageAlt: '',
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't5-seaborn',
                    label: 'Visualización avanzada con Seaborn',
                    steps: [
                        {
                            title: '¿Qué agrega Seaborn?',
                            content: `<p><strong>Seaborn</strong> está construida sobre Matplotlib. Recibe un DataFrame en formato largo y los nombres de las columnas; ella agrupa, asigna los colores y crea la leyenda.</p>
                            <pre class="codigo">
sns.set_theme(style="whitegrid", palette=["#164a98", "#c81f66", "#00928d", "#b8860b"])
orden = ["Económico", "Estándar", "Exprés"]

fig, ax = plt.subplots(figsize=(8, 4))
sns.histplot(data=envios, x="horas_entrega", hue="servicio", hue_order=orden,
             bins=40, element="step", ax=ax)
ax.set(title="Horas de entrega según el servicio", xlabel="Horas", ylabel="Envíos")
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_seaborn_hist.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Parámetro</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué hace</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>data=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El DataFrame</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>x=</code>, <code>y=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Columnas de cada eje</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>hue=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Columna que define el color</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>style=</code>, <code>size=</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Columna que define la forma o el tamaño del punto</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>ax=</code></td>
                                <td style="padding:13px 12px;">Ejes de Matplotlib donde se dibuja</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p><code>set_theme()</code> cambia el estilo de <strong>todos</strong> los gráficos que siguen. Los estilos disponibles son <code>whitegrid</code>, <code>darkgrid</code>, <code>white</code>, <code>dark</code> y <code>ticks</code>.</p>
                            `,
                            nextButton: 'Siguiente: Comparar distribuciones entre grupos'
                        },
                        {
                            title: 'Comparar distribuciones entre grupos',
                            content: `<pre class="codigo">
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4.5))
sns.boxplot(data=envios, x="servicio", y="horas_entrega", order=orden,
            color="#9cc8ff", fliersize=2, ax=ax1)
ax1.set(title="Caja: mediana, cuartiles y atípicos", xlabel="", ylabel="Horas")

sns.barplot(data=envios, x="servicio", y="satisfaccion", hue="lluvia",
            order=orden, errorbar=("ci", 95), ax=ax2)
ax2.set(title="Barras: promedio con intervalo de 95 %", xlabel="", ylabel="Satisfacción", ylim=(0, 5))
ax2.legend(title="¿Llovió?", loc="upper left", bbox_to_anchor=(1, 1))
fig.tight_layout()
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_cajas.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> El Exprés es el más rápido, pero también el de menor satisfacción: es probable que quien paga por rapidez sea más exigente. La lluvia reduce la satisfacción en los tres servicios, sobre todo en el Exprés.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La línea vertical sobre cada barra es el <strong>intervalo de confianza</strong>: muestra la incertidumbre del promedio. Cuando dos intervalos están lejos uno del otro, la diferencia difícilmente se debe al azar.</p>
                            `,
                            nextButton: 'Siguiente: Relaciones con varias variables'
                        },
                        {
                            title: 'Relaciones con varias variables',
                            content: `<pre class="codigo">
muestra = envios.sample(1200, random_state=42)      # menos puntos, más claridad

fig, ax = plt.subplots(figsize=(9, 5))
sns.scatterplot(data=muestra, x="distancia_km", y="costo", hue="servicio",
                hue_order=orden, size="peso_kg", sizes=(10, 160), alpha=0.6, ax=ax)
ax.set(title="El costo depende de la distancia, el servicio y el peso",
       xlabel="Distancia (km)", ylabel="Costo (₡)")
sns.move_legend(ax, "upper left", bbox_to_anchor=(1, 1))
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_burbujas.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> Un solo gráfico muestra cuatro variables. A igual distancia, el Exprés cuesta más, y los puntos grandes (paquetes pesados) quedan arriba de los pequeños.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            <code>sns.regplot()</code> agrega una línea de tendencia a la dispersión. Úselo cuando la relación sea aproximadamente recta.</p>
                            `,
                            nextButton: 'Siguiente: Un gráfico por grupo'
                        },
                        {
                            title: 'Un gráfico por grupo',
                            content: `<p>Cuando un gráfico tiene demasiadas líneas o colores, conviene repetirlo en paneles pequeños con la misma escala.</p>
                            <pre class="codigo">
mensual = (envios.groupby(["centro", "mes"])["a_tiempo"].mean() * 100).reset_index()

g = sns.relplot(data=mensual, x="mes", y="a_tiempo", col="centro", col_wrap=3,
                kind="line", marker="o", height=2.4, aspect=1.4)
g.set_titles("{col_name}")
g.set_axis_labels("Mes", "A tiempo (%)")
g.set(ylim=(0, 100), xticks=[1, 4, 7, 10])
g.savefig(SALIDAS / "a_tiempo_por_centro.png", dpi=150)
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_paneles.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> Limón y Liberia están por debajo del 50 % todo el año y empeoran a partir de agosto. En San José, la caída ocurre en diciembre, cuando aumenta la demanda.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Función de figura</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Para qué</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.relplot()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Dispersión y líneas en paneles</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><code>sns.catplot()</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cajas, barras y violines en paneles</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><code>sns.displot()</code></td>
                                <td style="padding:13px 12px;">Histogramas y densidades en paneles</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Estas tres funciones crean su propia figura: por eso no aceptan <code>ax=</code> y se guardan con <code>g.savefig()</code>.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't5-patrones',
                    label: 'Patrones, correlaciones y relaciones',
                    steps: [
                        {
                            title: 'Matriz de correlación',
                            content: `<p>La <strong>correlación</strong> mide qué tan fuerte es la relación entre dos variables numéricas, de −1 a 1. El mapa de calor permite revisarlas todas a la vez.</p>
                            <pre class="codigo">
variables = ["distancia_km", "peso_kg", "intentos", "horas_entrega", "costo", "satisfaccion"]
correlacion = envios[variables].corr()

# Ocultar la mitad repetida
mascara = np.triu(np.ones_like(correlacion, dtype=bool))

fig, ax = plt.subplots(figsize=(8, 5))
sns.heatmap(correlacion, mask=mascara, annot=True, fmt=".2f", cmap="vlag",
            vmin=-1, vmax=1, linewidths=1, ax=ax)
ax.grid(False)
ax.set_title("Correlación entre variables")
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_calor.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Valor (sin importar el signo)</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Relación lineal</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">0,7 a 1</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Fuerte</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">0,4 a 0,7</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Moderada</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">0,2 a 0,4</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Débil</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;">Menos de 0,2</td>
                                <td style="padding:13px 12px;">Muy débil o nula</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p><strong>Interpretación.</strong> El costo se relaciona con la distancia (0,66) y el peso (0,52). La satisfacción baja cuando aumentan los intentos (−0,45), las horas (−0,40) y la distancia (−0,34). Los rangos de la tabla son una guía: cada área usa los suyos.</p>
                            `,
                            nextButton: 'Siguiente: Cuando la correlación engaña'
                        },
                        {
                            title: 'Cuando la correlación engaña',
                            content: `<p>El coeficiente de Pearson solo mide relaciones en línea recta. <strong>Spearman</strong> trabaja con el orden de los valores y detecta cualquier relación que siempre suba o siempre baje.</p>
                            <pre class="codigo">
x = np.linspace(1, 10, 50)
ejemplos = pd.DataFrame({"x": x, "exponencial": np.exp(x), "curva_u": (x - 5.5) ** 2})

print(ejemplos.corr(method="pearson")["x"].round(2))
print(ejemplos.corr(method="spearman")["x"].round(2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
x              1.00
exponencial    0.72
curva_u       -0.00
Name: x, dtype: float64
x              1.00
exponencial    1.00
curva_u        0.01
Name: x, dtype: float64
</pre>
                            <p><strong>Interpretación.</strong> La relación exponencial es perfecta, pero Pearson la subestima. La curva en U también es perfecta y las dos medidas dan 0. Por eso siempre se <strong>grafica</strong> además de calcular.</p>
                            <p>Además, el promedio general puede ocultar lo que ocurre dentro de cada grupo. ¿Se relacionan las horas con el costo?</p>
                            <pre class="codigo">
print("General:", round(envios["horas_entrega"].corr(envios["costo"]), 2))
for servicio, grupo in envios.groupby("servicio"):
    print(servicio, round(grupo["horas_entrega"].corr(grupo["costo"]), 2))
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
General: 0.02
Económico 0.47
Estándar 0.48
Exprés 0.5
</pre>
                            <p><strong>Interpretación.</strong> En general parece que no hay relación (0,02), pero dentro de cada servicio es moderada (cerca de 0,5). Se anulan al mezclarlos porque el Exprés es caro y rápido, y el Económico es barato y lento.</p>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            <strong>Correlación no es causa.</strong> Dos variables pueden moverse juntas porque una tercera afecta a ambas. En Costa Rica, la venta de paraguas y los accidentes de tránsito aumentan en los mismos meses, pero la causa de ambos es la lluvia.</p>
                            `,
                            nextButton: 'Siguiente: Buscar patrones en el tiempo'
                        },
                        {
                            title: 'Buscar patrones en el tiempo',
                            content: `<pre class="codigo">
dias = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
calor = pd.crosstab(envios["fecha"].dt.dayofweek, envios["mes"])
calor.index = dias

fig, ax = plt.subplots(figsize=(10, 4))
sns.heatmap(calor, cmap="Blues", annot=True, fmt="d", linewidths=0.5, ax=ax)
ax.set(title="Envíos por día de la semana y mes", xlabel="Mes", ylabel="")
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_calor_tiempo.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> Se ven dos patrones a la vez: el domingo es el día con menos envíos en todo el año, y diciembre es el mes con más carga, sobre todo al inicio de la semana. Una parte se debe al calendario: diciembre de 2025 tuvo cinco lunes, cinco martes y cinco miércoles.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Patrón</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Qué significa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Tendencia</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Sube o baja durante un periodo largo</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Estacionalidad</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Se repite cada cierto tiempo: cada semana, cada diciembre</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Ruido</td>
                                <td style="padding:13px 12px;">Variación sin un patrón</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Explorar todas las relaciones a la vez'
                        },
                        {
                            title: 'Explorar todas las relaciones a la vez',
                            content: `<p><code>pairplot()</code> dibuja la dispersión de cada par de variables y, en la diagonal, la distribución de cada una. Es útil al inicio de un análisis con pocas variables.</p>
                            <pre class="codigo">
g = sns.pairplot(muestra, vars=["distancia_km", "costo", "horas_entrega"],
                 hue="servicio", hue_order=orden, height=2.2,
                 plot_kws={"s": 12, "alpha": 0.5})
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_pares.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Interpretación.</strong> Los servicios se diferencian en las horas de entrega y, en menor medida, en el costo. En la distancia no: los tres se usan para envíos cortos y largos.</p>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Con más de 5 o 6 variables el gráfico se vuelve ilegible y lento. Primero revise la matriz de correlación y elija las más interesantes.</p>
                            `,
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't5-reportes',
                    label: 'Reportes visuales',
                    steps: [
                        {
                            title: 'Del gráfico al mensaje',
                            content: `<p>Un gráfico para <strong>explorar</strong> lo usa quien analiza; un gráfico para <strong>comunicar</strong> lo lee otra persona, en pocos segundos. Debe decir una sola cosa.</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">En lugar de...</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Conviene...</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Título: «Satisfacción por intentos»</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Título con el hallazgo: «Cada intento fallido baja la satisfacción casi un punto»</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Un color distinto para cada barra</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Gris para el contexto y un color para lo importante</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Leyenda con códigos: <code>srv_exp</code></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Nombres claros: «Exprés»</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Muchos decimales: 69,7425 %</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Los necesarios: 70 %</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Depender solo del color</td>
                                <td style="padding:13px 12px;">Agregar etiquetas: no todas las personas distinguen los colores</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <pre class="codigo">
sns.set_theme(style="white")
satisfaccion = envios.groupby("intentos")["satisfaccion"].mean()

fig, ax = plt.subplots(figsize=(7, 4))
barras = ax.bar(["1 intento", "2 intentos", "3 intentos"], satisfaccion.values,
                color=["#9aa5b1", "#9aa5b1", "#c81f66"], width=0.6)
ax.bar_label(barras, fmt="%.1f", fontsize=13, padding=3)
ax.set_title("Cada intento fallido baja la satisfacción casi un punto", loc="left", fontweight="bold")
ax.set_ylabel("Satisfacción promedio (1 a 5)")
ax.set_ylim(0, 5)
sns.despine()
fig.text(0.01, -0.03, "Fuente: registro de envíos, 2025 (datos simulados)", fontsize=9, color="#555555")
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_mensaje.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            `,
                            nextButton: 'Siguiente: Crear un tablero'
                        },
                        {
                            title: 'Crear un tablero',
                            content: `<p>Un <strong>tablero</strong> reúne los gráficos que responden una misma pregunta. Este apoya una decisión: ¿dónde mejorar primero el servicio?</p>
                            <pre class="codigo">
fig, ejes = plt.subplots(2, 2, figsize=(14, 9))

sns.barplot(x=a_tiempo.values, y=a_tiempo.index, hue=a_tiempo.index,
            palette=colores, legend=False, ax=ejes[0, 0])
ejes[0, 0].set(title="¿Qué centros fallan más?", xlabel="Entregas a tiempo (%)", ylabel="", xlim=(0, 100))

distancia = envios.groupby("centro")["distancia_km"].median().reindex(a_tiempo.index)
sns.scatterplot(x=distancia, y=a_tiempo, s=120, color="#164a98", ax=ejes[0, 1])
for centro, altura in [("Limón", -14), ("Liberia", 8)]:
    ejes[0, 1].annotate(centro, (distancia[centro], a_tiempo[centro]),
                        xytext=(-12, altura), textcoords="offset points", ha="right")
ejes[0, 1].set(title="¿Influye la distancia?", xlabel="Distancia mediana (km)",
               ylabel="A tiempo (%)", ylim=(0, 100))

cruce = envios.pivot_table(values="a_tiempo", index="centro", columns="servicio") * 100
sns.heatmap(cruce.loc[a_tiempo.index], annot=True, fmt=".0f", cmap="PiYG", vmin=0, vmax=100,
            cbar=False, ax=ejes[1, 0])
ejes[1, 0].set(title="¿En qué servicio? (% a tiempo)", xlabel="", ylabel="")

sns.barplot(data=envios, x="intentos", y="satisfaccion", color="#1f6fa3", ax=ejes[1, 1])
ejes[1, 1].set(title="¿Qué molesta al cliente?", xlabel="Intentos de entrega",
               ylabel="Satisfacción", ylim=(0, 5))

fig.suptitle("¿Dónde mejorar primero el servicio de entrega?", fontsize=18, fontweight="bold")
fig.tight_layout()
fig.savefig(SALIDAS / "tablero.png", dpi=150)
plt.show()
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/graf_tablero.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            <p><strong>Conclusión.</strong> Conviene empezar por el servicio Exprés de Limón y Liberia. Sus destinos están a una distancia mediana tres veces mayor, así que la promesa de 18 horas no es realista: se puede ampliar el plazo o abrir un punto de distribución intermedio.</p>
                            `,
                            nextButton: 'Siguiente: Generar un reporte en HTML'
                        },
                        {
                            title: 'Generar un reporte en HTML',
                            content: `<p>Un reporte que se genera con código se puede repetir cada mes sin copiar y pegar. <code>to_html()</code> convierte una tabla en HTML, y el archivo se abre en cualquier navegador.</p>
                            <pre class="codigo">
resumen = envios.groupby("centro").agg(
    Envíos=("id_envio", "count"),
    Horas=("horas_entrega", "median"),
    Satisfacción=("satisfaccion", "mean")
).round(1)

html = f"""&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Reporte de entregas 2025&lt;/title&gt;
  &lt;style&gt;
    body {{ font-family: Arial, sans-serif; max-width: 960px; margin: 40px auto; }}
    h1 {{ color: #164a98; }}
    table {{ border-collapse: collapse; }}
    th, td {{ border: 1px solid #d2d2d2; padding: 8px 14px; }}
    img {{ width: 100%; }}
  &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Reporte de entregas 2025&lt;/h1&gt;
  &lt;p&gt;Se entregó a tiempo el &lt;strong&gt;{envios["a_tiempo"].mean():.0%}&lt;/strong&gt;
     de {len(envios)} envíos.&lt;/p&gt;
  &lt;img src="tablero.png" alt="Limón y Liberia tienen el menor porcentaje de entregas a tiempo"&gt;
  &lt;h2&gt;Resumen por centro&lt;/h2&gt;
  {resumen.to_html()}
  &lt;h2&gt;Recomendación&lt;/h2&gt;
  &lt;p&gt;Ampliar el plazo del servicio Exprés en Limón y Liberia.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;"""

(SALIDAS / "reporte.html").write_text(html, encoding="utf-8")
print("Reporte creado en", SALIDAS.name)
</pre>
                            <p style="margin-top:14px; font-weight:600; color:#164a98;">Resultado</p>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Reporte creado en salidas
</pre>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Dentro de un f-string, las llaves de CSS se escriben dobles: <code>{{ }}</code>. En Colab, descargue la carpeta <code>salidas</code> completa, porque el reporte necesita la imagen del tablero. Para entregarlo en PDF, ábralo en el navegador y use la opción de imprimir.</p>
                            `,
                            nextButton: 'Siguiente: Lista de verificación de un análisis'
                        },
                        {
                            title: 'Lista de verificación de un análisis',
                            content: `<p>Antes de entregar un análisis, revise que cumpla con lo siguiente:</p>
                            <div style="overflow-x:auto; margin-top:14px; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; margin:0; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Aspecto</th>
                                <th scope="col" style="padding:14px 12px; background:#1f6fa3; color:#fff; text-align:left;">Preguntas</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Carga y limpieza</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Se documentó qué se corrigió, cuántas filas afectó y por qué? ¿El archivo original quedó intacto?</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Análisis exploratorio y estadístico</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Cada resultado responde una pregunta? ¿Se usó la medida adecuada y se indicó la cantidad de datos?</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Python y SQL</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿Las consultas extraen solo lo necesario y usan parámetros? ¿El código está en funciones y se ejecuta de principio a fin?</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Visualización</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">¿El tipo de gráfico corresponde a la pregunta? ¿Tiene título, unidades y fuente?</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;">Conclusiones</td>
                                <td style="padding:13px 12px;">¿Hay una recomendación concreta? ¿Se mencionan las limitaciones de los datos?</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Pida a otra persona que vea cada gráfico durante cinco segundos y diga qué entendió. Si no menciona el hallazgo principal, cambie el título o simplifique el gráfico.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/checklist.png',
                            imageAlt: '',
                            nextButton: ''
                        }
                    ]
                },
                {
                    id: 't5-ejercicios',
                    label: 'Ejercicios del tema 5',
                    steps: [
                        {
                            title: 'Ejercicio 5.1. Transformar y graficar el consumo de agua',
                            content: `<p><strong>Objetivo.</strong> Transformar datos entre formato largo y ancho, y mostrar su evolución con Matplotlib.</p>
                            <p><strong>Contexto.</strong> La municipalidad quiere publicar cómo cambió el consumo residencial de cada distrito durante el año.</p>
                            <p><strong>Datos.</strong> <code>agua_limpia.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_5.ipynb</code>, buscar la celda del ejercicio 5.1.</li>
                                <li>Leer <code>agua_limpia.csv</code>, que se crea en el ejercicio 2.2 y viene incluido en los datos, y conservar solo los medidores residenciales.</li>
                                <li>Crear una tabla <strong>ancha</strong> con el consumo promedio: meses en las filas y distritos en las columnas.</li>
                                <li>Graficar una línea por distrito con Matplotlib, sin Seaborn.</li>
                                <li>Escribir un título que diga el hallazgo y agregar unidades y leyenda.</li>
                                <li>Guardar la figura en <code>salidas/agua.png</code>.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
distrito  Curridabat  Granadilla  Sánchez  Tirrases
mes
1               17.7        17.8     19.9      17.6
2               20.6        21.1     23.0      20.3
3               21.0        21.5     23.5      21.0
4               20.7        21.3     24.2      21.2
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/ej_5_1.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd

DATOS = Path("datos")
SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)

agua = pd.read_csv(DATOS / "agua_limpia.csv")
viviendas = agua[agua["tipo"] == "Residencial"]
ancho = viviendas.pivot_table(values="consumo_m3", index="mes", columns="distrito")
print(ancho.head(4).round(1))

fig, ax = plt.subplots(figsize=(9, 4.5))
for distrito in ancho.columns:
    ax.plot(ancho.index, ancho[distrito], marker="o", label=distrito)
ax.axvspan(1.5, 4.5, color="#ffc63e", alpha=0.2)      # resaltar febrero a abril
ax.set_title("El consumo de agua aumenta de febrero a abril en todos los distritos")
ax.set_xlabel("Mes")
ax.set_ylabel("Consumo promedio por vivienda (m³)")
ax.set_xticks(range(1, 13))
ax.set_ylim(0)
ax.legend(ncols=4, loc="lower center")
fig.savefig(SALIDAS / "agua.png", dpi=150, bbox_inches="tight")
plt.show()
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 5.2'
                        },
                        {
                            title: 'Ejercicio 5.2. Corregir un gráfico',
                            content: `<p><strong>Objetivo.</strong> Mejorar un gráfico que comunica mal, aplicando criterios de visualización.</p>
                            <p><strong>Contexto.</strong> Un colega graficó el alquiler promedio por zona con este código: <code>medias = alquileres.groupby("zona")["alquiler_miles"].mean()</code>, <code>plt.bar(medias.index, medias.values, color=["red", "blue", "green", "yellow", "purple"])</code>, <code>plt.ylim(380, 600)</code>, <code>plt.title("Gráfico 1")</code>.</p>
                            <p><strong>Datos.</strong> <code>alquileres.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_5.ipynb</code>, buscar la celda del ejercicio 5.2.</li>
                                <li>Ejecutar el código original y anotar en comentarios al menos cuatro problemas.</li>
                                <li>Crear una versión corregida que destaque la zona más cara.</li>
                                <li>Agregar el valor de cada barra.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>

                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/ej_5_2.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

DATOS = Path("datos")
SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)

alquileres = pd.read_csv(DATOS / "alquileres.csv")

# Problemas: 1) el eje empieza en 380 y exagera las diferencias; 2) las barras
# no están ordenadas; 3) los colores no significan nada; 4) el título no
# informa; 5) el eje no tiene nombre ni unidades.

medias = alquileres.groupby("zona")["alquiler_miles"].mean().sort_values()
colores = ["#9aa5b1"] * (len(medias) - 1) + ["#c81f66"]

fig, ax = plt.subplots(figsize=(8, 4))
barras = ax.barh(medias.index, medias.values, color=colores)
ax.bar_label(barras, fmt="₡%.0f mil", padding=4)
ax.set_xlim(0, medias.max() * 1.15)
diferencia = medias.iloc[-1] / medias.iloc[:-1].mean() - 1
ax.set_title(f"Alquilar en {medias.index[-1]} cuesta {diferencia:.0%} más que en las otras zonas")
ax.set_xlabel("Alquiler mensual promedio (miles de colones)")
sns.despine()
plt.show()
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 5.3'
                        },
                        {
                            title: 'Ejercicio 5.3. La correlación que cambia de signo',
                            content: `<p><strong>Objetivo.</strong> Detectar relaciones entre variables y analizarlas por grupo con Seaborn.</p>
                            <p><strong>Contexto.</strong> Al estudiar pingüinos, alguien afirmó: «los que tienen el pico más largo lo tienen menos alto».</p>
                            <p><strong>Datos.</strong> <code>penguins.csv</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_5.ipynb</code>, buscar la celda del ejercicio 5.3.</li>
                                <li>Leer <code>penguins.csv</code> y calcular la correlación general entre <code>bill_length_mm</code> y <code>bill_depth_mm</code>.</li>
                                <li>Calcular la misma correlación dentro de cada especie.</li>
                                <li>Crear dos gráficos en una figura: a la izquierda, todos los datos con una línea de tendencia (<code>regplot</code>); a la derecha, los puntos con un color y una línea por especie.</li>
                                <li>Explicar en un comentario por qué la afirmación es engañosa.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
General: -0.24
Adelie 0.39
Chinstrap 0.65
Gentoo 0.64
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/ej_5_3.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

DATOS = Path("datos")
SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)

pinguinos = pd.read_csv(DATOS / "penguins.csv").dropna(subset=["bill_length_mm"])
largo, alto = "bill_length_mm", "bill_depth_mm"

print("General:", round(pinguinos[largo].corr(pinguinos[alto]), 2))

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4.5), sharey=True)
sns.regplot(data=pinguinos, x=largo, y=alto, color="#7c7b75", scatter_kws={"s": 15}, ax=ax1)
ax1.set(title="Todos juntos: la relación parece negativa", xlabel="Largo del pico (mm)", ylabel="Alto del pico (mm)")

for (especie, grupo), color in zip(pinguinos.groupby("species"), ["#164a98", "#c81f66", "#00928d"]):
    print(especie, round(grupo[largo].corr(grupo[alto]), 2))
    sns.regplot(data=grupo, x=largo, y=alto, color=color, label=especie,
                scatter_kws={"s": 15}, ax=ax2)
ax2.set(title="Por especie: la relación es positiva", xlabel="Largo del pico (mm)", ylabel="")
ax2.legend()
fig.tight_layout()
plt.show()

# La afirmación es engañosa: Gentoo tiene el pico largo y bajo, y Adelie lo
# tiene corto y alto. Al mezclarlas aparece una relación negativa que no
# existe dentro de ninguna especie. Se conoce como paradoja de Simpson.
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 5.4'
                        },
                        {
                            title: 'Ejercicio 5.4. Patrones de ausencia en la clínica',
                            content: `<p><strong>Objetivo.</strong> Integrar SQL, transformación y mapas de calor para detectar patrones.</p>
                            <p><strong>Contexto.</strong> La clínica quiere saber en qué combinaciones de día y anticipación se pierden más citas, para decidir cuándo enviar recordatorios.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_5.ipynb</code>, buscar la celda del ejercicio 5.4.</li>
                                <li>Extraer de <code>clinica.db</code> la fecha, los días de anticipación y el estado de las citas.</li>
                                <li>Normalizar el estado, convertir la fecha (día/mes/año) y excluir las canceladas.</li>
                                <li>Crear el nombre del día y los rangos de anticipación 0–7, 8–21, 22–35 y 36–45.</li>
                                <li>Crear una tabla con el porcentaje de ausencias por día y rango, y otra con la cantidad de citas.</li>
                                <li>Mostrar el porcentaje en un mapa de calor.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
anticipacion  0-7  8-21  22-35  36-45
dia
Lunes         129   217    216    150
Martes        136   228    225    133
Miércoles     132   232    205    138
Jueves         78   166    181    116
Viernes        98   150    161    118
Sábado         94   183    186    123
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/ej_5_4.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <pre class="codigo">
import sqlite3
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

DATOS = Path("datos")
SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)

conexion = sqlite3.connect(DATOS / "clinica.db")
citas = pd.read_sql("SELECT fecha, dias_anticipacion, estado FROM citas", conexion)
conexion.close()

citas["estado"] = citas["estado"].str.strip().str.capitalize()
citas["fecha"] = pd.to_datetime(citas["fecha"], format="%d/%m/%Y")
citas = citas[citas["estado"] != "Cancelada"].copy()
citas["ausente"] = (citas["estado"] == "Ausente") * 100

dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
nombres = citas["fecha"].dt.dayofweek.map(dict(enumerate(dias)))
citas["dia"] = pd.Categorical(nombres, categories=dias, ordered=True)
citas["anticipacion"] = pd.cut(citas["dias_anticipacion"], bins=[-1, 7, 21, 35, 45],
                               labels=["0-7", "8-21", "22-35", "36-45"])

porcentaje = citas.pivot_table(values="ausente", index="dia", columns="anticipacion", observed=True)
cantidad = pd.crosstab(citas["dia"], citas["anticipacion"])
print(cantidad)

fig, ax = plt.subplots(figsize=(8, 4.5))
sns.heatmap(porcentaje, annot=True, fmt=".0f", cmap="PuRd", linewidths=1,
            cbar_kws={"label": "Ausencias (%)"}, ax=ax)
ax.set(title="Las ausencias aumentan con los días de anticipación",
       xlabel="Días entre la reserva y la cita", ylabel="")
ax.tick_params(axis="y", rotation=0)
plt.show()
</pre>
                            </details>
                            `,
                            nextButton: 'Siguiente: Ejercicio 5.5'
                        },
                        {
                            title: 'Ejercicio 5.5. Reporte integrador',
                            content: `<p><strong>Objetivo.</strong> Crear un reporte visual completo que comunique hallazgos y apoye una decisión.</p>
                            <p><strong>Contexto.</strong> La dirección de la clínica pide una página con la situación de 2025 y una recomendación. Este ejercicio une los cinco temas del curso.</p>
                            <p><strong>Datos.</strong> <code>clinica.db</code>.</p>
                            <p style="margin-top:16px; font-weight:600; color:#164a98;">Qué debe hacer</p>
                            <ol>
                                <li>En el cuaderno <code>Tema_5.ipynb</code>, buscar la celda del ejercicio 5.5.</li>
                                <li>Extraer de <code>clinica.db</code> las citas con su especialidad y limpiarlas.</li>
                                <li>Calcular tres indicadores: citas atendidas, porcentaje de ausencias e ingreso perdido por ausencias. Use como precio la mediana del <code>monto</code> de las citas atendidas de cada especialidad.</li>
                                <li>Crear un tablero de 2 × 2 con cuatro gráficos de al menos tres tipos distintos. El título de cada uno debe ser una pregunta.</li>
                                <li>Generar <code>salidas/reporte_clinica.html</code> con los indicadores, el tablero, una tabla resumen y una recomendación.</li>
                            </ol>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver resultado esperado</summary>
                            <pre class="codigo" style="background:#f3f9ff; color:#1f2d3d; border:1px solid #9cc8ff; margin-top:6px;">
Citas atendidas: 2857
Ausencias: 23.4%
Ingreso perdido: ₡30.6 millones
</pre>
                            <img src="https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Microcursos/SINT-665/imgs/ej_5_5.png" alt="" style="display:block; width:100%; max-width:720px; height:auto; margin-top:14px; border:1px solid #dceeff; border-radius:12px;">
                            </details>
                            <details style="margin-top:14px; border:1px solid #9cc8ff; border-radius:10px; padding:12px 16px; background:#ffffff;">
                            <summary style="cursor:pointer; font-weight:600; color:#164a98;">Ver solución</summary>
                            <p>Esta es una de varias soluciones posibles: su tablero puede tener otros gráficos.</p>
                            <pre class="codigo">
import sqlite3
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

DATOS = Path("datos")
SALIDAS = Path("salidas")
SALIDAS.mkdir(exist_ok=True)


def cargar():
    """Extrae las citas con su especialidad y normaliza los formatos."""
    conexion = sqlite3.connect(DATOS / "clinica.db")
    datos = pd.read_sql("""
        SELECT c.fecha, c.dias_anticipacion, c.estado, c.monto, m.especialidad
        FROM citas AS c JOIN medicos AS m ON m.id_medico = c.id_medico
    """, conexion)
    conexion.close()
    datos["estado"] = datos["estado"].str.strip().str.capitalize()
    datos["fecha"] = pd.to_datetime(datos["fecha"], format="%d/%m/%Y")
    datos["mes"] = datos["fecha"].dt.month
    datos["ausente"] = (datos["estado"] == "Ausente").astype(int)

    # Precio de cada especialidad según lo cobrado en las citas atendidas
    precios = datos[datos["estado"] == "Atendida"].groupby("especialidad")["monto"].median()
    datos["perdido"] = datos["especialidad"].map(precios) * datos["ausente"]
    return datos


def calcular_indicadores(datos):
    return {
        "Citas atendidas": f"{(datos['estado'] == 'Atendida').sum()}",
        "Ausencias": f"{datos['ausente'].mean():.1%}",
        "Ingreso perdido": f"₡{datos['perdido'].sum() / 1e6:.1f} millones"
    }


def crear_tablero(datos):
    sns.set_theme(style="whitegrid")
    fig, ejes = plt.subplots(2, 2, figsize=(14, 9))

    mensual = datos.groupby("mes")["ausente"].mean() * 100
    ejes[0, 0].plot(mensual.index, mensual.values, marker="o", color="#164a98")
    ejes[0, 0].set(title="¿Cambian las ausencias durante el año?", xlabel="Mes",
                   ylabel="Ausencias (%)", ylim=(0, 40), xticks=range(1, 13))

    perdido = datos.groupby("especialidad")["perdido"].sum().sort_values() / 1e6
    barras = ejes[0, 1].barh(perdido.index, perdido.values, color="#c81f66")
    ejes[0, 1].bar_label(barras, fmt="%.1f", padding=3)
    ejes[0, 1].set(title="¿Dónde se pierde más ingreso?", xlabel="Millones de colones")

    sns.boxplot(data=datos, x="estado", y="dias_anticipacion", color="#9cc8ff", ax=ejes[1, 0])
    ejes[1, 0].set(title="¿Influye la anticipación?", xlabel="", ylabel="Días de anticipación")

    cruce = pd.crosstab(datos["especialidad"], datos["estado"], normalize="index") * 100
    sns.heatmap(cruce, annot=True, fmt=".0f", cmap="Blues", cbar=False, ax=ejes[1, 1])
    ejes[1, 1].set(title="¿Cómo terminan las citas? (%)", xlabel="", ylabel="")

    fig.suptitle("Clínica 2025: ¿cómo reducir las ausencias?", fontsize=18, fontweight="bold")
    fig.tight_layout()
    fig.savefig(SALIDAS / "tablero_clinica.png", dpi=150)


def crear_reporte(datos, indicadores):
    resumen = datos.groupby("especialidad").agg(
        Citas=("estado", "count"), Ausencias=("ausente", "sum"), Perdido=("perdido", "sum"))
    lista = "".join(f"&lt;li&gt;{n}: &lt;strong&gt;{v}&lt;/strong&gt;&lt;/li&gt;" for n, v in indicadores.items())
    html = f"""&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;&lt;meta charset="UTF-8"&gt;&lt;title&gt;Reporte de la clínica 2025&lt;/title&gt;&lt;/head&gt;
&lt;body style="font-family: Arial, sans-serif; max-width: 960px; margin: 40px auto;"&gt;
  &lt;h1&gt;Reporte de la clínica 2025&lt;/h1&gt;
  &lt;ul&gt;{lista}&lt;/ul&gt;
  &lt;img src="tablero_clinica.png" style="width: 100%"
       alt="Las citas con ausencia se reservaron con más anticipación que las atendidas"&gt;
  {resumen.to_html()}
  &lt;h2&gt;Recomendación&lt;/h2&gt;
  &lt;p&gt;Enviar un recordatorio a las citas reservadas con más de 21 días de anticipación.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;"""
    (SALIDAS / "reporte_clinica.html").write_text(html, encoding="utf-8")


citas = cargar()
indicadores = calcular_indicadores(citas)
for nombre, valor in indicadores.items():
    print(f"{nombre}: {valor}")
crear_tablero(citas)
crear_reporte(citas, indicadores)
plt.show()
</pre>
                            </details>
                            `,
                            nextButton: ''
                        }
                    ]
                }
            ]
        }
    ]
};
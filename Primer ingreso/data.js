const data = {
    // Pantalla de bienvenida
    welcome: {
        title: 'Le damos la bienvenida <br> a la Universidad CENFOTEC',
        image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/bienvenida.png',
        description: 'Usted inicia una etapa en la que es protagonista de su aprendizaje. Esta presentación reúne lo que necesita saber desde el primer día: las herramientas que usará, las normas académicas, el uso responsable de la inteligencia artificial, los principios éticos de la Universidad y algunas claves para tener éxito.',
        instruction: 'Seleccione cada pestaña para acceder a la información'
    },
    // Temas, subtemas y pasos
    temas: [
        // =====================================================================
        // SECCIÓN 1. BIENVENIDA
        // =====================================================================
        {
            id: 'tema_001',
            label: 'Bienvenida',
            subtemas: [
                {
                    id: 'bv-etapa',
                    label: 'Una nueva etapa',
                    steps: [
                        {
                            title: 'Usted es protagonista de su aprendizaje',
                            content: `<p>Ingresar a la universidad significa asumir un papel más activo. Sus docentes guían, acompañan y retroalimentan; usted organiza su tiempo, estudia de forma constante y busca ayuda cuando la necesita.</p>
                            <p>En esta presentación encontrará:</p>
                            <ul>
                                <li><strong>Herramientas y canales:</strong> dónde están sus cursos y cómo comunicarse.</li>
                                <li><strong>Normas académicas:</strong> asistencia, evaluación, apelaciones y trámites.</li>
                                <li><strong>Inteligencia artificial:</strong> cómo usarla de forma responsable.</li>
                                <li><strong>Ética e integridad:</strong> los principios que guían la vida universitaria.</li>
                                <li><strong>Claves para el éxito:</strong> hábitos que marcan la diferencia desde la primera semana.</li>
                            </ul>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/nuevaEtapa.png',
                            imageAlt: 'Estudiante que inicia su vida universitaria',
                            nextButton: 'Siguiente: Lo que cambia en la universidad'
                        },
                        {
                            title: 'Lo que cambia en la universidad',
                            content: `<p>Estas son algunas de las responsabilidades que asume desde el primer día:</p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Aspecto</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Lo que se espera de usted</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Tiempo</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Organizar su horario de estudio, además de las horas de clase.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Información</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Revisar el programa de cada curso y Moodle: ahí están las fechas y las instrucciones.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Estudio</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Practicar de forma constante, no solo antes de una evaluación.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><strong>Dudas</strong></td>
                                <td style="padding:13px 12px;">Preguntar a tiempo y consultar a sus docentes por los canales oficiales.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Cada miembro de la comunidad universitaria es responsable de conocer, respetar y cumplir la normativa de la Universidad (Reglamento Académico, art. 2).</p>
                            `
                        }
                    ]
                },
                {
                    id: 'bv-modalidades',
                    label: 'Modalidades de estudio',
                    steps: [
                        {
                            title: 'Clases presenciales y virtuales',
                            content: `<p>La Universidad imparte cursos en modalidad presencial y virtual. Cada una tiene sus propios recursos y exige hábitos distintos.</p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Modalidad</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué la caracteriza</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Recursos de apoyo</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><i class="fa-solid fa-chalkboard-user" style="color:#164a98; margin-right:6px;" aria-hidden="true"></i><strong>Presencial</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Acompañamiento oportuno del docente y clases dinámicas (art. 6.a).</td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Instalaciones, laboratorios de cómputo, biblioteca, equipo tecnológico y plataformas educativas (art. 6.b).</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px;"><i class="fa-solid fa-laptop" style="color:#164a98; margin-right:6px;" aria-hidden="true"></i><strong>Virtual</strong></td>
                                <td style="padding:13px 12px;">El aula virtual es el espacio principal; incluye aprendizaje autónomo y sesiones sincrónicas (art. 7.a y 7.e).</td>
                                <td style="padding:13px 12px;">Plataformas educativas, mensajería, catálogos digitales y bases de datos de la Biblioteca (art. 7.b).</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            La modalidad virtual se caracteriza por la flexibilidad, el aprendizaje activo, la autorregulación y el trabajo colaborativo (art. 7.c): organizar su tiempo es clave.</p>
                            `
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // SECCIÓN 2. HERRAMIENTAS Y CANALES
        // =====================================================================
        {
            id: 'tema_002',
            label: 'Herramientas',
            subtemas: [
                {
                    id: 'hc-moodle',
                    label: 'Moodle: su aula virtual',
                    steps: [
                        {
                            title: 'Todo su curso en un solo lugar',
                            content: `<p>Moodle es la plataforma donde encontrará cada uno de sus cursos. Ahí está el <strong>programa del curso</strong>, disponible durante todo el periodo (Reglamento Académico, art. 19), y, según el curso:</p>
                            <ul>
                                <li>los materiales y las actividades de cada semana;</li>
                                <li>las <strong>entregas</strong> de las evaluaciones, con su fecha límite;</li>
                                <li>sus <strong>calificaciones parciales</strong>, que usted tiene derecho a conocer (art. 21.f).</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Ingrese a Moodle varias veces por semana. Una actividad que no se entrega en la fecha programada obtiene una nota de 0 (art. 21.g).</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/moodle.png',
                            imageAlt: 'Estudiante que revisa su aula virtual en una computadora portátil'
                        }
                    ]
                },
                {
                    id: 'hc-correo',
                    label: 'Correo institucional',
                    steps: [
                        {
                            title: 'El canal oficial de comunicación',
                            content: `<p>Use su <strong>correo institucional</strong> para comunicarse con sus docentes. Por ese medio se presentan, por ejemplo, las justificaciones de ausencia, en un plazo máximo de <strong>7 días naturales</strong> (Reglamento Académico, art. 22.d).</p>
                            <p>Un correo claro se responde más rápido:</p>
                            <ol>
                                <li><strong>Asunto:</strong> código del curso, grupo y tema. Por ejemplo: <em>[código del curso], grupo 2: justificación de ausencia del 14 de enero</em>.</li>
                                <li><strong>Saludo</strong> formal.</li>
                                <li><strong>Mensaje breve</strong> con la información necesaria y, si corresponde, los documentos adjuntos.</li>
                                <li><strong>Despedida</strong> con su nombre completo.</li>
                            </ol>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Revise su correo institucional con frecuencia para no perderse avisos importantes de sus cursos.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/correo.png',
                            imageAlt: 'Persona que escribe un correo electrónico en su computadora'
                        }
                    ]
                },
                {
                    id: 'hc-ayuda',
                    label: 'Dónde encontrar respuestas',
                    steps: [
                        {
                            title: 'Centro de Asistencia, biblioteca y calendario',
                            content: `<p>El <strong>Centro de Asistencia</strong> reúne artículos de ayuda y las normativas institucionales, como los reglamentos y el Código de Ética.</p>
                            <p><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/normativas-institucionales/reglamentos-conesup" target="_blank" rel="noopener">Ver los reglamentos en el Centro de Asistencia <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            <p>La <strong>Biblioteca</strong> ofrece catálogos digitales y bases de datos que apoyan sus cursos (Reglamento Académico, art. 7.b).</p>
                            <p>El <strong>calendario académico</strong> define las fechas de los trámites: matrícula, cambio de grupo, retiro de cursos y solicitudes como la prueba de suficiencia (arts. 15, 16 y 31).</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Anote en su agenda las fechas límite del calendario académico: los trámites deben hacerse dentro de los plazos establecidos.</p>
                            `
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // SECCIÓN 3. NORMAS ACADÉMICAS (REGLAMENTO ACADÉMICO)
        // =====================================================================
        {
            id: 'tema_003',
            label: 'Normas académicas',
            subtemas: [
                {
                    id: 'na-programa',
                    label: 'Programa del curso',
                    steps: [
                        {
                            title: 'La guía de cada curso',
                            content: `<p>El programa describe lo que va a aprender y cómo se le va a evaluar. Su docente lo presenta en la primera clase y queda disponible en Moodle durante todo el periodo (Reglamento Académico, arts. 19 y 20).</p>
                            <p>Incluye, entre otros elementos (art. 18):</p>
                            <ul>
                                <li>los objetivos o competencias y los contenidos;</li>
                                <li>la metodología y el cronograma;</li>
                                <li>el sistema de evaluación, con el porcentaje de cada actividad;</li>
                                <li>las horas lectivas, las horas extraclase y los créditos;</li>
                                <li>la bibliografía.</li>
                            </ul>
                            <p>Su nota final se obtiene ponderando las notas parciales con los porcentajes del programa (art. 23). Tanto el estudiantado como el personal docente deben respetar lo aprobado en el programa (art. 12).</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Lea el programa de cada curso durante la primera semana y anote en su agenda las fechas de las evaluaciones.</p>
                            `
                        }
                    ]
                },
                {
                    id: 'na-asistencia',
                    label: 'Asistencia',
                    steps: [
                        {
                            title: 'Asistencia y puntualidad',
                            content: `<p>La asistencia es obligatoria y usted debe presentarse puntualmente en el horario establecido (Reglamento Académico, art. 22.a y 22.b).</p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Cifra</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué significa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff; white-space:nowrap;"><strong>85 %</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Asistencia mínima a las clases del curso. Por debajo, se reprueba el curso por ausencias (art. 22.c).</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff; white-space:nowrap;"><strong>75 %</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Tiempo mínimo de permanencia en cada clase. Si permanece menos, se considera ausencia (art. 22.b).</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff; white-space:nowrap;"><strong>15 %</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Máximo de clases que puede justificar (art. 22.d).</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; white-space:nowrap;"><strong>7 días naturales</strong></td>
                                <td style="padding:13px 12px;">Plazo para presentar la justificación a su docente, por correo institucional (art. 22.d).</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Justificaciones válidas'
                        },
                        {
                            title: 'Justificaciones válidas',
                            content: `<p>Las justificaciones deben estar certificadas por la autoridad competente, y su valoración queda a criterio de su docente (Reglamento Académico, art. 22.d). Se consideran válidas:</p>
                            <ul>
                                <li>la incapacidad médica;</li>
                                <li>la enfermedad grave o el fallecimiento del cónyuge o de un familiar hasta el segundo grado de consanguinidad;</li>
                                <li>el matrimonio de la persona estudiante o el nacimiento de su hijo o hija;</li>
                                <li>otras razones de fuerza mayor o caso fortuito, debidamente documentadas, que su docente considere justificantes.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Si su docente no se presenta en los primeros 30 minutos y no avisó antes que llegaría tarde, repórtelo a la Vicerrectoría de Docencia; usted puede retirarse sin perjuicio. La lección se repone en otra fecha, sin evaluaciones (art. 22.e).</p>
                            `
                        }
                    ]
                },
                {
                    id: 'na-evaluacion',
                    label: 'Evaluación y apelaciones',
                    steps: [
                        {
                            title: 'Cómo se califica',
                            content: `<ul>
                                <li>La escala es de <strong>0 a 100</strong>, sin decimales: menos de 0.5 se redondea hacia abajo y 0.5 o más, hacia arriba. Por ejemplo, 69.5 se redondea a 70 y 69.4, a 69 (Reglamento Académico, art. 21.a).</li>
                                <li>El curso se aprueba con una nota de <strong>70 o más</strong> y una asistencia mínima del <strong>85 %</strong> (art. 24).</li>
                                <li>Toda actividad evaluable se entrega en la fecha programada; si no la entrega, la nota es <strong>0</strong>. Puede presentar una justificación válida a su docente, quien decide si la acepta y si califica la actividad (art. 21.g).</li>
                                <li>Su docente dispone de un máximo de <strong>7 días naturales</strong> para asignar la nota y darle retroalimentación (art. 21.e).</li>
                                <li>Usted tiene derecho a conocer sus calificaciones parciales durante el periodo (art. 21.f).</li>
                            </ul>
                            `,
                            nextButton: 'Siguiente: Si no está de acuerdo con una nota'
                        },
                        {
                            title: 'Si no está de acuerdo con una nota',
                            content: `<p>Presente su apelación por escrito y debidamente fundamentada, en este orden (Reglamento Académico, art. 25):</p>
                            <ol>
                                <li><strong>Docente del curso:</strong> dentro de los 3 días hábiles posteriores a la publicación oficial de la nota. Responde en 3 días hábiles.</li>
                                <li><strong>Dirección de la Escuela:</strong> si la respuesta no le satisface, dentro de los 3 días hábiles posteriores a la respuesta de su docente, con evidencia. Responde en 3 días hábiles.</li>
                                <li><strong>Vicerrectoría de Docencia:</strong> dentro de los 3 días hábiles posteriores a la respuesta de la Dirección, con evidencia. Comunica la decisión final en 5 días hábiles; es la última instancia.</li>
                            </ol>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Revise sus calificaciones apenas se publiquen: el plazo para apelar es corto.</p>
                            `
                        }
                    ]
                },
                {
                    id: 'na-tramites',
                    label: 'Trámites y plazos',
                    steps: [
                        {
                            title: 'Trámites que conviene conocer',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Trámite o situación</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Lo que debe saber</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Retiro de un curso</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Es voluntario y se hace dentro del plazo del calendario académico, según el procedimiento de la Universidad (art. 15).</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Cambio de grupo o de cursos</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Solo durante el periodo ordinario de matrícula (art. 16).</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Prueba de suficiencia</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Permite aprobar un curso que no ha matriculado antes, si el curso admite esta modalidad. Requiere autorización de la Dirección de la Escuela dentro del plazo del calendario y el pago del arancel. Se aplica una sola vez por curso; con una nota menor a 70, debe matricular el curso (art. 31).</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Curso reprobado tres veces</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">En el siguiente periodo solo podrá matricular ese curso o los que estén en igual condición (art. 26).</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><strong>Interrupción de estudios</strong></td>
                                <td style="padding:13px 12px;">Si interrumpe sus estudios por un año o más, al regresar se incorpora al plan de estudios vigente (art. 14).</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `
                        }
                    ]
                },
                {
                    id: 'na-graduacion',
                    label: 'Su meta: graduarse',
                    steps: [
                        {
                            title: 'Desde el primer curso cuenta',
                            content: `<p>Para optar por el título de grado, usted debe (Reglamento Académico, art. 32):</p>
                            <ul>
                                <li>aprobar los cursos y requisitos específicos del plan de estudios;</li>
                                <li>cumplir con los requisitos de graduación de la carrera;</li>
                                <li>no estar vinculado a procesos disciplinarios;</li>
                                <li>cumplir con las obligaciones financieras, administrativas y académicas;</li>
                                <li>solicitar el estudio de graduación dentro del plazo del calendario académico y pagar el arancel correspondiente.</li>
                            </ul>
                            <p>En el bachillerato, la <strong>Mención de Honor</strong> se otorga a quien obtiene un promedio ponderado de 90 o más a lo largo de la carrera, no reprueba ningún curso y no recibe sanciones disciplinarias (art. 34).</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Cada curso suma a su promedio: la Mención de Honor se construye desde el primer cuatrimestre.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/graduacion.png',
                            imageAlt: 'Birrete y título de graduación'
                        }
                    ]
                },
                {
                    id: 'na-documentos',
                    label: 'Documentos oficiales',
                    steps: [
                        {
                            title: 'Consulte siempre la fuente oficial',
                            content: `<p>Esta presentación resume los puntos clave, pero no sustituye los documentos oficiales: ante cualquier diferencia, prevalece el texto oficial.</p>
                            <ul style="list-style:none; padding-left:0;">
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-book" style="color:#164a98; margin-right:8px;" aria-hidden="true"></i><a href="https://drive.google.com/file/d/1Dl1wUmtUoH4V0XJcRTRWEYzi3lM3rMq2/view" target="_blank" rel="noopener">Reglamento Académico (CONESUP, sesión ordinaria n.º 974-2024) <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-scale-balanced" style="color:#164a98; margin-right:8px;" aria-hidden="true"></i><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/articles/qu%C3%A9-establece-el-reglamento-de-r%C3%A9gimen-estudiantil-16-4-2026" target="_blank" rel="noopener">Reglamento de Régimen Estudiantil <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-microchip" style="color:#164a98; margin-right:8px;" aria-hidden="true"></i><a href="https://ucenfotec.ac.cr/manifiesto-sobre-el-uso-de-inteligencia-artificial/" target="_blank" rel="noopener">Manifiesto sobre el uso de Inteligencia Artificial <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-users" style="color:#164a98; margin-right:8px;" aria-hidden="true"></i><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/articles/c%C3%B3digo-de-%C3%A9tica-de-la-universidad-cenfotec" target="_blank" rel="noopener">Código de Ética de la Universidad CENFOTEC <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-question" style="color:#164a98; margin-right:8px;" aria-hidden="true"></i><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/normativas-institucionales/reglamentos-conesup" target="_blank" rel="noopener">Reglamentos de la Universidad en el Centro de Asistencia <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></li>
                            </ul>
                            `
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // SECCIÓN 4. INTELIGENCIA ARTIFICIAL
        // =====================================================================
        {
            id: 'tema_004',
            label: 'Uso de la IA',
            subtemas: [
                {
                    id: 'ia-manifiesto',
                    label: 'Manifiesto de la Universidad',
                    steps: [
                        {
                            title: 'La IA en la Universidad CENFOTEC',
                            content: `<p>La Universidad promueve el uso educativo y profesional de las tecnologías, incluida la inteligencia artificial (IA), siempre que generen beneficios positivos para la sociedad y para las personas. Así lo establece su <strong>Manifiesto sobre el uso de Inteligencia Artificial</strong>:</p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Punto</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">En pocas palabras</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>1</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Respeto a los derechos de las personas y las organizaciones, con atención especial a la privacidad y la seguridad de los datos.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>2</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Evitar usos que puedan causar daño a la sociedad.</td>
                            </tr>
                            <tr>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>3</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Buscar el máximo beneficio para la sociedad.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>4</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Acceso de todas las personas a la IA para aprender y crecer, con criterios de inclusión.</td>
                            </tr>
                            <tr>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>5</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Fomento del desarrollo y la investigación de tecnologías de IA.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>6</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Uso de la IA para maximizar el aprendizaje y la experiencia académica.</td>
                            </tr>
                            <tr>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;"><strong>7</strong></td>
                                <td style="padding:11px 12px; border-bottom:1px solid #dceeff;">Innovación con herramientas que agreguen valor a la actividad académica.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:11px 12px;"><strong>8</strong></td>
                                <td style="padding:11px 12px;">Diálogo entre docentes, profesionales y estudiantes para incorporar la IA de forma segura, ética, inclusiva, eficaz y eficiente.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p><a href="https://ucenfotec.ac.cr/manifiesto-sobre-el-uso-de-inteligencia-artificial/" target="_blank" rel="noopener">Leer el Manifiesto completo <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            `
                        }
                    ]
                },
                {
                    id: 'ia-uso',
                    label: 'Uso responsable',
                    steps: [
                        {
                            title: 'Cómo usar la IA en sus cursos',
                            content: `<ul>
                                <li><strong>Úsela para aprender más:</strong> para comprender, practicar y recibir retroalimentación, no para sustituir su propio aprendizaje (punto 6).</li>
                                <li><strong>Verifique lo que produce:</strong> la IA puede equivocarse. Asegúrese de entender y poder explicar todo lo que entrega.</li>
                                <li><strong>Proteja los datos:</strong> no ingrese datos personales, información confidencial ni datos de otras personas (punto 1).</li>
                                <li><strong>No cause daño:</strong> no la use para engañar, suplantar a otras personas ni perjudicar a terceros (punto 2).</li>
                                <li><strong>Consulte sus dudas:</strong> si no tiene claro si un uso es apropiado en una actividad, pregúntele a su docente antes de entregarla (punto 8).</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Usar IA no le exime de la integridad académica: usted es responsable de todo lo que entrega y debe comunicar con veracidad cómo lo elaboró.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/ia.png',
                            imageAlt: 'Estudiante que trabaja con un asistente de inteligencia artificial'
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // SECCIÓN 5. ÉTICA E INTEGRIDAD
        // =====================================================================
        {
            id: 'tema_005',
            label: 'Ética e integridad',
            subtemas: [
                {
                    id: 'ei-codigo',
                    label: 'Código de Ética',
                    steps: [
                        {
                            title: 'Principios para convivir',
                            content: `<p>El Código de Ética orienta las acciones y decisiones en todos los ámbitos de la Universidad, dentro de un marco de responsabilidad colectiva. Estos principios guían la relación con las demás personas:</p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Principio</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué significa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Respeto</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Trato digno hacia todas las personas, valorando la diversidad de pensamiento, identidad, cultura, ideología y condición.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Equidad y no discriminación</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Trato justo, igualitario e inclusivo, sin discriminación ni privilegios injustificados.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Solidaridad</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cooperación, apoyo mutuo y empatía, especialmente en situaciones de vulnerabilidad o necesidad.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Confidencialidad</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Protección de la información sensible o personal y de la privacidad.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><strong>Autonomía</strong></td>
                                <td style="padding:13px 12px;">Libertad académica, de pensamiento y de decisión dentro del marco legal y ético, respetando el pluralismo.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            `,
                            nextButton: 'Siguiente: Principios para el trabajo académico'
                        },
                        {
                            title: 'Principios para el trabajo académico',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Principio</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué significa</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Integridad</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Actuar con honradez, coherencia y rectitud en cada función y relación.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Responsabilidad</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Cumplir los deberes académicos con compromiso y contribuir al bienestar común.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Transparencia</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Actuar con claridad, veracidad y apertura en la comunicación y en el uso de recursos.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Probidad</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Usar los recursos institucionales con honestidad y legalidad.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><strong>Sostenibilidad y responsabilidad social</strong></td>
                                <td style="padding:13px 12px;">Adoptar prácticas responsables con el ambiente, los recursos y el bienestar social.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/articles/c%C3%B3digo-de-%C3%A9tica-de-la-universidad-cenfotec" target="_blank" rel="noopener">Leer el Código de Ética completo <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            `
                        }
                    ]
                },
                {
                    id: 'ei-integridad',
                    label: 'Integridad académica',
                    steps: [
                        {
                            title: 'Su trabajo, su firma',
                            content: `<p>Si se demuestra plagio o fraude académico en una evaluación, se aplica el régimen disciplinario del Reglamento de Régimen Estudiantil (Reglamento Académico, art. 21.d). En la modalidad virtual, la Universidad usa herramientas digitales de control de plagio para comprobar la autenticidad de los trabajos (art. 7.d).</p>
                            <p>Para proteger su integridad académica:</p>
                            <ul>
                                <li>Entregue trabajo propio, individual o del grupo, según indique la actividad.</li>
                                <li>Cite todas las fuentes que utilice.</li>
                                <li>Ayude a sus compañeros a comprender, sin entregarles sus soluciones.</li>
                                <li>Use la IA solo como lo permita cada actividad; ante la duda, consulte a su docente.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Estar vinculado a un proceso disciplinario impide optar por el título (art. 32), y una sanción disciplinaria impide obtener la Mención de Honor (art. 34).</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/integridad.png',
                            imageAlt: 'Escudo que representa la integridad académica'
                        }
                    ]
                }
            ]
        },
        // =====================================================================
        // SECCIÓN 6. CLAVES PARA EL ÉXITO
        // =====================================================================
        {
            id: 'tema_006',
            label: 'Claves para el éxito',
            subtemas: [
                {
                    id: 'ce-trabajo',
                    label: 'Hábitos para aprender',
                    steps: [
                        {
                            title: 'Los contenidos son acumulativos',
                            content: `<p>Cada tema se construye sobre los anteriores. Una duda que no se resuelve a tiempo se convierte en un obstáculo para lo que viene.</p>
                            <p><strong>Aclare sus dudas a tiempo.</strong> Pregunte en clase en cuanto surjan y, si algo sigue sin quedarle claro, consulte a su docente por los canales oficiales. Las clases avanzan según el cronograma del programa: no deje que las dudas se acumulen hasta llegar a la semana 8 con temas pendientes de la semana 3.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/acumulativo.png',
                            imageAlt: 'Bloques apilados que representan conocimientos que se construyen uno sobre otro',
                            nextButton: 'Siguiente: Practique fuera de clase'
                        },
                        {
                            title: 'Practique fuera de clase',
                            content: `<p>Lo que se aprende en clase se consolida con práctica. Dedique, como mínimo, las <strong>horas extraclase</strong> que indica el programa de cada curso (Reglamento Académico, art. 18) para:</p>
                            <ul>
                                <li>repasar los temas de cada clase;</li>
                                <li>resolver los ejercicios adicionales;</li>
                                <li>preparar con tiempo las evaluaciones.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Estudiar un poco todos los días rinde más que estudiar muchas horas la noche antes de una evaluación.</p>
                            `
                        }
                    ]
                },
                {
                    id: 'ce-semana',
                    label: 'Su primera semana',
                    steps: [
                        {
                            title: 'Lista para empezar',
                            content: `<ul style="list-style:none; padding-left:0;">
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Ingrese a Moodle y ubique cada uno de sus cursos.</li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Lea el programa de cada curso y anote las fechas de las evaluaciones.</li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Revise su correo institucional y úselo para comunicarse con sus docentes.</li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Consulte el calendario académico y anote las fechas límite de los trámites.</li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Organice en su agenda las horas de clase y las horas de estudio extraclase.</li>
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Lea los documentos oficiales: Reglamento Académico, Manifiesto sobre el uso de Inteligencia Artificial y Código de Ética.</li>
                            </ul>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/checklist.png',
                            imageAlt: 'Lista de tareas con casillas marcadas'
                        }
                    ]
                },
                {
                    id: 'ce-comunidad',
                    label: 'Comunidad y bienestar',
                    steps: [
                        {
                            title: 'Usted forma parte de una comunidad',
                            content: `<p>La vida universitaria va más allá de las clases. La Universidad organiza actividades de bienestar y desarrollo integral, como la Semana Vida U, y el Reglamento de Régimen Estudiantil incluye las políticas de bienestar estudiantil.</p>
                            <ul>
                                <li>Preséntese con sus compañeros y forme grupos de estudio.</li>
                                <li>Consulte a sus docentes cuando lo necesite, por los canales oficiales.</li>
                                <li>Participe en las actividades de vida estudiantil de la Universidad.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Pedir ayuda a tiempo es una muestra de responsabilidad.</p>
                            `,
                            nextButton: 'Siguiente: ¡Éxito en esta etapa!'
                        },
                        {
                            title: '¡Éxito en esta etapa!',
                            content: `<p>Le damos nuevamente la bienvenida a la Universidad CENFOTEC. Este es el inicio de su formación profesional, y cada curso es un paso hacia su meta.</p>
                            <p><strong>¿Tiene alguna pregunta?</strong> Este es el momento de hacerla.</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/exito.png',
                            imageAlt: 'Estudiantes que celebran el inicio de su vida universitaria'
                        }
                    ]
                }
            ]
        }
    ]
};

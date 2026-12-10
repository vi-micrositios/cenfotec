const data = {
    // Pantalla de bienvenida
    welcome: {
        title: 'Le damos la bienvenida <br> a la Universidad CENFOTEC',
        image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/bienvenida.png',
        description: 'Usted inicia una etapa en la que es protagonista de su aprendizaje. Esta presentación reúne lo que necesita saber desde el primer día: los servicios y las herramientas a su disposición, las normas académicas, el uso responsable de la inteligencia artificial, los principios éticos de la Universidad y algunas claves para tener éxito.',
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
                    id: 'bv-inicio',
                    label: 'Para empezar',
                    steps: [
                        {
                            title: 'Una frase para comenzar',
                            content: `<blockquote style="margin:6px 0 22px; padding:24px 28px; background:#f5f8fc; border-left:6px solid #c81f66; border-radius:12px; color:#164a98; font-size:1.7rem; line-height:1.4; font-weight:700;">
                            «La mejor manera de predecir el futuro es inventarlo».
                            <span style="display:block; margin-top:14px; font-size:1rem; font-weight:500; color:#5f5e59;">Alan Kay, científico de la computación</span>
                            </blockquote>
                            <p>Kay lo dijo en 1971 en Xerox PARC, el centro de investigación donde su equipo trabajaba en una computadora verdaderamente personal.</p>
                            <p><strong>Para conversar:</strong> ¿qué le gustaría inventar o mejorar con lo que aprenderá en la Universidad?</p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/futuro.png',
                            imageAlt: 'Persona que imagina el futuro rodeada de tecnología',
                            nextButton: 'Siguiente: Rompamos el hielo'
                        },
                        {
                            title: 'Rompamos el hielo',
                            content: `<p>Preséntese al grupo en menos de un minuto:</p>
                            <ol>
                                <li>Su nombre y cómo prefiere que le llamen.</li>
                                <li>La carrera o el programa que inicia.</li>
                                <li>Algo que le gustaría crear o lograr con lo que aprenda aquí.</li>
                            </ol>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Escuche con atención: sus compañeros de hoy serán su red de apoyo durante la carrera y, más adelante, en su vida profesional.</p>
                            `
                        }
                    ]
                },
                {
                    id: 'bv-etapa',
                    label: 'Una nueva etapa',
                    steps: [
                        {
                            title: 'Lo que encontrará en esta presentación',
                            content: `<p>Esta presentación reúne la información clave para empezar con buen pie en la Universidad CENFOTEC:</p>
                            <ul>
                                <li><strong>Servicios:</strong> dónde están sus cursos, cómo comunicarse y dónde encontrar apoyo.</li>
                                <li><strong>Normas académicas:</strong> asistencia, evaluación, apelaciones y trámites.</li>
                                <li><strong>Inteligencia artificial:</strong> cómo usarla de forma responsable.</li>
                                <li><strong>Ética e integridad:</strong> los principios que guían la vida universitaria.</li>
                                <li><strong>Claves para el éxito:</strong> hábitos que marcan la diferencia desde la primera semana.</li>
                            </ul>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/nuevaEtapa.png',
                            imageAlt: 'Estudiante que inicia su vida universitaria'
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
        // SECCIÓN 2. SERVICIOS
        // =====================================================================
        {
            id: 'tema_002',
            label: 'Servicios',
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
                    id: 'sv-bienestar',
                    label: 'Bienestar Estudiantil',
                    steps: [
                        {
                            title: 'Un departamento para acompañarle',
                            content: `<p>El departamento de <strong>Bienestar Estudiantil</strong> acompaña a la población estudiantil durante su vida académica, en coordinación con las escuelas. Entre sus servicios están:</p>
                            <ul>
                                <li><strong>Apoyo psicológico y psicoeducativo:</strong> orientación, información y herramientas que favorecen su desempeño académico.</li>
                                <li><strong>Orientación vocacional</strong> para guiar su desarrollo académico y profesional.</li>
                                <li><strong>Becas</strong> y actividades de <strong>cultura y deporte</strong>.</li>
                                <li><strong>Bolsa de trabajo</strong>, que conecta a empresas con candidatos del área tecnológica.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Para consultas, escriba a <a href="mailto:bienestarestudiantil@ucenfotec.ac.cr">bienestarestudiantil@ucenfotec.ac.cr</a> o por WhatsApp al +506 6000-8054.</p>
                            <p><a href="https://ucenfotec.ac.cr/bienestar-estudiantil/" target="_blank" rel="noopener">Ver los servicios de Bienestar Estudiantil <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/bienestar.png',
                            imageAlt: 'Estudiante que conversa con una persona orientadora'
                        }
                    ]
                },
                {
                    id: 'sv-caic',
                    label: 'Asesorías y apoyos',
                    steps: [
                        {
                            title: 'Centro de Apoyo para la Inclusión (CAIC)',
                            content: `<p>El CAIC brinda apoyo individualizado para que todas las personas estudiantes participen plenamente en la vida universitaria. Ofrece:</p>
                            <ul>
                                <li><strong>Asesoría académica</strong>, con técnicas de estudio y preparación de exámenes.</li>
                                <li><strong>Asesoría educativa.</strong></li>
                                <li><strong>Apoyo psicológico.</strong></li>
                                <li><strong>Apoyos curriculares no significativos y de acceso</strong>, para garantizar una educación inclusiva.</li>
                            </ul>
                            <p><strong>¿Cómo se solicita?</strong> El apoyo emocional, la orientación vocacional y las asesorías académicas y educativas se solicitan con el Formulario de Solicitud de Apoyos. El equipo del CAIC revisa cada caso y le contacta para agendar una sesión virtual.</p>
                            <p><a href="https://forms.zoho.com/pbrenes/form/FormulariodesolicituddeapoyoseducativosCentrodeApo/formperma/wy922Tnm9sVL-eefC9q4XC3rIgzvfiRtaXAkHpDzU3I" target="_blank" rel="noopener">Formulario de Solicitud de Apoyos <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Si necesita apoyo, solicítelo desde el inicio del cuatrimestre: no espere a que las dificultades se acumulen.</p>
                            `
                        }
                    ]
                },
                {
                    id: 'sv-clubes',
                    label: 'Clubes universitarios',
                    steps: [
                        {
                            title: 'El Estudiadero: apoyo para sus cursos',
                            content: `<p>El <strong>Club de Estudiadero</strong> es un espacio virtual de apoyo académico donde puede aclarar dudas, recibir ayuda con los contenidos y practicar ejercicios, con el acompañamiento de estudiantes avanzados.</p>
                            <p>Funciona con sesiones semanales organizadas por área: Ingeniería del Software, Ciberseguridad, Tecnologías de Información y Comunicación, Fundamentos (matemática) e inglés.</p>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Asistir al Estudiadero desde las primeras semanas es una de las mejores formas de no acumular dudas.</p>
                            <p><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/articles/qu%C3%A9-son-los-clubes-universitarios" target="_blank" rel="noopener">Ver horarios y enlaces del Estudiadero <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            `,
                            nextButton: 'Siguiente: Clubes para todos los intereses'
                        },
                        {
                            title: 'Clubes para todos los intereses',
                            content: `<p>Ser parte de CENFOTEC también es hacer comunidad. Los clubes reúnen a personas que comparten el gusto por un arte, un deporte o un área de conocimiento.</p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Área</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Clubes</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Tecnología y aprendizaje</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Programación Competitiva, Quantum Computing, Inglés y Mujeres en Tecnología</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Deporte y recreación</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Deportivo, Recreación, Tenis de Mesa y Ajedrez</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><strong>Arte y comunidad</strong></td>
                                <td style="padding:13px 12px;">Musical y Artístico, Baile y Voluntariado</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p>Para participar, complete el formulario de clubes que aparece en el Centro de Asistencia.</p>
                            <p><a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb/articles/qu%C3%A9-son-los-clubes-universitarios" target="_blank" rel="noopener">Ver los clubes y el formulario de inscripción <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></p>
                            `,
                            image: 'https://raw.githubusercontent.com/vi-micrositios/cenfotec/main/Bienvenida/imgs/clubes.png',
                            imageAlt: 'Estudiantes que participan en las actividades de un club universitario'
                        }
                    ]
                },
                {
                    id: 'sv-ayuda',
                    label: 'Dónde pedir ayuda',
                    steps: [
                        {
                            title: '¿A quién acudir?',
                            content: `<div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Si necesita...</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Acuda a...</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Resolver una duda de un curso</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Su docente, en clase o por correo institucional, y el Club de Estudiadero.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Apoyo académico, emocional o vocacional</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El CAIC, con el <a href="https://forms.zoho.com/pbrenes/form/FormulariodesolicituddeapoyoseducativosCentrodeApo/formperma/wy922Tnm9sVL-eefC9q4XC3rIgzvfiRtaXAkHpDzU3I" target="_blank" rel="noopener">Formulario de Solicitud de Apoyos <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>, o Bienestar Estudiantil.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Información o un trámite</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El <a href="https://centrodeasistencia.ucenfotec.ac.cr/portal/es/kb" target="_blank" rel="noopener">Centro de Asistencia <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>: artículos de ayuda y tiquetes de atención.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Fechas de matrícula, retiro o suficiencia</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El calendario académico (Reglamento Académico, arts. 15, 16 y 31).</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><strong>Libros y recursos digitales</strong></td>
                                <td style="padding:13px 12px;">La Biblioteca, con catálogos digitales y bases de datos (art. 7.b).</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Bienestar Estudiantil: <a href="mailto:bienestarestudiantil@ucenfotec.ac.cr">bienestarestudiantil@ucenfotec.ac.cr</a> o WhatsApp +506 6000-8054. En el <a href="https://estudiantes.ucenfotec.ac.cr/" target="_blank" rel="noopener">Sitio de Estudiantes <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a> encontrará novedades, actividades y recursos.</p>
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
                            content: `<p>Cada miembro de la comunidad universitaria es responsable de conocer, respetar y cumplir la normativa de la Universidad (Reglamento Académico, art. 2). Esta presentación resume los puntos clave, pero no sustituye los documentos oficiales: ante cualquier diferencia, prevalece el texto oficial.</p>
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
                    id: 'ia-carrera',
                    label: 'La IA y su futuro profesional',
                    steps: [
                        {
                            title: '¿Va a desaparecer la ingeniería del software?',
                            content: `<p>Es una de las preguntas más frecuentes. La respuesta corta: <strong>la IA está transformando el trabajo, pero los datos no indican que la profesión vaya a desaparecer.</strong></p>
                            <div style="overflow-x:auto; border:1px solid #9cc8ff; border-radius:14px; box-shadow:0 6px 20px rgba(0,110,174,.12);">
                            <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
                            <thead>
                            <tr>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Fuente</th>
                                <th style="padding:14px 12px; background:#2b93d1; color:#fff; text-align:left;">Qué indica</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Oficina de Estadísticas Laborales de EE. UU. (BLS)</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">El empleo en desarrollo, aseguramiento de la calidad y pruebas de software crecerá un 10&nbsp;% entre 2025 y 2035, mucho más rápido que el promedio, con más de 100&nbsp;000 vacantes por año. Parte de esa demanda viene del desarrollo de software para IA.</td>
                            </tr>
                            <tr style="background:#f3f9ff;">
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;"><strong>Foro Económico Mundial (2025)</strong></td>
                                <td style="padding:13px 12px; border-bottom:1px solid #dceeff;">Los desarrolladores de software y aplicaciones están entre los empleos de más rápido crecimiento hacia 2030.</td>
                            </tr>
                            <tr>
                                <td style="padding:13px 12px;"><strong>Colegio de Profesionales en Informática y Computación (2026)</strong></td>
                                <td style="padding:13px 12px;">En Costa Rica, el desarrollo de software encabeza la demanda de talento tecnológico, junto con la IA, el análisis de datos, la ciberseguridad y la computación en la nube.</td>
                            </tr>
                            </tbody>
                            </table>
                            </div>
                            <p class="nota">
                            <i class="fa-solid fa-triangle-exclamation" style="color: #c81f66;" aria-hidden="true"></i>
                            Lo que sí cambia: según un estudio de la Universidad de Stanford, desde finales de 2022 ha bajado el empleo de los desarrolladores más jóvenes (de 22 a 25 años) en Estados Unidos, mientras que el de quienes tienen más experiencia se mantiene o crece. Para empezar en la profesión hoy se necesita aportar más que escribir código.</p>
                            <div style="margin-top:14px; font-size:0.9rem; line-height:1.6; color:#5f5e59;">Fuentes: <a href="https://www.bls.gov/OOH/computer-and-information-technology/software-developers.htm" target="_blank" rel="noopener">BLS <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>; <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/" target="_blank" rel="noopener">Future of Jobs Report 2025 <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>; <a href="https://delfino.cr/2026/03/estas-son-las-cinco-profesiones-digitales-que-mas-estan-buscando-las-empresas-en-costa-rica" target="_blank" rel="noopener">CPIC <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>; <a href="https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/" target="_blank" rel="noopener">Stanford Digital Economy Lab <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></div>
                            `,
                            nextButton: 'Siguiente: ¿Conviene cambiarse a ciberseguridad?'
                        },
                        {
                            title: '¿Conviene cambiarse a ciberseguridad?',
                            content: `<p>La ciberseguridad es una excelente carrera, pero <strong>no es un refugio frente a la IA</strong>: también se está transformando.</p>
                            <ul>
                                <li>En Estados Unidos, el empleo de analistas de seguridad de la información crecerá un 21&nbsp;% entre 2025 y 2035. Crece más rápido en porcentaje, pero es un campo más pequeño: se proyectan unas 14&nbsp;000 vacantes por año, frente a más de 100&nbsp;000 en desarrollo de software (BLS).</li>
                                <li>El 52&nbsp;% de los profesionales encuestados por ISC2 cree que la IA reducirá la necesidad de personal de nivel inicial en ciberseguridad, y la IA ya figura entre las habilidades más requeridas en ese campo.</li>
                                <li>Ambas carreras comparten bases, como la programación, las redes y los sistemas, y se complementan: el software seguro necesita de las dos.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            Elija su carrera por lo que le apasiona y por lo que quiere construir, no por miedo a la IA. Si está valorando un cambio, converse primero con la Dirección de su Escuela.</p>
                            <div style="margin-top:14px; font-size:0.9rem; line-height:1.6; color:#5f5e59;">Fuentes: <a href="https://www.bls.gov/OOH/computer-and-information-technology/information-security-analysts.htm" target="_blank" rel="noopener">BLS <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>; <a href="https://www.isc2.org/insights/2025/07/2025-isc2-ai-pulse-survey" target="_blank" rel="noopener">ISC2, encuesta sobre IA 2025 <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a>; <a href="https://www.isc2.org/insights/2025/12/2025-isc2-cybersecurity-workforce-study" target="_blank" rel="noopener">ISC2, estudio de la fuerza laboral 2025 <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i></a></div>
                            `,
                            nextButton: 'Siguiente: Lo que sí depende de usted'
                        },
                        {
                            title: 'Lo que sí depende de usted',
                            content: `<p>La IA hace muy bien algunas tareas, pero alguien tiene que entender el problema, decidir qué construir y responder por el resultado. Estas son las capacidades que marcan la diferencia:</p>
                            <ul>
                                <li><strong>Fundamentos sólidos:</strong> lógica, programación, datos, redes y sistemas.</li>
                                <li><strong>Análisis y diseño:</strong> entender el problema antes de construir la solución.</li>
                                <li><strong>Pensamiento crítico:</strong> verificar, probar y mejorar lo que produce la IA.</li>
                                <li><strong>Comunicación y trabajo en equipo:</strong> el software se construye con personas y para personas.</li>
                                <li><strong>Aprendizaje continuo:</strong> las herramientas cambian; quien sabe aprender se adapta.</li>
                            </ul>
                            <p class="nota">
                            <i class="fa-regular fa-lightbulb" style="color: #c81f66;" aria-hidden="true"></i>
                            El mismo estudio de Stanford encontró que el empleo inicial ha caído donde la IA automatiza el trabajo, y apenas ha cambiado donde se usa para potenciarlo. Use la IA para potenciar su trabajo, no para reemplazar su aprendizaje: así lo promueve el Manifiesto de la Universidad.</p>
                            `
                        }
                    ]
                },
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
                            <i class="fa-regular fa-clock" style="color: #c81f66;" aria-hidden="true"></i>
                            Como referencia, cada crédito equivale a <strong>3 horas de trabajo por semana</strong>, sumando clases y estudio independiente. Por ejemplo, un curso de 4 créditos implica unas 12 horas semanales: si tiene 4 horas de clase, le corresponden unas 8 horas extraclase.</p>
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
                                <li style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:#4aa147; margin-right:8px;" aria-hidden="true"></i>Conozca los servicios de Bienestar Estudiantil y los clubes, como el Estudiadero.</li>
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
                                <li>Participe en los clubes y en las actividades de vida estudiantil (pestaña Servicios).</li>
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
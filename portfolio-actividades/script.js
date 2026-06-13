/* ================================================================
   PORTFOLIO DE ACTIVIDADES INTERACTIVAS DE MATEMÁTICAS
   script.js — Lógica principal
   ================================================================
   ÍNDICE:
   1.  Array de actividades  ← AQUÍ añades tus actividades
   2.  Renderizar galería
   3.  Actualizar contador
   4.  Sistema de filtros
   5.  Mensaje de estado vacío
   6.  Botón "Volver arriba"
   7.  Inicialización
   ================================================================ */


/* ================================================================
   1. ARRAY DE ACTIVIDADES
   ================================================================
   Añade aquí cada actividad que quieras mostrar en el portfolio.
  Si el array queda vacío, la galería mostrará el mensaje
  de "Próximamente..." automáticamente.

   CÓMO AÑADIR UNA ACTIVIDAD NUEVA:
   Copia el bloque de plantilla de abajo, pégalo dentro del array
   (entre los corchetes []), rellena los campos y guarda el archivo.

   PLANTILLA (copia y pega esto dentro del array):

   {
     titulo:            "Nombre de la actividad",
     nivel:             "2º ESO",
     contenido:         "Álgebra",
     tipo:              "Actividad interactiva",
     recurso:           "GeoGebra",
     fecha:             "Octubre 2024",
     descripcion:       "Breve descripción de lo que hace la actividad.",
     etiquetas:         ["2º ESO", "Álgebra"],
     enlaceActividad:   "https://enlace-a-la-actividad.com",
     enlaceRepositorio: "https://github.com/tu-usuario/repositorio"
   }

   CAMPOS DISPONIBLES:
   - titulo            → Nombre visible de la actividad (texto).
   - nivel             → Curso: "Primaria", "1º ESO", "2º ESO", "3º ESO", "4º ESO".
   - contenido         → Rama matemática: "Álgebra", "Geometría", "Funciones",
                         "Números", "Juegos / Repaso" u otro texto libre.
   - tipo              → Tipo de recurso: "Actividad interactiva", "Juego", etc.
   - recurso           → Herramienta usada para crearla: "GeoGebra", "HTML/JS", etc.
   - fecha             → Fecha de creación: "Octubre 2024", "Enero 2025", etc.
   - descripcion       → Texto breve que aparece en la tarjeta.
   - etiquetas         → Array de palabras clave (se muestran como chips).
                         Deben coincidir con los filtros del HTML para que
                         el filtrado funcione correctamente.
   - enlaceActividad   → URL directa a la actividad. Usa "#" si no tienes enlace.
   - enlaceRepositorio → URL del repositorio (GitHub, etc.). Usa "#" si no tienes.

   EJEMPLO COMPLETO:

   {
     titulo:            "Ecuaciones de primer grado",
     nivel:             "2º ESO",
     contenido:         "Álgebra",
     tipo:              "Actividad interactiva",
     descripcion:       "Actividad para practicar ecuaciones de primer grado
                         con pasos guiados y corrección automática.",
     etiquetas:         ["2º ESO", "Álgebra"],
     enlaceActividad:   "https://ejemplo.com/ecuaciones",
     enlaceRepositorio: "https://github.com/sergio/ecuaciones"
   }

   ================================================================ */

const actividades = [

  /* ──────────────────────────────────────────────────────────────
     Pega aquí tus actividades siguiendo la plantilla de arriba.
     Separa cada objeto con una coma.
  ────────────────────────────────────────────────────────────── */

  {
    titulo:            "Práctica de Radicales",
    nivel:             "3º ESO",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "25 de septiembre de 2025",
    descripcion:       "Actividad para practicar la simplificación de radicales extrayendo factores de la raíz. Incluye ejercicios con corrección automática.",
    etiquetas:         ["3º ESO", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/practica-radicales/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Identidades Notables",
    nivel:             "2º ESO, 3º ESO y 4º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "2 de diciembre de 2025",
    descripcion:       "Práctica de identidades notables para reforzar operaciones algebraicas y reconocimiento de patrones.",
    etiquetas:         ["2º ESO", "3º ESO", "4º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/identidades-notables/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Ecuaciones de Primer Grado",
    nivel:             "2º ESO, 3º ESO y 4º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "26 de noviembre de 2025",
    descripcion:       "Actividad para practicar la resolución de ecuaciones de primer grado en distintos niveles de dificultad.",
    etiquetas:         ["2º ESO", "3º ESO", "4º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/ecuacionesprimergrado-4eso/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Calculadora de Identidades Notables",
    nivel:             "2º ESO, 3º ESO y 4º ESO",
    contenido:         "Álgebra",
    tipo:              "Herramienta interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "2 de diciembre de 2025",
    descripcion:       "Calculadora para explorar y comprobar desarrollos de identidades notables de forma inmediata.",
    etiquetas:         ["2º ESO", "3º ESO", "4º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/calculadora-identidadesnotables/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Repaso de Ecuaciones de Segundo Grado Elementales",
    nivel:             "2º ESO, 3º ESO y 4º ESO",
    contenido:         "Álgebra",
    tipo:              "Repaso interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "5 de diciembre de 2025",
    descripcion:       "Material de repaso para consolidar la resolución de ecuaciones de segundo grado elementales.",
    etiquetas:         ["2º ESO", "3º ESO", "4º ESO", "Álgebra", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiojodral.github.io/repaso_ecuaciones_segundogradoelementales/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Práctica de Potencias I y Notación Científica",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "GitHub",
    fecha:             "5 de diciembre de 2025",
    descripcion:       "Actividad centrada en potencias y notación científica para reforzar cálculo y escritura numérica.",
    etiquetas:         ["2º ESO", "3º ESO", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/practica_potencias_1_2ESO/",
    enlaceRepositorio: "https://github.com/sergiojodral/practica_potencias_1_2ESO"
  },

  {
    titulo:            "Práctica de Potencias II",
    nivel:             "1º ESO, 2º ESO y 3º ESO",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "5 de diciembre de 2025",
    descripcion:       "Segunda práctica de potencias para afianzar operaciones y reglas de exponentes.",
    etiquetas:         ["1º ESO", "2º ESO", "3º ESO", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/practica_potencias_2_2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Ejercicios de Ecuaciones de Segundo Grado",
    nivel:             "3º ESO y 4º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "7 de diciembre de 2025",
    descripcion:       "Colección de ejercicios para practicar ecuaciones de segundo grado en niveles de 3º y 4º ESO.",
    etiquetas:         ["3º ESO", "4º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/Ejercicios_ecuaciones_segundogrado4ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Problemas de 5º de Primaria",
    nivel:             "Primaria",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "8 de diciembre de 2025",
    descripcion:       "Actividad de resolución de problemas para alumnado de Primaria con enfoque de práctica guiada.",
    etiquetas:         ["Primaria", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/Problemas_5Primaria_2/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Ecuaciones de Primer Grado (1º-3º ESO)",
    nivel:             "1º ESO, 2º ESO y 3º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "9 de diciembre de 2025",
    descripcion:       "Práctica de ecuaciones de primer grado adaptada a 1º, 2º y 3º ESO.",
    etiquetas:         ["1º ESO", "2º ESO", "3º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/Ecuaciones_primer_grado_1_2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Ecuaciones de Primer Grado con Denominadores",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "9 de diciembre de 2025",
    descripcion:       "Actividad para trabajar ecuaciones de primer grado con fracciones y denominadores.",
    etiquetas:         ["2º ESO", "3º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/Ecuaciones_primer_grado_1_condenominadores2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Notación Científica - Ejercicio 1",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "14 de diciembre de 2025",
    descripcion:       "Ejercicio para practicar la escritura y lectura de números en notación científica.",
    etiquetas:         ["2º ESO", "3º ESO", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/notacion_cient-fica_2ESO_Ejercicio1_ENESP/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "AICLE - Ejercicio 1",
    nivel:             "2º ESO",
    contenido:         "Números",
    tipo:              "Actividad AICLE",
    recurso:           "HTML / JavaScript",
    fecha:             "23 de diciembre de 2025",
    descripcion:       "Actividad AICLE para trabajar contenidos matemáticos con enfoque integrado de lengua y contenido.",
    etiquetas:         ["2º ESO", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/AICLE_Ejercicio1/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Multiplicación Tradicional",
    nivel:             "Primaria",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "11 de enero de 2026",
    descripcion:       "Recurso para practicar el algoritmo de la multiplicación tradicional en Primaria.",
    etiquetas:         ["Primaria", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/multiplicacion_tradicional/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Plan EF Juanlu - Versión 2",
    nivel:             "4º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Actividad interdisciplinar",
    recurso:           "HTML / JavaScript",
    fecha:             "1 de febrero de 2026",
    descripcion:       "Actividad interdisciplinar con Educación Física para 4º ESO en formato de práctica aplicada.",
    etiquetas:         ["4º ESO", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiojodral.github.io/Plan_EFJuanlu_version2/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Sin Azúcar 2º ESO",
    nivel:             "2º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Actividad interdisciplinar",
    recurso:           "HTML / JavaScript",
    fecha:             "11 de enero de 2026",
    descripcion:       "Actividad interdisciplinar con Educación Física para 2º ESO con enfoque aplicado.",
    etiquetas:         ["2º ESO", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiojodral.github.io/SinAzucar2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Operaciones Combinadas con Números Enteros",
    nivel:             "1º ESO y 2º ESO",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "3 de febrero de 2026",
    descripcion:       "Práctica de operaciones combinadas con números enteros para afianzar jerarquía de operaciones.",
    etiquetas:         ["1º ESO", "2º ESO", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/Actividad_operaciones_combinadas_numerosenteros1_2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Escape Room de Números Enteros",
    nivel:             "1º ESO y 2º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Juego interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "4 de febrero de 2026",
    descripcion:       "Escape room matemático para repasar números enteros mediante retos encadenados.",
    etiquetas:         ["1º ESO", "2º ESO", "Números", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiojodral.github.io/Escape_Room_n-merosEnteros/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Calculadora de la Esfera",
    nivel:             "2º ESO, 3º ESO y 4º ESO",
    contenido:         "Geometría",
    tipo:              "Herramienta interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "13 de febrero de 2026",
    descripcion:       "Calculadora para trabajar medidas de la esfera y reforzar conceptos de geometría espacial.",
    etiquetas:         ["2º ESO", "3º ESO", "4º ESO", "Geometría"],
    enlaceActividad:   "https://sergiojodral.github.io/Calculadora_Esfera/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Control de Conocimientos de Monomios (2º ESO)",
    nivel:             "2º ESO",
    contenido:         "Álgebra",
    tipo:              "Control interactivo",
    recurso:           "GitHub",
    fecha:             "28 de febrero de 2026",
    descripcion:       "Control de conocimientos sobre monomios para alumnado de 2º ESO.",
    etiquetas:         ["2º ESO", "Álgebra"],
    enlaceActividad:   "https://github.com/sergiojodral/Control_conocimientos_monomios_2ESO",
    enlaceRepositorio: "https://github.com/sergiojodral/Control_conocimientos_monomios_2ESO"
  },

  {
    titulo:            "Control de Conocimientos de Monomios (1º ESO)",
    nivel:             "1º ESO",
    contenido:         "Álgebra",
    tipo:              "Control interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "2 de marzo de 2026",
    descripcion:       "Control de conocimientos para iniciar el trabajo con monomios en 1º ESO.",
    etiquetas:         ["1º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/Control_conocimientos_monomios_1ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Millonario de Lenguaje Algebraico",
    nivel:             "2º ESO",
    contenido:         "Álgebra",
    tipo:              "Juego interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "4 de marzo de 2026",
    descripcion:       "Juego de repaso tipo millonario para reforzar el lenguaje algebraico en 2º ESO.",
    etiquetas:         ["2º ESO", "Álgebra", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiojodral.github.io/Millonario_LenguajeAlgebraico2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Ecuaciones de Segundo Grado (Iniciación)",
    nivel:             "2º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "16 de marzo de 2026",
    descripcion:       "Actividad de iniciación a las ecuaciones de segundo grado para 2º ESO.",
    etiquetas:         ["2º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiojodral.github.io/Ecuaciones_segundo_grado_2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "División Tradicional",
    nivel:             "Primaria",
    contenido:         "Números",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "10 de enero de 2026",
    descripcion:       "Actividad para practicar el algoritmo de la división tradicional en Primaria.",
    etiquetas:         ["Primaria", "Números"],
    enlaceActividad:   "https://sergiojodral.github.io/division_tradicional_primaria/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Calculadora de Ecuaciones",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Álgebra",
    tipo:              "Herramienta interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "5 de abril de 2026",
    descripcion:       "Calculadora para apoyar la resolución y comprobación de ecuaciones en 2º y 3º ESO.",
    etiquetas:         ["2º ESO", "3º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiocomares.github.io/calculadora-ecuaciones/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Semejanza Interactiva",
    nivel:             "3º ESO y 4º ESO",
    contenido:         "Geometría",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "5 de abril de 2026",
    descripcion:       "Actividad para trabajar semejanza en figuras geométricas de manera visual e interactiva.",
    etiquetas:         ["3º ESO", "4º ESO", "Geometría"],
    enlaceActividad:   "https://sergiocomares.github.io/semejanza-interactiva/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Factura de la Luz (2º ESO)",
    nivel:             "2º ESO",
    contenido:         "Números",
    tipo:              "Actividad contextualizada",
    recurso:           "HTML / JavaScript",
    fecha:             "6 de abril de 2026",
    descripcion:       "Actividad aplicada para interpretar y calcular datos básicos de una factura eléctrica.",
    etiquetas:         ["2º ESO", "Números"],
    enlaceActividad:   "https://sergiocomares.github.io/factura_luz_2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Representación de Funciones",
    nivel:             "4º ESO",
    contenido:         "Funciones",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "9 de abril de 2026",
    descripcion:       "Recurso para representar y analizar funciones en 4º ESO.",
    etiquetas:         ["4º ESO", "Funciones"],
    enlaceActividad:   "https://sergiocomares.github.io/Representaci-ndefunciones/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Actividad Lúdica 2º ESO",
    nivel:             "2º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Juego interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "9 de abril de 2026",
    descripcion:       "Actividad lúdica de refuerzo para repasar contenidos matemáticos de 2º ESO.",
    etiquetas:         ["2º ESO", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/actividadludica2eso/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Estudio Ciencias - Edad Antigua",
    nivel:             "Primaria",
    contenido:         "Juegos / Repaso",
    tipo:              "Actividad interdisciplinar",
    recurso:           "HTML / JavaScript",
    fecha:             "25 de abril de 2026",
    descripcion:       "Actividad interdisciplinar para Primaria en formato de estudio guiado.",
    etiquetas:         ["Primaria", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/estudio_ciencas_Edad_Antigua/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Repaso de Problemas PISA",
    nivel:             "2º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Repaso interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "26 de abril de 2026",
    descripcion:       "Actividad de repaso con problemas tipo PISA para 2º ESO.",
    etiquetas:         ["2º ESO", "Juegos / Repaso", "Números"],
    enlaceActividad:   "https://sergiocomares.github.io/Repaso_problemas_pisa/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Rectas en el Plano",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Geometría",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "26 de abril de 2026",
    descripcion:       "Actividad para trabajar posiciones relativas y representación de rectas en el plano.",
    etiquetas:         ["2º ESO", "3º ESO", "Geometría"],
    enlaceActividad:   "https://sergiocomares.github.io/Rectas_en_el_plano/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Desmos Funciones 4º ESO",
    nivel:             "4º ESO",
    contenido:         "Funciones",
    tipo:              "Actividad interactiva",
    recurso:           "Desmos / HTML",
    fecha:             "27 de abril de 2026",
    descripcion:       "Actividad interactiva para explorar funciones en 4º ESO con apoyo visual dinámico.",
    etiquetas:         ["4º ESO", "Funciones"],
    enlaceActividad:   "https://sergiocomares.github.io/desmos-funciones-4eso-interactivo/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Repaso de Inglés 4º Primaria",
    nivel:             "Primaria",
    contenido:         "Juegos / Repaso",
    tipo:              "Actividad interdisciplinar",
    recurso:           "HTML / JavaScript",
    fecha:             "27 de abril de 2026",
    descripcion:       "Actividad de repaso interdisciplinar para 4º de Primaria.",
    etiquetas:         ["Primaria", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/repaso_ingles_4primaria/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "La Recta en Contextos Reales",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Funciones",
    tipo:              "Actividad contextualizada",
    recurso:           "HTML / JavaScript",
    fecha:             "28 de abril de 2026",
    descripcion:       "Aplicación de la recta y su interpretación en contextos reales para 2º y 3º ESO.",
    etiquetas:         ["2º ESO", "3º ESO", "Funciones"],
    enlaceActividad:   "https://sergiocomares.github.io/La_Recta_en_contextos_reales2ESO/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Sistemas de Ecuaciones - Iniciación",
    nivel:             "2º ESO y 3º ESO",
    contenido:         "Álgebra",
    tipo:              "Actividad interactiva",
    recurso:           "HTML / JavaScript",
    fecha:             "15 de mayo de 2026",
    descripcion:       "Actividad de introducción a los sistemas de ecuaciones para 2º y 3º ESO.",
    etiquetas:         ["2º ESO", "3º ESO", "Álgebra"],
    enlaceActividad:   "https://sergiocomares.github.io/Sistemas_de_ecuaciones_iniciacion/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Escape Room de Sistemas de Ecuaciones",
    nivel:             "2º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Juego interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "24 de mayo de 2026",
    descripcion:       "Escape room para repasar sistemas de ecuaciones en 2º ESO mediante retos secuenciales.",
    etiquetas:         ["2º ESO", "Álgebra", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/scape_room_sistemas_de_ecuaciones/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Actividad Sociales 4º Primaria",
    nivel:             "Primaria",
    contenido:         "Juegos / Repaso",
    tipo:              "Actividad interdisciplinar",
    recurso:           "HTML / JavaScript",
    fecha:             "23 de mayo de 2026",
    descripcion:       "Actividad interdisciplinar para 4º de Primaria en formato interactivo.",
    etiquetas:         ["Primaria", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/estudio-ciencias-23-mayo/actividad-sociales-4primaria.html",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Actividad Ciencias: Fuerzas y Máquinas",
    nivel:             "Primaria",
    contenido:         "Juegos / Repaso",
    tipo:              "Actividad interdisciplinar",
    recurso:           "HTML / JavaScript",
    fecha:             "25 de mayo de 2026",
    descripcion:       "Actividad interdisciplinar de Ciencias para Primaria con enfoque práctico.",
    etiquetas:         ["Primaria", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/Actividad_ciencias_fuerzasymaquinas/",
    enlaceRepositorio: "#"
  },

  {
    titulo:            "Pasapalabra ESO",
    nivel:             "1º ESO, 2º ESO, 3º ESO y 4º ESO",
    contenido:         "Juegos / Repaso",
    tipo:              "Juego interactivo",
    recurso:           "HTML / JavaScript",
    fecha:             "8 de junio de 2026",
    descripcion:       "Juego de repaso tipo pasapalabra para reforzar vocabulario y conceptos matemáticos en ESO.",
    etiquetas:         ["1º ESO", "2º ESO", "3º ESO", "4º ESO", "Juegos / Repaso"],
    enlaceActividad:   "https://sergiocomares.github.io/pasapalabra_ESO/",
    enlaceRepositorio: "#"
  }

];  /* ← Fin del array. No borres este corchete. */

// Estado de interfaz: filtro y orden seleccionados
let filtroActivo = 'todas';
let ordenActivo = 'antigua';


/* ================================================================
   2.1 UTILIDADES DE FECHA + APLICAR FILTRO/ORDEN
   ================================================================ */

function obtenerMesNumero(nombreMes) {
  const meses = {
    enero: 0,
    febrero: 1,
    marzo: 2,
    abril: 3,
    mayo: 4,
    junio: 5,
    julio: 6,
    agosto: 7,
    septiembre: 8,
    octubre: 9,
    noviembre: 10,
    diciembre: 11
  };

  return meses[nombreMes.toLowerCase()];
}

function convertirFechaATimestamp(textoFecha) {
  if (!textoFecha) {
    return 0;
  }

  // Formato esperado: "8 de junio de 2026"
  const patron = /^(\d{1,2})\s+de\s+([a-zA-ZáéíóúÁÉÍÓÚñÑ]+)\s+de\s+(\d{4})$/;
  const coincidencia = textoFecha.trim().match(patron);

  if (coincidencia) {
    const dia = parseInt(coincidencia[1], 10);
    const mes = obtenerMesNumero(coincidencia[2]);
    const anio = parseInt(coincidencia[3], 10);

    if (typeof mes === 'number') {
      return new Date(anio, mes, dia).getTime();
    }
  }

  // Si el formato no coincide, intenta parseo nativo como respaldo
  const respaldo = new Date(textoFecha).getTime();
  return Number.isNaN(respaldo) ? 0 : respaldo;
}

function aplicarFiltroYOrden() {
  const listaFiltrada = filtroActivo === 'todas'
    ? actividades.slice()
    : actividades.filter(function (actividad) {
      return actividad.etiquetas.some(function (etiqueta) {
        return etiqueta === filtroActivo;
      });
    });

  listaFiltrada.sort(function (a, b) {
    const fechaA = convertirFechaATimestamp(a.fecha);
    const fechaB = convertirFechaATimestamp(b.fecha);

    if (ordenActivo === 'antigua') {
      return fechaA - fechaB;
    }

    return fechaB - fechaA;
  });

  renderizarGaleria(listaFiltrada);
}


/* ================================================================
   3. RENDERIZAR GALERÍA
   Genera una tarjeta HTML por cada actividad del array.
   ================================================================ */

/**
 * Genera las tarjetas de actividades y las inserta en el DOM.
 * @param {Array} lista - Array de objetos de actividad a mostrar.
 */
function renderizarGaleria(lista) {

  const galeria = document.getElementById('galeria');
  galeria.innerHTML = '';   // Limpiar contenido previo

  // Si la lista está vacía, no generamos tarjetas
  if (lista.length === 0) {
    mostrarMensajeVacio(true);
    return;
  }

  // Hay actividades: ocultar el mensaje vacío
  mostrarMensajeVacio(false);

  // Crear y añadir una tarjeta por cada actividad
  lista.forEach(function (actividad) {

    // Construir HTML de las etiquetas
    const etiquetasHTML = actividad.etiquetas
      .map(function (etiqueta) {
        return '<span class="etiqueta">' + etiqueta + '</span>';
      })
      .join('');

    // Campos opcionales: recurso y fecha
    const recursoHTML = actividad.recurso
      ? `<span class="tarjeta__dato"><span class="tarjeta__dato-icono">&#128295;</span>${actividad.recurso}</span>`
      : '';

    const fechaHTML = actividad.fecha
      ? `<span class="tarjeta__dato"><span class="tarjeta__dato-icono">&#128197;</span>${actividad.fecha}</span>`
      : '';

    // Plantilla HTML de la tarjeta
    const tarjetaHTML = `
      <article class="tarjeta" data-etiquetas='${JSON.stringify(actividad.etiquetas)}'>

        <!-- Meta: nivel y tipo -->
        <div class="tarjeta__meta">
          <span class="badge badge--nivel">${actividad.nivel}</span>
          <span class="badge badge--tipo">${actividad.tipo}</span>
        </div>

        <!-- Título -->
        <h3 class="tarjeta__titulo">${actividad.titulo}</h3>

        <!-- Contenido matemático -->
        <p class="tarjeta__contenido">${actividad.contenido}</p>

        <!-- Recurso y fecha de creación -->
        <div class="tarjeta__datos">
          ${recursoHTML}
          ${fechaHTML}
        </div>

        <!-- Descripción -->
        <p class="tarjeta__descripcion">${actividad.descripcion}</p>

        <!-- Etiquetas -->
        <div class="tarjeta__etiquetas">
          ${etiquetasHTML}
        </div>

        <!-- Botones de acción -->
        <div class="tarjeta__botones">
          <a href="${actividad.enlaceActividad}"
             target="_blank"
             rel="noopener noreferrer"
             class="btn btn--pequeno btn--primario">
            Abrir actividad
          </a>
        </div>

      </article>
    `;

    galeria.insertAdjacentHTML('beforeend', tarjetaHTML);

  });
}


/* ================================================================
  4. ACTUALIZAR CONTADOR
   Muestra el número total de actividades del array en el DOM.
   Se ejecuta siempre con el total real (no con el filtrado).
   ================================================================ */

function actualizarContador() {
  const elemento = document.getElementById('contador-actividades');
  if (elemento) {
    elemento.textContent = actividades.length;
  }
}


/* ================================================================
  5. SISTEMA DE FILTROS
   Al pulsar un botón de filtro, muestra solo las actividades
   cuyas etiquetas incluyan el valor del filtro seleccionado.
   ================================================================ */

function inicializarFiltros() {

  const botonesFiltro = document.querySelectorAll('.filtro');

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {

      // Quitar clase "activo" de todos los botones
      botonesFiltro.forEach(function (b) {
        b.classList.remove('activo');
      });

      // Activar el botón pulsado
      boton.classList.add('activo');

      filtroActivo = boton.getAttribute('data-filtro');
      aplicarFiltroYOrden();

    });
  });
}


/* ================================================================
   6. SISTEMA DE ORDEN
   Permite ordenar de más reciente a más antigua o al contrario.
   ================================================================ */

function inicializarOrden() {
  const selector = document.getElementById('orden-fecha');
  if (!selector) {
    return;
  }

  selector.addEventListener('change', function () {
    ordenActivo = selector.value;
    aplicarFiltroYOrden();
  });
}


/* ================================================================
   7. MENSAJE DE ESTADO VACÍO
   Muestra u oculta el bloque "sin actividades" según corresponda.
   ================================================================ */

/**
 * @param {boolean} mostrar - true para mostrar, false para ocultar.
 */
function mostrarMensajeVacio(mostrar) {
  const mensaje = document.getElementById('mensaje-vacio');
  if (mensaje) {
    mensaje.style.display = mostrar ? 'block' : 'none';
  }
}


/* ================================================================
  8. BOTÓN "VOLVER ARRIBA"
   Al pulsar el botón del footer, hace scroll suave hasta el inicio.
   ================================================================ */

function inicializarBotonVolver() {
  const boton = document.getElementById('btn-volver-arriba');
  if (boton) {
    boton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}


/* ================================================================
  9. INICIALIZACIÓN
   Se ejecuta cuando el DOM está completamente cargado.
   ================================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // Mostrar actividades aplicando filtro y orden iniciales
  aplicarFiltroYOrden();

  // Actualizar el contador con el total de actividades
  actualizarContador();

  // Activar el sistema de filtros
  inicializarFiltros();

  // Activar selector de orden por fecha
  inicializarOrden();

  // Activar el botón de volver arriba
  inicializarBotonVolver();

});

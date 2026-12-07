# Auditoría de Clinical Suites 2.0.0

Fecha de revisión: 6 de diciembre de 2026, America/Mexico_City.

## Alcance y evidencia

Se revisaron los siete HTML realmente publicados en `somepomed.org/app/`, los ocho accesos de Clinical Suites en WordPress y el intento de integración del repositorio `DrLedezma/footcademy`, revisión `9650ba9`. La auditoría inicial se reprodujo en Chromium, en la nube, con datos sintéticos. La nueva implementación está en `quick/` y es independiente del sitio general.

La autorización de publicación se limita al área de Clinical Suites y sus siete accesos. No incluye portada, panel general, tema, navegación del sitio, cuentas, permisos de alumnos ni otras páginas. El aviso de nueva versión se muestra dentro de las suites.

## Hallazgos y decisiones

| Área | Error o limitación reproducida | Resolución |
| --- | --- | --- |
| Integración anterior | Cambiar de sección reconstruía el DOM y borraba datos específicos. | Un estado transitorio conserva cada formulario y consulta. |
| Integración anterior | La talla de 170 cm se copiaba a un campo que esperaba metros; sexo en Ortesis no coincidía con las opciones. | Ficha común con unidades explícitas; no se copian valores entre formularios incompatibles. |
| Integración anterior | Nutrición tenía botones que llamaban funciones fuera de su ámbito. | Navegación y eventos únicos, sin ejecución dinámica de scripts heredados. |
| Privacidad | El dashboard persistía datos del paciente en localStorage. | Sólo memoria; sin almacenamiento, APIs ni analítica. Aviso visible y reinicio completo. |
| PDF | El PDF global contenía recomendaciones genéricas y remitía a PDFs individuales. | Un PDF local con datos generales y el detalle de las consultas seleccionadas. Recalcular antes de exportar. |
| Plantillas | Cambiar la base de 4 a 9 mm no actualizaba la receta textual. | La receta se construye desde el diseño vigente. Se verificó también el PDF. |
| Plantillas | Un formulario vacío generaba un diseño y un texto de normalidad. | Validación de datos e indicación, sin normalidad asumida. |
| Plantillas | Materiales y grosores se deducían por reglas generales sin una validación documentada. | Diseño elegido por el profesional y registrado de manera explícita. Sin alturas correctivas universales. |
| Plantillas | Diseño sin lateralidad suficiente y propuesta rutinaria en pediatría. | Receta y estado independientes por pie; sin órtesis personalizada rutinaria por pie plano flexible asintomático. |
| Plantillas | La plantilla convencional podía presentarse como solución ante herida de pie de riesgo. | Prioridad a herida/perfusión y descarga terapéutica; sin receta convencional automática. |
| Metabolic | Formulario vacío devolvía riesgo BAJO mediante un puntaje propio. | Eliminado el puntaje sin validación documentada. Lo ausente queda sin calcular. |
| Metabolic | HbA1c 6.45 quedaba en un hueco entre 6.4 y 6.5 y resultaba normoglucemia. | Intervalos continuos; alerta de hipoglucemia y confirmación diagnóstica explícita. Diabetes conocida se interpreta como control. |
| Metabolic | TSH decidía el diagnóstico aunque se capturaba T4 libre. | Retirada la prescripción tiroidea automática de la consulta rápida. |
| Metabolic | FIB-4 no ajustaba interpretación por edad; bajo peso recibía texto de IMC normal. | Umbral por edad y limitaciones de FIB-4; bajo peso diferenciado. |
| Riesgo cardiovascular | Fórmula simplificada presentada como PCE. | Eliminada. La referencia lipídica se actualiza a ACC/AHA 2026 y PREVENT-ASCVD; no se inventa un sustituto del algoritmo. |
| Pie diabético | Texas intercambiaba infección e isquemia; SINBAD sumaba un punto de localización al antepié. | Se retira Texas del flujo rápido y se implementa SINBAD según la tabla oficial. |
| Pie diabético | Un solo criterio SIRS producía categoría grave; se asumía ausencia de isquemia sin mediciones. | IWGDF/IDSA con criterios explícitos; urgencia por inestabilidad independiente. Sin clasificar mediciones ausentes como normales. |
| Pie diabético | WIfI se convertía a etapa mediante una suma aproximada. | Se retira esa etapa aproximada, junto con San Elian aproximado, en lugar de presentarlos como equivalentes a los sistemas oficiales. |
| Arterial | Resultados incompletos y mezcla de mediciones entre lados. | ITB/IDB por extremidad, validación de entradas y umbrales ACC/AHA. Un ITB normal no excluye EAP en diabetes. |
| Venosa | Reglas de compresión podían actuar con perfusión incompleta. | Se consideran índices y presiones absolutas, isquemia aguda e insuficiencia cardiaca descompensada; no se prescribe un sistema/presión automáticamente. |
| Quemaduras | Parkland 4 mL/kg/% como salida general y mapa pediátrico por escalado arbitrario. | Consulta ABA y estimación inicial de 2 mL/kg/% sólo en adultos con ≥20%; se elimina el escalado pediátrico. Peso ausente no retrasa referencia. |
| Nutrición | Caso de prueba: 1851 kcal frente a 1634 kcal en macronutrientes. Mezcla de MDRD y otras ecuaciones entre suites. | Estimación energética explícita y meta de proteína elegida clínicamente. Sin reparto de macros inconsistente ni TFG independiente contradictoria. |
| Nutrición | Menús, restricciones de líquidos y suplementos generales alargaban la consulta. | Retirados del flujo rápido; contexto renal y advertencias dirigidas. |

## Fuentes contrastadas

Las fechas de las guías se conservan: una referencia antigua no se cambia sólo para mostrar un año nuevo. Se contrastaron documentos primarios y bibliografía indexada; no se trasladaron automáticamente todas sus recomendaciones a tratamientos.

- [IWGDF 2023, compendio oficial](https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-Guidelines-2023.pdf): SINBAD, clasificación, comunicación de úlceras y descarga. Se cotejaron las tablas de localización y las diferencias entre Texas y WIfI.
- [IWGDF/IDSA 2023](https://www.idsociety.org/practice-guideline/diabetic-foot-infections/): signos de infección y criterios sistémicos. No se indican antibióticos para una úlcera clínicamente no infectada.
- [ACC/AHA 2024, enfermedad arterial periférica](https://pmc.ncbi.nlm.nih.gov/articles/PMC12728805/): interpretación del ITB e IDB; cálculo separado por extremidad.
- [Consenso internacional de seguridad de compresión](https://pmc.ncbi.nlm.nih.gov/articles/PMC7383414/): presiones absolutas bajas, enfermedad arterial grave y situaciones cardiacas. El resultado de la herramienta no constituye una prescripción de compresión.
- [ABA, criterios oficiales de referencia](https://www.ameriburn.org/burn-care-team/resources/guidelines-for-burn-patient-referral) y [guía ABA 2024 de reanimación](https://doi.org/10.1093/jbcr/irad125): referencias por extensión, profundidad y mecanismo; el cálculo de reanimación se limita a la población adulta de la guía.
- [ADA Standards of Care 2026, diagnóstico](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183/): umbrales analíticos y confirmación cuando no hay hiperglucemia inequívoca. No se reclasifica una diabetes conocida por un resultado aislado de control.
- [KDIGO 2024](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf) y [CKD-EPI 2021, publicación original](https://doi.org/10.1056/NEJMoa2102953): ecuación renal de adultos y clasificación G/A; una sola medición no establece cronicidad. El contexto nutricional de ERC no se extrapola a diálisis o catabolismo.
- [AASLD, guía de evaluación hepática](https://pmc.ncbi.nlm.nih.gov/articles/PMC10735173/): FIB-4, limitaciones antes de los 35 años, punto de corte en mayores de 65 y segunda evaluación.
- [ACC/AHA 2026, dislipidemias](https://professional.heart.org/en/science-news/2026-guideline-on-the-management-of-dyslipidemia/top-things-to-know): reemplaza la guía de colesterol de 2018 e incorpora PREVENT-ASCVD. La suite muestra alertas lipídicas; no etiqueta LDL ≥70 como indicación universal de estatina.
- [NICE NG145, tiroides](https://www.nice.org.uk/guidance/ng145/chapter/Recommendations): cotejo de la omisión de T4 libre y decisión de retirar la receta automática.
- [Mifflin–St Jeor, ecuación original](https://doi.org/10.1093/ajcn/51.2.241): energía estimada; factor de actividad elegido por el clínico.
- [JOSPT/APTA, dolor plantar de talón](https://www.orthopt.org/uploads/content_files/files/Heel_Pain_Plantar_Fasciitis_Revision_2023.pdf) y [Cochrane, órtesis pediátricas](https://doi.org/10.1002/14651858.CD006311.pub4): la órtesis no se presenta como tratamiento aislado universal ni como corrección rutinaria de pie plano flexible asintomático.

## Pruebas y criterios de salida

`tests/clinical.test.js` contiene ejemplos de referencia, límites y datos ausentes. `tests/browser.cjs` recorre las siete secciones en Chromium y verifica datos compartidos, transferencia de presiones, lateralidad, descarga real de PDF, ausencia de datos persistidos y solicitudes clínicas, reinicio, recarga, móvil y el paquete autónomo dentro de un iframe aislado.

Las evidencias de ejecución se guardan en `audit/`. Los PDFs se abren y se inspecciona su texto para comprobar nombre/folio sintéticos, medidas actuales y exclusión de secciones no seleccionadas. Se revisan capturas de escritorio, móvil y páginas del PDF. El PDF incorpora sus fuentes tipográficas para mantener legibilidad entre dispositivos.

La publicación exige pruebas sin fallos y comprobación del contenido realmente instalado. Los resultados de estas pruebas describen los escenarios ejecutados; no constituyen validación clínica prospectiva ni una garantía de ausencia absoluta de errores.

## Instalación y mantenimiento

La distribución es autónoma y no depende de servicios clínicos remotos. Las modificaciones en WordPress se limitan a las páginas de Clinical Suites. No se alteran cuentas, grupos, permisos, tema ni páginas generales. Se conserva copia previa y se registra la revisión de GitHub y la huella del archivo instalado.

## Corrección visual y mapa de Quemaduras en 2.0.1

El menú utiliza las siete imágenes que enlazaba la portada original de SOMEPOMED. El logotipo y las portadas están incorporados en el HTML de distribución. Abrir una sección conserva la ficha en memoria.

Se recuperaron las figuras anterior y posterior de Burn Suite. El modo de localización detallada registra las regiones que selecciona el profesional y recibe una extensión clínica independiente. En adultos también se puede estimar la superficie con la regla de los nueves y ajustar la fracción afectada de cada región. En menores se solicita el porcentaje clínico con Lund–Browder por edad. El PDF identifica las zonas y el método. [American Burn Association](https://www.ameriburn.org/burn-care-team/resources/guidelines-for-burn-patient-referral)

Los recorridos de navegador 23 a 25 comprueban las portadas, ambas vistas, lateralidad, fracciones, suma de toda la superficie, contenido del PDF, cambio de edad, pantalla móvil y borrado de la evaluación.

# FootCademy Clinical Suites · Consulta rápida

Aplicación única, con siete secciones, ficha compartida en memoria y PDF generado en el dispositivo. Versión 2.0.0. Referencias revisadas el 6 de diciembre de 2026.

## Uso

Servir esta carpeta por HTTP. No necesita servidor de datos, Firebase, claves, cuentas adicionales ni servicios externos. `dist/footcademy-clinical-suites.html` es la distribución autónoma para instalar en WordPress dentro de un iframe aislado.

La ficha del paciente, los formularios y los resultados se mantienen sólo en memoria. No se usa `localStorage`, `sessionStorage`, IndexedDB, cookies, solicitudes de API ni analítica. La política de contenido bloquea conexiones de la aplicación. Recargar, cerrar o iniciar otro paciente elimina la evaluación. El PDF sólo contiene consultas calculadas y seleccionadas; se recalculan antes de exportar para evitar resultados obsoletos.

## Secciones

| Sección | Consultas incluidas |
| --- | --- |
| Pie diabético | Infección IWGDF/IDSA y SINBAD completo |
| Arterial | ITB/IDB, cada extremidad por separado |
| Venosa y compresión | Perfusión y condiciones que impiden una indicación automática |
| Quemaduras | Extensión, criterios ABA de referencia y estimación inicial de líquidos en adultos con ≥20% |
| Metabolic Suite | Glucosa/HbA1c, CKD-EPI 2021, IMC adulto, FIB-4 por edad y alertas lipídicas |
| Nutrición | Mifflin–St Jeor y conversión de una meta de proteína elegida por el profesional |
| Plantillas/Ortesis | Indicación y receta actualizada por pie; materiales y medidas elegidos por el profesional |

Se retiraron reglas no validadas y recetas genéricas: suma de WIfI, Texas invertido, puntaje metabólico propio, PCE simplificada, diagnóstico tiroideo sólo por TSH, HOMA-IR con cortes universales, mapas pediátricos proporcionales, menús/suplementos universales y alturas de órtesis deducidas sin evaluación.

## Verificación

```sh
npm ci
npm test
npm run build
# Servir la raíz del repositorio en el puerto 3000 antes del recorrido:
python3 -m http.server 3000 --directory ..
# En otra terminal:
npm run test:browser
```

Las pruebas de navegador usan Chromium del sistema si está disponible; alternativamente instalarlo con `npx playwright install chromium`. `CHROMIUM_PATH`, `CLINICAL_BASE_URL` y `CLINICAL_AUDIT_OUTPUT` permiten seleccionar ejecutable, URL y carpeta de evidencias. Los casos usan exclusivamente pacientes sintéticos. La verificación del contenido PDF utiliza Poppler (`pdftotext`).

Las pruebas automatizadas verifican fórmulas, límites, datos ausentes, conservación entre secciones, lateralidad, PDF, privacidad y diseño responsive. No equivalen a una validación clínica prospectiva ni garantizan ausencia de todo error. El alcance, las fuentes y las decisiones están documentados en [AUDIT.md](AUDIT.md).

## Mantenimiento

`clinical.js`: reglas y fuentes. `app.js`: interfaz, estado transitorio y PDF. `styles.css`: diseño. `build.mjs`: empaquetado autónomo. `tests/`: ejemplos reproducibles. Cada actualización clínica debe acompañarse de fuente, versión, caso de referencia y prueba de límites.

jsPDF se distribuye con su licencia MIT. Los archivos de fuente del PDF son subconjuntos de Noto Sans, bajo SIL Open Font License, incluida en `vendor/NOTO-LICENSE.txt`.

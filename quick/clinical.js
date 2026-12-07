// Clinical rules are independent of the interface. No patient data is persisted.
export const VERSION = '2.0.0';
export const REVIEW_DATE = '2026-12-06';
export const SOURCES = {
  iwgdf: {name:'IWGDF 2023 · clasificación y descarga',url:'https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-Guidelines-2023.pdf'},
  idsa: {name:'IWGDF/IDSA 2023 · infección',url:'https://www.idsociety.org/practice-guideline/diabetic-foot-infections/'},
  pad: {name:'ACC/AHA 2024 · enfermedad arterial periférica',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12728805/'},
  compression: {name:'Consenso internacional · seguridad de la compresión',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7383414/'},
  aba: {name:'American Burn Association · criterios de referencia',url:'https://www.ameriburn.org/burn-care-team/resources/guidelines-for-burn-patient-referral'},
  fluids: {name:'ABA 2024 · reanimación del adulto quemado',url:'https://doi.org/10.1093/jbcr/irad125'},
  ada: {name:'ADA 2026 · diagnóstico de diabetes',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183/'},
  kdigo: {name:'KDIGO 2024 · evaluación renal y nutrición',url:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf'},
  egfr: {name:'Inker et al. 2021 · ecuación CKD-EPI sin raza',url:'https://doi.org/10.1056/NEJMoa2102953'},
  liver: {name:'AASLD 2023 · FIB-4',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10735173/'},
  lipids: {name:'ACC/AHA 2026 · dislipidemias',url:'https://professional.heart.org/en/science-news/2026-guideline-on-the-management-of-dyslipidemia/top-things-to-know'},
  mifflin: {name:'Mifflin–St Jeor · ecuación original',url:'https://doi.org/10.1093/ajcn/51.2.241'},
  heel: {name:'JOSPT/APTA 2023 · dolor plantar de talón',url:'https://www.orthopt.org/uploads/content_files/files/Heel_Pain_Plantar_Fasciitis_Revision_2023.pdf'},
  pediatric: {name:'Cochrane 2022 · órtesis y pie plano pediátrico',url:'https://doi.org/10.1002/14651858.CD006311.pub4'}
};
export const number = v => v === '' || v === null || v === undefined ? null : Number(v);
const fmt = (v,d=1) => Number(v.toFixed(d)).toString();
const need = (v,name,min=0,max=Infinity) => {
  const n=number(v);
  if(n===null || !Number.isFinite(n) || n<min || n>max) throw new Error(`${name}: ingresa un valor entre ${min} y ${max===Infinity?'un límite válido':max}.`);
  return n;
};
const yesNo = (v,name) => { if(!['si','no'].includes(v)) throw new Error(`Indica ${name}.`); return v==='si'; };
const adult = p => {const age=need(p.age,'Edad',18,120);if(!Number.isInteger(age))throw new Error('La edad debe expresarse en años cumplidos.');return age;};
function sex(p){if(!['M','F'].includes(p.sex))throw new Error('Indica el sexo requerido por la ecuación en Datos del paciente.');return p.sex;}
function base(title,refs){return {title,rows:[],notes:[],tone:'neutral',refs};}
export function bmi(p){const w=need(p.weight,'Peso (kg)',1,500),h=need(p.height,'Talla (cm)',40,250);return w/(h/100)**2;}
export function egfr(p,creatinine){const a=adult(p),s=sex(p),c=need(creatinine,'Creatinina (mg/dL)',0.1,30),f=s==='F',k=f?.7:.9,alpha=f?-.241:-.302;return 142*Math.min(c/k,1)**alpha*Math.max(c/k,1)**-1.2*.9938**a*(f?1.012:1);}
export function abiClass(v){if(v>1.4)return 'No compresible';if(v>=1)return 'Normal';if(v>.9)return 'Limítrofe';return 'Anormal';}
export function vascular(p,v){
  const r=base('Índices arteriales por extremidad',['pad']);
  const b=need(v.brachial,'Presión braquial máxima (mmHg)',30,300);
  for(const [key,label] of [['right','Derecha'],['left','Izquierda']]){
    const a=number(v[key+'Ankle']),t=number(v[key+'Toe']);
    if(a!==null){need(a,`Presión de tobillo ${label}`,1,400);const ratio=a/b;r.rows.push([`ITB ${label.toLowerCase()}`,`${fmt(ratio,2)} · ${abiClass(ratio)}`]);if(ratio<=.9||ratio>1.4)r.tone='warning';}
    if(t!==null){need(t,`Presión digital ${label}`,1,300);const ratio=t/b;r.rows.push([`IDB ${label.toLowerCase()}`,`${fmt(ratio,2)} · ${ratio<=.7?'Anormal':'Por encima del umbral anormal'}`]);if(ratio<=.7)r.tone='warning';if(t<30){r.tone='danger';r.notes.push(`${label}: presión digital <30 mmHg. Valorar isquemia grave, especialmente con herida o dolor en reposo.`);}}
  }
  if(!r.rows.length)throw new Error('Agrega la presión de tobillo o dedo de al menos una extremidad.');
  r.rows.unshift(['Braquial de referencia',`${b} mmHg`]);
  r.notes.push('Usa la mayor presión entre ambos brazos y, para cada tobillo, la mayor entre pedia y tibial posterior. Conserva cada lado por separado.','En diabetes, un ITB normal no excluye enfermedad arterial: integrar IDB, Doppler y exploración.','Un índice aislado no define la urgencia: dolor súbito, frialdad o déficit sensitivo/motor requieren valoración inmediata.');return r;
}
export function compression(p,v){
  const r=base('Seguridad para valorar compresión',['compression','pad']);
  if(v.acute==='si'||v.decomp==='si'){r.tone='danger';r.rows.push(['Conducta','No indicar compresión sostenida automáticamente']);r.notes.push(v.acute==='si'?'Signos de isquemia aguda: evaluación urgente. No retrasar la atención para completar presiones.':'Insuficiencia cardiaca descompensada: evaluación clínica antes de considerar compresión.');return r;}
  const b=need(v.brachial,'Presión braquial máxima',30,300),a=need(v.ankle,'Presión de tobillo',1,400),t=v.toe===''||v.toe==null?null:need(v.toe,'Presión digital',1,300),index=a/b;
  const decomp=yesNo(v.decomp,'si hay insuficiencia cardiaca descompensada'),acute=yesNo(v.acute,'si hay signos de isquemia aguda');
  r.rows.push(['Extremidad',v.side==='left'?'Izquierda':'Derecha'],['ITB',fmt(index,2)],['Tobillo',`${a} mmHg`],['Dedo',t===null?'No medido':`${t} mmHg`]);
  if(decomp||acute||index<.6||a<60||(t!==null&&t<30)){r.tone='danger';r.rows.push(['Conducta','No indicar compresión sostenida automáticamente']);r.notes.push('Requiere evaluación vascular/cardiaca. La isquemia aguda requiere atención inmediata.');}
  else if(index>1.3){r.tone='warning';r.rows.push(['Conducta','ITB elevado: completar evaluación de perfusión']);r.notes.push('Posible calcificación. No decidir la presión terapéutica sólo con el ITB. Valorar presión digital/IDB y Doppler.');}
  else if(index<=.8){r.tone='warning';r.rows.push(['Conducta','Posible enfermedad mixta: valoración especializada']);r.notes.push('No se genera una presión ni un sistema automático. La compresión modificada exige valoración individual, presiones absolutas y vigilancia.');}
  else {r.tone='good';r.rows.push(['Conducta','Sin contraindicación hemodinámica identificada en estos datos']);r.notes.push('No equivale a una prescripción. Confirmar etiología venosa, estado cardiaco, piel, tolerancia y sistema antes de seleccionar presión.');}
  return r;
}
export function infection(p,v){
  const r=base('Clasificación de infección IWGDF/IDSA',['idsa']);
  if(v.unstable==='si'){r.tone='danger';r.rows.push(['Resultado','Inestabilidad clínica: atención urgente'],['Clasificación','No retrasar la atención para completar la escala']);r.notes.push('Valorar urgencias y el origen de la inestabilidad. No se atribuye automáticamente al pie.');return r;}
  if(v.exam!=='si')throw new Error('Confirma que evaluaste los signos locales. Sin exploración no puede descartarse infección.');
  const sirs=need(v.sirs,'Número de criterios SIRS',0,4),deep=yesNo(v.deep,'si hay afectación de tejidos profundos'),unstable=yesNo(v.unstable,'si existe inestabilidad clínica');
  if(!Number.isInteger(sirs))throw new Error('SIRS debe ser un número entero entre 0 y 4.');
  const redness=v.erythema?need(v.redness,'Eritema desde el borde (cm)',.1,100):0;
  const signs=['swelling','erythema','pain','warmth','pus'].filter(k=>v[k]===true&&(k!=='erythema'||redness>.5));
  let label,grade;
  if(unstable){r.tone='danger';label='Inestabilidad clínica: atención urgente';grade='No retrasar la atención para clasificar';}
  else if(signs.length<2 && !deep){label='Sin criterios clínicos suficientes de infección local';grade='1 · no infectada';r.notes.push('Descartar causas alternativas de inflamación y valorar los hallazgos en contexto. La ausencia de dos signos no excluye una infección profunda si existe sospecha clínica.');}
  else if(sirs>=2){label='Infección grave';grade='4';r.tone='danger';r.notes.push('Valoración hospitalaria urgente.');}
  else if(deep||redness>=2){label='Infección moderada';grade='3';r.tone='warning';r.notes.push('Evaluar extensión, necesidad de cirugía y valoración especializada.');}
  else {label='Infección leve';grade='2';r.tone='warning';}
  r.rows.push(['Resultado',label],['Grado IWGDF/IDSA',grade],['Signos locales presentes',String(signs.length)],['Criterios SIRS',String(sirs)],['Tejidos profundos',deep?'Sí':'No']);
  if(sirs>=2&&signs.length<2&&!deep){r.tone='danger';r.rows.push(['Alerta sistémica','Evaluación urgente de la causa']);r.notes.push('Los criterios sistémicos requieren evaluación urgente de su causa; no se atribuyen automáticamente al pie.');}
  r.notes.push('No se sugieren antibióticos para una úlcera clínicamente no infectada. El tratamiento de una infección requiere evaluación, alergias, función renal, cultivos y contexto local.');return r;
}
export function sinbad(p,v){
  const r=base('SINBAD',['iwgdf']);
  const fields=[['site','Localización'],['ischemia','Isquemia clínica'],['neuropathy','Neuropatía'],['infection','Infección'],['depth','Profundidad']];
  let total=0;
  for(const [k,l] of fields){if(!['0','1'].includes(String(v[k])))throw new Error(`Completa ${l.toLowerCase()}.`);total+=Number(v[k]);r.rows.push([l,String(v[k])==='1'?'1 punto':'0 puntos']);}
  const area=need(v.area,'Área de úlcera (cm²)',.01,10000);total+=area>=1?1:0;r.rows.push(['Área',`${area} cm² · ${area>=1?1:0} punto(s)`]);r.rows.unshift(['Puntuación',`${total}/6`]);r.notes.push('Describe las características de la úlcera para comunicar y documentar. No convierte la suma en una probabilidad individual de amputación.');return r;
}
export function metabolic(p,v){
  const kind=v.mode||'glucose';let r;
  if(kind==='bmi'){adult(p);const n=bmi(p);r=base('Índice de masa corporal · adulto',[]);const c=n<18.5?'Bajo peso':n<25?'Normopeso':n<30?'Sobrepeso':n<35?'Obesidad I':n<40?'Obesidad II':'Obesidad III';r.rows.push(['IMC',`${fmt(n)} kg/m²`],['Clasificación',c],['Peso / talla',`${p.weight} kg / ${p.height} cm`]);r.tone=n<18.5||n>=30?'warning':'neutral';r.notes.push('Interpretar junto con composición corporal, edema y contexto clínico. No es una evaluación nutricional completa.');}
  else if(kind==='renal'){const n=egfr(p,v.creatinine);r=base('TFG estimada · CKD-EPI 2021',['egfr','kdigo']);const c=n>=90?'G1':n>=60?'G2':n>=45?'G3a':n>=30?'G3b':n>=15?'G4':'G5';r.rows.push(['TFG estimada',`${fmt(n)} mL/min/1.73 m²`],['Categoría de filtración',c],['Creatinina',`${v.creatinine} mg/dL`]);if(v.acr!==''&&v.acr!=null){const a=need(v.acr,'Cociente albúmina/creatinina (mg/g)',0,30000);r.rows.push(['Albuminuria',`${a} mg/g · ${a<30?'A1':a<=300?'A2':'A3'}`]);}r.tone=n<30?'danger':n<60?'warning':'neutral';r.notes.push('Sólo adultos con creatinina en estado estable. Una medición aislada no diagnostica ERC: se requiere cronicidad y/o marcadores de daño. G1–G2 no indican ERC por sí solos.');}
  else if(kind==='fib4'){const a=adult(p),ast=need(v.ast,'AST (U/L)',1,10000),alt=need(v.alt,'ALT (U/L)',1,10000),pl=need(v.platelets,'Plaquetas (10⁹/L)',1,2000);r=base('FIB-4 · evaluación de riesgo',['liver']);const n=a*ast/(pl*Math.sqrt(alt));r.rows.push(['FIB-4',fmt(n,2)]);if(a<35){r.rows.push(['Interpretación','Exactitud limitada por debajo de 35 años']);r.tone='warning';}else {const cut=a>65?2:1.3;const c=n<cut?'Bajo riesgo según este punto de corte':n>2.67?'Riesgo alto: valoración especializada':'Riesgo intermedio: segunda prueba no invasiva';r.rows.push(['Interpretación',c],['Punto de corte inferior por edad',String(cut)]);r.tone=n>=cut?'warning':'neutral';}r.notes.push('No utilizar en enfermedad aguda. No diagnostica fibrosis ni MASLD por sí solo. Considerar elastografía u otra evaluación según contexto.');}
  else if(kind==='lipids'){r=base('Perfil lipídico · consulta rápida',['lipids']);const l=v.ldl===''||v.ldl==null?null:need(v.ldl,'LDL (mg/dL)',1,1500),t=v.tg===''||v.tg==null?null:need(v.tg,'Triglicéridos (mg/dL)',1,10000);if(l===null&&t===null)throw new Error('Ingresa LDL o triglicéridos.');if(l!==null)r.rows.push(['LDL',`${l} mg/dL · ${l>=190?'Hipercolesterolemia severa':'Meta dependiente del riesgo individual'}`]);if(t!==null)r.rows.push(['Triglicéridos',`${t} mg/dL · ${t>=500?'Elevación severa':t>=150?'Elevados':'Por debajo de 150'}`]);r.tone=(l>=190||t>=500)?'warning':'neutral';r.notes.push('La guía ACC/AHA 2026 incorpora PREVENT-ASCVD para prevención primaria. No se calcula riesgo con fórmulas simplificadas ni se indica una estatina sólo por LDL ≥70.','TG ≥500 mg/dL: valorar riesgo de pancreatitis y causas secundarias; dolor abdominal requiere valoración urgente.');}
  else {r=base('Glucosa y HbA1c',['ada']);const g=v.glucose===''||v.glucose==null?null:need(v.glucose,'Glucosa en ayuno (mg/dL)',1,2000),h=v.a1c===''||v.a1c==null?null:need(v.a1c,'HbA1c (%)',2,25);if(g===null&&h===null)throw new Error('Ingresa glucosa en ayuno o HbA1c.');if(g!==null)r.rows.push(['Glucosa en ayuno',`${g} mg/dL`]);if(h!==null)r.rows.push(['HbA1c',`${h}%`]);if(g!==null&&g<70){r.tone='danger';r.rows.push(['Alerta',g<54?'Hipoglucemia clínicamente significativa':'Glucosa baja']);r.notes.push('Valorar y tratar la hipoglucemia según estado clínico y protocolo.');}if((g!==null&&g>=126)||(h!==null&&h>=6.5)){r.rows.push(['Interpretación','Valor en rango diagnóstico de diabetes']);r.tone=r.tone==='danger'?'danger':'warning';r.notes.push('En ausencia de hiperglucemia inequívoca, confirmar el diagnóstico con resultados anormales confirmatorios. En diabetes conocida, interpretar como control, no como nuevo diagnóstico.');}else if((g!==null&&g>=100)||(h!==null&&h>=5.7)){r.rows.push(['Interpretación','Valor en rango de prediabetes']);r.tone=r.tone==='danger'?'danger':'warning';}else if(r.tone!=='danger')r.rows.push(['Interpretación','Valores ingresados por debajo de los umbrales de prediabetes']);if(v.knownDiabetes==='si'){r.rows=r.rows.filter(([key])=>key!=='Interpretación');r.rows.push(['Interpretación','Diabetes conocida: valores de control; individualizar metas.']);}r.notes.push('Glucosa en ayuno: al menos 8 horas sin aporte calórico. Revisar condiciones que puedan alterar la HbA1c. Las categorías analíticas no reclasifican por sí solas una diabetes ya diagnosticada.');}
  return r;
}
export function burns(p,v){
  const age=need(p.age,'Edad',0,120),w=p.weight===''||p.weight==null?null:need(p.weight,'Peso (kg)',1,500),area=need(v.tbsa,'Superficie quemada parcial/profunda (%)',.1,100),r=base('Quemaduras · extensión, referencia y líquidos',['aba','fluids']);
  if(!['parcial','profunda','total'].includes(v.depth))throw new Error('Selecciona la profundidad de la quemadura.');
  const critical=yesNo(v.critical,'si afecta una zona crítica'),other=yesNo(v.other,'si hay inhalación, lesión química/eléctrica o inestabilidad');
  const refer=other||v.depth==='total'||area>=10||((v.depth==='profunda')&&critical);
  r.rows.push(['Superficie parcial/profunda',`${area}%`],['Profundidad',v.depth==='total'?'Espesor total':v.depth==='profunda'?'Parcial profunda':'Parcial superficial']);
  if(refer){r.tone='danger';r.rows.push(['Referencia','Consulta inmediata con consideración de traslado']);}
  else {r.tone='warning';r.rows.push(['Referencia','Consulta clínica y vigilancia; valorar centro de quemados']);}
  if(age<=14||(w!==null&&w<30))r.notes.push('Pediatría: todas las quemaduras pueden beneficiarse de consulta con un centro especializado.');
  if(age>=18&&area>=20&&w!==null){const total=2*w*area;r.rows.push(['Estimación inicial en adulto',`${fmt(total,0)} mL en 24 h`],['Ecuación ABA 2024',`2 mL × ${w} kg × ${area}%`]);r.notes.push('Punto de partida hospitalario, no volumen fijo a administrar. Titular según diuresis, hemodinamia y protocolo; considerar líquidos ya administrados.');}
  else if(age>=18&&area>=20)r.notes.push('Completa el peso para estimar líquidos. La ausencia de peso no retrasa la recomendación de consulta inmediata.');
  else r.notes.push(age<18?'No se aplica una fórmula de reanimación del adulto a pediatría.':'No se extrapola la recomendación de reanimación para adultos con ≥20% de superficie a quemaduras menores.');
  r.notes.push('No incluir quemaduras sólo superficiales/eritema en el porcentaje. Estimar extensión mediante un método validado; en pediatría, Lund–Browder por edad.','Zonas críticas: cara, manos, pies, genitales, periné o articulaciones. Las lesiones profundas requieren evaluación especializada aunque la superficie sea pequeña.');return r;
}
export function nutrition(p,v){
  const a=adult(p),s=sex(p),w=need(p.weight,'Peso (kg)',20,500),h=need(p.height,'Talla (cm)',100,250),factor=need(v.activity,'Factor de actividad',1.2,1.9),r=base('Estimación de energía y proteína · adulto',['mifflin','kdigo']);
  const resting=10*w+6.25*h-5*a+(s==='M'?5:-161),total=resting*factor;
  if(resting<=0)throw new Error('Revisa edad, peso y talla: la ecuación produjo un valor no interpretable.');
  r.rows.push(['Gasto en reposo estimado',`${fmt(resting,0)} kcal/día`],['Factor seleccionado',String(factor)],['Gasto total estimado',`${fmt(total,0)} kcal/día`]);
  if(v.protein!==''&&v.protein!=null){const target=need(v.protein,'Meta de proteína (g/kg/día)',.3,2.5);r.rows.push(['Meta elegida por el clínico',`${target} g/kg/día`],['Proteína calculada',`${fmt(target*w)} g/día`]);if(v.renal==='ckd'&&target>1.3){r.tone='warning';r.notes.push('ERC con riesgo de progresión: KDIGO aconseja evitar aportes >1.3 g/kg/día. Revalorar la meta.');}}
  if(v.renal==='ckd')r.notes.push('En adultos con ERC G3–G5 estables, KDIGO sugiere alrededor de 0.8 g/kg/día. Individualizar ante desnutrición, fragilidad, catabolismo o heridas; no extrapolar a diálisis.');
  if(v.renal==='dialysis')r.notes.push('Diálisis: no utilizar automáticamente la meta de ERC sin diálisis. Selección individual por nutrición/nefrología.');
  if(bmi(p)<18.5){r.tone='warning';r.notes.push('Bajo peso: evaluar riesgo nutricional. No se propone déficit calórico automático.');}
  r.notes.push('Mifflin–St Jeor estima, no mide, el gasto energético. El factor y la meta de proteína se seleccionan clínicamente. No se generan menús, restricciones de líquidos ni suplementos universales.');return r;
}
export function orthotics(p,v){
  const r=base('Valoración y receta para laboratorio',['heel','pediatric','iwgdf']);
  const age=need(p.age,'Edad',1,120),pain=yesNo(v.pain,'si existe dolor o limitación funcional'),risk=yesNo(v.risk,'si hay diabetes/neuropatía con herida activa o sospecha de isquemia');
  const side=v.side==='left'?'Izquierdo':'Derecho';r.rows.push(['Pie',side],['Dolor / limitación',pain?'Sí':'No'],['Hallazgo del arco',({flat:'Bajo / plano',high:'Alto / cavo',normal:'Sin alteración documentada'})[v.arch]||'No documentado']);
  if(risk){r.tone='danger';r.rows.push(['Prioridad','Evaluación de la herida/perfusión y descarga terapéutica']);r.notes.push('Una plantilla convencional no sustituye la descarga indicada para una úlcera neuropática plantar. No se genera una receta estándar de fabricación.');return r;}
  if(age<18&&v.arch==='flat'&&!pain){r.rows.push(['Conducta','No indicar órtesis personalizada de rutina sólo por pie plano flexible asintomático']);r.notes.push('Valorar flexibilidad, exploración y evolución. No se genera un diseño correctivo automático.');return r;}
  if(!pain&&!v.indication?.trim())throw new Error('Documenta una indicación individual si no hay dolor o limitación funcional.');
  const baseMat=v.baseMaterial?.trim(),topMat=v.topMaterial?.trim();
  if(!baseMat||!topMat)throw new Error('Selecciona el material de base y cobertura.');
  const baseMm=need(v.baseMm,'Grosor de base (mm)',.5,25),topMm=need(v.topMm,'Grosor de cobertura (mm)',.5,25);
  r.rows.push(['Indicación clínica',v.indication?.trim()||'Dolor o limitación funcional documentados'],['Base',`${baseMat} · ${baseMm} mm`],['Cobertura',`${topMat} · ${topMm} mm`],['Elementos y modificaciones',v.elements?.trim()||'Sin elementos adicionales indicados'],['Calzado / molde',v.shoe?.trim()||'Por definir con laboratorio']);
  r.prescription=`PIE ${side.toUpperCase()}. Base: ${baseMat}, ${baseMm} mm. Cobertura: ${topMat}, ${topMm} mm. Elementos: ${v.elements?.trim()||'ninguno indicado'}. Calzado/molde: ${v.shoe?.trim()||'por definir'}. Indicación: ${v.indication?.trim()||'dolor o limitación funcional'}.`;
  r.notes.push('Materiales, grosores y elementos elegidos por el profesional: no se deducen automáticamente de pronación, peso o arco. Verificar ajuste, tolerancia y evolución.','En fascitis plantar, las órtesis pueden formar parte del tratamiento combinado; no se presentan como tratamiento aislado universal.');return r;
}
export const CALCULATORS={arterial:vascular,venous:compression,diabetic:infection,sinbad,metabolic,burn:burns,nutrition,ortho:orthotics};

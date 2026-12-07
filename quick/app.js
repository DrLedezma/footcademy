import {VERSION,SOURCES,CALCULATORS} from './clinical.js';
import {burnMapHTML, burnArea, burnZoneList, usesBurnEstimate} from './burn-map.js';
import {PDF_FONTS} from './font-data.js';

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
  diabetic:'M8 3h8v4l3 3v10H5V10l3-3V3Zm4 6v7m-3-3h6',
  arterial:'M3 12h4l3-7 4 14 3-7h4',
  venous:'M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11Z',
  burn:'M13 3c1 5-4 5-2 9 2-1 3-3 3-3 3 3 5 5 5 8a7 7 0 0 1-14 0c0-3 2-6 4-8 0 3 1 4 2 4',
  metabolic:'M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 14h8',
  nutrition:'M12 8c-3-4-9-2-9 3s4 10 7 9h4c3 1 7-5 7-9s-6-7-9-3Zm0 0c0-5 3-6 6-6-1 3-3 5-6 6Z',
  ortho:'M14 3c-3 0-3 5-3 7 0 3-5 4-5 7 0 3 4 4 7 3 4-1 6-6 5-10-1-3-1-7-4-7Z',
  user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3',
  shield:'m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
  file:'M14 3H6v18h12V7l-4-4Zm0 0v5h4M9 12h6m-6 4h6',
  arrow:'M5 12h14m-5-5 5 5-5 5',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  plus:'M12 5v14M5 12h14',
  book:'M12 5c-4-3-8-1-9 0v15c3-2 6-2 9 0m0-15c4-3 8-1 9 0v15c-3-2-6-2-9 0V5',
  check:'m5 12 4 4L19 6'
};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(paths[n]||paths.file).split('~').map(d=>`<path d="${d}"/>`).join('')}</svg>`;
const SUITES={
  diabetic:{name:'Pie diabético',sub:'Infección · SINBAD',title:'Pie diabético',description:'Clasifica los hallazgos y documenta la úlcera, sin repetir la ficha del paciente.',refs:['idsa','iwgdf'],modes:[['infection','Infección'],['sinbad','SINBAD']]},
  arterial:{name:'Arterial',sub:'ITB · IDB por extremidad',title:'Evaluación arterial',description:'Calcula e interpreta los índices de cada extremidad de forma independiente.',refs:['pad']},
  venous:{name:'Venosa y compresión',sub:'Perfusión · seguridad',title:'Venosa y compresión',description:'Revisa los datos de perfusión antes de valorar la compresión.',refs:['compression','pad']},
  burn:{name:'Quemaduras',sub:'Extensión · referencia',title:'Consulta de quemaduras',description:'Identifica criterios de referencia y estima líquidos sólo en el contexto indicado.',refs:['aba','fluids']},
  metabolic:{name:'Metabolic Suite',sub:'Glucosa · renal · IMC',title:'Metabolic Suite',description:'Elige la calculadora que necesitas. Cada una utiliza sólo sus datos indispensables.',refs:['ada','kdigo','egfr','liver','lipids'],modes:[['glucose','Glucosa'],['renal','TFG renal'],['bmi','IMC'],['fib4','FIB-4'],['lipids','Lípidos']]},
  nutrition:{name:'Nutrición',sub:'Energía · proteína',title:'Cálculo nutricional',description:'Estima energía y convierte una meta clínica de proteína a gramos al día.',refs:['mifflin','kdigo']},
  ortho:{name:'Plantillas / Ortesis',sub:'Valoración · receta',title:'Plantillas y ortesis',description:'Documenta la indicación y prepara una receta por pie con tus materiales y medidas.',refs:['heel','pediatric','iwgdf'],modes:[['right','Pie derecho'],['left','Pie izquierdo']]}
};
const initialPatient=()=>({name:'',record:'',age:'',sex:'',weight:'',height:'',clinician:''});
const fresh=()=>({patient:initialPatient(),values:{diabetic:{},sinbad:{},arterial:{},venous:{side:'right'},burn:{},metabolic:{},nutrition:{},ortho:{right:{},left:{}}},modes:{diabetic:'infection',metabolic:'glucose',ortho:'right'},results:{}});
let state=fresh(),current='diabetic',toastTimer;
const select=(key,label,options,hint='')=>({key,label,type:'select',options,hint});
const num=(key,label,hint='',min=0,max=10000,step='any')=>({key,label,type:'number',hint,min,max,step});
const txt=(key,label,hint='',type='text')=>({key,label,hint,type});
const yn=(key,label,hint='')=>select(key,label,[['si','Sí'],['no','No']],hint);
const choice0=[['0','No / ausente'],['1','Sí / presente']];
function mode(){return current==='venous'?(state.values.venous.side||'right'):state.modes[current];}
function dataFor(suite=current,selected=state.modes[suite]){return suite==='ortho'?state.values.ortho[selected]:suite==='diabetic'&&selected==='sinbad'?state.values.sinbad:state.values[suite];}
function entryKey(suite=current,selected=state.modes[suite]){return suite==='metabolic'||suite==='ortho'||suite==='diabetic'||suite==='venous'?`${suite}:${suite==='venous'?(selected||state.values.venous.side||'right'):selected}`:suite;}
function schema(suite=current,selected=state.modes[suite]){
  if(suite==='arterial')return [num('brachial','Braquial máxima','Mayor presión de ambos brazos · mmHg',30,300),{type:'divider',label:'Extremidad derecha'},num('rightAnkle','Tobillo derecho','Mayor de pedia/tibial posterior · mmHg',1,400),num('rightToe','Dedo derecho','Opcional · mmHg',1,300),{type:'divider',label:'Extremidad izquierda'},num('leftAnkle','Tobillo izquierdo','Mayor de pedia/tibial posterior · mmHg',1,400),num('leftToe','Dedo izquierdo','Opcional · mmHg',1,300)];
  if(suite==='venous')return [select('side','Extremidad',[['right','Derecha'],['left','Izquierda']]),num('brachial','Braquial máxima','Compartida con Arterial · mmHg',30,300),num('ankle','Presión del tobillo','Del lado seleccionado · mmHg',1,400),num('toe','Presión digital','Opcional · mmHg',1,300),yn('decomp','¿Insuficiencia cardiaca descompensada?'),yn('acute','¿Signos de isquemia aguda?','Dolor súbito, frialdad o déficit sensitivo/motor.')];
  if(suite==='diabetic'&&selected==='sinbad')return [select('site','Localización',[['0','Antepié'],['1','Mediopié o retropié']]),select('ischemia','Perfusión clínica',[['0','Flujo intacto: al menos un pulso palpable'],['1','Evidencia de flujo reducido']]),select('neuropathy','Sensibilidad protectora',[['0','Conservada'],['1','Perdida']]),select('infection','Infección clínica',choice0),num('area','Área de la úlcera','cm²',.01,10000),select('depth','Profundidad',[['0','Piel y tejido subcutáneo'],['1','Músculo, tendón o más profundo']])];
  if(suite==='diabetic')return [{type:'checkgroup',label:'Signos locales encontrados',hint:'Marcar los hallazgos presentes. Excluir otras causas de inflamación.',fields:[['swelling','Edema o induración'],['erythema','Eritema'],['pain','Dolor o sensibilidad'],['warmth','Calor local'],['pus','Secreción purulenta']]},num('redness','Extensión del eritema','Desde el borde de la herida · cm',.1,100),yn('exam','¿Exploración de signos locales completada?'),yn('deep','¿Afectación de tejidos profundos?','Absceso, osteomielitis, artritis séptica o fascitis.'),select('sirs','Criterios SIRS presentes',[['0','0'],['1','1'],['2','2'],['3','3'],['4','4']],'T >38 o <36 °C; FC >90; FR >20 o PaCO₂ <32; leucocitos >12,000 o <4,000 o >10% bandas.'),yn('unstable','¿Inestabilidad clínica?','Si está presente, la atención urgente tiene prioridad sobre la clasificación.')];
  if(suite==='burn')return [num('tbsa','Superficie quemada','% de espesor parcial o total. Excluir eritema superficial.',0,100),select('depth','Profundidad',[['parcial','Parcial superficial'],['profunda','Parcial profunda'],['total','Espesor total']]),yn('critical','¿Afecta zonas críticas?','Cara, manos, pies, genitales, periné o articulaciones.'),yn('other','¿Existe otro criterio de urgencia?','Sospecha de inhalación, lesión química/eléctrica o inestabilidad.')];
  if(suite==='metabolic'){
    if(selected==='renal')return [num('creatinine','Creatinina sérica','mg/dL · ecuación para adultos con creatinina estable',.1,30),num('acr','Albúmina/creatinina urinaria','Opcional · mg/g',0,30000),{type:'shared',text:'Edad y sexo se toman de Datos del paciente. No se diagnostica ERC con una sola medición.'}];
    if(selected==='bmi')return [{type:'shared',text:'El IMC se calcula con el peso (kg) y la talla (cm) de Datos del paciente. Esta clasificación corresponde a adultos.'}];
    if(selected==='fib4')return [num('ast','AST','U/L',1,10000),num('alt','ALT','U/L',1,10000),num('platelets','Plaquetas','10⁹/L · ejemplo: 200, no 200,000',1,2000),{type:'shared',text:'La edad se toma de la ficha inicial. No usar FIB-4 en enfermedad aguda.'}];
    if(selected==='lipids')return [num('ldl','LDL','mg/dL',1,1500),num('tg','Triglicéridos','mg/dL',1,10000),{type:'shared',text:'Introduce uno o ambos valores. La meta de LDL depende del riesgo individual; esta herramienta no prescribe medicamentos.'}];
    return [select('knownDiabetes','¿Diabetes previamente diagnosticada?',[['si','Sí: interpretar como control'],['no','No'],['unknown','No documentado']],'Opcional: evita reclasificar una diabetes ya diagnosticada.'),num('glucose','Glucosa en ayuno','mg/dL · al menos 8 horas de ayuno',1,2000),num('a1c','HbA1c','% · puedes introducir sólo uno de los valores',2,25)];
  }
  if(suite==='nutrition')return [select('activity','Factor de actividad',[['1.2','1.20 · sedentario'],['1.375','1.375 · ligero'],['1.55','1.55 · moderado'],['1.725','1.725 · intenso'],['1.9','1.90 · muy intenso']],'Seleccionado por el clínico; el gasto total es una estimación.'),num('protein','Meta clínica de proteína','Opcional · g/kg/día · seleccionada por el profesional',.3,2.5),select('renal','Contexto renal',[['none','Sin ERC documentada'],['ckd','ERC G3–G5, sin diálisis'],['dialysis','Diálisis']]),{type:'shared',text:'Edad, sexo, peso y talla se comparten desde la ficha inicial. No se aplican déficits calóricos ni suplementos automáticos.'}];
  return [yn('pain','¿Dolor o limitación funcional?'),select('arch','Hallazgo del arco',[['normal','Sin alteración documentada'],['flat','Bajo / plano'],['high','Alto / cavo']]),yn('risk','¿Pie de riesgo con herida o sospecha de isquemia?','Diabetes/neuropatía con herida activa o compromiso vascular.'),txt('indication','Indicación clínica','Motivo de la prescripción; se incluirá en la receta.','textarea'),{type:'divider',label:'Diseño elegido por el profesional'},select('baseMaterial','Material de base',[['EVA 25–35 Shore A','EVA 25–35 Shore A'],['EVA 35–45 Shore A','EVA 35–45 Shore A'],['EVA 40–50 Shore A','EVA 40–50 Shore A'],['EVA 45–55 Shore A','EVA 45–55 Shore A'],['Polipropileno','Polipropileno']]),num('baseMm','Grosor de base','mm',.5,25,.5),select('topMaterial','Cobertura',[['Microfibra','Microfibra'],['Poron','Poron'],['Plastazote LD','Plastazote LD'],['Neopreno','Neopreno']]),num('topMm','Grosor de cobertura','mm',.5,25,.5),txt('elements','Elementos / modificaciones','Cuñas, descargas, arco y medidas indicadas. No se asignan alturas automáticas.','textarea'),txt('shoe','Calzado y toma de molde','Talla, tipo de calzado y método de captura.')];
}
function inputHTML(f,values,prefix='tool'){
  const id=`${prefix}-${f.key}`,value=values[f.key]??'',help=f.hint?`<small id="${id}-help">${esc(f.hint)}</small>`:'',attrs=`id="${id}" name="${f.key}" ${f.hint?`aria-describedby="${id}-help"`:''}`;
  if(f.type==='divider')return `<h3 class="field-divider">${esc(f.label)}</h3>`;
  if(f.type==='shared')return `<div class="shared-hint">${icon('user')}<p>${esc(f.text)}</p></div>`;
  if(f.type==='checkgroup')return `<fieldset class="check-field"><legend>${esc(f.label)}</legend><p>${esc(f.hint)}</p><div class="check-grid">${f.fields.map(([key,label])=>`<label class="check-option"><input type="checkbox" name="${key}" ${values[key]?'checked':''}><span>${esc(label)}</span></label>`).join('')}</div></fieldset>`;
  let field;
  if(f.type==='select')field=`<select ${attrs}><option value="">Seleccionar</option>${f.options.map(([v,l])=>`<option value="${esc(v)}" ${String(value)===v?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
  else if(f.type==='textarea')field=`<textarea ${attrs} rows="2" maxlength="1600">${esc(value)}</textarea>`;
  else field=`<input ${attrs} type="${f.type||'text'}" value="${esc(value)}" ${f.type==='number'?`min="${f.min}" max="${f.max}" step="${f.step}" inputmode="decimal"`:'maxlength="160" autocomplete="off"'}>`;
  return `<div class="field ${f.type==='textarea'?'full-width':''}"><label for="${id}">${esc(f.label)}</label>${field}${help}</div>`;
}
function vascularValues(){return state.values.arterial;}
function valuesFor(suite=current,selected=state.modes[suite]){
  const v=dataFor(suite,selected);
  if(suite==='burn' && usesBurnEstimate(v,state.patient.age))return {...v,tbsa:burnArea(v.zones)};
  if(suite==='venous'){const shared=vascularValues(),side=selected||v.side||'right';return {...v,side,acute:v[side+'Acute']??'',brachial:shared.brachial??'',ankle:shared[side+'Ankle']??'',toe:shared[side+'Toe']??''};}
  return {...v,...(suite==='metabolic'?{mode:selected}:{}),...(suite==='ortho'?{side:selected}:{})};
}
function calculation(suite,selected){const key=suite==='diabetic'&&selected==='sinbad'?'sinbad':suite;const result=CALCULATORS[key](state.patient,valuesFor(suite,selected));
  if(suite==='burn' && burnZoneList(state.values.burn,state.patient.age)){
    result.rows.push(['Zonas marcadas',burnZoneList(state.values.burn,state.patient.age)],['Método de extensión',usesBurnEstimate(state.values.burn,state.patient.age)?'Regla de los nueves (adulto)':'Porcentaje introducido por el profesional']);
  }
  return result;}
function snapshotInputs(suite,selected){const values=valuesFor(suite,selected);return schema(suite,selected).flatMap(f=>f.type==='checkgroup'?f.fields.map(([k,l])=>[l,values[k]?'Sí':'No']):!f.key||values[f.key]===undefined||values[f.key]===''?[]:[[f.label,f.type==='select'?(f.options.find(o=>o[0]===String(values[f.key]))?.[1]||String(values[f.key])):String(values[f.key])]]);}
function markStale(suites=null){for(const e of Object.values(state.results))if(!suites||suites.includes(e.suite))e.stale=true;renderResult();renderReportSelection();}
function renderPatient(){
  const defs=[txt('name','Nombre o iniciales'),txt('record','Folio / expediente'),num('age','Edad','Años cumplidos',0,120,1),select('sex','Sexo para las ecuaciones',[['F','Femenino'],['M','Masculino']]),num('weight','Peso','kg',1,500),num('height','Talla','cm',40,250),txt('clinician','Profesional','Opcional · aparecerá en el PDF')];
  $('#patient-fields').innerHTML=defs.map(f=>inputHTML(f,state.patient,'patient')).join('');
  updatePatientSummary();
}
function onPatientChange(e){if(!e.target.name || state.patient[e.target.name]===e.target.value)return;
  state.patient[e.target.name]=e.target.value;
  if(current==='burn' && e.target.name==='age')syncBurnMap();
  markStale();updatePatientSummary();}
function updatePatientSummary(){const p=state.patient;$('#patient-summary-name').textContent=p.name||'Datos del paciente';$('#patient-summary-meta').textContent=[p.record&&`Folio ${p.record}`,p.age&&`${p.age} años`,p.weight&&`${p.weight} kg`,p.height&&`${p.height} cm`].filter(Boolean).join(' · ')||'Captura una vez y utilízalos en las siete secciones.';}
function renderNav(){$('#suite-nav').innerHTML=Object.entries(SUITES).map(([key,s])=>`<button class="nav-item ${current===key?'active':''}" type="button" data-suite="${key}" ${current===key?'aria-current="page"':''}>${$('#covers').content.querySelector('[data-cover="'+key+'"]').outerHTML}<span><strong>${s.name}</strong><small>${s.sub}</small></span><span class="nav-dot ${Object.values(state.results).some(e=>e.suite===key)?'used':''}"></span></button>`).join('');}
function render(){
  const s=SUITES[current];renderNav();$('#suite-kicker').textContent='HERRAMIENTA CLÍNICA';$('#suite-title').textContent=s.title;$('#suite-description').textContent=s.description;$('#section-symbol').innerHTML=icon(current);
  $('#mode-tabs').innerHTML=(s.modes||[]).map(([key,label])=>`<button type="button" class="mode-tab ${key===mode()?'active':''}" data-mode="${key}" aria-pressed="${key===mode()}">${esc(label)}</button>`).join('');
  $('#calculator-fields').innerHTML=schema().map(f=>inputHTML(f,valuesFor())).join('');
  syncBurnMap();
  $('#calculate').innerHTML=`Calcular${icon('arrow')}`;$('#calculate').firstChild.textContent=current==='ortho'?'Preparar valoración ':current==='venous'?'Revisar perfusión ':'Calcular ';
  $('#form-error').hidden=true;
  $('#sources-content').innerHTML=s.refs.map(id=>`<a href="${SOURCES[id].url}" target="_blank" rel="noopener noreferrer">${icon('book')}<span>${SOURCES[id].name}</span><span aria-hidden="true">↗</span></a>`).join('');
  renderResult();renderReportSelection();
}
function syncBurnMap(){
  const panel=$('#burn-map');
  panel.hidden=current!=='burn';
  if(panel.hidden){panel.replaceChildren();return;}
  const burn=state.values.burn;
  panel.innerHTML=burnMapHTML(burn,state.patient.age);
  const area=$('#tool-tbsa');
  area.readOnly=usesBurnEstimate(burn,state.patient.age) && Object.keys(burn.zones||{}).length>0;
  area.value=usesBurnEstimate(burn,state.patient.age)?burnArea(burn.zones):(burn.tbsa??'');
}
function changeBurnZone(target){
  const burn=state.values.burn;
  const store=usesBurnEstimate(burn,state.patient.age)?'zones':'locations';
  const zones=burn[store]??={};
  const key=target.dataset.zone;
  if(key in zones)delete zones[key];
  else zones[key]=1;
  markStale(['burn']);
  syncBurnMap();
  $('#burn-map').querySelector('[data-zone="'+key+'"]').focus({preventScroll:true});
}
$('#burn-map').addEventListener('click',event=>{
  const zone=event.target.closest('[data-zone]');
  if(zone)changeBurnZone(zone);
});
$('#burn-map').addEventListener('keydown',event=>{
  const zone=event.target.closest('[data-zone]');
  if(zone && ['Enter',' '].includes(event.key)){event.preventDefault();event.stopPropagation();changeBurnZone(zone);}
});
$('#burn-map').addEventListener('change',event=>{
  const target=event.target,burn=state.values.burn;
  if(target.id==='burn-area-mode')burn.areaMode=target.value;
  else if(target.dataset.fraction)burn.zones[target.dataset.fraction]=Number(target.value);
  else return;
  markStale(['burn']);
  syncBurnMap();
  document.getElementById(target.id)?.focus({preventScroll:true});
});
function renderResult(){
  const entry=state.results[entryKey()],target=$('#result-content'),status=$('#result-status');
  if(!entry){status.textContent='Por calcular';status.className='result-status';target.innerHTML=`<div class="empty-result"><span class="empty-symbol">${icon(current)}</span><h3>Una consulta. Un resultado claro.</h3><p>Completa los datos necesarios y utiliza el botón de cálculo.</p><div class="shared-tag">${icon('user')}Los datos generales ya están compartidos</div></div>`;return;}
  const r=entry.result;status.textContent=entry.stale?'Actualizar resultado':r.tone==='danger'?'Atención prioritaria':r.tone==='warning'?'Revisar contexto':'Calculado';status.className=`result-status ${entry.stale?'warning':r.tone}`;
  if(entry.stale){target.innerHTML='<div class="empty-result"><span class="empty-symbol">'+icon('file')+'</span><h3>Los datos han cambiado</h3><p>Recalcula esta consulta para mostrar los valores actuales. El PDF siempre utiliza los datos vigentes.</p></div>';return;}
  target.innerHTML=`${entry.stale?'<div class="stale-note">Cambiaste datos. Recalcula para ver el resultado actual.</div>':''}<h3 class="result-heading">${esc(r.title)}</h3><dl class="result-rows">${r.rows.map(([l,v])=>`<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${r.prescription?`<div class="prescription"><span>RECETA PARA LABORATORIO</span><p>${esc(r.prescription)}</p></div>`:''}<div class="result-notes">${r.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div><label class="include-toggle"><input type="checkbox" id="include-active" ${entry.included?'checked':''}> Incluir esta consulta en el PDF</label>`;
}
function calculateActive(){
  try{const result=calculation(current,mode());state.results[entryKey()]={suite:current,mode:mode(),result,inputs:snapshotInputs(current,mode()),included:true,stale:false};$('#form-error').hidden=true;renderResult();renderReportSelection();renderNav();return true;}
  catch(e){const error=$('#form-error');error.textContent=e.message;error.hidden=false;error.scrollIntoView({block:'nearest',behavior:'smooth'});return false;}
}
function renderReportSelection(){
  const entries=Object.entries(state.results),included=entries.filter(([,e])=>e.included),sections=new Set(included.map(([,e])=>e.suite));
  $('#download-pdf').disabled=included.length===0;
  $('#report-count').textContent=included.length?`${included.length} consulta${included.length===1?'':'s'} en ${sections.size} sección${sections.size===1?'':'es'}. Sólo se incluirá lo seleccionado.`:'Calcula una herramienta para agregarla al PDF.';
  $('#report-selection').innerHTML=entries.map(([key,e])=>`<label><input type="checkbox" data-report-key="${esc(key)}" ${e.included?'checked':''}><span>${esc(e.result.title)}${e.stale?' · actualizar':''}</span></label>`).join('');
}
function navigate(suite){if(!SUITES[suite])return;current=suite;render();}
function notify(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4500);}
function onToolChange(e){
  const el=e.target;if(!el.name)return;
  if(el.readOnly)return;
  if(current==='burn' && el.name==='tbsa' && usesBurnEstimate(state.values.burn,state.patient.age)){
    state.values.burn.areaMode='manual';
    state.values.burn.tbsa=el.value;
    syncBurnMap();
  }
  const values=dataFor(),value=el.type==='checkbox'?el.checked:el.value;
  if(current==='venous'&&['brachial','ankle','toe'].includes(el.name)){const side=values.side||'right';vascularValues()[el.name==='brachial'?'brachial':side+(el.name==='ankle'?'Ankle':'Toe')]=value;markStale(['arterial','venous']);}
  else {values[current==='venous'&&el.name==='acute'?(values.side||'right')+'Acute':el.name]=value;markStale(current==='arterial'?['arterial','venous']:[current]);}
  if(el.name==='side'&&current==='venous')render();
}
const cleanPDF=s=>String(s??'').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/→/g,'->').replace(/[–—]/g,'-').replace(/₂/g,'2').replace(/⁹/g,'9').replace(/−/g,'-');
async function downloadPDF(){
  const selected=Object.values(state.results).filter(e=>e.included);
  if(!selected.length)return;
  // Always recalculate from current inputs: an edited value never exports stale results.
  for(const entry of selected){try{entry.result=calculation(entry.suite,entry.mode);entry.inputs=snapshotInputs(entry.suite,entry.mode);entry.stale=false;}catch(error){current=entry.suite;if(entry.mode){if(current==='venous')state.values.venous.side=entry.mode;else state.modes[current]=entry.mode;}render();$('#form-error').textContent=`No se puede generar el PDF: ${error.message}`;$('#form-error').hidden=false;notify('Completa la consulta señalada antes de descargar.');return;}}
  const button=$('#download-pdf');button.disabled=true;button.innerHTML='Preparando PDF…';
  try{
    if(!window.jspdf?.jsPDF)throw new Error('No se pudo cargar el generador PDF. Recarga la aplicación antes de iniciar una evaluación nueva.');
    const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true,putOnlyUsedFonts:true}),W=210,H=297,M=18,CW=W-2*M;let y=22;
    doc.addFileToVFS('ClinicalSans-Regular.ttf',PDF_FONTS.regular);doc.addFont('ClinicalSans-Regular.ttf','ClinicalSans','normal');
    doc.addFileToVFS('ClinicalSans-Bold.ttf',PDF_FONTS.bold);doc.addFont('ClinicalSans-Bold.ttf','ClinicalSans','bold');
    const date=new Intl.DateTimeFormat('es-MX',{dateStyle:'long'}).format(new Date());
    const next=space=>{if(y+space>H-22){doc.addPage();y=22;}};
    const line=(text,size=9,color=[42,57,75],bold=false)=>{doc.setFont('ClinicalSans',bold?'bold':'normal');doc.setFontSize(size);doc.setTextColor(...color);const lines=doc.splitTextToSize(cleanPDF(text),CW);for(const item of lines){next(size*.45+2);doc.text(item,M,y);y+=size*.45+1.3;}y+=1.5;};
    const heading=text=>{next(22);y+=5;line(text,14,[0,64,112],true);doc.setDrawColor(216,228,237);doc.line(M,y-1,W-M,y-1);y+=4;};
    line('FootCademy | Clinical Suites',21,[0,64,112],true);line(`SOMEPOMED · Evaluación clínica · ${date}`,9);y+=5;
    heading('Datos generales del paciente');
    const p=state.patient;
    for(const [label,value] of [['Paciente',p.name],['Folio',p.record],['Edad',p.age&&`${p.age} años`],['Sexo para ecuaciones',p.sex==='F'?'Femenino':p.sex==='M'?'Masculino':''],['Peso',p.weight&&`${p.weight} kg`],['Talla',p.height&&`${p.height} cm`],['Profesional',p.clinician]])if(value)line(`${label}: ${value}`);
    if(!p.name&&!p.record)line('Paciente sin nombre ni folio capturados.');
    for(const [suite,s] of Object.entries(SUITES)){
      const rows=selected.filter(e=>e.suite===suite);if(!rows.length)continue;
      heading(s.name);
      for(const e of rows){next(22);line(e.result.title,11,[0,64,112],true);for(const [l,v] of e.result.rows)line(`${l}: ${v}`);if(e.result.prescription){line('Receta para laboratorio',10,[0,64,112],true);line(e.result.prescription);}if(e.inputs.length){line('Datos utilizados',9,[84,100,116],true);for(const [l,v] of e.inputs)line(`${l}: ${v}`,8,[84,100,116]);}for(const n of e.result.notes)line(n,8,[84,100,116]);for(const id of e.result.refs)line(`Referencia: ${SOURCES[id].name} | ${SOURCES[id].url}`,7,[84,100,116]);y+=5;}
    }
    heading('Alcance');line('Documento generado en el dispositivo del usuario. FootCademy no almacena los datos del paciente. Las herramientas apoyan la consulta y no sustituyen la valoración clínica individual.',8);line(`Versión ${VERSION} · Referencias revisadas el 6 de diciembre de 2026.`,8);
    const pages=doc.internal.getNumberOfPages();for(let n=1;n<=pages;n++){doc.setPage(n);doc.setDrawColor(216,228,237);doc.line(M,H-16,W-M,H-16);doc.setFontSize(8);doc.setTextColor(100,114,130);doc.text('FootCademy · SOMEPOMED',M,H-10);doc.text(`${n} / ${pages}`,W-M,H-10,{align:'right'});}
    const fileDate=new Date().toISOString().slice(0,10);doc.save(`FootCademy_Evaluacion_${fileDate}.pdf`);notify('PDF generado. Conserva la descarga antes de cerrar la evaluación.');
  }catch(e){notify(e.message);}finally{button.innerHTML=`${icon('download')}Descargar PDF`;renderResult();renderReportSelection();}
}
$('#version').textContent=VERSION;
$('#new-patient').innerHTML=`${icon('plus')}<span>Nuevo paciente</span>`;
$('#download-pdf').innerHTML=`${icon('download')}Descargar PDF`;
for(const [id,name] of [['privacy-icon','shield'],['patient-icon','user'],['report-icon','file'],['sources-icon','book'],['dialog-icon','user']])$('#'+id).innerHTML=icon(name);
$('#suite-nav').addEventListener('click',e=>{const item=e.target.closest('[data-suite]');if(item)navigate(item.dataset.suite);});
$('.brand').addEventListener('click',e=>{e.preventDefault();navigate('diabetic');});
$('#mode-tabs').addEventListener('click',e=>{const tab=e.target.closest('[data-mode]');if(tab){state.modes[current]=tab.dataset.mode;render();}});
$('#calculator-form').addEventListener('input',onToolChange);
$('#calculator-form').addEventListener('change',onToolChange);
$('#calculator-form').addEventListener('submit',e=>{e.preventDefault();calculateActive();});
$('#calculate').addEventListener('click',calculateActive);
$('#calculator-form').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'&&e.target.tagName!=='BUTTON'){e.preventDefault();calculateActive();}});
$('#patient-fields').addEventListener('input',onPatientChange);
$('#patient-fields').addEventListener('change',onPatientChange);
$('#clear-tool').addEventListener('click',()=>{const key=entryKey();if(current==='ortho')state.values.ortho[mode()]={};else if(current==='diabetic'&&mode()==='sinbad')state.values.sinbad={};else if(current==='arterial'){state.values.arterial={};markStale(['venous']);}else if(current==='metabolic'){for(const f of schema())if(f.key)delete state.values.metabolic[f.key];}else if(current==='venous'){delete state.values.venous[mode()+'Acute'];}else state.values[current]={};delete state.results[key];render();});
$('#result-content').addEventListener('change',e=>{if(e.target.id==='include-active'){state.results[entryKey()].included=e.target.checked;renderReportSelection();}});
$('#report-selection').addEventListener('change',e=>{const key=e.target.dataset.reportKey;if(key&&state.results[key]){state.results[key].included=e.target.checked;renderReportSelection();renderResult();}});
$('#download-pdf').addEventListener('click',downloadPDF);
$('#new-patient').addEventListener('click',()=>$('#reset-dialog').showModal());
$('#cancel-reset').addEventListener('click',()=>$('#reset-dialog').close());
$('#confirm-reset').addEventListener('click',()=>{state=fresh();$('#reset-dialog').close();$('#patient-card').open=true;renderPatient();render();notify('Nueva evaluación. Los datos anteriores se han eliminado.');});
renderPatient();const start=window.FOOTCADEMY_INITIAL_SECTION||location.hash.slice(1);navigate(SUITES[start]?start:'diabetic');

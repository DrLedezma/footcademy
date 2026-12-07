// Geometría original de Burn Suite, agrupada por regiones de la regla de los nueves.
const burnGeometry = [
  "<g data-part=\"head\"><circle cx=\"60\" cy=\"30\" r=\"16\"></circle><rect x=\"54\" y=\"44\" width=\"12\" height=\"10\" rx=\"4\"></rect></g><g data-part=\"trunk\"><rect x=\"40\" y=\"54\" width=\"40\" height=\"40\" rx=\"10\"></rect><rect x=\"40\" y=\"94\" width=\"40\" height=\"36\" rx=\"10\"></rect><path d=\"M44 130h32v13q0 8-8 8l-8-10-8 10q-8 0-8-8z\"/></g><g data-part=\"armd\"><rect x=\"24\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect><rect x=\"22\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect><rect x=\"22\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect><rect x=\"24\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"></rect></g><g data-part=\"armi\"><rect x=\"80\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect><rect x=\"82\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect><rect x=\"82\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect><rect x=\"82\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"></rect></g><g data-part=\"legd\"><rect x=\"46\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect><rect x=\"46\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"46\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect><rect x=\"46\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"44\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g><g data-part=\"legi\"><rect x=\"60\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect><rect x=\"60\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"60\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect><rect x=\"60\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"58\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g><g data-part=\"perineum\"><path d=\"M54 143h12l-6 10z\"/></g>",
  "<g data-part=\"head\"><circle cx=\"60\" cy=\"30\" r=\"16\"></circle><rect x=\"54\" y=\"44\" width=\"12\" height=\"10\" rx=\"4\"></rect></g><g data-part=\"trunk\"><rect x=\"40\" y=\"54\" width=\"40\" height=\"36\" rx=\"10\"></rect><rect x=\"40\" y=\"90\" width=\"40\" height=\"32\" rx=\"10\"></rect><rect x=\"44\" y=\"122\" width=\"32\" height=\"26\" rx=\"10\"></rect></g><g data-part=\"armd\"><rect x=\"24\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect><rect x=\"22\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect><rect x=\"22\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect><rect x=\"24\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"/></g><g data-part=\"armi\"><rect x=\"80\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect><rect x=\"82\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect><rect x=\"82\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect><rect x=\"82\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"/></g><g data-part=\"legd\"><rect x=\"46\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect><rect x=\"46\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"46\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect><rect x=\"46\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"44\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g><g data-part=\"legi\"><rect x=\"60\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect><rect x=\"60\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"60\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect><rect x=\"60\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect><rect x=\"58\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g>"
];

const detailedGeometry = [
  "<g data-part=\"frontal_cara\"><circle cx=\"60\" cy=\"30\" r=\"16\"></circle></g><g data-part=\"frontal_cuello\"><rect x=\"54\" y=\"44\" width=\"12\" height=\"10\" rx=\"4\"></rect></g><g data-part=\"frontal_torax\"><rect x=\"40\" y=\"54\" width=\"40\" height=\"40\" rx=\"10\"></rect></g><g data-part=\"frontal_abdomen\"><rect x=\"40\" y=\"94\" width=\"40\" height=\"36\" rx=\"10\"></rect></g><g data-part=\"frontal_pelvis\"><rect x=\"44\" y=\"130\" width=\"32\" height=\"22\" rx=\"10\"></rect></g><g data-part=\"frontal_hombro_d\"><rect x=\"24\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect></g><g data-part=\"frontal_brazo_prox_d\"><rect x=\"22\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect></g><g data-part=\"frontal_antebrazo_dist_d\"><rect x=\"22\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect></g><g data-part=\"frontal_mano_d\"><rect x=\"24\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"></rect></g><g data-part=\"frontal_hombro_i\"><rect x=\"80\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect></g><g data-part=\"frontal_brazo_prox_i\"><rect x=\"82\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect></g><g data-part=\"frontal_antebrazo_dist_i\"><rect x=\"82\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect></g><g data-part=\"frontal_mano_i\"><rect x=\"82\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"></rect></g><g data-part=\"frontal_muslo_prox_d\"><rect x=\"46\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect></g><g data-part=\"frontal_muslo_dist_d\"><rect x=\"46\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"frontal_pierna_prox_d\"><rect x=\"46\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect></g><g data-part=\"frontal_pierna_dist_d\"><rect x=\"46\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"frontal_pie_d\"><rect x=\"44\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g><g data-part=\"frontal_muslo_prox_i\"><rect x=\"60\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect></g><g data-part=\"frontal_muslo_dist_i\"><rect x=\"60\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"frontal_pierna_prox_i\"><rect x=\"60\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect></g><g data-part=\"frontal_pierna_dist_i\"><rect x=\"60\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"frontal_pie_i\"><rect x=\"58\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g>",
  "<g data-part=\"posterior_cabeza\"><circle cx=\"60\" cy=\"30\" r=\"16\"></circle></g><g data-part=\"posterior_cuello\"><rect x=\"54\" y=\"44\" width=\"12\" height=\"10\" rx=\"4\"></rect></g><g data-part=\"espalda_superior\"><rect x=\"40\" y=\"54\" width=\"40\" height=\"36\" rx=\"10\"></rect></g><g data-part=\"espalda_inferior\"><rect x=\"40\" y=\"90\" width=\"40\" height=\"32\" rx=\"10\"></rect></g><g data-part=\"gluteos\"><rect x=\"44\" y=\"122\" width=\"32\" height=\"26\" rx=\"10\"></rect></g><g data-part=\"posterior_hombro_d\"><rect x=\"24\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect></g><g data-part=\"posterior_brazo_prox_d\"><rect x=\"22\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect></g><g data-part=\"posterior_antebrazo_dist_d\"><rect x=\"22\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect></g><g data-part=\"posterior_hombro_i\"><rect x=\"80\" y=\"60\" width=\"16\" height=\"16\" rx=\"6\"></rect></g><g data-part=\"posterior_brazo_prox_i\"><rect x=\"82\" y=\"76\" width=\"16\" height=\"24\" rx=\"7\"></rect></g><g data-part=\"posterior_antebrazo_dist_i\"><rect x=\"82\" y=\"100\" width=\"16\" height=\"26\" rx=\"7\"></rect></g><g data-part=\"posterior_muslo_prox_d\"><rect x=\"46\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect></g><g data-part=\"posterior_muslo_dist_d\"><rect x=\"46\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"posterior_pierna_prox_d\"><rect x=\"46\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect></g><g data-part=\"posterior_pierna_dist_d\"><rect x=\"46\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"talon_d\"><rect x=\"44\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g><g data-part=\"posterior_muslo_prox_i\"><rect x=\"60\" y=\"152\" width=\"14\" height=\"30\" rx=\"8\"></rect></g><g data-part=\"posterior_muslo_dist_i\"><rect x=\"60\" y=\"182\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"posterior_pierna_prox_i\"><rect x=\"60\" y=\"208\" width=\"14\" height=\"28\" rx=\"8\"></rect></g><g data-part=\"posterior_pierna_dist_i\"><rect x=\"60\" y=\"236\" width=\"14\" height=\"26\" rx=\"8\"></rect></g><g data-part=\"talon_i\"><rect x=\"58\" y=\"262\" width=\"18\" height=\"14\" rx=\"4\"></rect></g><g data-part=\"posterior_mano_d\"><rect x=\"24\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"/></g><g data-part=\"posterior_mano_i\"><rect x=\"82\" y=\"126\" width=\"14\" height=\"18\" rx=\"6\"/></g>"
];
const detailedLabels = {
  "front-frontal_cara": "Cara / frente",
  "front-frontal_cuello": "Cuello anterior",
  "front-frontal_torax": "Tórax anterior",
  "front-frontal_abdomen": "Abdomen",
  "front-frontal_pelvis": "Pelvis / ingle anterior",
  "front-frontal_hombro_d": "Hombro derecho ant.",
  "front-frontal_brazo_prox_d": "Brazo derecho prox. ant.",
  "front-frontal_antebrazo_dist_d": "Antebrazo derecho dist. ant.",
  "front-frontal_mano_d": "Mano derecha",
  "front-frontal_hombro_i": "Hombro izquierdo ant.",
  "front-frontal_brazo_prox_i": "Brazo izquierdo prox. ant.",
  "front-frontal_antebrazo_dist_i": "Antebrazo izquierdo dist. ant.",
  "front-frontal_mano_i": "Mano izquierda",
  "front-frontal_muslo_prox_d": "Muslo der. prox. ant.",
  "front-frontal_muslo_dist_d": "Muslo der. dist. ant.",
  "front-frontal_pierna_prox_d": "Pierna der. prox. ant.",
  "front-frontal_pierna_dist_d": "Pierna der. dist. ant.",
  "front-frontal_pie_d": "Pie derecho",
  "front-frontal_muslo_prox_i": "Muslo izq. prox. ant.",
  "front-frontal_muslo_dist_i": "Muslo izq. dist. ant.",
  "front-frontal_pierna_prox_i": "Pierna izq. prox. ant.",
  "front-frontal_pierna_dist_i": "Pierna izq. dist. ant.",
  "front-frontal_pie_i": "Pie izquierdo",
  "back-posterior_cabeza": "Cabeza posterior",
  "back-posterior_cuello": "Cuello posterior",
  "back-espalda_superior": "Espalda superior",
  "back-espalda_inferior": "Espalda inferior",
  "back-gluteos": "Glúteos",
  "back-posterior_hombro_d": "Hombro der. post.",
  "back-posterior_brazo_prox_d": "Brazo der. prox. post.",
  "back-posterior_antebrazo_dist_d": "Antebrazo der. dist. post.",
  "back-posterior_hombro_i": "Hombro izq. post.",
  "back-posterior_brazo_prox_i": "Brazo izq. prox. post.",
  "back-posterior_antebrazo_dist_i": "Antebrazo izq. dist. post.",
  "back-posterior_muslo_prox_d": "Muslo der. prox. post.",
  "back-posterior_muslo_dist_d": "Muslo der. dist. post.",
  "back-posterior_pierna_prox_d": "Pierna der. prox. post.",
  "back-posterior_pierna_dist_d": "Pierna der. dist. post.",
  "back-talon_d": "Talón derecho",
  "back-posterior_muslo_prox_i": "Muslo izq. prox. post.",
  "back-posterior_muslo_dist_i": "Muslo izq. dist. post.",
  "back-posterior_pierna_prox_i": "Pierna izq. prox. post.",
  "back-posterior_pierna_dist_i": "Pierna izq. dist. post.",
  "back-talon_i": "Talón izquierdo",
  "back-posterior_mano_d": "Mano derecha posterior",
  "back-posterior_mano_i": "Mano izquierda posterior"
};
const burnParts = {
  head: ['Cabeza y cuello', 4.5], trunk: ['Tronco', 18], perineum: ['Periné', 1],
  armd: ['Brazo derecho', 4.5], armi: ['Brazo izquierdo', 4.5],
  legd: ['Pierna derecha', 9], legi: ['Pierna izquierda', 9]
};
const adultMap = age => age !== '' && Number(age) >= 18 && Number(age) <= 120;
const burnRegion = key => {
  const [view, part] = key.split('-');
  const [name, area] = burnParts[part];
  return {label: part === 'perineum' ? name : name+' · '+(view==='front'?'anterior':'posterior'), area};
};
export const usesBurnEstimate = (burn,age) => adultMap(age) && burn.areaMode !== 'manual';
export function burnArea(zones = {}) {
  const total = Object.entries(zones).reduce((sum,[key,fraction])=>sum+burnRegion(key).area*fraction,0);
  return total ? Number(total.toFixed(3)) : '';
}
export function burnZoneList(burn,age) {
  if(!usesBurnEstimate(burn,age))return Object.keys(burn.locations||{}).map(key=>detailedLabels[key]).join(', ');
  return Object.entries(burn.zones || {}).map(([key,fraction])=>{
    const label=burnRegion(key).label;
    return usesBurnEstimate(burn,age) ? label+' ('+fraction*100+'% de la zona)' : label;
  }).join(', ');
}
export function burnMapHTML(burn,age) {
  const adult=adultMap(age), automatic=usesBurnEstimate(burn,age);
  const zones=(automatic?burn.zones:burn.locations)||{};
  const figures=(automatic?burnGeometry:detailedGeometry).map((shapes,i)=>{
    const drawing=shapes.replace(/<g data-part="(\w+)">/g,(_,part)=>{
      const key=(i?'back-':'front-')+part, label=automatic?burnRegion(key).label:detailedLabels[key];
      return `<g role="button" tabindex="0" aria-label="${label}" aria-pressed="${key in zones}" data-zone="${key}"><title>${label}</title>`;
    });
    return `<figure><figcaption>${i?'Posterior':'Anterior'}</figcaption><svg viewBox="18 9 84 272" aria-label="Vista ${i?'posterior':'anterior'}" role="group"><g ${i?'transform="translate(120 0) scale(-1 1)"':''}>${drawing}</g></svg></figure>`;
  }).join('');
  const selection=Object.entries(zones).map(([key,fraction])=>{
    if(!automatic)return `<li>${detailedLabels[key]}</li>`;
    const {label,area}=burnRegion(key);
    const options=[.25,.5,.75,1].map(n=>`<option value="${n}" ${n===fraction?'selected':''}>${n*100}%</option>`).join('');
    return `<li><label for="fraction-${key}">${label}</label><select id="fraction-${key}" data-fraction="${key}" aria-label="Fracción afectada de ${label}">${options}</select><span>${area*fraction}% SCQ</span></li>`;
  }).join('');
  return `<h3>Mapa corporal</h3><p>Marca las zonas con quemaduras de espesor parcial o total. Toca de nuevo para desmarcar. ${automatic?'Ajusta la fracción si sólo se quemó parte de una región.':'Introduce el porcentaje clínico debajo de la figura.'}</p>

  ${adult?`<label for="burn-area-mode">Cálculo de superficie</label><select id="burn-area-mode"><option value="manual" ${!automatic?'selected':''}>Localización detallada · porcentaje clínico</option><option value="map" ${automatic?'selected':''}>Estimar con el mapa · regla de los nueves</option></select>`:`<p>${age===''?'Captura la edad en la ficha para elegir el método.':'En menores de 18 años, introduce la extensión estimada con Lund–Browder para su edad.'}</p>`}
  <div class="burn-figures">${figures}</div>
  ${selection?`<h4>${automatic?'Fracción quemada de cada zona':'Zonas seleccionadas'}</h4><ul>${selection}</ul>`:''}
  ${automatic?`<p class="burn-total">Superficie corporal quemada <strong>${burnArea(zones)||0}%</strong></p>`:''}`;
}

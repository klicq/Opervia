export type Status='New'|'Scheduled'|'In Progress'|'Completed'|'Cancelled'
export type Priority='Low'|'Medium'|'High'|'Urgent'
export type QuoteStatus='Draft'|'Sent'|'Accepted'|'Rejected'
export type Customer={id:string;name:string;sector:string;contact:string;email:string;phone:string;address:string;city:string}
export type Technician={id:string;name:string;specialty:string;email:string;phone:string;available:boolean;color:string}
export type Equipment={id:string;customerId:string;name:string;model:string;serial:string;location:string;nextService:string}
export type WorkOrder={id:string;customerId:string;technicianId:string;equipmentId:string;title:string;serviceType:string;priority:Priority;status:Status;scheduledDate:string;time:string;duration:number;notes:string;tasks:string[];activity:{at:string;text:string}[]}
export type LineItem={description:string;quantity:number;unitPrice:number}
export type Quote={id:string;customerId:string;title:string;status:QuoteStatus;createdAt:string;items:LineItem[];notes:string;workOrderId?:string}
export type Data={customers:Customer[];technicians:Technician[];equipment:Equipment[];workOrders:WorkOrder[];quotations:Quote[];preferences:{company:string;email:string;phone:string;language:'en'|'it'}}
export const day=(offset:number)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);return d.toISOString().slice(0,10)}
const names=['Officine Rinaldi','Hotel Aurora','Logistica Nord','TecnoPlast Italia','Clinica San Marco','Centro Commerciale Vega','Fonderia Colombo','Residenza Navigli','Alimentari Verdi','Studio Forma','Magazzini Est','Laboratorio Delta']
const contacts=['Marco Rinaldi','Giulia Ferri','Paolo Conti','Elena Bianchi','Andrea Moretti','Sara Romano','Luca Colombo','Francesca Sala','Davide Verdi','Chiara Galli','Stefano Ricci','Marta De Luca']
const cities=['Milano','Milano','Bergamo','Busto Arsizio','Monza','Sesto San Giovanni','Legnano','Milano','Rho','Milano','Pioltello','Milano']
const sectors=['Manufacturing','Hospitality','Logistics','Manufacturing','Healthcare','Retail','Industrial','Property','Food production','Commercial','Warehousing','Research']
const domains=['officinerinaldi.test','hotelaurora.test','logisticanord.test','tecnoplastitalia.test','clinicasanmarco.test','centrovega.test','fonderiacolombo.test','residenzanavigli.test','alimentariverdi.test','studioforma.test','magazziniest.test','laboratoriodelta.test']
const addresses=['Via Mecenate 84','Corso Sempione 42','Via delle Industrie 7','Via Magenta 24','Viale Lombardia 91','Via Grandi 5','Via del Ferro 12','Alzaia Naviglio Grande 56','Via Risorgimento 33','Via Tortona 22','Via Einstein 14','Via dell’Innovazione 8']
const phoneCodes=['02','02','035','0331','039','02','0331','02','02','02','02','02']
const emailLocal=(name:string)=>name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z ]/g,'').trim().replaceAll(' ','.')
const customers:Customer[]=names.map((name,i)=>({id:`C${String(i+1).padStart(3,'0')}`,name,sector:sectors[i],contact:contacts[i],email:`${emailLocal(contacts[i])}@${domains[i]}`,phone:`+39 ${phoneCodes[i]} 5550 ${String(1101+i)}`,address:addresses[i],city:cities[i]}))
const techNames=['Alessandro Rossi','Sofia Bianchi','Matteo Greco','Elena Fontana','Lorenzo Marino','Giulia Esposito','Riccardo Villa','Valentina Costa']
const specialties=['HVAC systems','Electrical systems','Industrial refrigeration','Preventive maintenance','Hydraulics & pumps','Building automation','Electrical systems','HVAC systems']
const colors=['#DBEAFE','#EDE9FE','#DCFCE7','#FCE7F3','#FEF3C7','#E0F2FE','#F1F5F9','#FEE2E2']
const technicians:Technician[]=techNames.map((name,i)=>({id:`T${String(i+1).padStart(2,'0')}`,name,specialty:specialties[i],email:`${emailLocal(name)}@opervia.test`,phone:`+39 333 555 010${i+1}`,available:i!==6,color:colors[i]}))
const eqNames=['Rooftop HVAC unit','Chiller plant','Loading bay air curtain','Injection line compressor','Surgical air handler','Main switchboard','Casting furnace extractor','Boiler circulation pump','Cold storage condenser','Office VRF system','Warehouse dock leveller','Laboratory ventilation','Backup generator','BMS controller','Fire pump assembly']
const models=['Daikin RXYQ18','Carrier 30XW','Biddle IndAC2','Atlas Copco GA30','Clivet AQX 120','ABB MNS 3.0','Nederman NEX','Grundfos MAGNA3','Bitzer ECOLINE','Mitsubishi City Multi','Hörmann HTL2','Swegon GOLD RX','Cummins C110D5','Siemens Desigo','KSB Etanorm']
const equipment:Equipment[]=eqNames.map((name,i)=>({id:`E${String(i+1).padStart(3,'0')}`,customerId:customers[i%12].id,name,model:models[i],serial:`OV-${2020+i}-${String(1801+i)}`,location:['Plant room','Roof level','Service area'][i%3],nextService:day(10+i*5)}))
const titles=['Replace rooftop unit filters','Chiller pressure investigation','Air curtain motor replacement','Compressor service','Air handler hygiene inspection','Switchboard thermography','Extractor fan repair','Pump seal replacement','Condenser coil cleaning','VRF refrigerant check','Dock leveller safety inspection','Ventilation calibration','Generator load test','BMS sensor diagnosis','Fire pump pressure test','Quarterly compressor performance check','Air handler controls fault diagnosis','Main switchboard breaker inspection','Extractor belt replacement','Boiler pump electrical inspection','Emergency cold room restart','VRF vibration assessment','Dock leveller controls update','Seasonal ventilation inspection']
const services=['Preventive maintenance','Emergency repair','Electrical inspection','HVAC service','System commissioning','Fault diagnosis']
const statuses:Status[]=['In Progress','Scheduled','New','Completed','Scheduled','Scheduled','In Progress','Completed','Scheduled','New','Scheduled','Completed','Scheduled','New','In Progress','Scheduled','Completed','Scheduled','New','Scheduled','In Progress','Scheduled','New','Completed']
const offsets=[0,1,2,-1,3,4,5,-2,6,0,7,-3,8,9,1,2,-4,3,4,5,0,6,7,-5]
const serviceTypes=['Preventive maintenance','Fault diagnosis','Emergency repair','Preventive maintenance','Preventive maintenance','Electrical inspection','Emergency repair','Emergency repair','Preventive maintenance','Fault diagnosis','Electrical inspection','System commissioning','Preventive maintenance','Fault diagnosis','Preventive maintenance','Preventive maintenance','Fault diagnosis','Electrical inspection','Emergency repair','Electrical inspection','Emergency repair','Fault diagnosis','System commissioning','Preventive maintenance']
const workTasks=[
  ['Inspect rooftop filters','Replace worn filter media','Measure supply airflow'],
  ['Measure chiller pressures','Inspect pump and valve operation','Record fault findings'],
  ['Isolate air curtain circuit','Replace motor assembly','Test door activation'],
  ['Check compressor oil level','Inspect belts and couplings','Record running pressure'],
  ['Inspect air handler hygiene','Clean drain tray and filters','Record airflow readings'],
  ['Scan switchboard connections','Record thermal images','Report hot spots'],
  ['Isolate extractor fan','Repair fan assembly','Verify extraction rate'],
  ['Isolate circulation pump','Replace mechanical seal','Check for leaks'],
  ['Clean condenser coil','Inspect fan operation','Verify discharge temperature'],
  ['Check VRF refrigerant pressure','Inspect flare joints','Record operating temperatures'],
  ['Inspect dock leveller interlocks','Test emergency stop','Document safety findings'],
  ['Check ventilation controls','Calibrate airflow sensors','Verify setpoints'],
  ['Run generator under load','Measure voltage and frequency','Record test results'],
  ['Trace BMS sensor fault','Calibrate affected sensor','Verify controller readings'],
  ['Measure fire pump pressure','Test automatic start','Record flow and pressure'],
  ['Measure compressor efficiency','Inspect oil and filters','Report performance trend'],
  ['Trace air handler control fault','Test actuator response','Verify safety interlocks'],
  ['Inspect breaker terminals','Test trip mechanism','Record electrical readings'],
  ['Isolate extractor drive','Replace worn belt','Verify fan tension'],
  ['Inspect boiler pump wiring','Test motor current','Verify pump operation'],
  ['Restart cold room unit','Trace alarm cause','Verify cabinet temperature'],
  ['Measure VRF vibration','Inspect mounts and pipework','Report corrective work'],
  ['Update leveller controls','Test limit switches','Verify safe operation'],
  ['Clean ventilation filters','Inspect fan bearings','Record airflow readings']
]
const workNotes=['Coordinate roof access with the site manager.','Plant room access is available after 09:00.','Loading bay must be clear during motor replacement.','Production line shutdown agreed with maintenance.','Coordinate access with the clinical facilities team.','Complete checks outside peak trading hours.','Arrange furnace area access with the shift supervisor.','Confirm boiler isolation with the building manager.','Cold storage must remain operational during cleaning.','Office reception will provide roof access.','Inspect leveller before the morning delivery window.','Laboratory supervisor to escort technician.']
const workOrders:WorkOrder[]=titles.map((title,i)=>{const customerId=customers[i%12].id;const linked=equipment[i%15].customerId===customerId?equipment[i%15]:equipment.find(e=>e.customerId===customerId)!;return {id:`WO-${2401+i}`,customerId,technicianId:statuses[i]==='New'?'':technicians[i%8].id,equipmentId:linked.id,title,serviceType:serviceTypes[i],priority:i%11===0?'Urgent':i%4===0?'High':i%3===0?'Low':'Medium',status:statuses[i],scheduledDate:day(offsets[i]),time:['08:00','09:30','11:00','13:30','15:00'][i%5],duration:90,notes:workNotes[i%12],tasks:workTasks[i],activity:[{at:day(offsets[i]-2),text:'Work order created'}]}})
const quoteTitles=['Annual HVAC maintenance','Chiller pump replacement','Loading bay air curtain replacement','Compressor overhaul','Air handler hygiene service','Switchboard thermal remediation','Extractor motor replacement','Circulation pump upgrade','Cold storage condenser inspection','VRF system upgrade']
const quoteStatuses:QuoteStatus[]=['Draft','Sent','Accepted','Rejected','Sent','Draft','Accepted','Sent','Draft','Sent']
const quoteParts=['Filter and belt kit','Pump assembly','Industrial air curtain motor','Compressor service kit','Air handling hygiene materials','Circuit breaker and terminals','Extractor motor assembly','Circulation pump assembly','Condenser cleaning materials','VRF controls package']
const quotations:Quote[]=quoteTitles.map((title,i)=>({id:`QT-${1801+i}`,customerId:customers[i%12].id,title,status:quoteStatuses[i],createdAt:day(-i*3),items:[{description:`${i%3===0?'Senior':'Field'} technician labour`,quantity:4+i%3,unitPrice:i%3===0?105:88},{description:quoteParts[i],quantity:1+i%2,unitPrice:180+i*45}],notes:'Offer valid for 30 days. Work scheduled after written acceptance.'}))
export const seed:Data={customers,technicians,equipment,workOrders,quotations,preferences:{company:'Opervia Services',email:'operations@opervia.test',phone:'+39 02 5550 1000',language:'en'}}
export const STORAGE_KEY='opervia-data-v1'
function migrateSeedWorkOrder(w:WorkOrder){
  const i=Number(w.id.slice(3))-2401
  if(i<0||i>=workOrders.length)return
  const current=workOrders[i]
  if(w.serviceType===services[i%services.length])w.serviceType=current.serviceType
  if(w.tasks.length===3&&w.tasks[0]==='Inspect equipment'&&w.tasks[1]==='Record readings')w.tasks=current.tasks
  if(w.tasks.length===4&&w.tasks.at(-1)==='Complete service report'&&w.tasks[0]===['Inspect filters and fan assembly','Check operating pressures','Isolate equipment safely','Inspect control settings','Complete safety inspection'][i%5])w.tasks=current.tasks
  if(!w.notes||/^Check access with site contact before arrival\.$/.test(w.notes)||/^Site contact to provide access to the (plant room|roof level|service area)\.$/.test(w.notes))w.notes=current.notes
}
export function loadData():Data{try{const raw=localStorage.getItem(STORAGE_KEY);if(raw){const parsed=JSON.parse(raw) as Data;if(parsed.customers&&parsed.workOrders&&parsed.technicians&&parsed.quotations){parsed.customers.forEach(c=>{const current=customers.find(x=>x.id===c.id);if(current){if(/@fictional-service\.example$|@example\.(com|org|net)$|^test@/i.test(c.email))c.email=current.email;if(/^Via Industria \d+$/.test(c.address))c.address=current.address;if(/^\+39 02 5550/.test(c.phone)&&current.city!=='Milano')c.phone=current.phone}});parsed.technicians.forEach(t=>{const current=technicians.find(x=>x.id===t.id);if(current&&/\.example$/i.test(t.email))t.email=current.email});if(/\.example$/i.test(parsed.preferences.email))parsed.preferences.email=seed.preferences.email;parsed.workOrders.forEach(w=>{const current=workOrders.find(x=>x.id===w.id);if(current){const linked=parsed.equipment.find(e=>e.id===w.equipmentId);if(linked&&linked.customerId!==w.customerId)w.equipmentId=current.equipmentId;if(w.title===['Quarterly HVAC service','Control panel fault diagnosis','Cooling circuit leak check','Ventilation belt replacement','Electrical compliance inspection','Emergency compressor restart','Pump vibration assessment','Building controls update','Seasonal plant inspection'][Number(w.id.slice(3))-2416])w.title=current.title}});parsed.quotations.forEach(q=>{const current=quotations.find(x=>x.id===q.id);if(current&&q.items.length===2&&q.items[0].description==='Technician labour'&&q.items[1].description==='Materials and components'){q.items=current.items;q.title=current.title;q.notes=current.notes}});parsed.workOrders.forEach(migrateSeedWorkOrder);return parsed}}}catch{}return structuredClone(seed)}
export const money=(n:number)=>new Intl.NumberFormat('en-IT',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n)
export const dateLabel=(s:string)=>s?new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(`${s}T12:00:00`)):'—'
export const quoteTotal=(q:Quote)=>q.items.reduce((n,i)=>n+i.quantity*i.unitPrice,0)
export const nextId=(prefix:string,ids:string[])=>`${prefix}-${Math.max(0,...ids.map(id=>Number(id.split('-')[1])||0))+1}`

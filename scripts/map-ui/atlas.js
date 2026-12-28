'use strict';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',M=AtlasMath,PAGE=100,CLUSTER_PAGE=20;
let DATA,META;
try{DATA=JSON.parse($('ip-data').textContent);META=JSON.parse($('render-meta').textContent);if(!Array.isArray(DATA))throw new Error('Invalid inventory');}
catch(error){$('boot-status').replaceChildren();const msg=document.createElement('span');msg.textContent='The inventory could not be opened. Download a fresh copy or reload this file.';const retry=document.createElement('button');retry.textContent='Reload file';retry.addEventListener('click',()=>location.reload());$('boot-status').append(msg,retry);throw error;}
const arr=(r,k)=>Array.isArray(r[k])?r[k]:[],flat=v=>Array.isArray(v)?v.join('; '):v&&typeof v==='object'?JSON.stringify(v):String(v??''),number=v=>v.toLocaleString();
const text=(tag,value,cls)=>{const n=document.createElement(tag);n.textContent=String(value??'Unknown');if(cls)n.className=cls;return n;};
const located=r=>typeof r.latitude==='number'&&Number.isFinite(r.latitude)&&Math.abs(r.latitude)<=90&&typeof r.longitude==='number'&&Number.isFinite(r.longitude)&&Math.abs(r.longitude)<=180;
const point=r=>({x:(r.longitude+180)*M.W/360,y:(90-r.latitude)*M.H/180});
const countryKey=r=>r.country_code||'__unknown__',countryName=r=>r.country_name||r.country_code||'Unknown country';
const isIndia=r=>arr(r,'india_targeting_scopes').some(v=>['campaign','campaign_scope_only','targeting_supported'].includes(v));
const isC2=r=>arr(r,'network_roles').some(v=>/\bc2\b|command[\s-]*(?:and[\s-]*)?control/i.test(v));
const reported=r=>arr(r,'publication_categories').some(v=>['main-iocs','sourced-iocs'].includes(v));
const labels={'main-iocs':'Reported incident','sourced-iocs':'Campaign report','analyst-derived':'Independent analysis','sample-derived-observables':'Sample evidence','analyst-software-fingerprint':'Software fingerprint','software-fingerprints':'Software fingerprint','deployment-leads':'Deployment lead','master-only-passive-lead':'Historical provider lead','unverified-findings':'Unverified finding','campaign-context':'Campaign context','shared-services-and-generic-markers':'Shared infrastructure','legitimate-service-context':'Shared service','supporting-tools':'Supporting tool'};
const label=v=>labels[v]||v.replaceAll('-',' ').replaceAll('_',' ');
const reviewLabels={source_supported:'Original source support',artifact_supported:'Exact artifact support',historical_provider:'Retained provider observation',unverified:'Unresolved source membership',__documented__:'Has original source / artifact support',__resolved__:'No unresolved source memberships'};
function group(r){const cats=arr(r,'publication_categories');if(reported(r))return 'reported';if(cats.some(s=>['shared-services-and-generic-markers','legitimate-service-context'].includes(s))&&r.confidence_score===0)return 'context';if(r.self_derived)return 'own';if(cats.some(s=>s==='deployment-leads'))return 'lead';return 'context';}
const colors={reported:'#c53030',own:'#2b6cb0',lead:'#d97706',context:'#6b46c1',mixed:'#1a365d'};
function color(r){return colors[group(r)];}
function tier(r){const s=r.confidence_score;return s==null?'Unknown':s===0?'Context / unreviewed':s===10?'Unverified':s===20?'Passive lead':s===55?'Campaign context':s===60?'Independent evidence':s===70?'Source reported':'Contributor review';}
const allByIP=new Map(DATA.map(r=>[r.ip,r]));
DATA.forEach((r,i)=>{r._order=i;r._point=located(r)?point(r):null;r._search=[r.ip,r.asn,r.hosting,r.country_code,r.country_name,r.city,...arr(r,'campaigns'),...arr(r,'frameworks'),...arr(r,'roles'),...arr(r,'network_roles'),...arr(r,'record_ids')].map(flat).join(' ').toLowerCase();});
let selected=[],visibleIPs=new Set(),page=0,preset='all',selectedIP=null,detailMode='overview',clusterIPs=[],clusterPage=0,clusterQuery='',camera=null,renderedGroups=[],visibleRepresented=0,previousAspect=2;
let drawFrame=0,urlTimer=0,toastTimer=0,invoker=null,lastDragAt=-1000,lastPointer={x:0,y:0};
const controls=['category','framework','country','india','role','review','search','score','self'];
const option=(select,value,caption)=>{const o=text('option',caption);o.value=value;select.append(o);};
for(const [id,key]of[['category','publication_categories'],['framework','frameworks'],['india','india_targeting_scopes'],['role','network_roles']]){
  [...new Set(DATA.flatMap(r=>arr(r,key)))].sort().forEach(v=>option($(id),v,id==='category'?label(v):label(v)));
}
const countryNames=new Map();for(const r of DATA)countryNames.set(countryKey(r),countryName(r));
[...countryNames].sort((a,b)=>a[1].localeCompare(b[1])).forEach(([key,name])=>option($('country'),key,name));
$('preset-all').textContent=number(DATA.length);$('preset-reported').textContent=number(DATA.filter(reported).length);$('preset-own').textContent=number(DATA.filter(r=>r.self_derived).length);$('preset-india').textContent=number(DATA.filter(r=>r.india_campaign_c2_supported===true).length);
$('snapshot').textContent='Snapshot '+META.rendered_at_utc.slice(0,10)+' UTC';
$('provenance').textContent=`Input SHA-256: ${META.input_sha256}. Boundary SHA-256: ${META.geometry_sha256}. ${META.geometry_source}. Additional display simplification: ${META.geometry_display.simplification_degrees}°. Rendered ${META.rendered_at_utc}. Provider dataset and evidence dates remain separately documented.`;
renderResearchOverview();
renderObservationAge();

function renderObservationAge() {
  const age = META.observation_age;
  if (!age || !DATA.length) return;
  const date = day => new Date(day + 'T00:00:00Z').toLocaleDateString('en-GB',
    {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});
  $('age-caption').textContent = 'All ' + number(DATA.length) + ' IPs · ' + date(age.as_of);
  for (const [key, label] of [['recent', 'Last 30 days'], ['earlier', '30+ days ago'], ['undated', 'No last-seen date']]) {
    const segment = document.createElement('span');
    segment.className = 'age-' + key;
    segment.style.flexGrow = age[key];
    if (age[key]) $('age-track').append(segment);
    const field = document.createElement('div');
    field.append(text('dt',label,'age-' + key), text('dd',number(age[key])));
    $('age-counts').append(field);
  }
  $('age-window').textContent = 'The 30-day window runs from ' + date(age.start) + ' through ' +
    date(age.as_of) + '.' + (age.latest ? ' Latest reported day was ' + date(age.latest) + '.' : '');
  $('observation-age').hidden = false;
}

function renderResearchOverview() {
  for (const [id, value] of [['catalog-records', META.overview?.evidence_records], ['master-values', META.overview?.distinct_master_values]]) {
    const field = $(id);
    field.parentElement.hidden = !Number.isInteger(value);
    if (Number.isInteger(value)) field.textContent = number(value);
  }
  $('overview-totals').hidden = [...$('overview-totals').children].every(field => field.hidden);

  const latest = META.latest_changes;
  if (!latest) return;
  const reviewDate = $('latest-date');
  const dayMonth = {day: 'numeric', month: 'short', timeZone: 'UTC'};
  const dateLabel = (value, options = dayMonth) => new Date(`${value}T00:00:00Z`).toLocaleDateString('en-GB', options);
  reviewDate.dateTime = latest.date;
  reviewDate.textContent = dateLabel(latest.date, {...dayMonth, year: 'numeric'});
  for (const [label, value, signed] of [['Evidence records', latest.new_evidence_records, true],
    ['Distinct values', latest.new_distinct_values, true], ['New map IPs', latest.new_map_ips, false],
    ['IP dates added', latest.dated_ips, false]]) {
    if (!Number.isInteger(value)) continue;
    const field = text('div', '');
    field.append(text('dt', label), text('dd', `${signed && value > 0 ? '+' : ''}${number(value)}`));
    $('latest-counts').append(field);
  }
  if (latest.map_note) {
    $('latest-counts').after(text('p', latest.map_note, 'latest-note'));
  }
  for (const observation of latest.observations) {
    if (!allByIP.has(observation.ip)) continue;
    const {ip, first_seen: first, last_seen: last} = observation;
    const button = text('button', '', 'latest-address');
    button.type = 'button';
    button.dataset.reviewIp = ip;
    const detail = text('span', '');
    detail.append(text('strong', observation.display_ip), text('small', observation.description));
    button.append(detail);
    const day = last || first;
    if (day) {
      const from = first && last && first !== last
        ? `${first.slice(0, 7) === last.slice(0, 7) ? Number(first.slice(8, 10)) : dateLabel(first)}–`
        : '';
      const observed = text('time', from + dateLabel(day));
      observed.dateTime = day;
      button.append(observed);
    }
    button.addEventListener('click', () => {
      invoker = button;
      chooseRecord(ip);
    });
    $('latest-addresses').append(button);
  }
  const report = $('latest-report');
  report.hidden = !latest.report_url;
  if (latest.report_url) report.href = latest.report_url;
  const followup = META.evidence_review;
  if (followup && followup.date >= latest.date) {
    const line = text('div', '', 'latest-review');
    const link = text('a', `${dateLabel(followup.date)} · ${followup.label} ↗`, 'text-link');
    link.href = followup.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    line.append(link);
    const {annotated_ips: annotated, new_map_ips: added} = followup;
    if (Number.isInteger(annotated) && Number.isInteger(added)) {
      const notes = `${number(annotated)} existing ${annotated === 1 ? 'IP' : 'IPs'} annotated`;
      const additions = `${number(added)} new ${added === 1 ? 'IP' : 'IPs'}`;
      line.append(text('p', `${notes} · ${additions}`));
    }
    report.textContent = 'Read the catalog update ↗';
    $('latest-changes').append(line);
  }
  $('latest-changes').hidden = false;
}

function matches(r){
  if(preset==='reported'&&!reported(r)||preset==='own'&&!r.self_derived||preset==='india'&&r.india_campaign_c2_supported!==true)return false;
  if($('category').value&&!arr(r,'publication_categories').includes($('category').value))return false;
  if($('framework').value&&!arr(r,'frameworks').includes($('framework').value))return false;
  if($('country').value&&countryKey(r)!==$('country').value)return false;
  const india=$('india').value;if(india&&(india==='__c2supported__'?r.india_campaign_c2_supported!==true:india==='__supported__'?!isIndia(r):!arr(r,'india_targeting_scopes').includes(india)))return false;
  const role=$('role').value;if(role&&(role==='__c2__'?!isC2(r):!arr(r,'network_roles').includes(role)))return false;
  const review=$('review').value,states=arr(r,'source_review_states');
  if(review&&(review==='__documented__'?!states.some(v=>['source_supported','artifact_supported'].includes(v)):review==='__resolved__'?!states.length||states.includes('unverified'):!states.includes(review)))return false;
  if($('self').checked&&!r.self_derived)return false;
  const minimum=Number($('score').value);if(minimum>0&&(typeof r.confidence_score!=='number'||r.confidence_score<minimum))return false;
  const query=$('search').value.trim().toLowerCase();return !query||r._search.includes(query);
}
function sortSelection(){const sort=$('sort').value;selected.sort((a,b)=>sort==='score'?(b.confidence_score??-1)-(a.confidence_score??-1)||a._order-b._order:sort==='time'?flat(b.timestamp).localeCompare(flat(a.timestamp))||a._order-b._order:a._order-b._order);}
function update({fit=false}={}){
  selected=DATA.filter(matches);sortSelection();visibleIPs=new Set(selected.map(r=>r.ip));page=0;
  $('selected-count').textContent=number(selected.length);$('hero-count').textContent=number(selected.length);$('hero-countries').textContent=number(new Set(selected.map(r=>r.country_code).filter(Boolean)).size);$('table-total').textContent=number(selected.length);$('score-label').textContent=$('score').value+' / 100';$('download').disabled=!selected.length;
  document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===preset)));
  drawChips();drawSidebar();drawDensity();drawPin();drawTable();if(detailMode!=='overview')renderInspector();if(fit)fitSelection();else scheduleMap();syncURL();
}
function clearFields(){controls.forEach(id=>{if(id==='self')$(id).checked=false;else $(id).value=id==='score'?'0':'';});preset='all';}
function choosePreset(value){clearFields();preset=value;$('advanced').open=false;update({fit:value!=='all'});if(value==='all')world();}
['all','reported','own','india-c2'].forEach(id=>$(id).addEventListener('click',()=>choosePreset(id==='india-c2'?'india':id)));
$('clear-filters').addEventListener('click',()=>{clearFields();update();});
controls.forEach(id=>$(id).addEventListener(id==='search'||id==='score'?'input':'change',()=>update()));
$('sort').addEventListener('change',()=>{sortSelection();page=0;drawTable();syncURL();});
function drawChips(){
  const fragment=document.createDocumentFragment();let advanced=0;
  for(const id of controls){const value=id==='self'?$('self').checked:$(id).value;if(!value||id==='score'&&value==='0')continue;if(['india','role','review','score','self'].includes(id))advanced++;
    let caption=id==='search'?'“'+value+'”':id==='score'?'Score ≥ '+value:id==='self'?'Our analysis':id==='review'?reviewLabels[value]||label(value):id==='country'?countryNames.get(value):['__c2__','__c2supported__'].includes(value)?'C2 evidence':label(value);
    const button=text('button',caption,'chip');button.setAttribute('aria-label','Remove filter '+caption);button.append(text('b','×'));button.addEventListener('click',()=>{if(id==='self')$(id).checked=false;else $(id).value=id==='score'?'0':'';update();});fragment.append(button);
  }
  $('chips').replaceChildren(fragment);$('advanced-count').textContent=advanced?'('+advanced+')':'';
}
function rect(){return $('map').getBoundingClientRect();}function aspect(){const r=rect();return Math.max(.2,r.width/Math.max(1,r.height));}
function world(){clearIslandSelection();camera=M.worldCamera(aspect());scheduleMap();syncURL();}
function fitSelection(){clearIslandSelection();camera=M.fitCamera(selected.filter(r=>r._point).map(r=>r._point),aspect());scheduleMap();syncURL();}
function setCamera(next){camera=M.clampCamera(next,aspect());scheduleMap();}
function worldAt(x,y,from=camera){const r=rect();return {x:from.x+(x-r.left)/r.width*from.w,y:from.y+(y-r.top)/r.height*from.h};}
function zoom(factor,x,y){const r=rect();x=x??r.left+r.width/2;y=y??r.top+r.height/2;const anchor=worldAt(x,y);setCamera(M.zoomCamera(camera,factor,anchor,(x-r.left)/r.width,(y-r.top)/r.height,aspect()));syncURL();}
$('zoom-in').addEventListener('click',()=>zoom(.65));$('zoom-out').addEventListener('click',()=>zoom(1/.65));$('reset-map').addEventListener('click',world);$('fit-selection').addEventListener('click',fitSelection);
function scheduleMap(){if(!drawFrame)drawFrame=requestAnimationFrame(()=>{drawFrame=0;drawMap();});}
function svg(tag,attributes,value){const n=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(attributes||{}))n.setAttribute(k,v);if(value!=null)n.textContent=value;return n;}
function drawMap(){
  if(!camera)camera=M.worldCamera(aspect());$('map').setAttribute('viewBox',`${camera.x} ${camera.y} ${camera.w} ${camera.h}`);
  const r=rect(),units=camera.w/Math.max(1,r.width),cell=34*units,bins=new Map();let outside=0;
  for(const row of selected){if(!row._point)continue;if(!M.inView(row._point,camera)){outside++;continue;}const key=Math.floor(row._point.x/cell)+','+Math.floor(row._point.y/cell);if(!bins.has(key))bins.set(key,[]);bins.get(key).push(row);}
  let groups=[...bins.values()].map(rows=>({rows,xsum:rows.reduce((s,v)=>s+v._point.x,0),ysum:rows.reduce((s,v)=>s+v._point.y,0)}));
  for(let pass=0;pass<8;pass++){const merged=[];let changed=false;for(const g of groups){const x=g.xsum/g.rows.length,y=g.ysum/g.rows.length;let target=null,best=(33*units)**2;for(const c of merged){const dx=x-c.xsum/c.rows.length,dy=y-c.ysum/c.rows.length,d=dx*dx+dy*dy;if(d<best){target=c;best=d;}}if(target){target.rows.push(...g.rows);target.xsum+=g.xsum;target.ysum+=g.ysum;changed=true;}else merged.push(g);}groups=merged;if(!changed)break;}
  const active=document.activeElement,restore=active&&active.classList.contains('marker')?active.dataset.key:null;
  const fragment=document.createDocumentFragment();renderedGroups=groups.map(g=>g.rows);visibleRepresented=renderedGroups.reduce((n,g)=>n+g.length,0);
  for(const rows of renderedGroups){const x=rows.reduce((s,v)=>s+v._point.x,0)/rows.length,y=rows.reduce((s,v)=>s+v._point.y,0)/rows.length,key=rows[0].ip,g=svg('g',{class:'marker',role:'button',tabindex:'0','data-key':key,'aria-label':rows.length===1?'Inspect '+key:`Explore cluster of ${rows.length} addresses`}),kinds=new Set(rows.map(group)),fill=rows.length===1?color(rows[0]):kinds.size===1?colors[[...kinds][0]]:colors.mixed;
    const radius=(rows.length===1?5.5:Math.min(15,9+Math.log2(rows.length+1)*.75))*units;
    g.append(svg('title',{},rows.length===1?key+' · '+countryName(rows[0]):`${rows.length} addresses · click to zoom and inspect members`),svg('circle',{class:'marker-hit',cx:x,cy:y,r:Math.max(21*units,radius)}),svg('circle',{class:'marker-disc',cx:x,cy:y,r:radius,fill}));
    if(rows.length>1){const count=svg('text',{class:'marker-count',x,y:y+3.5*units,'font-size':10*units},rows.length);count.style.fill=fill===colors.lead?'#171923':'#ffffff';g.append(count);}
    const activate=event=>{if(performance.now()-lastDragAt<220)return;invoker=event.currentTarget;if(rows.length===1)chooseRecord(rows[0].ip,{locate:true});else openCluster(rows,{zoom:true});};
    g.addEventListener('click',activate);g.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(event);}});
    g.addEventListener('pointerenter',event=>{if(event.pointerType==='touch'||pointers.size)return;$('hover').textContent=rows.length===1?`${key} · ${label(arr(rows[0],'publication_categories')[0]||'context')}`:`${number(rows.length)} addresses · click to drill down`;$('hover').style.left=Math.min(innerWidth-260,event.clientX+12)+'px';$('hover').style.top=(event.clientY+14)+'px';$('hover').style.display='block';});g.addEventListener('pointerleave',()=>$('hover').style.display='none');fragment.append(g);
  }
  $('markers').replaceChildren(fragment);if(restore){const n=[...$('markers').children].find(e=>e.dataset.key===restore);if(n)n.focus({preventScroll:true});else $('map').focus({preventScroll:true});}
  drawHalo(units);drawLabels(units);
  $('visible-count').textContent=number(visibleRepresented);$('zoom-label').textContent=(M.baseWidth(aspect())/camera.w).toFixed(1)+'×';
  const unknown=selected.filter(row=>!row._point).length;$('map-status').textContent=`${number(renderedGroups.length)} markers${outside?' · '+number(outside)+' outside this map':''}${unknown?' · '+number(unknown)+' unlocated':''}`;
  const empty=$('map-empty');empty.classList.toggle('show',!selected.length||!visibleRepresented);const title=empty.querySelector('h3'),p=empty.querySelector('p'),b=$('empty-clear');
  if(!selected.length){title.textContent='No matching addresses.';p.textContent='Try a wider search or remove a filter.';b.textContent='Clear filters';}
  else if(unknown===selected.length){title.textContent='Locations unavailable.';p.textContent='Every selected address remains in the inventory and CSV.';b.textContent='Open inventory';}
  else{title.textContent='Outside the current map.';p.textContent='The filtered addresses are beyond this viewport.';b.textContent='Fit addresses';}
  drawIslandTargets(units,groups);
}
function drawHalo(units){const holder=$('selection-halo');holder.replaceChildren();if(!selectedIP||!visibleIPs.has(selectedIP))return;const row=allByIP.get(selectedIP);if(!row._point||!M.inView(row._point,camera))return;const{x,y}=row._point;holder.append(svg('circle',{cx:x,cy:y,r:14*units,fill:'none',stroke:'#252a28','stroke-width':1.5*units}),svg('circle',{cx:x,cy:y,r:5*units,fill:color(row),stroke:'#fffdf7','stroke-width':1.5*units}));const lx=Math.max(camera.x+5*units,Math.min(camera.x+camera.w-(row.ip.length*6.2+12)*units,x+18*units)),ly=Math.max(camera.y+20*units,y-18*units);holder.append(svg('rect',{x:lx-5*units,y:ly-12*units,width:(row.ip.length*6.2+10)*units,height:18*units,fill:'#fcfaf5',stroke:'#aaaE9f','stroke-width':.6*units}),svg('text',{x:lx,y:ly,'font-size':10*units,'font-family':'ui-monospace,monospace',fill:'#252a28'},row.ip));}
function drawLabels(units){const holder=$('place-labels');holder.replaceChildren();if(M.baseWidth(aspect())/camera.w>2.2)return;for(const [name,lon,lat]of[['NORTH AMERICA',-107,52],['SOUTH AMERICA',-62,-24],['EUROPE',20,60],['AFRICA',22,8],['ASIA',92,53],['OCEANIA',139,-30]]){const p=point({longitude:lon,latitude:lat});holder.append(svg('text',{class:'continent-label',x:p.x,y:p.y,'font-size':9*units},name));}}
for(let lon=-150;lon<180;lon+=30){const x=(lon+180)*M.W/360;$('graticule').append(svg('path',{d:`M${x},0 V600`}));}for(let lat=-60;lat<90;lat+=30){const y=(90-lat)*M.H/180;$('graticule').append(svg('path',{d:`M0,${y} H1200`}));}
$('empty-clear').addEventListener('click',()=>{if(!selected.length){clearFields();update({fit:true});}else if(!selected.some(r=>r._point)){setTableOpen(true);$('toggle-table').focus();}else fitSelection();});

const pointers=new Map();let gesture=null;
function beginGesture(){const ps=[...pointers.values()];if(ps.length>=2){const a=ps[0],b=ps[1],center={x:(a.x+b.x)/2,y:(a.y+b.y)/2};gesture={kind:'pinch',camera:{...camera},distance:Math.hypot(a.x-b.x,a.y-b.y)||1,anchor:worldAt(center.x,center.y),moved:false};}else if(ps.length===1)gesture={kind:'pan',camera:{...camera},start:{...ps[0]},moved:false};else gesture=null;}
$('map').addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});if(pointers.size>=2){for(const id of pointers.keys())$('map').setPointerCapture(id);lastDragAt=performance.now();}$('hover').style.display='none';beginGesture();});
$('map').addEventListener('pointermove',event=>{lastPointer={x:event.clientX,y:event.clientY};const pos=worldAt(event.clientX,event.clientY);$('map-coordinates').textContent=`${Math.abs(90-pos.y*180/M.H).toFixed(1)}°${90-pos.y*180/M.H>=0?'N':'S'} ${Math.abs(pos.x*360/M.W-180).toFixed(1)}°${pos.x*360/M.W-180>=0?'E':'W'}`;if(!pointers.has(event.pointerId)||!gesture)return;pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});const ps=[...pointers.values()],r=rect();
  if(gesture.kind==='pinch'&&ps.length>=2){const a=ps[0],b=ps[1],cx=(a.x+b.x)/2,cy=(a.y+b.y)/2,d=Math.hypot(a.x-b.x,a.y-b.y)||1;setCamera(M.zoomCamera(gesture.camera,gesture.distance/d,gesture.anchor,(cx-r.left)/r.width,(cy-r.top)/r.height,aspect()));gesture.moved=true;}
  else if(ps.length===1){const dx=ps[0].x-gesture.start.x,dy=ps[0].y-gesture.start.y;if(Math.hypot(dx,dy)>4)gesture.moved=true;if(gesture.moved)setCamera(M.panCamera(gesture.camera,dx,dy,r.width,r.height,aspect()));}
  if(gesture.moved){if(!$('map').hasPointerCapture(event.pointerId))$('map').setPointerCapture(event.pointerId);$('stage').classList.add('dragging');lastDragAt=performance.now();}event.preventDefault();
});
function endPointer(event){if(!pointers.has(event.pointerId))return;const moved=gesture?.moved;pointers.delete(event.pointerId);if(moved)lastDragAt=performance.now();if($('map').hasPointerCapture(event.pointerId))$('map').releasePointerCapture(event.pointerId);$('stage').classList.remove('dragging');beginGesture();syncURL();}
$('map').addEventListener('pointerup',endPointer);$('map').addEventListener('pointercancel',endPointer);$('map').addEventListener('lostpointercapture',event=>{if(pointers.has(event.pointerId)){pointers.delete(event.pointerId);beginGesture();$('stage').classList.remove('dragging');}});
$('map').addEventListener('pointerleave',()=>{$('map-coordinates').textContent='';$('hover').style.display='none';});
$('map').addEventListener('wheel',event=>{event.preventDefault();$('hover').style.display='none';zoom(Math.exp(Math.max(-200,Math.min(200,event.deltaY))*.003),event.clientX,event.clientY);},{passive:false});
$('map').addEventListener('keydown',event=>{if(event.target!==$('map'))return;let handled=true;switch(event.key){case '+':case '=':zoom(.7);break;case '-':zoom(1/.7);break;case 'ArrowLeft':setCamera({...camera,x:camera.x-camera.w*.1});break;case 'ArrowRight':setCamera({...camera,x:camera.x+camera.w*.1});break;case 'ArrowUp':setCamera({...camera,y:camera.y-camera.h*.1});break;case 'ArrowDown':setCamera({...camera,y:camera.y+camera.h*.1});break;case 'Home':world();break;default:handled=false;}if(handled){event.preventDefault();syncURL();}});
new ResizeObserver(()=>{const nextAspect=aspect();if(!camera){camera=M.worldCamera(nextAspect);}else if(Math.abs(nextAspect-previousAspect)>.001){const zoomLevel=M.baseWidth(previousAspect)/camera.w,cx=camera.x+camera.w/2,cy=camera.y+camera.h/2,w=M.baseWidth(nextAspect)/zoomLevel;camera=M.clampCamera({x:cx-w/2,y:cy-w/nextAspect/2,w,h:w/nextAspect},nextAspect);}previousAspect=nextAspect;scheduleMap();}).observe($('map'));

function openInspector(){if(!$('inspector').open)$('inspector').showModal();}
function chooseRecord(ip,{locate=true}={}){const row=allByIP.get(ip);if(!row)return;clearIslandSelection();selectedIP=ip;detailMode='record';drawPin();openInspector();renderInspector();if(locate&&row._point){const w=Math.min(camera.w,M.baseWidth(aspect())/7);camera=M.clampCamera({x:row._point.x-w/2,y:row._point.y-w/aspect()/2,w,h:w/aspect()},aspect());}const idx=selected.findIndex(r=>r.ip===ip);if(idx>=0)page=Math.floor(idx/PAGE);drawTable();scheduleMap();syncURL();}
function openCluster(rows,{zoom=false}={}){clearIslandSelection();detailMode='cluster';selectedIP=null;drawPin();clusterIPs=rows.map(r=>r.ip);clusterPage=0;clusterQuery='';openInspector();if(zoom)camera=M.fitCamera(rows.map(r=>r._point).filter(Boolean),aspect());renderInspector();drawTable();scheduleMap();syncURL();}
function closeInspector(){detailMode='overview';clusterIPs=[];$('inspector').close();drawTable();scheduleMap();syncURL();if(invoker?.isConnected)invoker.focus({preventScroll:true});else $('map').focus({preventScroll:true});}
$('close-detail').addEventListener('click',closeInspector);
function renderInspector(){if(detailMode==='record'&&allByIP.has(selectedIP))renderRecord(allByIP.get(selectedIP));else if(detailMode==='cluster')renderCluster();else renderOverview();}
function legendLine(name,count,fill){const line=text('div','','key-line'),labelNode=text('span','','key-label'),dot=text('i','','dot');dot.style.background=fill;labelNode.append(dot,text('span',name));line.append(labelNode,text('span',number(count),'mono'));return line;}
function renderOverview(){const body=$('detail-body');body.replaceChildren(text('div','CURRENT VIEW','eyebrow'),text('div',number(selected.length),'overview-big'),text('p','Addresses across reports, independent analysis and passive leads. Choose a marker to follow the evidence.','overview-note'));
  const tally=Object.fromEntries(['reported','own','lead','context'].map(k=>[k,selected.filter(r=>group(r)===k).length]));const key=text('div','','evidence-key');key.append(text('div','Evidence membership','eyebrow'),legendLine('Reported incidents',tally.reported,colors.reported),legendLine('Independent analysis',tally.own,colors.own),legendLine('Passive deployment leads',tally.lead,colors.lead),legendLine('Unverified / shared context',tally.context,colors.context),text('p','Colors show the strongest visible membership. Mixed clusters are ink. All original categories remain in the record.','legend-note'));body.append(key);
  const counts=new Map();for(const row of selected){const k=countryKey(row);if(!counts.has(k))counts.set(k,{name:countryName(row),count:0});counts.get(k).count++;}const lines=text('div','','view-lines'),entries=[...counts].sort((a,b)=>b[1].count-a[1].count).slice(0,5),max=entries[0]?.[1].count||1;body.append(text('div','Estimated hosting · top 5','section-label'));
  for(const [k,v]of entries){const line=text('div','','view-line'),b=text('button',v.name);b.addEventListener('click',()=>{$('country').value=k;update({fit:true});});const track=text('i',''),bar=text('b','');bar.style.width=(v.count/max*100)+'%';track.append(bar);line.append(b,text('span',number(v.count),'mono'),track);lines.append(line);}body.append(lines);const unknown=selected.filter(r=>!r._point).length;if(unknown)body.append(text('p',`${number(unknown)} addresses have no coordinates. They remain in the inventory and export.`,'legend-note'));body.append(text('p','Hosting geography does not establish targeting. ASN organization does not identify the operator.','legend-note'));
}
function facts(pairs){const dl=text('dl','','record-facts');for(const [key,value]of pairs)if(value!==undefined&&value!==null&&flat(value)!=='')dl.append(text('dt',key),text('dd',flat(value)));return dl;}
function detailSection(title,pairs){const section=document.createElement('details'),summary=text('summary',title);section.append(summary,facts(pairs));return section;}
function timestampScope(scope){return scope==='source_scan'?'Public scan timestamp — not victim activity [source_scan]':label(scope);}
function timestampMeaning(row){if(arr(row,'source_timestamp_scopes').includes('source_scan'))return 'Public scan observation time; not victim activity or a campaign attack date.';if(row.timestamp_basis==='unknown_no_observation_time')return 'No source activity/observation timestamp established. Artifact and measurement times are listed separately.';if(row.timestamp_basis==='contributor_supplied_unverified')return 'Contributor-supplied timestamp; independent verification is not implied.';return flat(row.timestamp_basis).replaceAll('_',' ');}
function detailListSection(title,values){const section=document.createElement('details'),summary=text('summary',title+' ('+values.length+')');section.className='evidence-section';section.append(summary);if(!values.length){section.append(text('p','No '+title.toLowerCase()+' supplied for this address.','basis'));return section;}const list=text('ul','','evidence-list');for(const value of values){const item=text('li',''),parts=String(value).split(' | ');if(parts.length>=3){item.append(text('span',parts[0],'evidence-record-id'),text('p',parts.slice(1).join(' · '),'evidence-context'));}else item.append(text('p',value,'evidence-context'));list.append(item);}section.append(list);return section;}
function renderRecord(row){const body=$('detail-body');body.replaceChildren();if(!visibleIPs.has(row.ip)){const warning=text('div','This pinned address is outside the current filters.','outside-warning'),show=text('button','Show this address');show.addEventListener('click',()=>{clearFields();update();chooseRecord(row.ip);});warning.append(show);body.append(warning);}
  body.append(text('div','ADDRESS RECORD','eyebrow'),text('h3',row.ip,'record-ip'),text('p',[row.city,countryName(row)].filter(Boolean).join(', ')+(row._point?' · hosting estimate':' · no coordinates'),'record-location'));
  const badges=text('div','','badge-row');for(const category of arr(row,'publication_categories'))badges.append(text('span',label(category),'badge'));body.append(badges);const actions=text('div','','record-actions'),copy=text('button','Copy IP'),locate=text('button','Locate on map');copy.addEventListener('click',()=>copyText(row.ip,'IP copied'));locate.disabled=!row._point;locate.addEventListener('click',()=>{if(!visibleIPs.has(row.ip)){clearFields();update();}chooseRecord(row.ip);$('inspector').close();});actions.append(copy,locate);body.append(actions);
  const score=text('div','','score-block'),line=text('div','','score-line'),num=text('span',row.confidence_score==null?'—':row.confidence_score,'score-number');num.append(text('small',' / 100'));line.append(num,text('span',tier(row),'score-tier'));score.append(line,text('p',row.confidence_basis||'No scoring basis supplied.','basis'),text('p','Evidence rubric · not a probability of maliciousness.','legend-note'));body.append(score);
  body.append(facts([['Source review',arr(row,'source_review_states').map(v=>reviewLabels[v]||label(v))],['Review scope',row.source_review_scope],['Latest source review UTC',row.source_review_latest_at_utc]]),detailListSection('Unresolved source memberships',arr(row,'source_review_unresolved_details')));
  body.append(facts([['Framework',arr(row,'frameworks')],['Network role',arr(row,'network_roles')],['Campaign',arr(row,'campaigns')],['ASN',row.asn],['Network',row.hosting],['India scope',arr(row,'india_targeting_scopes')],['India C2',row.india_campaign_c2_supported===true?'Supported in the same source record':'Not established by same-record evidence'],['Our analysis',row.self_derived?'Yes · independent derivation or verification':'No']]));
  for (const context of META.incident_context || []) {
    if (arr(row, 'source_urls').includes(context.source_url)
        && context.record_ids.some(id => arr(row, 'record_ids').includes(id))) {
      const section = detailSection(context.title, [...Object.entries(context.notes), ['Reviewed', context.reviewed_on]]);
      if (/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,}\/[a-z0-9/-]+$/i.test(context.publisher_url || '')) {
        const link = text('a', 'Current publisher edition ↗', 'text-link');
        link.href = context.publisher_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        section.append(link);
      }
      body.append(section);
    }
  }
  body.append(text('div','Source references','section-label'));const list=text('ol','','source-list');let count=0;
  for(const source of arr(row,'source_urls')){try{const url=new URL(source);if(!['http:','https:'].includes(url.protocol)||/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname)||url.hostname.includes(':'))continue;const item=text('li',''),a=text('a',url.hostname.replace(/^www\./,'')+' ↗');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';item.append(a,text('small',url.pathname.length>65?url.pathname.slice(0,65)+'…':url.pathname));list.append(item);count++;}catch{}}
  if(count)body.append(list);else body.append(text('p','Use the source record IDs below to trace this observation.','basis'));
  body.append(detailListSection('Original source roles',arr(row,'roles')),detailSection('Dates & observation scope',[['Timestamp',row.timestamp||'Unknown'],['Meaning',timestampMeaning(row)],['Source scope',arr(row,'source_timestamp_scopes').map(timestampScope)],['Source first seen',arr(row,'first_seen_values')],['Source last seen',arr(row,'last_seen_values')],['Publication',arr(row,'source_publication_dates')],['Enriched UTC',row.enriched_at_utc]]),detailListSection('Artifact dates',arr(row,'evidence_date_context')),detailListSection('First-party observations',arr(row,'first_party_observations')),detailSection('Location & data provenance',[['Coordinates',row._point?`${row.latitude}, ${row.longitude} (approximate)`:'Unknown'],['Basis',row.coordinate_basis],['Geo status',row.geo_status],['Geo snapshot',row.geo_dataset_build_utc],['ASN snapshot',row.asn_dataset_last_modified],['Hosting basis',row.hosting_basis],['Input origin',row.input_origin],['Score method',row.confidence_method],['Score record IDs',arr(row,'confidence_record_ids')],['All record IDs',arr(row,'record_ids')]]));
}
function renderCluster(){const body=$('detail-body'),members=clusterIPs.map(ip=>allByIP.get(ip)).filter(Boolean),visible=members.filter(r=>visibleIPs.has(r.ip));body.replaceChildren(text('div','GEOGRAPHIC CLUSTER','eyebrow'),text('div',number(visible.length),'cluster-count'),text('p',`${visible.length===members.length?'Addresses in this cluster.':number(visible.length)+' of '+number(members.length)+' cluster members match the filters.'} Shared coordinates do not imply a shared campaign.`,'overview-note'));
  const zoomButton=text('button','Fit these addresses');zoomButton.addEventListener('click',()=>{camera=M.fitCamera(visible.filter(r=>r._point).map(r=>r._point),aspect());scheduleMap();syncURL();});body.append(zoomButton);
  const input=text('input','','cluster-search');input.type='search';input.placeholder='Search cluster members';input.setAttribute('aria-label','Search all cluster members');input.value=clusterQuery;body.append(input);const list=text('ul','','cluster-list'),pager=text('div','','mini-pages');body.append(list,pager);
  function drawMembers(){const query=clusterQuery.trim().toLowerCase(),filtered=visible.filter(r=>!query||r._search.includes(query)),pages=Math.max(1,Math.ceil(filtered.length/CLUSTER_PAGE));clusterPage=Math.min(clusterPage,pages-1);list.replaceChildren();for(const row of filtered.slice(clusterPage*CLUSTER_PAGE,(clusterPage+1)*CLUSTER_PAGE)){const li=text('li',''),button=text('button','','cluster-item'),names=text('span','');names.append(text('strong',row.ip),text('small',[row.city,countryName(row)].filter(Boolean).join(', ')));button.append(names,text('em',row.confidence_score==null?'—':String(row.confidence_score)));button.addEventListener('click',()=>{invoker=button;chooseRecord(row.ip);});li.append(button);list.append(li);}if(!filtered.length)list.append(text('li','No cluster members match.','basis'));pager.replaceChildren();const prev=text('button','←'),next=text('button','→');prev.setAttribute('aria-label','Previous cluster members');next.setAttribute('aria-label','Next cluster members');prev.disabled=clusterPage===0;next.disabled=clusterPage>=pages-1;prev.addEventListener('click',()=>{clusterPage--;drawMembers();});next.addEventListener('click',()=>{clusterPage++;drawMembers();});pager.append(prev,text('span',`${clusterPage+1} / ${pages} · ${number(filtered.length)} members`),next);}
  input.addEventListener('input',()=>{clusterQuery=input.value;clusterPage=0;drawMembers();});drawMembers();
}
function drawTable(){const fragment=document.createDocumentFragment();for(const row of selected.slice(page*PAGE,(page+1)*PAGE)){const tr=text('tr','');tr.setAttribute('aria-selected',String(row.ip===selectedIP));tr.dataset.ip=row.ip;const address=text('td',''),button=text('button',row.ip,'ip-button');button.setAttribute('aria-label','Inspect '+row.ip);button.addEventListener('click',()=>{invoker=button;chooseRecord(row.ip);});address.append(button);const ev=text('td',''),kind=text('span','','row-type'),dot=text('i','','dot');dot.style.background=color(row);kind.append(dot,text('span',label(arr(row,'publication_categories')[0]||'unreviewed')));ev.append(kind);const network=text('td',flat(row.asn)||'Unknown');network.append(text('span',flat(row.hosting),'subline'));tr.append(address,ev,text('td',arr(row,'frameworks').join('; ')),network,text('td',[row.city,countryName(row)].filter(Boolean).join(', ')),text('td',row.confidence_score==null?'—':String(row.confidence_score),'table-score'),text('td',flat(row.timestamp).slice(0,10)||'Unknown','mono'));fragment.append(tr);}
  $('rows').replaceChildren(fragment);if(!selected.length){const tr=text('tr',''),td=text('td','No matching addresses. Clear a filter to continue.');td.colSpan=7;tr.append(td);$('rows').append(tr);}const pages=Math.max(1,Math.ceil(selected.length/PAGE));$('page-status').textContent=`${number(Math.min(selected.length,page*PAGE+1))}–${number(Math.min(selected.length,(page+1)*PAGE))} / ${number(selected.length)}`;$('previous').disabled=page===0;$('next').disabled=page>=pages-1;
}
$('previous').addEventListener('click',()=>{if(page){page--;drawTable();$('table-scroll').scrollTop=0;}});$('next').addEventListener('click',()=>{if((page+1)*PAGE<selected.length){page++;drawTable();$('table-scroll').scrollTop=0;}});
function setTableOpen(open){$('inventory').classList.toggle('collapsed',!open);$('toggle-table').setAttribute('aria-expanded',String(open));}
$('toggle-table').addEventListener('click',()=>setTableOpen($('inventory').classList.contains('collapsed')));
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200);}
async function copyText(value,message){try{if(navigator.clipboard&&isSecureContext)await navigator.clipboard.writeText(value);else{const area=text('textarea',value);area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();if(!document.execCommand('copy'))throw new Error('Clipboard unavailable');area.remove();}toast(message);}catch{toast('Clipboard unavailable. Select the address text to copy.');}}
function csvCell(value){
  let cell=flat(value);
  if(!Number.isFinite(value)&&/^(?:[\t\r\n]|\s*[=+@-])/.test(cell.replace(/^'+/,'')))cell="'"+cell;
  return '"'+cell.replaceAll('"','""')+'"';
}
function selectedCSV(){const preferred=['ip','timestamp','asn','hosting','location','country_code','country_name','city','latitude','longitude','publication_categories','frameworks','campaigns','network_roles','india_targeting_scopes','india_campaign_c2_supported','self_derived','confidence_score','confidence_basis','record_ids','geo_status','source_urls'],fields=[...new Set([...preferred,...selected.flatMap(r=>Object.keys(r).filter(k=>!k.startsWith('_')))])];return '\ufeff'+[fields.map(csvCell).join(','),...selected.map(row=>fields.map(key=>csvCell(row[key])).join(','))].join('\r\n')+'\r\n';}
$('download').addEventListener('click',()=>{const blob=new Blob([selectedCSV()],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=text('a','');a.href=url;a.download='ai-attacker-threat-research-filtered-ips.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(number(selected.length)+' addresses exported');});
for(const id of ['about','methodology'])$(id).addEventListener('click',()=>$('source-dialog').showModal());$('close-dialog').addEventListener('click',()=>$('source-dialog').close());$('source-dialog').addEventListener('click',event=>{if(event.target===$('source-dialog')){const r=$('source-dialog').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)$('source-dialog').close();}});
document.addEventListener('keydown',event=>{if(event.key==='/'&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)){event.preventDefault();$('search').focus();}if(event.key==='Escape'){if($('source-dialog').open)return;if($('advanced').open){$('advanced').open=false;return;}if(detailMode!=='overview')closeInspector();}});
function syncURL(){clearTimeout(urlTimer);urlTimer=setTimeout(()=>{const params=new URLSearchParams();params.set('v','2');if(preset!=='all')params.set('view',preset);if($('sort').value!=='ip')params.set('sort',$('sort').value);for(const id of controls){const value=id==='self'?$(id).checked?'1':'':$(id).value;if(value&&!(id==='score'&&value==='0'))params.set(id,value);}if(selectedIP)params.set('ip',selectedIP);if(camera){params.set('x',(camera.x+camera.w/2).toFixed(2));params.set('y',(camera.y+camera.h/2).toFixed(2));params.set('z',(M.baseWidth(aspect())/camera.w).toFixed(3));}try{history.replaceState(null,'',location.pathname+location.search+'#'+params.toString());}catch{}},240);}
function restoreURL(){const params=new URLSearchParams(location.hash.slice(1));if(params.get('v')!=='2')return;const p=params.get('view');if(['all','reported','own','india'].includes(p))preset=p;const sort=params.get('sort');if([...$('sort').options].some(o=>o.value===sort))$('sort').value=sort;for(const id of controls){const value=params.get(id);if(value==null)continue;if(id==='self')$(id).checked=value==='1';else if(id==='search')$(id).value=value;else if(id==='score')$(id).value=String(Math.max(0,Math.min(100,Number(value)||0)));else if([...$(id).options].some(o=>o.value===value))$(id).value=value;}const ip=params.get('ip');if(allByIP.has(ip)){selectedIP=ip;detailMode='record';}const x=Number(params.get('x')),y=Number(params.get('y')),z=Number(params.get('z'));if(params.has('z')&&Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z)&&z>0){const w=M.baseWidth(aspect())/z;camera=M.clampCamera({x:x-w/2,y:y-w/aspect()/2,w,h:w/aspect()},aspect());}}
countryCounts=new Map();restoreURL();update();$('boot-status').hidden=true;
$('inspector').addEventListener('cancel',event=>{event.preventDefault();closeInspector();});
$('inspector').addEventListener('click',event=>{if(event.target===$('inspector')){const r=$('inspector').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeInspector();}});
initTheme();
window.mapDiagnostics=()=>({input:DATA.length,selected:selected.length,located:selected.filter(r=>r._point).length,unknown:selected.filter(r=>!r._point).length,visibleRepresented,markers:renderedGroups.length,page,preset,selectedIP,detailMode,clusterMembers:clusterIPs.length,clusterPage,view:{...camera},pointers:pointers.size,geometrySHA256:META.geometry_sha256});

// Reused CCTV site theme and bar/choropleth patterns, with data rendered safely.
function initTheme(){
  const moon=$('icon-moon'),sun=$('icon-sun');
  function apply(dark){document.documentElement.classList.toggle('dark',dark);moon.style.display=dark?'none':'block';sun.style.display=dark?'block':'none';$('theme-toggle').setAttribute('aria-pressed',String(dark));}
  const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
  try{const theme=localStorage.getItem('theme');apply(theme ? theme==='dark' : prefersDark);}catch{apply(prefersDark);}
  $('theme-toggle').addEventListener('click',()=>{const dark=!document.documentElement.classList.contains('dark');apply(dark);try{localStorage.setItem('theme',dark?'dark':'light');}catch{}});
}
function densityColor(count,max){
  if(!count)return '#e2e8f0';const ratio=Math.min(count/max,1);let r,g,b;
  if(ratio<=.5){const t=ratio*2;r=226+(236-226)*t;g=232+(201-232)*t;b=240+(75-240)*t;}
  else{const t=(ratio-.5)*2;r=236+(220-236)*t;g=201+(60-201)*t;b=75+(40-75)*t;}
  return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
}
var countryCounts;
function drawDensity(){countryCounts=new Map();for(const row of selected)if(row.country_code)countryCounts.set(row.country_code,(countryCounts.get(row.country_code)||0)+1);const max=Math.max(1,...countryCounts.values());for(const path of $('land').children)path.style.fill=densityColor(countryCounts.get(path.dataset.country)||0,max);}
function drawAsnRanking() {
  const networks = new Map();
  let unknown = 0;
  for (const row of selected) {
    if (!/^AS[1-9][0-9]*$/.test(row.asn)) {
      unknown++;
      continue;
    }
    let network = networks.get(row.asn);
    if (!network) {
      network = { asn: row.asn, count: 0, name: '' };
      networks.set(row.asn, network);
    }
    network.count++;
    const org = row.asn_org || row.hosting;
    if (!network.name && org) {
      const separator = org.indexOf(' - ');
      network.name = separator < 0 ? org : org.slice(separator + 3);
    }
  }
  const top = [...networks.values()]
    .sort((a, b) => b.count - a.count || Number(a.asn.slice(2)) - Number(b.asn.slice(2)))
    .slice(0, 6);
  const summary = $('asn-summary');
  if (top.length) {
    summary.textContent = 'Unique IPs in this view, grouped by ASN.';
    if (unknown) summary.textContent += ' ' + number(unknown) + ' without an ASN.';
  } else {
    summary.textContent = selected.length ? 'No ASN data for the selected IPs.' : 'No matching IPs.';
  }
  const items = top.map(network => {
    const row = document.createElement('li');
    const label = document.createElement('div');
    label.append(text('div', network.asn, 'asn-code'));
    if (network.name) label.append(text('div', network.name, 'asn-name'));
    const track = text('span', '', 'bar-track');
    track.setAttribute('aria-hidden', 'true');
    const fill = text('span', '', 'bar-fill');
    fill.style.width = (network.count / top[0].count * 100) + '%';
    track.append(fill);
    row.append(label, text('span', number(network.count), 'bar-count'), track);
    return row;
  });
  $('asn-ranking').replaceChildren(...items);
}
function drawSidebar(){
  drawAsnRanking();
  function bars(id,key,fill,choose){const totals=new Map();for(const row of selected){const values=key==='country'?[countryKey(row)]:arr(row,key);for(const value of values)totals.set(value,(totals.get(value)||0)+1);}const entries=[...totals].sort((a,b)=>b[1]-a[1]).slice(0,key==='country'?12:8),max=entries[0]?.[1]||1,fragment=document.createDocumentFragment();for(const [value,count]of entries){const button=text('button','','bar-row'),name=key==='country'?countryNames.get(value):value;button.setAttribute('aria-label','Filter '+name+', '+count+' addresses');button.append(text('span',name,'bar-label'));const track=text('span','','bar-track'),bar=text('span','','bar-fill');bar.style.width=Math.max(count/max*100,3)+'%';bar.style.background=fill;bar.style.display='block';track.append(bar);button.append(track,text('span',number(count),'bar-count'));button.addEventListener('click',()=>choose(value));fragment.append(button);}$(id).replaceChildren(fragment);if(!entries.length)$(id).append(text('p','No matching addresses.','basis'));}
  bars('country-bars','country','#2b6cb0',value=>{$('country').value=value;update({fit:true});});bars('framework-bars','frameworks','#d97706',value=>{$('framework').value=value;update({fit:true});});
}
$('land').addEventListener('pointermove',event=>{if(pointers.size||event.pointerType==='touch')return;const path=event.target.closest('path[data-country]');if(!path)return;const count=countryCounts.get(path.dataset.country)||0;$('hover').textContent=path.dataset.name+' · '+number(count)+' selected addresses';$('hover').style.left=Math.min(innerWidth-260,event.clientX+15)+'px';$('hover').style.top=(event.clientY-10)+'px';$('hover').style.display='block';});
$('land').addEventListener('pointerleave',()=>$('hover').style.display='none');
$('land').addEventListener('click',event=>{if(performance.now()-lastDragAt<220)return;const path=event.target.closest('path[data-country]');if(!path?.dataset.country||!countryCounts.get(path.dataset.country))return;$('country').value=path.dataset.country;update({fit:true});});

function drawPin(){const button=$('pinned-record');button.hidden=!selectedIP;if(selectedIP)button.textContent='Pinned: '+selectedIP+(visibleIPs.has(selectedIP)?'':' · outside filters');}
$('pinned-record').addEventListener('click',()=>chooseRecord(selectedIP,{locate:false}));

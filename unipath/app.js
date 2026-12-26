const $=id=>document.getElementById(id)
const icons={
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
 bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/>',
 file:'<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6zm0 0v6h6M8 13h8m-8 4h5M8 8h1"/>',
 flask:'<path d="M9 3h6m-5 0v6L4 19a1.4 1.4 0 0 0 1.2 2h13.6a1.4 1.4 0 0 0 1.2-2L14 9V3M8 14h8"/>',
 reset:'<path d="M3 11a9 9 0 1 1 2.4 7M3 5v6h6"/>',
 book:'<path d="M12 6c-2-2-6-2.5-10-1v14c4-1.5 8-1 10 1 2-2 6-2.5 10-1V5c-4-1.5-8-1-10 1Zm0 0v14"/>',
 pin:'<path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.25"/>',
 chart:'<path d="M5 20v-6m7 6V5m7 15V9" stroke-width="2.5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v1"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5" stroke-width="2.2"/>',
 pie:'<path d="M10 3a9 9 0 1 0 11 11H10Zm4-1v8h8a9.2 9.2 0 0 0-8-8Z"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',school:'<path d="m2 8 10-5 10 5H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20"/>',
 print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',check:'<path d="m5 12 4 4L19 6"/>'
}
const icon=name=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">${icons[name]}</svg>`
document.querySelectorAll('[data-i]').forEach(x=>x.innerHTML=icon(x.dataset.i))
const option=(v,n)=>`<option value="${v}">${n}</option>`
const options=items=>Object.entries(items).map(([v,n])=>option(v,n)).join('')
const districts=DATA.districts.map((n,i)=>[i,n]).sort((a,b)=>a[1].localeCompare(b[1])).map(([i,n])=>option(i,n)).join('')
const scores=['A','B','C','S','F']
const logos={"Colombo":"imgC","Peradeniya":"pdn0","Sri Jayewardenepura":"sjp1","Kelaniya":"imgK","Moratuwa":"imgM","Jaffna":"imgJ","Ruhuna":"imgR","Eastern":"esn0","South Eastern":"seu1","Rajarata":"rjt2","Sabaragamuwa":"sab0","Wayamba":"imgW","Uva Wellassa":"uwu0","UVPA":"uvpa03","Gampaha Wickramarachchi":"gw00","Vavuniya":"va02","UCSC":"ucsc01"}
function logo(n){
 const file=logos[n]||(n==='Sri Palee'?'imgC':'esn0')
 return '<img class="uniLogo" src="logos/'+file+'.png" alt="" width="48" height="48">'
}
const unis={UCSC:'University of Colombo School of Computing',UVPA:'University of the Visual and Performing Arts','Swami Vipulananda':'Swami Vipulananda Institute, Eastern University','Sri Palee':'Sri Palee Campus, University of Colombo',Trincomalee:'Trincomalee Campus, Eastern University','Gampaha Wickramarachchi':'Gampaha Wickramarachchi University of Indigenous Medicine'}
function fullUni(name){
 if(unis[name])return unis[name]
 return ['Eastern','South Eastern','Rajarata','Wayamba','Sabaragamuwa','Uva Wellassa'].includes(name)?name+' University of Sri Lanka':'University of '+name
}
const sortedList=(rows,key,label)=>option('',label)+[...new Set(rows.map(r=>r[key]))].sort().map(v=>option(v,v)).join('')
$('district').innerHTML=districts
$('district').value='18'
$('stream').innerHTML=options(streams)
$('notice').insertAdjacentHTML('beforebegin','<div id="courseGroups" role="group" aria-label="Course group"></div>')
let group='primary',browseStream=''
let view='finder',profile=null,assessment=null,district=18,cutFilter='all',limit=12,toastTimer
const savedKey='unipath.saved.1'
let saved=[]
const rowById=id=>DATA.rows.find(r=>r.id===Number(id))
try{const s=JSON.parse(localStorage.getItem(savedKey));if(Array.isArray(s))saved=s.filter(id=>Number.isInteger(id)&&rowById(id))}catch{}
function updateCounter(){
 $('savedCounter').hidden=!saved.length
 $('savedCounter').textContent=saved.length
}
function toast(message){
 clearTimeout(toastTimer)
 $('toast').textContent=message
 $('toast').hidden=false
 toastTimer=setTimeout(()=>$('toast').hidden=true,2900)
}
function subjects(){
 const stream=$('stream').value
 $('subjects').innerHTML=preset[stream].split(' ').map((v,i)=>{
  const tech=stream==='E'||stream==='T',fixed=tech&&i<2
  const available=tech?(fixed?[v]:choices[stream].split(' ').slice(2)):choices[stream].split(' ')
  return `<fieldset><legend class="sr">Subject ${i+1} and grade</legend><select id="s${i}" aria-label="Subject ${i+1}" ${fixed?'disabled':''}>${(fixed?'':option('','Choose subject'))+available.map(x=>option(x,SUBJECTS[x])).join('')}</select>
   <div class="grades">${scores.map(x=>`<label><input type="radio" name="grade${i}" value="${x}"><span>${x}</span></label>`).join('')}</div></fieldset>`
 }).join('')
 preset[stream].split(' ').forEach((v,i)=>$('s'+i).value=v)
}
subjects()
function invalidate(){
 $('error').hidden=true
 profile=null
 assessment=null
 group='primary';cutFilter='all'
 if(view==='finder'){$('output').hidden=true;$('homeBottom').hidden=false}
}
$('finderForm').addEventListener('input',invalidate)
$('finderForm').addEventListener('change',invalidate)
$('stream').addEventListener('change',subjects)
$('district').onchange=()=>district=+$('district').value
function clearForm(){
 $('finderForm').reset()
 $('district').value=18;district=18;$('extra').open=false
 $('stream').value='P';subjects();invalidate()
}
$('clearResults').onclick=()=>{clearForm();toast('Results cleared')}
$('sample').onclick=()=>{
 invalidate();subjects()
 $('score').value='1.8542'
 ;['A','B','B'].forEach((v,i)=>document.querySelector(`[name=grade${i}][value=${v}]`).checked=true)
 $('cgt').value='65';$('attempt').value=1
 $('extra').open=true
 toast(streams[$('stream').value]+' example loaded.')
}
function error(msg,field){
 $('error').textContent=msg
 $('error').hidden=false
 if(field)field.focus({preventScroll:true})
 $('error').scrollIntoView({block:'nearest',behavior:'smooth'})
}
function readResults(){
 const z=$('score').value.trim().replace(',','.').replace('−','-')
 const stream=$('stream').value
 const s=[0,1,2].map(i=>$('s'+i).value)
 const g=[0,1,2].map(i=>$('finderForm').elements['grade'+i].value)
 if(!/^[+-]?(?:\d(?:\.\d{1,4})?|\.\d{1,4})$/.test(z)||Math.abs(+z)>5)return error('Enter the Z-score from your result sheet, with up to four decimal places. For example, 1.8542.',$('score'))
 if(s.includes(''))return error('Choose all three A/L subjects.',$('s'+s.indexOf('')))
 if(new Set(s).size<3)return error('Select three different subjects. A subject can only be counted once.')
 if(g.includes(''))return error('Choose your grade for '+SUBJECTS[s[g.indexOf('')]]+'.',document.querySelector('[name=grade'+g.indexOf('')+']'))
 const raw=$('cgt').value
 if(!$('cgt').validity.valid){$('extra').open=true;return error('Enter a Common General Test mark from 0 to 100, or leave it blank.',$('cgt'))}
 if(g.includes('F'))return error('Regular UGC entry requires at least an S in all three approved subjects in a single sitting. You can still use Cutoff Explorer to plan your next attempt.')
 if(+$('attempt').value>3)return error('The regular UGC route requires passing within three A/L attempts. Check your circumstances with UGC before applying.')
 const issue=combinationError(stream,s)
 if(issue)return error(issue,$('s0'))
 return {stream,subjects:s,grades:g,ol:{},z:+z,cgt:raw===''?null:+raw,attempt:+$('attempt').value}
}
$('finderForm').onsubmit=e=>{
 e.preventDefault()
 invalidate()
 const p=readResults()
 if(!p)return
 profile=p;assessment=checks(p)
 district=+$('district').value
 group='primary'
 cutFilter='all'
 setupList()
 $('title').focus({preventScroll:true})
 $('output').scrollIntoView({behavior:'smooth'})
}
const years=r=>r.scores.map(t=>t?.[district]??null)
const scored=()=>view!=='explore'&&profile!==null
const gapFor=r=>compareScore(years(r)[4],scored()?profile.z:null)
function statusFor(r){
 const d=gapFor(r)
 return d===null?'na':d>=0?'met':'below'
}
const signed=x=>x===null?'—':(x>0?'+':x<0?'−':'')+(Math.abs(x)/1e4).toFixed(4)
const zone=()=>DATA.districts[district]
function navigate(){
 view=location.hash==='#explore'?'explore':location.hash==='#saved'?'saved':'finder'
 document.querySelectorAll('[data-tab]').forEach(a=>{const active=a.dataset.tab===view;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 $('finderView').hidden=view!=='finder'
 if(view==='explore')browseStream=profile?.stream||''
 if(view==='finder')district=+$('district').value
 else if(view==='saved'&&profile)district=+$('district').value
 $('output').hidden=view==='finder'&&!profile
 $('homeBottom').hidden=!$('output').hidden
 if(!$('output').hidden)setupList()
 window.scrollTo({top:0,behavior:'instant'})
}
function candidates(){
 if(view==='explore')return DATA.rows.filter(r=>!browseStream||routeFor(browseStream,ruleKey(r)))
 const rows=view==='saved'?saved.map(rowById):DATA.rows
 return scored()?rows.filter(r=>evaluateCourse(r,profile,assessment).eligible):rows
}
function scopedRows(rows=candidates()){
 return view==='finder'?rows.filter(r=>assessment[ruleKey(r)].group===group):rows
}
function setupList(){
 $('output').hidden=false;$('homeBottom').hidden=true
 $('title').textContent={finder:'Your course matches',explore:'Cutoff Explorer',saved:'Saved courses'}[view]
 const matches=candidates(),rows=scopedRows(matches)
 $('query').value='';limit=12
 $('uni').innerHTML=sortedList(rows,'uni','All universities')
 $('area').innerHTML=sortedList(rows,'area','All study areas')
 const groups=$('courseGroups')
 groups.hidden=view!=='finder'
 groups.innerHTML=view==='finder'?['primary','shared'].map(k=>{
  const total=matches.filter(r=>assessment[ruleKey(r)].group===k).length
  return `<button class="${k===group?'primary':'outline'}" data-group="${k}" aria-pressed="${k===group}">${k==='primary'?'My stream':'Shared courses'} · ${total}</button>`
 }).join(''):''

 const sorts={high:'Highest cutoff',low:'Lowest cutoff',az:'Course name',uni:'University name'}
 $('sort').innerHTML=options(scored()?{match:'Best matches',gap:'Closest cutoff',...sorts}:view==='saved'?{saved:'Recently saved',...sorts}:sorts)
 $('pageTools').innerHTML=`${!scored()?'<select aria-label="Cutoff district" id="otherDistrict">'+districts+'</select>':''}${view==='finder'?'<button class="outline" data-action="edit">Edit results</button>':''}${view==='saved'&&matches.length>=2?'<button class="primary" data-action="compare">Compare</button>':''}${view!=='explore'?'<button class="iconBtn" data-action="print" aria-label="Print or save as PDF" title="Print or save as PDF">'+icon('print')+'</button>':''}`
 if(view==='explore'){
  $('pageTools').insertAdjacentHTML('afterbegin','<select aria-label="Browse by A/L stream" id="browseStream">'+option('','All streams')+options(streams)+'</select>')
  $('browseStream').value=browseStream
  $('browseStream').onchange=e=>{browseStream=e.target.value;setupList()}
 }
 if($('otherDistrict')){
  $('otherDistrict').value=district
  $('otherDistrict').onchange=e=>{district=+e.target.value;limit=12;render()}
 }
 render()
}
const alias={'012':' CS ','117':' AI ','099':' SE ','008':' eng ','001':'MBBS','026':'IT','105':'TESL','057':'TMLE','027':'MIT','102':'ET','103':'BST','104':'ICT','011':'QS'}
function searchText(r){
 return [r.course,r.uni,r.code,r.area,fullUni(r.uni),alias[r.code.slice(0,3)],r.uni==='Sri Jayewardenepura'?'japura sjp':r.uni==='Moratuwa'?'mora uom':''].join(' ').toLowerCase()
}
function listed(){
 const rows=scopedRows()
 const words=$('query').value.toLowerCase().trim().split(/\s+/)
 return rows.filter(r=>(!$('area').value||r.area===$('area').value)&&(!$('uni').value||r.uni===$('uni').value||($('uni').value==='Colombo'&&['UCSC','Sri Palee'].includes(r.uni))||($('uni').value==='Eastern'&&['Trincomalee','Swami Vipulananda'].includes(r.uni)))&&words.every(w=>searchText(r).includes(w)))
}
function sortRows(rows){
 const sort=$('sort').value
 const key=r=>{
  const val=years(r)[4],gap=gapFor(r)
  if(sort==='saved')return saved.indexOf(r.id)
  if(!val||val==='NQC')return Infinity
  if(sort==='match')return gap>=0?gap:2e5-gap
  if(sort==='gap')return Math.abs(gap)
  return sort==='high'?-Number(val):Number(val)
 }
 if(sort==='az'||sort==='uni')return rows.sort((a,b)=>a[sort==='az'?'course':'uni'].localeCompare(b[sort==='az'?'course':'uni']))
 return rows.sort((a,b)=>key(a)-key(b))
}
function render(){
 const finder=view==='finder',isSaved=view==='saved',haveScore=scored()
 const details=haveScore?`${streams[profile.stream]} · ${zone()} · Z-score ${profile.z.toFixed(4)}`:`${zone()} · A/L exam years 2021–2025`
 $('subTitle').textContent=details
 const alerts=[]
 if(haveScore){
  if(profile.cgt!==null&&profile.cgt<30)alerts.push('Registration requirement unmet. A Common General Test score of 30% or higher is required. Only a score from an allowed attempt counts. See the handbook for resit rules. The scores below are for comparison only.')
  if(!profile.attempt||profile.cgt===null)alerts.push('These comparisons assume three approved passes in one sitting within three attempts and at least 30% on the Common General Test. Confirm these under More A/L details.')
  if(isSaved){
   const hidden=saved.length-candidates().length
   if(hidden)alerts.push(hidden+' saved '+(hidden===1?'option is':'options are')+' outside these A/L matches. Reset your results to view all bookmarks.')
  }
 }
 if(isSaved&&!saved.length){
  $('notice').innerHTML='';$('filterBar').hidden=true;$('tabs').innerHTML=''
  $('cards').innerHTML=empty('Start a shortlist','Tap the bookmark on any course to save it here. Save two or more to compare their cutoffs and requirements.','Explore cutoffs','explore','bookmark')
  $('more').innerHTML='';return
 }
 const summary=finder
  ?(group==='primary'
    ?'These '+streams[profile.stream]+' courses match your A/L subjects and grades.'
    :'These courses also accept '+streams[profile.stream]+' students with your subjects and grades. See each course for its requirements.')+' Past cutoffs are a guide. Check O/L and test requirements separately.'
  :isSaved?(haveScore?'Your saved A/L matches include both stream and shared courses.':'All bookmarks are shown. Enter your A/L results to filter them.')
  :'Historical cutoffs for '+(streams[browseStream]||'all streams')+'. This view does not check subjects or grades. NQC means no qualified candidates.'
 $('notice').innerHTML=alerts.map(a=>`<div class="warning">${a}</div>`).join('')+`<div class="hint">${summary} <button class="link" data-help="guide">How to read this</button></div>`
 const hasOptions=scopedRows().length>0
 $('filterBar').hidden=!hasOptions
 if(!hasOptions){
  $('tabs').innerHTML='';$('more').innerHTML=''
  $('cards').innerHTML=isSaved?empty('No saved matches','Your bookmarks are still saved. Choose a course that matches these results.','Go to finder','finder','bookmark'):empty('No matches in this group','Check the other course group or review your subjects and grades.','Edit results','edit','search')
  return
 }
 const rows=listed()
 let shown=rows
 if(finder){
  const cats={all:'All in group',met:'Met 2025 cutoff',below:'Below cutoff',na:'No cutoff'}
  const subsets=Object.fromEntries(Object.keys(cats).map(k=>[k,k==='all'?rows:rows.filter(r=>statusFor(r)===k)]))
  $('tabs').innerHTML=Object.entries(cats).map(([k,n])=>`<button data-filter="${k}" aria-pressed="${cutFilter===k}">${n} · ${subsets[k].length}</button>`).join('')
  shown=subsets[cutFilter]
 }else $('tabs').innerHTML=`<small>${rows.length} ${isSaved?'saved':'course'} ${rows.length===1?'option':'options'}</small>`
 sortRows(shown)
 $('cards').innerHTML=shown.length?shown.slice(0,limit).map(card).join(''):empty(rows.length?'No courses in this group':'No matching courses',rows.length?'You can still review the other cutoff groups, including courses without a published score.':'Try a different subject area, university or course name.',rows.length?'See all in group':'Clear filters','clear','search')
 $('more').innerHTML=shown.length>limit?`<button class="outline" data-action="more">Show more (${limit} of ${shown.length})</button>`:''
}
function empty(head,msg,button,action,symbol){
 return `<div class="box empty"><span class="tile">${icon(symbol)}</span><h3>${head}</h3><p>${msg}</p><button class="primary" data-action="${action}">${button}</button></div>`
}
function showHistory(r){
 return `<div class="history">${years(r).map((v,i)=>{
  const d=compareScore(v,scored()?profile.z:null)
  return `<div class="year ${d==null?'':d>=0?'met':'below'}" aria-label="${2021+i} A/L, ${v||'unavailable'}${d===null?'':d>=0?', met cutoff':', below cutoff'}"><small>${2021+i}</small><b>${v||'—'}</b></div>`
 }).join('')}</div>`
}
function statusTags(r){
 const check=scored()?evaluateCourse(r,profile,assessment):null
 return `<div class="metaRow"><span class="tag">${r.code}</span>${check?.rule.group==='shared'?'<span class="tag blue">Shared course</span>':''}${check?`<span class="tag ${statusFor(r)}">${{met:'Met 2025 cutoff',below:'Below 2025 cutoff',na:'No 2025 cutoff'}[statusFor(r)]}</span>`:''}${check?.unmet.length?'<span class="tag below">Entry criteria unmet</span>':check?.pending.length?'<span class="tag blue">Check requirements</span>':r.tag.includes('A')?'<span class="tag">Aptitude test</span>':''}${r.tag.includes('M')?'<span class="tag">Island merit</span>':''}</div>`
}
function saveButton(r){
 const on=saved.includes(r.id)
 return `<button class="iconBtn ${on?'chosen':''}" data-save="${r.id}" aria-pressed="${on}" aria-label="${on?'Remove':'Save'} ${r.course}, ${r.uni}" title="${on?'Remove from saved':'Save course'}">${icon('bookmark')}</button>`
}
function card(r){
 const gap=gapFor(r)
 return `<article class="course">
 <div class="cardTitle"><div class="uniIdentity">${logo(r.uni)}<div><h3><button data-open="${r.id}">${r.course}</button></h3><div class="uniName">${fullUni(r.uni)}</div></div></div>${saveButton(r)}</div>
 ${statusTags(r)}${showHistory(r)}
 <div class="resultFooter"><span>${scored()?gap===null?'No numeric cutoff':'Your margin in 2025  '+signed(gap):'A/L exam year · '+zone()}</span><button class="link" data-open="${r.id}">View details</button></div></article>`
}
for(const id of ['query','area','uni','sort'])$(id).addEventListener(id==='query'?'input':'change',()=>{limit=12;render()})
function save(id){
 const on=saved.includes(id)
 saved=on?saved.filter(x=>x!==id):[id,...saved]
 try{localStorage.setItem(savedKey,JSON.stringify(saved))}catch{toast('Bookmarks are available only while this tab stays open.')}
 updateCounter()
 if(view==='saved'){
  const kept=[$('query').value,$('uni').value,$('area').value,$('sort').value]
  setupList()
  ;[$('query').value,$('uni').value,$('area').value,$('sort').value]=kept
  render()
 }else document.querySelectorAll('#cards [data-save="'+id+'"]').forEach(b=>b.outerHTML=saveButton(rowById(id)))
 if($('modal').open){
  const action=$('modal').querySelector('[data-save]')
  if(action)action.innerHTML=icon('bookmark')+(on?'Save course':'Remove from saved')
 }else toast(on?'Removed from saved':'Course saved')
}


function dialog(title,body,wide=false){
 const d=$('modal')
 d.classList.toggle('wide',wide)
 $('modalBody').innerHTML=`<div class="modalHead"><h2 id="modalTitle">${title}</h2><button class="iconBtn" data-action="close" aria-label="Close">${icon('close')}</button></div>${body}`
 if(!d.open)d.showModal()
 d.scrollTop=0
}
const external=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
const handbook=(page,label='View UGC handbook (PDF)')=>external(DATA.handbook+'#page='+page,label)
const baseURL='https://hamoodh.online/unipath/'
const general=`<h3>General entry</h3><p>Use three approved A/L passes at S or above in a single sitting, within three attempts. Registration needs at least 30% for the Common General Paper. A qualifying earlier mark can count. Check the resit rules if you scored less.</p>`
const otherCheck=`<h3>Conditions to confirm</h3><p>Check course-specific O/L passes, language of instruction, aptitude tests, prior registrations and any special requirements directly with the UGC. This A/L-only screen assumes a valid stream and subject combination.</p>`
const quotaDistricts=[5,8,9,10,11,12,13,14,15,16,17,19,20,21,22,24]
function help(k){
 const topics={
 guide:['How matching works',`<p>Choose the stream and admission district on your application. Enter your official Z-score and three A/L subjects with grades. The finder uses the 2025/26 UGC handbook and normal intake tables.</p>${general}
 <h3>Subject eligibility</h3><p>My stream shows the UGC courses listed under your stream. The shared list shows additional options open to your stream. Both groups check subjects and grades. Separate intakes use the cutoff for your stream. Cutoff Explorer lets you browse without entering grades.</p>
 <h3>Past cutoffs</h3><p>Green means you reached a previous cutoff. Amber means you were below it. Years refer to A/L exams, so 2025 is the 2025/26 intake. NQC means no qualified candidates in that table cell. A dash means no comparable entry. Neither counts as zero.</p>
 <p>Your order of preferences, available seats and other applicants affect selection. Include courses you want and qualify for even if your Z-score is below last year’s cutoff.</p>${otherCheck}<div class="pair">${handbook(15)}<button class="link" data-help="quota">How quotas work</button></div>`],
 sources:['Official UGC sources',`<p>The course finder uses the Sri Lankan University Grants Commission’s local normal intake rules for 2025/26. The tables below are indexed by A/L exam year.</p><div class="sources">
 ${handbook(15,'Admissions handbook 2025/26 · General entry')}
 ${handbook(24,'Subject and course requirements')}
 ${handbook(120,'Uni-Codes and preferences')}
 ${DATA.links.map((url,i)=>external(url,`${2021+i} A/L · ${2021+i}/${22+i} minimum Z-scores (PDF)`)).reverse().join('')}</div>
 <p>University emblems identify institutions only. UniPath is independent of the universities and UGC.</p><p>The 2021 table was transcribed from scanned pages. Course names are shortened. Verify any close decision against the official table and your intake’s handbook.</p>`],
 quota:['How quotas work',`<p>For most courses, the 2025/26 UGC handbook describes three ways seats are allocated.</p>
 <div class="quotaBar" aria-hidden="true"><b></b><b></b><b></b></div>
 <p><b>Up to 40% • All-island merit</b><br>Students compete nationally on Z-score.</p>
 <p><b>Up to 55% • District quota</b><br>Seats are distributed across 25 districts using population, subject to the UGC’s minimum allocations.</p>
 <p><b>5% • Additional allocation</b><br>These seats are shared by 16 educationally disadvantaged districts. ${zone()} ${quotaDistricts.includes(district)?'is':'is not'} in this group.</p>
 <p>Most general Arts routes use island merit. Several performing and visual arts courses use the district system. The cutoffs already reflect historical selection, so no extra points are added to your Z-score.</p>
 ${handbook(15,'Read UGC section 1.1 (PDF)')}`],
 district:['Choosing your district',`<p>Use your UGC admission district. This usually depends on school attendance over the three years ending just before the month of your qualifying A/L exam.</p><p>If you changed schools, add your time in each district. The district with the longest total attendance generally applies, provided you studied there for at least a year. If no district qualifies, UGC uses permanent residence subject to supporting documents.</p>${handbook(17,'Check section 1.5 for the full rules')}`],
 score:['Where to find your Z-score',`<p>Copy the Z-score shown on your official A/L results sheet, including any minus sign. For example, 1.8542.</p><p>The Department of Examinations uses each subject’s raw marks, average and standard deviation. Letter grades alone cannot reproduce an official Z-score.</p><p>Without your score you can still browse all published course cutoffs.</p><button class="primary" data-go="explore">Explore cutoffs</button>`],
 privacy:['Your results stay private',`<p>UniPath compares your results inside this browser. The finder does not submit your marks or save them in a database. Reset clears the form.</p><p>Only saved course IDs are kept in this browser. Remove a bookmark to clear it. The share button includes just the website address, without your selections or grades.</p>`]
 }
 dialog(...topics[k])
}
function trend(r){
 const a=years(r).map(v=>v==null||v==='NQC'?null:+v)
 const values=a.filter(x=>x!==null)
 if(values.length<2)return ''
 const z=scored()?profile.z:null
 const min=Math.min(...values,...(z!==null?[z]:[])),max=Math.max(...values,...(z!==null?[z]:[]))
 const y=x=>Math.round(84-65*(x-min)/(max-min||1)),x=i=>48+i*96
 let draw=''
 for(let i=0;i<5;i++){
  draw+=`<path d="M${x(i)} 11v81" stroke="#d9e3f2" stroke-dasharray="3 4"/>`
  if(a[i]===null)continue
  if(i&&a[i-1]!==null)draw+=`<path d="M${x(i-1)} ${y(a[i-1])} L${x(i)} ${y(a[i])}" stroke="#2056e9" stroke-width="3"/>`
  draw+=`<circle cx="${x(i)}" cy="${y(a[i])}" r="5" fill="#2056e9" stroke="white" stroke-width="2"/>`
 }
 return `<svg class="trend" viewBox="0 0 480 100" aria-label="Cutoff trend for ${zone()} by A/L year" role="img">${z!==null?`<path d="M4 ${y(z)}h472" stroke="#118169" stroke-dasharray="6,5" stroke-width="2"/>`:''}${draw}</svg>`
}
function details(r){
 const match=scored()
 const rp=match?profile:{stream:'O',subjects:[],ol:{},grades:[]}
 const c=evaluateCourse(r,rp,match?assessment:checks(rp))
 const margin=gapFor(r)
 const hits=years(r).map(v=>compareScore(v,rp.z)).filter(v=>v!==null)
 const numeric=years(r).filter(v=>v!=null&&v!=='NQC')
 const info=match?`<p>${margin===null?'No numerical cutoff in 2025.':`Your 2025 margin is <b>${signed(margin)}</b>.`} ${hits.length?`Your score reached ${hits.filter(x=>x>=0).length} of ${hits.length} available cutoffs. This is a historical comparison. It does not estimate admission probability.`:''}</p>`:''
 const showTrend=trend(r)
 dialog(r.course,`<div class="schoolName">${logo(r.uni)}${fullUni(r.uni)}</div>${statusTags(r)}
 <h3>${zone()} · A/L cutoffs</h3>
 ${showTrend}${showHistory(r)}
 ${match&&showTrend?'<small class="muted">The dashed line is your Z-score of '+profile.z.toFixed(4)+'.</small>':''}
 ${info}
 ${numeric.length<5?'<p>NQC means no qualified candidates. A dash indicates no comparable entry.</p>':''}
 <h3>${match?(c.rule.passes?'A/L requirements matched':'A/L requirements unmet'):'A/L requirements'}</h3><p>${c.rule.text}</p>
 ${match&&profile.cgt!==null&&profile.cgt<30?'<p class="warning">You need a qualifying Common General Test mark before registration.</p>':''}
 ${c.other.length||c.rule.note?`<h3>Also check</h3><p>${c.other.join(' · ')}${c.rule.note?' '+c.rule.note:''}</p>`:''}
 <p>${r.tag.includes('M')?'All-island merit applies.':'The district quota system applies.'} Check the teaching language and full entry conditions before applying.</p>
 <div>${handbook(r.page,'UGC course requirements (PDF)')}</div>
 <button class="primary" data-save="${r.id}">${icon('bookmark')}${saved.includes(r.id)?'Remove from saved':'Save course'}</button>`)
}
function compare(){
 const rows=candidates(),p=profile||{stream:'O',subjects:[],grades:[],ol:{}},rules=checks(p)
 const line=(n,fn)=>`<tr><td>${n}</td>${rows.map(r=>'<td>'+fn(r)+'</td>').join('')}</tr>`
 dialog('Compare saved courses',`<p>${zone()} · Cutoffs by A/L exam year${profile?' · Your Z-score '+profile.z.toFixed(4):''}</p>
 <div class="tableWrap" tabindex="0"><table><tbody>
 ${line('Course',r=>'<b>'+r.course+'</b>')}${line('University',r=>logo(r.uni)+'<br>'+fullUni(r.uni))}${line('Uni-Code',r=>r.code)}
 ${[4,3,2,1,0].map(i=>line(2021+i,r=>years(r)[i]||'—')).join('')}
 ${profile?line('2025 margin',r=>signed(gapFor(r)))+line('A/L check',r=>rules[ruleKey(r)].passes?'Matched':'Unmet'):''}
 ${line('A/L criteria',r=>rules[ruleKey(r)].text)}
 ${line('Also check',r=>{const c=evaluateCourse(r,p,rules);return [...c.other,c.rule.note].filter(Boolean).join(' · ')||'See handbook'})}
 </tbody></table></div><p>Missing or NQC entries cannot be compared. These scores do not guarantee placement.</p>`,true)
}
function share(){
 dialog('Share UniPath',`<p>Send the course finder to a friend. Your results and saved courses stay private.</p><a href="UniPath.jpg" download="UniPath.jpg">Download the university poster</a><input id="shareUrl" aria-label="Public link" value="${baseURL}" readonly><div class="pair"><button class="primary" id="copy">${icon('copy')}Copy link</button>${navigator.share?'<button class="outline" id="nativeShare">'+icon('share')+'Share</button>':''}</div>`)
 $('shareUrl').onclick=e=>e.target.select()
 $('copy').onclick=async()=>{
  let copied=false
  try{await navigator.clipboard.writeText(baseURL);copied=true}catch{}
  if(!copied){$('shareUrl').select();try{copied=document.execCommand('copy')}catch{}}
  $('copy').innerHTML=copied?icon('check')+'Link copied':'Select the link and copy'
 }
 if($('nativeShare'))$('nativeShare').onclick=async()=>{
  try{await navigator.share({title:'UniPath',text:'Find Sri Lankan university courses with your A/L results.',url:baseURL})}catch(e){if(e.name!=='AbortError')$('shareUrl').select()}
 }
}
$('share').onclick=share
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').close()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {help:h,save:s,open:o,go,filter,action}=b.dataset
 if(h)return help(h)
 if(o!==undefined)return details(rowById(o))
 if(s!==undefined)return save(+s)
 if(b.dataset.campus){
 const name=b.dataset.campus
 const pick=()=>{ $('uni').value=name;limit=12;render();window.scrollTo(0,0) }
 if(view!=='explore'){window.addEventListener('hashchange',pick,{once:true});location.hash='explore'}else pick()
 return
 }
 if(go){$('modal').close();location.hash=go;return}
 if(b.dataset.group&&view==='finder'){
  group=b.dataset.group;cutFilter='all';setupList()
  $('courseGroups').querySelector('[aria-pressed=true]').focus({preventScroll:true})
  return
 }
 if(filter){cutFilter=filter;limit=12;render();return}
 switch(action){
 case 'edit':$('finderForm').scrollIntoView({behavior:'smooth'});break
 case 'close':$('modal').close();break
 case 'more':limit+=12;render();break
 case 'compare':compare();break
 case 'clear':cutFilter='all';setupList();break
 case 'finder':location.hash='finder';break
 case 'explore':location.hash='explore';break
 case 'print':{
  const prev=limit
  limit=DATA.rows.length;render();window.print();limit=prev;render();break
 }
 }
})
window.addEventListener('hashchange',navigate)
updateCounter()
navigate()


$('universities').innerHTML=Object.keys(logos).slice(0,16).map(n=>'<button data-campus="'+n+'" title="'+fullUni(n)+'">'+logo(n)+(n==='Gampaha Wickramarachchi'?'GWUIM':n)+'</button>').join('')

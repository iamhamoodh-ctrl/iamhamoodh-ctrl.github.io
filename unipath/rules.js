// Entry screen based on the UGC 2025/26 handbook, sections 1.2 and 2.2.
// Course keys are numeric portions of Uni-Codes. A small number have separate intake rows.
const SUBJECTS={
 cm:'Combined Mathematics', ph:'Physics', ch:'Chemistry', hm:'Higher Mathematics', ma:'Mathematics', it:'ICT', bi:'Biology', ag:'Agricultural Science', ft:'Food Technology', at:'Agro Technology', bt:'Bio-Resource Technology',
 ac:'Accounting',bs:'Business Studies',ec:'Economics',st:'Business Statistics',ge:'Geography',hi:'History',po:'Political Science',lo:'Logic & Scientific Method',me:'Communication & Media Studies',he:'Home Economics',et:'Engineering Technology',bst:'Biosystems Technology',sf:'Science for Technology',cv:'Civil Technology',el:'Electrical, Electronic & IT',mt:'Mechanical Technology',
 bu:'Buddhism',hin:'Hinduism',cr:'Christianity',is:'Islam',bc:'Buddhist Civilization',hc:'Hindu Civilization',cc:'Christian Civilization',ic:'Islamic Civilization',gr:'Greek & Roman Civilization',ar:'Art',mu:'Music',da:'Dance',dr:'Drama & Theatre',
 sn:'Sinhala',ta:'Tamil',en:'English',ab:'Arabic',pa:'Pali',sa:'Sanskrit',cn:'Chinese',fr:'French',de:'German',hd:'Hindi',jp:'Japanese',ko:'Korean',ru:'Russian',ml:'Malay'
}
const streams={P:'Physical Science',B:'Biological Science',C:'Commerce',A:'Arts',E:'Engineering Technology',T:'Biosystems Technology'}
const preset={P:'cm ph ch',B:'bi ch ph',C:'ac bs ec',A:'ec ge po',E:'et sf it',T:'bst sf it'}
const choices={
 P:'cm ph ch it hm ma bi ag',B:'bi ch ph ag ma cm hm ft at bt',C:'ac bs ec st it ag ge de cm ma hi po en lo fr ph ko',
 A:'ec ge po hi lo he me it ac st ag ma cm ar mu da dr sn ta en ab pa sa cn fr de hd jp ko ru ml bu hin cr is bc hc cc ic gr cv el mt at ft bt',
 E:'et sf it ec ge he en me ar bs ag ac ma',T:'bst sf it ec ge he en me ar bs ag ac ma'
}
const OL={en:'English',ma:'Mathematics',sc:'Science',sn:'Sinhala',ta:'Tamil'}
const grade=g=>({A:5,B:4,C:3,S:2,F:1}[g]||0)
const inList=(list,s)=>list.split(' ').includes(s)
function artsAllowed(s){
 const count=list=>s.filter(x=>inList(list,x)).length
 const rel=count('bu hin cr is bc hc cc ic gr'),art=count('ar mu da dr')
 const lang=count('sn ta en ab pa sa cn fr de hd jp ko ru ml'),nat=count('sn ta en'),classic=count('ab sa pa')
 if(count('cv el mt at ft bt')>1||count('ma ag cm')>1||count('ac st')>1||rel>2||art>2||['bu bc','hin hc','cr cc','is ic'].some(p=>count(p)>1))return false
 return lang===3 ? nat>=1 && nat+classic===3 : lang===2 || lang+rel+art<3
}
// UGC 2025/26 §2.1 and §2.2.1–7. Each row is assigned to its own intake.
// 'shared' follows the additional course lists at the end of each stream.
// A listed route still requires the course-specific subjects and grades.
const primary={
 P:'8 9 10 57 13 12 15 59 60 108 117 119 136 143',
 B:'1 2 3 39 4 93 94 95 5 35 32 33 36 6 7 50 37 51 52 53 54 58 62 55 86 87 67 73 88 115 116 118 129 130 138 83',
 C:'16 28 17 18 22A 77 127 133',
 A:'19 20 41 21A 29 31 63 84 105 112 128 68 69 71 85 72 70',
 E:'102 104',T:'103 104'
}
const technologyExtras='22B 26 31 38 82 141 81 34 24 75 79 100 101 105 114 132 134 137 96'
const shared={
 P:'11 23 24 34 25 22B 14 26 27B 30 31 38 56 64 65 66 54 75 76 81 82 141 79 90 91 92 96 97 99 100 106 107A 109 111 113 114 118 132 134 135 137 139 142',
 B:'25 23 24 34 22B 26 27A 30 31 38 64 65 66 75 76 79 81 82 141 90 91 92 96 97 100 101 106 107A 111 114 132 134 135 137 139 142',
 C:'25 21B 11 26 23 24 34 30 31 38 56 66 75 79 81 82 141 90 91 92 96 97 100 101 107B 109 110 113 114 131 132 134 137',
 A:'25 23 24 34 22B 11 26 30 38 79 75 81 82 141 91 92 96 97 98 100 101 110 111 113 114 131 132 134 137 142',
 E:technologyExtras,T:technologyExtras
}
const routes=Object.fromEntries(Object.keys(streams).map(t=>[t,new Map([
 ...primary[t].split(' ').map(k=>[k,'primary']),
 ...shared[t].split(' ').map(k=>[k,'shared'])
])]))
function routeFor(stream,key){
 return Object.hasOwn(routes,stream)?routes[stream].get(String(key)):undefined
}
function combinationError(t,s){
 if(!Object.hasOwn(streams,t))return 'Choose your A/L stream.'
 if(s.length!==3||new Set(s).size!==3||!s.every(x=>x&&inList(choices[t],x)))return 'Choose three different subjects from your A/L stream.'
 const has=x=>s.includes(x)
 if(t==='A'&&!artsAllowed(s))return 'Check your Arts subject combination against the basket rules in section 2.2.1.1 of the UGC handbook.'
 if(t==='C'&&s.filter(x=>inList('ac bs ec',x)).length<2)return 'Commerce requires at least two of Accounting, Economics and Business Studies.'
 if(t==='B'&&!(has('ch')&&(has('bi')||has('ag')&&(has('ph')||has('ma')))))return 'Check your Biological Science combination. Select Chemistry with Biology, or Chemistry and Agricultural Science with Physics or Mathematics.'
 if(t==='P'&&!has('cm')&&!(has('hm')&&(has('ph')||has('ch'))))return 'Check your Physical Science combination. Select Combined Mathematics, or Higher Mathematics with Physics or Chemistry.'
 if((t==='E'||t==='T')&&(!has('sf')||!has(t==='E'?'et':'bst')))return 'Choose '+streams[t]+', Science for Technology and one approved third subject.'
 return ''
}
function checks(profile){
 const {stream:t,subjects:s,grades:g}=profile
 const valid=!combinationError(t,s)&&g.length===3&&g.every(v=>grade(v)>=grade('S'))&&!(profile.attempt>3)
 const has=(code,min='S')=>s.some((v,i)=>v===code&&grade(g[i])>=grade(min))
 const count=(list,min='S')=>s.filter((x,i)=>inList(list,x)&&grade(g[i])>=grade(min)).length
 const any=(list,min)=>count(list,min)>0
 const all=list=>count(list)===3
 const science=all('ph bi ch'),eng=all('cm ph ch'),phys=any('cm hm')&&any('ch ph')
 const bio=has('bi')&&has('ch'),bios=bio&&any('ag hm ma cm ph'),cbp=phys&&all('ag cm bi hm ch ph')
 const maths=any('cm hm ph','C'),computing=maths&&all('cm hm ma ph ch it')
 const creds=g.filter(x=>grade(x)>=3).length
 const commerce=count('ac bs ec')>=2,com=commerce&&all('ac bs ec ag ge st de cm ma hi po en lo fr it')
 const arts=t==='A'&&artsAllowed(s),artsLaw='ac po ag ge bi hm st hi bs lo ch ec ph ma cm me it'
 const architecture='ar ch hm bi cm ph ge',archother='ac ma hc sa st de ic gr it po ab en hi sn bs me jp cc ec hd pa bc fr he ta cn ag lo ko'
 const tech='ec ge he en me it ar bs ag ac ma'
 const rules={}
 function add(keys,passes,text,extra='',note=''){
  for(const key of String(keys).split(' ')){
   const group=routeFor(t,key)
   rules[key]={group,passes:valid&&!!group&&!!passes,text,extra,note}
  }
 }
 const p='Pass Biology, Chemistry and Physics.',e='Pass Combined Mathematics, Physics and Chemistry.',any3='Pass any three approved A/L subjects.',cs='A C or higher in Combined Mathematics, Higher Mathematics or Physics, with two other passes from those subjects, Mathematics, Chemistry or ICT.'
 add(1,science&&creds>=2,'Biology, Chemistry and Physics with at least two Cs and one S.')
 add('2 3 32 33 35 36 58 62 115 116 138',science,p)
 add('52 53 83',science,p,'enS')
 add(37,science,p,'enS','Nursing has physical entry requirements, including minimum height. Check the handbook.')
 add(51,science&&has('ch','C'),'Chemistry at C or higher and passes in Physics and Biology.','enS')
 add(54,has('ph')&&has('ch')&&any('bi ma hm cm'),'Physics, Chemistry and one of Biology, Mathematics, Higher Mathematics or Combined Mathematics.','enS')
 add('4 5 39 87 93',has('ch')&&((any('ph ma')&&any('bi ag'))||has('bi')&&has('ag')),'Chemistry with Physics or Mathematics and Biology or Agricultural Science. Biology with Agricultural Science is also accepted alongside Chemistry.')
 add('6 7 50 67 73 88',bios,'Biology and Chemistry with Agricultural Science, Physics, Mathematics, Higher Mathematics or Combined Mathematics.')
 add(55,bio&&any('ph cm ma ag'),'Biology and Chemistry with Physics, Combined Mathematics, Mathematics or Agricultural Science.')
 add(86,bio&&any('ph ag'),'Biology, Chemistry and either Physics or Agricultural Science.')
 for(const k of [94,95])add(k,bio&&any('ph ag ft at bt'),'Biology and Chemistry plus Physics, Agricultural Science, Food Technology, Bio-Resource Technology or Agro Technology.',k===95?'enC':'')
 add(118,has('ch')&&has('ph')&&any('bi cm ma hm ag'),'Chemistry and Physics plus Biology, Agricultural Science or a mathematics subject.')
 add('129 130',t==='B','Three passes in the Biological Science stream.')
 add('8 9 10 57 143',eng,e)
 add(13,cbp,'Combined or Higher Mathematics, Chemistry or Physics, and one more of those subjects, Biology or Agricultural Science.')
 add(15,phys&&all('ag cm bi hm ch ph it'),'Combined or Higher Mathematics plus Chemistry or Physics, with another listed science subject or ICT.')
 add('12 117',computing,cs)
 add(59,has('cm')&&all('cm hm ph ch it'),'Combined Mathematics with two of Higher Mathematics, Physics, Chemistry or ICT.')
 add(60,has('cm')&&all('cm bi ch ph ag ma hm it'),'Combined Mathematics with two other approved science, mathematics or ICT subjects.')
 add(108,all('cm ph it'),'Pass Combined Mathematics, Physics and ICT.')
 add(119,maths&&has('ph')&&any('cm hm')&&all('cm hm ph ch it'),'Physics with Combined or Higher Mathematics and one more of Chemistry, ICT or the other mathematics subject. A C is needed in Physics or Combined or Higher Mathematics.')
 add(136,maths&&all('cm hm ph ch it'),'At least one C in Combined Mathematics, Higher Mathematics or Physics and two more passes from those subjects, Chemistry or ICT.','enC')
 add('16 17 18 28',com,'At least two of Accounting, Business Studies and Economics with an approved third subject.','','Some specialisations require Accounting.')
 add('22A',t==='C','Three passes in the Commerce stream. This is the Commerce allocation for Management Studies (TV).')
 add('22B',true,any3)
 add(77,commerce&&all('ac bs ec it cm lo st ph'),'At least two of Accounting, Business Studies and Economics. The third can also be ICT, Combined Mathematics, Logic, Business Statistics or Physics.')
 add(127,has('ac')&&any('ec bs')&&any('st it'),'Accounting with Economics or Business Studies and either Business Statistics or ICT.')
 add(133,t==='C'&&has('ac')&&has('ec'),'Accounting, Economics and a third Commerce subject.')
 add(102,has('et')&&has('sf')&&any(tech),'Engineering Technology, Science for Technology and an approved third subject.')
 add(103,has('bst')&&has('sf')&&any(tech),'Biosystems Technology, Science for Technology and an approved third subject.')
 add(104,has('it')&&has('sf')&&any('et bst'),'ICT and Science for Technology with Engineering or Biosystems Technology.')
 add('19 112 21A',arts,'Three passes in an approved Arts subject combination.')
 add('21B',t==='C','Three passes in the Commerce stream.')
 add(128,arts,'Three passes in an approved Arts subject combination.','maC')
 add('20 41',arts&&count('sn ta en ab pa sa cn fr de hd jp ko ru ml')<=2&&count('bu hin cr is bc hc cc ic gr')<=1&&count('ac st ec')<=1,'Arts combination with at most two languages, one religion or civilization, one technology and one of Accounting, Business Statistics or Economics.','enS')
 add(29,any('sn ta en','C'),'A C or higher in Sinhala, Tamil or English with two other passes.','enC')
 add(63,any('is ic'),'Pass Islam or Islamic Civilization and two other subjects.')
 add(84,has('ab'),'Pass Arabic and two other subjects.')
 add(105,has('en'),'Pass A/L English and two other subjects. General English does not count.')
 for(const [code,sub] of [['70 72 85','ar'],['68','mu'],['69','da'],['71','dr']])add(code,has(sub,'C'),'At least a C in '+SUBJECTS[sub]+' with two other passes.')
 add('31 79 81 82 100 114 134 141',true,any3)
 add(26,any('hm cm ma ph','C'),'At least a C in Higher Mathematics, Combined Mathematics, Mathematics or Physics and two other passes.')
 for(const k of ['27A','27B'])add(k,(k==='27A'?t==='B':t!=='B')&&any('hm cm ma ph','C')&&(['P','B'].includes(t)||has('it')&&count('bi ch ph hm cm ma ag')===2),'At least a C in a mathematics subject or Physics, with Biological or Physical Science subjects or two science subjects and ICT.','maB enC')
 add(11,any('cm hm')&&all('cm hm ac ec st bs ph ch it'),'Combined or Higher Mathematics and two other listed science, commerce or ICT subjects.','maC scS enC')
 add(14,has('ph')&&has('cm'),'Pass Physics, Combined Mathematics and a third subject.')
 add(30,any('cm ch ph bi')&&all('cm ch ph bi ac ge ag hm bs lo st ma it bst sf ec et po'),'At least one of Combined Mathematics, Chemistry, Physics or Biology with two approved subjects.','enB maC')
 for(const k of [23,97])add(k,any(architecture+(k===97?' ag':''))&&all(architecture+' '+archother),'One or more of Art, Chemistry, Higher Mathematics, Biology, Combined Mathematics, Physics or Geography'+(k===97?' or Agricultural Science':'')+' and two approved subjects.',has('ma')?'enS':'enS maC')
 add(34,true,any3,'enC maC scC')
 add(24,true,any3,has('ma')?'enS scC':'enS maC scC')
 add(25,creds>=2&&any(artsLaw)&&all(artsLaw+' bu bc is ic cr cc cn gr en jp fr pa de sa ab sn hd ta ru hin hc ko'),'Two Cs and one S in the approved subject lists, with at least one subject from the main list.','enC snC/taC')
 add(56,eng||has('ac')&&commerce&&all('ac bs ec ag ge de cm hi po en lo fr ph it ko'),'Combined Mathematics, Physics and Chemistry, or Accounting with Economics or Business Studies and an approved third subject.','enC maC scC')
 add(64,bios||cbp,'An approved Biological or Physical Science combination with Chemistry or Physics.')
 add(65,bio&&any('hm ma cm ph')||phys&&all('cm bi hm ch ph it'),'Biology and Chemistry plus Physics or a mathematics subject, or a qualifying mathematics and science combination including the ICT option.')
 add('66 90',['B','P','C'].includes(t),'Three passes in Commerce, Biological Science or Physical Science.')
 add('38 75 96',any('cm ph it','C'),'A C or higher in Combined Mathematics, Physics or ICT and two other passes.','enC maC')
 add('76 106 139',science||eng,'Physics and Chemistry with Biology or Combined Mathematics.')
 add(91,count('hm ch cm ac ma st ph it','C')>=2,'Two Cs in mathematics subjects, Chemistry, Accounting, Business Statistics, Physics or ICT, plus a third pass.','enC maC')
 add(92,['B','P','C'].includes(t)||arts&&any('ec ge st'),'Commerce or science, or Arts with Economics, Geography or Business Statistics.')
 add(98,any('sn ta','C'),'A C or higher in Sinhala or Tamil with two passes.',has('en')?'':'enB snB/taB','Check the language pair offered by this university.')
 add(101,count('ac ma cm bs bi st ag ec et ge bst it','C')>=2,'Two Cs from the approved commerce, maths, biology, geography, agriculture, technology or ICT subjects, plus a third pass.')
 add(99,has('cm')&&has('ph')&&any('ch hm it'),'Pass Combined Mathematics, Physics and one of Chemistry, Higher Mathematics or ICT.')
 add('107A',['B','P'].includes(t)&&all('ch bi ph cm ag'),'Three science passes from Chemistry, Biology, Physics, Combined Mathematics or Agricultural Science.','enC maC scC')
 add('107B',t==='C'&&all('bs ec ac'),'Pass Business Studies, Economics and Accounting.','enC maC scC')
 add(109,['P','C'].includes(t)||has('it')&&(count('cm hm ma ph ch')===2||count('bs ac ec st')===2),'Physical Science or Commerce, including two subjects from either stream with ICT.','maC')
 add(110,has('ec')&&has('ac')&&any('bs cm it hi st po ag ph ge lo'),'Accounting and Economics with an approved third subject.','enC maC')
 add('111 142',arts||['B','P'].includes(t),'Three approved Arts, Physical Science or Biological Science passes.')
 add(113,has('cm'),'Combined Mathematics with two other passes.')
 add(131,has('ec','B')&&(arts||t==='C'),'At least a B in Economics with two other Arts or Commerce passes.')
 add(132,true,any3,'enC maC')
 add(135,eng||science||bio&&has('ag'),'Chemistry and Biology with Physics or Agricultural Science, or Chemistry, Physics and Combined Mathematics.')
 add(137,true,any3,'snC maC scC enS','Taught in Sinhala.')
 return rules
}
function ruleKey(r){
 return ({65:'107A',66:'107B',164:'22A',165:'22A',166:'22B',167:'22B',175:'27A',177:'27B',225:'21A',226:'21B'})[r.id]||+r.code.slice(0,3)
}
function evaluateCourse(row,profile,rules){
 const rule=rules[ruleKey(row)]||{passes:false,text:'Confirm this course with the UGC.',extra:'',note:''}
 const unmet=[],pending=[],other=[]
 if(!rule.group)unmet.push('A/L stream')
 else if(!rule.passes)unmet.push('A/L subject or grade requirement')
 for(const item of rule.extra.split(' ').filter(Boolean)){
  const alts=item.split('/'),message='O/L '+alts.map(a=>OL[a.slice(0,2)]+' '+a[2]).join(' or ')
  other.push(message)
  if(alts.some(a=>grade(profile.ol?.[a.slice(0,2)])>=grade(a[2])))continue
  if(alts.some(a=>!profile.ol?.[a.slice(0,2)]))pending.push(message)
  else unmet.push(message)
 }
 if(row.tag.includes('A')){pending.push('Aptitude or practical test');other.push('Pass the aptitude or practical test')}
 if(row.code.startsWith('037'))pending.push('Nursing entry conditions')
 return {unmet,pending,other,rule,eligible:!unmet.length}
}
function compareScore(val,score){
 return val==null||val==='NQC'||score==null?null:Math.round(score*10000)-Math.round(+val*10000)
}

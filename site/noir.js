// Oslo Noir (oslonoir.no): midnight heists, getaway driving and 1-5 star police pursuits across real Oslo.
// Shares the WebGL 2 engine and map tiles with Oslo Simulator, while keeping all progress local to this browser.
if(typeof Homes==='undefined')self.Homes={real:true,on:false,still:false,setBase(b){this._b=(b||[]).filter(h=>!h.claim||h.real)},all(){return this._b||[]},setReal(){},pins:()=>[],start(){},draw(){},tick(){}};

function Noir(O){
const{st,city,pl,bus,world,hooks,say,cam,inp,Gfx}=O,$=i=>document.getElementById(i);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const PHONE=matchMedia('(pointer:coarse)').matches,tr=s=>self.OSLO_LANG?.t(s)||s;
const fmt=(t,d=0)=>{if(!(t>0))return'0:00';t=d?Math.floor(t*10+1e-6)/10:Math.round(t);const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(d)};
const km=d=>d<1000?Math.round(d/10)*10+' m':(d/1000).toFixed(1)+' km';
const kr=n=>Math.round(n).toLocaleString('nb-NO')+' kr';

// ---------- local dossier save (never sent to a server)
const SAVE_KEY='oslonoir-save-1';
const STARTER_CAR={id:'std_14_18',n:'Night Coupé',ty:0,c:[.14,.18,.26],police:false,kind:'std'};
const DISTRICTS=[
  {id:'gronland',n:'Grønland & Sentrum Øst',short:'Grønland',x:835,y:190,r:1150,front:'kiosk',east:true},
  {id:'lokka',n:'Grünerløkka & Torshov',short:'Grünerløkka',x:445,y:1475,r:1250,front:'burek',east:true},
  {id:'vestkant',n:'Tjuvholmen & Frogner',short:'Vestkanten',x:-1615,y:-365,r:1450,front:'seafood',east:false},
  {id:'ensjo',n:'Ensjø, Tøyen & Jordal',short:'Ensjø & Jordal',x:1895,y:555,r:1350,front:'wash',east:true},
  {id:'havna',n:'Bjørvika & Havna',short:'Havna',x:180,y:-520,r:1200,front:'',east:false}];
const DEF_DIST={gronland:0,lokka:0,vestkant:0,ensjo:0,havna:0};
const DEF_CHOICES={press_leak:'',street_code:'',law_angle:'',whip_leak:'',vice_1986:'',brage_psy:''};
const DEF_RPG={stealth:15,drive:15,signal:15,street:15,honor:50,hits:0,arch:'',paladin:false};
const DEF_TALK_TOPICS=['fjordvask','code501','nmt86','toiletbrush','lovebakken','brage','svarthumor','kulturprofilen','bhatti'];
const OSLO_ZONES=[
  {id:'east',n:'East · Grønland, Vaterland & Bøler',x:720,y:210},
  {id:'north',n:'North · Løkka, St. Hanshaugen & Blindern',x:490,y:1520},
  {id:'center',n:'Sentrum · Løvebakken, Akersgata & Plaza',x:-245,y:420},
  {id:'west',n:'West & Fjord · Tjuvholmen, Aker Brygge & Bygdøy',x:-1520,y:-260}];
function resolveOsloZone(x,y){
  if(y>1050)return'north';
  if(x>420)return'east';
  if(x<-920||y<-260)return'west';
  return'center';
}
function matchPersona({gender='m',age='30_45',zone='east'}={}){
  const g=gender==='f'||gender==='x'?gender:'m',a=age==='u30'||age==='45p'?age:'30_45',z=OSLO_ZONES.some(o=>o.id===zone)?zone:'east';
  if(a==='u30')return g==='f'?(z==='west'?'baby':'ronja'):g==='m'?(z==='north'||z==='west'?'ari':'omar'):(z==='north'?'ari':z==='east'?'omar':z==='west'?'baby':'ronja');
  if(a==='30_45')return g==='f'?(z==='north'||z==='west'?'monica':'kari'):g==='m'?(z==='east'?'yousef':z==='north'?'drevdal':'dehli'):(z==='east'?'yousef':z==='center'?'kari':z==='west'?'monica':'drevdal');
  return g==='f'?(z==='east'?'kari':z==='west'?'astrid':'vibeke'):g==='m'?(z==='north'?'sturla':z==='west'?'preben':'ostli'):(z==='north'?'sturla':z==='west'?'preben':z==='east'?'ostli':'vibeke');
}
const PERSONAS=[
  {id:'shadow',n:'The Shadow · Freelancer',short:'The Shadow',sub:'Free mercenary across all Oslo factions · Can earn 501 Paladin rank',coat:[.16,.19,.26],car:STARTER_CAR,corner:'gronland'},
  {id:'ronja',n:'Hannah Bull Thorvik · Bygda Zoe Barnes',short:'Hannah Bull Thorvik',sub:'Bygda prodigy found by Sturla · Signal 60, MDMA choices, Anne Holt revolver fame, Sturla Op-Ed & Gaute DJ gig',coat:[.12,.08,.15],car:{id:'ronjagt_6_7_10',n:'Salander Night Coupé',ty:0,c:[.06,.07,.10],police:false,dark:true,grip:1.25,turbo:true,kind:'ronjagt'},corner:'lovebakken'},
  {id:'baby',n:'Francesca «Baby» Husmann · West-End Dirty Dancing',short:'«Baby» Husmann',sub:'Frogner surgeon’s daughter crossing Akerselva · Driving 65, 0 kr Fjord Slips, +50% "The Lift" jumps & G-key "Nobody puts Baby in a corner"',coat:[.94,.64,.74],car:{id:'babygt_96_70_78',n:'’63 Kellerman Pastel Coupé',ty:0,c:[.96,.70,.78],police:false,grip:1.25,turbo:true,kind:'babygt'},corner:'baby'},
  {id:'omar',n:'KingSkurkOne · 501 Street Code',short:'KingSkurkOne',sub:'Stealth 60 & free Night Guild entry · Press G to whistle & panic couriers',coat:[.06,.22,.14],car:{id:'omargt_6_16_12',n:'501 G Wolf Coupé',ty:0,c:[.06,.16,.12],police:false,dark:true,grip:1.25,turbo:true,kind:'omargt'},corner:'omar'},
  {id:'ari',n:'Ari Bajgora · Løkka Night Flow',short:'Ari Bajgora',sub:'Driving 65 & FM 6 Løkka radio · +20% Night Shift & Løkka front pay',coat:[.32,.14,.46],car:{id:'arigt_30_11_44',n:'Løkka 30. Aug Coupé',ty:0,c:[.30,.11,.44],police:false,grip:1.25,turbo:true,kind:'arigt'},corner:'ari'},
  {id:'kari',n:'Kari Spaner · Project Cross',short:'Kari Spaner',sub:'Unmarked police car & radar reveal · Detective badge bypasses street guards',coat:[.14,.24,.40],car:{id:'under_9_12_18',n:'Spaner Unmarked',ty:0,c:[.09,.12,.18],police:true,under:true,grip:1.25,turbo:false,kind:'under'},corner:'gronland'},
  {id:'monica',n:'Monica Goksøyr · Jurist & Brage Author',short:'Monica Goksøyr',sub:'Jurist immunity (0 kr seized on arrest) · +15% Brage, Press & Løvebakken pay',coat:[.20,.14,.22],car:{id:'monicagt_16_11_18',n:'Brage Noir Coupé',ty:0,c:[.16,.11,.18],police:false,dark:true,grip:1.25,turbo:true,kind:'monicagt'},corner:'litteratur'},
  {id:'yousef',n:'Yousef Hadaoui · Svart Humor Hidden Mic',short:'Yousef Hadaoui',sub:'Locked to short-range VW e-Up! · Scores hash/nattings on credit (0 kr) for repeatable Sturla Gold Op-Eds → Minister, NFF TV or Nammo MC',coat:[.36,.24,.10],car:{id:'yousefgt_78_90_95',n:'VW e-Up!',ty:0,c:[.78,.90,.95],police:false,grip:1.15,turbo:false,kind:'yousefgt'},corner:'yousef'},
  {id:'dehli',n:'Lars Dehli · Uncut & Metacognition',short:'Lars Dehli',sub:'Permanent Metacognitive Calm (−25% tailing spook & +20% dark-lights star cooldown)',coat:[.10,.12,.16],car:{id:'dehligt_11_13_17',n:'Zugly Uncut Wagon',ty:0,c:[.11,.13,.17],police:false,dark:true,grip:1.25,turbo:true,kind:'dehligt'},corner:'plaza'},
  {id:'drevdal',n:'Gaute Drevdal · Club VIP & «Kulturprofilen»',short:'Gaute Drevdal',sub:'VIP Backroom List (−25% club/west heat & −25% Lawyer retainer) · Press G for VIP backdoor (−1★)',coat:[.18,.08,.24],car:{id:'drevdalgt_15_8_20',n:'Youngstorget VIP Coupé',ty:0,c:[.15,.08,.20],police:false,dark:true,grip:1.25,turbo:true,kind:'drevdalgt'},corner:'drevdal'},
  {id:'ostli',n:'Kjetil Østli · Crime Desk',short:'Kjetil Østli',sub:'Undercover radar reveal · +15% Oslo Heist & Project Cross payouts',coat:[.20,.24,.30],car:{id:'ostligt_14_18_24',n:'Tveita Svart RS',ty:0,c:[.14,.18,.24],police:false,grip:1.25,turbo:true,kind:'ostligt'},corner:'akersgata'},
  {id:'sturla',n:'Sturla Haugsgjerd · The Gold Pen',short:'Sturla Haugsgjerd',sub:'Streetwise 65 & +25% Night Guild fence · Press G for 100% real Fjordvask cash tip',coat:[.52,.30,.12],car:{id:'sturlagt_44_26_12',n:'Blindern Field Wagon',ty:1,c:[.44,.26,.12],police:false,grip:1.25,turbo:true,kind:'sturlagt'},corner:'sturla'},
  {id:'preben',n:'Preben «Pastell» · 1986 Yacht Broker',short:'Preben «Pastell»',sub:'1986 Vice summer sky & 0 kr Fjord Boat Slips · +20% boat heist & Vice payouts',coat:[.94,.38,.68],car:{id:'vicegt_95_96_98',n:'’86 Blanco GT',ty:0,c:[.95,.96,.98],police:false,grip:1.25,turbo:true,kind:'vicegt'},corner:'vice'},
  {id:'vibeke',n:'Vibeke Vika · Chief Editor',short:'Vibeke Vika',sub:'Undercover radar & −25% Front/Lawyer prices · Sealed Bhatti PST wiretap crisis (Cover-Up or Page-One Confession)',coat:[.34,.10,.14],car:{id:'vibekegt_28_8_12',n:'Akersgata Press GT',ty:0,c:[.28,.08,.12],police:false,grip:1.25,turbo:true,kind:'vibekegt'},corner:'akersgata'},
  {id:'astrid',n:'Astrid Reder · Bygdøy Shipping',short:'Astrid Reder',sub:'0 kr Fjord Boat Slips & −25% west-side heat · +15% west-side heist & Tjuvholmen yield',coat:[.10,.30,.34],car:{id:'astridgt_10_28_34',n:'Rederhaugen ’86 GT',ty:0,c:[.10,.28,.34],police:false,grip:1.25,turbo:true,kind:'astridgt'},corner:'tjuvholmen'}];
const PALADIN_TROPHY={id:'paladingt_88_92_99',n:'Rakeesh Night Paladin',ty:0,c:[.88,.92,.99],police:false,grip:1.25,turbo:true,kind:'paladingt'};
const GARAGE_MAX=20;
let mem={alias:'',persona:'shadow',pActs:{gullkronikk:'',gullPrinted:'',gullCareer:'',bookAdv:false,ronjaDj:'',ronjaDjPay:false,hannahMdma:{drevdal:'',sturla:'',forfatter:''},hannahMdmaPaid:{drevdal:false,sturla:false,forfatter:false},hannahFame:false,hannahFamePaid:false,babyArc:'',babyPaid:false,vibekeAffair:'',vibekePaid:false,krita:[],nattings:0,yousefOpEds:0,yousefVoucher:0,yousefBags:1,yousefGigs:{minister:0,nff:0,nammo:0},yousefLastGig:'',sturlaVisits:0,sturlaDoor:'',sturlaDoorPaid:{lie:false,borgli:false},sturlaDoorRun:{lie:false,borgli:false}},cash:25000,heists:{},shiftBest:0,survBest:0,vigBest:0,spanerBest:0,spawn:'gronland',spikes:2,smoke:2,lawyer:0,fronts:[],jammer:false,armor:false,vice:false,fm:1,skrIdx:0,skrT:0,ks1Idx:0,ariIdx:0,cases:[],jumps:[],ride:'',lastStory:null,distHeat:{...DEF_DIST},choices:{...DEF_CHOICES},rpg:{...DEF_RPG},talk:{topics:DEF_TALK_TOPICS.slice(),asked:{},drops:[],guild:false,tools:[],prep:'',metacog:false,calm:true,fenced:0,charity:0},garage:[STARTER_CAR]};
const numOr=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:typeof v==='string'&&v.trim()&&Number.isFinite(+v)?+v:d;
const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'{}');if(isObj(s)){
  const fm=s.fm===false?0:clamp(Math.round(numOr(s.fm,1)),0,7);
  const dh={...DEF_DIST};if(isObj(s.distHeat))for(const d of DISTRICTS)dh[d.id]=clamp(numOr(s.distHeat[d.id],0),0,100);
  const ch={...DEF_CHOICES};if(isObj(s.choices))for(const k of Object.keys(DEF_CHOICES))if(typeof s.choices[k]==='string')ch[k]=s.choices[k];
  const rp={...DEF_RPG};if(isObj(s.rpg)){
    for(const k of['stealth','drive','signal','street','honor'])rp[k]=clamp(numOr(s.rpg[k],DEF_RPG[k]),0,100);
    rp.hits=Math.max(0,numOr(s.rpg.hits,0)|0);rp.arch=typeof s.rpg.arch==='string'?s.rpg.arch:'';rp.paladin=!!s.rpg.paladin;
  }
  const tk0=isObj(s.talk)?s.talk:{};
  const tkTopics=Array.isArray(tk0.topics)?[...new Set([...DEF_TALK_TOPICS,...tk0.topics.filter(x=>typeof x==='string')])]:DEF_TALK_TOPICS.slice();
  const tk={topics:tkTopics,asked:isObj(tk0.asked)?{...tk0.asked}:{},drops:Array.isArray(tk0.drops)?tk0.drops.filter(x=>typeof x==='string'):[],guild:!!tk0.guild,tools:Array.isArray(tk0.tools)?tk0.tools.filter(x=>typeof x==='string'):[],prep:typeof tk0.prep==='string'?tk0.prep:'',metacog:!!tk0.metacog,calm:tk0.calm!==false,fenced:Math.max(0,numOr(tk0.fenced,0)|0),charity:Math.max(0,numOr(tk0.charity,0)|0)};
  const pa0=isObj(s.pActs)?s.pActs:{},yg0=isObj(pa0.yousefGigs)?pa0.yousefGigs:{},hm0=isObj(pa0.hannahMdma)?pa0.hannahMdma:{},hp0=isObj(pa0.hannahMdmaPaid)?pa0.hannahMdmaPaid:{},sdp0=isObj(pa0.sturlaDoorPaid)?pa0.sturlaDoorPaid:{},sdr0=isObj(pa0.sturlaDoorRun)?pa0.sturlaDoorRun:{};
  const pa={gullkronikk:typeof pa0.gullkronikk==='string'?pa0.gullkronikk:'',gullPrinted:typeof pa0.gullPrinted==='string'?pa0.gullPrinted:'',gullCareer:typeof pa0.gullCareer==='string'?pa0.gullCareer:'',bookAdv:!!pa0.bookAdv,ronjaDj:typeof pa0.ronjaDj==='string'?pa0.ronjaDj:'',ronjaDjPay:!!pa0.ronjaDjPay,hannahMdma:{drevdal:hm0.drevdal==='take'||hm0.drevdal==='refuse'?hm0.drevdal:'',sturla:hm0.sturla==='take'||hm0.sturla==='refuse'?hm0.sturla:'',forfatter:hm0.forfatter==='take'||hm0.forfatter==='refuse'?hm0.forfatter:''},hannahMdmaPaid:{drevdal:!!hp0.drevdal,sturla:!!hp0.sturla,forfatter:!!hp0.forfatter},hannahFame:!!pa0.hannahFame,hannahFamePaid:!!pa0.hannahFamePaid,babyArc:pa0.babyArc==='corner'||pa0.babyArc==='doctor'?pa0.babyArc:'',babyPaid:!!pa0.babyPaid,vibekeAffair:typeof pa0.vibekeAffair==='string'?pa0.vibekeAffair:'',vibekePaid:!!pa0.vibekePaid,krita:Array.isArray(pa0.krita)?[...new Set(pa0.krita.filter(x=>typeof x==='string'))].slice(0,30):[],nattings:clamp(numOr(pa0.nattings,0)|0,0,30),yousefOpEds:Math.max(0,numOr(pa0.yousefOpEds,0)|0),yousefVoucher:clamp(numOr(pa0.yousefVoucher,0)|0,0,99),yousefBags:clamp(numOr(pa0.yousefBags,1)|0,1,30),yousefGigs:{minister:Math.max(0,numOr(yg0.minister,0)|0),nff:Math.max(0,numOr(yg0.nff,0)|0),nammo:Math.max(0,numOr(yg0.nammo,0)|0)},yousefLastGig:typeof pa0.yousefLastGig==='string'?pa0.yousefLastGig:'',sturlaVisits:clamp(numOr(pa0.sturlaVisits,0)|0,0,999),sturlaDoor:pa0.sturlaDoor==='lie'||pa0.sturlaDoor==='borgli'?pa0.sturlaDoor:'',sturlaDoorPaid:{lie:!!sdp0.lie,borgli:!!sdp0.borgli},sturlaDoorRun:{lie:!!sdr0.lie,borgli:!!sdr0.borgli}};
  const gar=Array.isArray(s.garage)?s.garage.filter(g=>isObj(g)&&typeof g.id==='string'&&typeof g.n==='string'&&Number.isInteger(g.ty)&&g.ty>=0&&g.ty<CAR.length&&Array.isArray(g.c)&&g.c.length>=3&&g.c.slice(0,3).every(v=>typeof v==='number'&&Number.isFinite(v))).map(g=>g.kind==='yousefgt'?{...g,n:'VW e-Up!',turbo:false}:g).slice(0,GARAGE_MAX):[];
  const hs={};if(isObj(s.heists))for(const[hk,hv]of Object.entries(s.heists))if(isObj(hv)&&Number.isFinite(+hv.t))hs[hk]={...hv,t:+hv.t};
  mem={...mem,...s,alias:typeof s.alias==='string'?s.alias.slice(0,20):'',
    persona:typeof s.persona==='string'&&PERSONAS.some(p=>p.id===s.persona)?s.persona:'shadow',
    pActs:pa,
    spawn:typeof s.spawn==='string'?s.spawn:'gronland',
    cash:Math.max(0,Math.round(numOr(s.cash,25000))),
    spikes:clamp(Math.round(numOr(s.spikes,2)),0,99),smoke:clamp(Math.round(numOr(s.smoke,2)),0,99),lawyer:clamp(numOr(s.lawyer,0)|0,0,3),
    fronts:Array.isArray(s.fronts)?[...new Set(s.fronts.filter(k=>typeof k==='string'))]:[],
    jammer:!!s.jammer,armor:!!s.armor,vice:!!s.vice,fm,skrIdx:Math.max(0,numOr(s.skrIdx,0)|0),skrT:Math.max(0,numOr(s.skrT,0)),ks1Idx:Math.max(0,numOr(s.ks1Idx,0)|0),ariIdx:Math.max(0,numOr(s.ariIdx,0)|0),shiftBest:Math.max(0,numOr(s.shiftBest,0)|0),survBest:Math.max(0,numOr(s.survBest,0)|0),vigBest:Math.max(0,numOr(s.vigBest,0)|0),spanerBest:Math.max(0,numOr(s.spanerBest,0)|0),
    lastStory:isObj(s.lastStory)?s.lastStory:null,
    distHeat:dh,choices:ch,rpg:rp,talk:tk,
    cases:Array.isArray(s.cases)?[...new Set(s.cases.filter(i=>Number.isInteger(i)&&i>=0&&i<25))]:[],
    jumps:Array.isArray(s.jumps)?[...new Set(s.jumps.filter(i=>Number.isInteger(i)&&i>=0&&i<12))]:[],
    ride:typeof s.ride==='string'?s.ride:'',garage:gar.length?gar:[STARTER_CAR],heists:hs};
}}catch(e){}
const keep=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(mem))}catch(e){}};
const isMetacog=()=>!!(mem.persona==='dehli'||(mem.talk?.metacog&&mem.talk?.calm!==false)||mem.talk?.prep==='metacog'||mem.choices?.brage_psy==='dehli');
const curPersona=()=>PERSONAS.find(p=>p.id===mem.persona)||PERSONAS[0];
function applyPersonaCoat(){pl.coat=mem.persona&&mem.persona!=='shadow'?curPersona().coat.slice():[.16,.19,.26]}

// ---------- custom vehicle physics profiles, paints & Safehouse Garage
const EUP_Q={...CAR[0],l:3.6,w:.86,v:36,a:7.4,m:1160,n:'VW e-Up!'};
const SPORTS_Q={...CAR[0],v:58,a:9.4,m:1580,n:'Sports car'};
const PROTO_Q={...CAR[0],v:64,a:10.6,m:1520,n:'Prototype GT'};
const UNDER_Q={...CAR[0],v:60,a:9.8,m:1720,n:'Undercover Sedan'};
const VAN_Q={...CAR[2],v:42,a:5.5,m:4500,n:'Armoured van'};
const LORRY_Q={...CAR[7],v:38,a:4.8,m:14000,n:'Gold lorry'};
const DELTA_Q={...CAR[1],v:55,a:8.6,m:2800,n:'Delta SUV'};
const UNDER_COLS=[[.09,.11,.15],[.15,.16,.20],[.07,.11,.20],[.18,.08,.11]];
const PAINTS=[
  {id:'matte',n:'Matte Black',c:[.07,.08,.10]},
  {id:'midblue',n:'Midnight Blue',c:[.07,.16,.36]},
  {id:'gold',n:'Oslo Gold',c:[.88,.60,.10]},
  {id:'crimson',n:'Crimson Neon',c:[.88,.08,.16]},
  {id:'emerald',n:'Fjord Emerald',c:[.08,.56,.35]},
  {id:'arctic',n:'Arctic Silver',c:[.74,.78,.84]}];

const isEupCar=c=>!!(c&&(c.q===EUP_Q||c.gName==='VW e-Up!'||c.gName==='Bøler Svart Humor GT'||String(c.garageId||'').startsWith('yousefgt')));
function carSpec(c){
  const kind=(c.gName==='501 G Wolf Coupé'||c.gName==='Omar Wolf Coupé')?'omargt':c.gName==='Rakeesh Night Paladin'?'paladingt':c.gName==='’86 Blanco GT'?'vicegt':c.gName==='Salander Night Coupé'?'ronjagt':c.gName==='’63 Kellerman Pastel Coupé'?'babygt':c.gName==='Brage Noir Coupé'?'monicagt':isEupCar(c)?'yousefgt':c.gName==='Youngstorget VIP Coupé'?'drevdalgt':c.gName==='Akersgata Press GT'?'vibekegt':c.gName==='Rederhaugen ’86 GT'?'astridgt':c.gName==='Zugly Uncut Wagon'?'dehligt':c.gName==='Løkka 30. Aug Coupé'?'arigt':c.gName==='Tveita Svart RS'?'ostligt':c.gName==='Paragraf Executive GT'?'pedergt':c.gName==='Jordal Cutty Classic'?'jordalgt':c.gName==='Blindern Field Wagon'?'sturlagt':c.gName==='Ring Gold GT'?'ringgt':c.gName==='Midnight GT'?'midgt':(c.gName==='31. August Coupé'||c.gName==='Cannes Gold Coupé')?'std':c.q===PROTO_Q?'proto':c.under||c.q===UNDER_Q?'under':c.q===SPORTS_Q?'sports':c.q===VAN_Q?'van':c.q===LORRY_Q?'lorry':c.q===DELTA_Q||c.label==='Delta SUV'?'delta':c.police?'police':'std';
  const n=kind==='yousefgt'?'VW e-Up!':(c.gName||(kind==='proto'?'Prototype GT':kind==='under'?'Undercover Sedan':kind==='sports'?'Sports Coupé':kind==='van'?'Armoured Van':kind==='lorry'?'Gold Lorry':kind==='delta'?'Delta SUV':kind==='police'?'Patrol Car':CAR[c.ty]?.n||'Sedan'));
  const rgb=(c.c||[.14,.18,.26]).slice(0,3);
  return{id:kind+'_'+Math.round(rgb[0]*99)+'_'+Math.round(rgb[1]*99)+'_'+Math.round(rgb[2]*99),n,ty:c.ty||0,c:rgb,police:!!c.police,under:!!c.under,dark:!!c.dark,grip:c.grip||0,turbo:kind==='yousefgt'?false:!!c.turbo,kind};
}
function spawnFromSpec(g){
  const isYf=g.kind==='yousefgt',isLieC=g.n==='31. August Coupé',isBgC=g.n==='Cannes Gold Coupé';
  const q=isYf?EUP_Q:g.kind==='proto'||g.kind==='midgt'||g.kind==='ringgt'||g.kind==='omargt'||g.kind==='paladingt'||g.kind==='vicegt'||g.kind==='ronjagt'||g.kind==='babygt'||g.kind==='monicagt'||g.kind==='drevdalgt'||g.kind==='vibekegt'||g.kind==='astridgt'||g.kind==='dehligt'||g.kind==='arigt'||g.kind==='ostligt'||g.kind==='pedergt'?PROTO_Q:g.kind==='under'?UNDER_Q:g.kind==='sports'||g.kind==='sturlagt'||g.kind==='jordalgt'||isLieC||isBgC?SPORTS_Q:g.kind==='van'?VAN_Q:g.kind==='lorry'?LORRY_Q:g.kind==='delta'?DELTA_Q:undefined;
  const label=isYf?'VW e-Up!':isLieC?'doctor coupé':isBgC?'director coupé':g.kind==='proto'||g.kind==='midgt'||g.kind==='ringgt'||g.kind==='omargt'||g.kind==='paladingt'||g.kind==='vicegt'||g.kind==='ronjagt'||g.kind==='babygt'||g.kind==='monicagt'||g.kind==='drevdalgt'||g.kind==='vibekegt'||g.kind==='astridgt'||g.kind==='dehligt'||g.kind==='arigt'||g.kind==='ostligt'||g.kind==='pedergt'?'prototype GT':g.kind==='sturlagt'?'heavy SUV':g.kind==='under'?'undercover sedan':g.kind==='sports'||g.kind==='jordalgt'?'luxury sports car':g.kind==='van'?'armoured van':g.kind==='lorry'?'gold lorry':g.kind==='delta'?'Delta SUV':g.kind==='police'?'police car':'night sedan';
  return{ty:g.ty||0,c:g.c.slice(),br:0,police:!!g.police,...(g.under&&{under:true}),...(g.dark&&{dark:true}),...(g.grip&&{grip:g.grip}),...(!isYf&&g.turbo&&{turbo:true}),...(q&&{q}),...(isYf&&{eupBat:100}),label,noirBody:100,garageId:g.id,gName:isYf?'VW e-Up!':g.n};
}
function spawnYousefEup(keepBat=true){
  const p=PERSONAS.find(x=>x.id==='yousef'),g=(mem.garage||[]).find(x=>x.kind==='yousefgt')||p.car;
  const c=spawnFromSpec({...g,n:'VW e-Up!',turbo:false});
  G.eupBat=keepBat&&Number.isFinite(G.eupBat)?clamp(G.eupBat,0,100):100;
  c.eupBat=G.eupBat;
  return c;
}
function trimGarage(L){
  while(L.length>GARAGE_MAX){
    let ev=-1;for(let i=L.length-1;i>0;i--)if(!L[i].kind||L[i].kind==='std'){ev=i;break}
    if(ev<0)for(let i=L.length-1;i>0;i--)if(!/gt$/.test(L[i].kind||'')){ev=i;break}
    L.splice(ev>=0?ev:L.length-1,1);
  }
  return L;
}
function stashSpec(sp){
  const L=(mem.garage||[]).filter(x=>x.id!==sp.id&&(sp.kind==='std'||x.kind!==sp.kind));
  L.unshift(sp);
  mem.garage=trimGarage(L);
  if(mem.ride&&!mem.garage.some(x=>x.id===mem.ride))mem.ride=sp.id;
  keep();
}
function syncGarageCar(c){
  if(!c||light(c))return null;
  const prev=c.garageId,sp=carSpec(c),L=(mem.garage||[]).slice();
  const idx=L.findIndex(x=>x.id===prev||x.id===sp.id);
  if(idx>=0)L[idx]=sp;
  else{const F=trimGarage([sp,...L.filter(x=>sp.kind==='std'||x.kind!==sp.kind)]);L.length=0;L.push(...F)}
  mem.garage=trimGarage(L);
  if(!mem.ride||mem.ride===prev||!mem.garage.some(x=>x.id===mem.ride))mem.ride=sp.id;
  c.garageId=sp.id;c.gName=sp.n;
  keep();
  return sp;
}
function stashCar(c){
  if(!c||light(c))return false;
  const sp=carSpec(c),had=(mem.garage||[]).some(x=>x.id===sp.id&&!!x.turbo===!!sp.turbo&&!x.grip===!sp.grip);
  syncGarageCar(c);
  return !had;
}
const pickedGarageCar=()=>(mem.garage||[]).find(x=>x.id===mem.ride)||null;

// ---------- verified Oslo locations, 4 Money-Laundering Fronts, 5 Turf Districts, Nightlife Hotspots, 25 Noir Briefcases & 12 Stunt Ramps
const SPAWN_RAW={gronland:[835,190,'Grønland'],jernbane:[168,109,'Jernbanetorget'],tjuvholmen:[-1590,-345,'Tjuvholmen'],majorstuen:[-1944,2235,'Majorstuen']};
const STATIONS_RAW=[{n:'Grønland',x:904,y:156},{n:'Sentrum',x:-315,y:360},{n:'Majorstuen',x:-1830,y:1790},{n:'Manglerud',x:2780,y:-1420}];
const SHOPS_RAW=[
  {id:'sagene',n:'Sagene Garage',x:-180,y:2860,cost:8000},
  {id:'ensjo',n:'Ensjø Body Shop',x:1980,y:620,cost:8000},
  {id:'filipstad',n:'Filipstad Dockyard',x:-1760,y:95,cost:8000},
  {id:'loenga',n:'Loenga Autolakk',x:740,y:-590,cost:8000}];
const FRONTS_RAW=[
  {id:'burek',n:'Burek & Studio · Løkka',x:445,y:1475,cost:95000,inc:8000,shop:'sagene',perk:'Sagene Garage',dist:'lokka'},
  {id:'wash',n:'Ensjø Car Wash & Tyres',x:1895,y:555,cost:125000,inc:11000,shop:'ensjo',perk:'Ensjø Body Shop',dist:'ensjo'},
  {id:'kiosk',n:'Grønland Night Kiosk',x:772,y:232,cost:140000,inc:12500,shop:'loenga',perk:'Loenga Autolakk',dist:'gronland'},
  {id:'seafood',n:'Tjuvholmen Seafood & Holding',x:-1615,y:-365,cost:220000,inc:18500,shop:'filipstad',perk:'Filipstad Dockyard',dist:'vestkant'}];
const NOIR_CHOICES={
  press_leak:{
    title:'Press Dilemma · Who gets the Fjordvask dossier?',
    desc:'Hand tonight’s shipping and front-company ledgers to crime desk veteran Kjetil Østli or west-side insider Aslak Nore.',
    opts:[
      {id:'ostli',n:'Kjetil Østli · Aftenposten',sub:'+15% Project Cross shift pay & −30% east-side police pressure buildup'},
      {id:'nore',n:'Aslak Nore · VG & Rederhaugen',sub:'+20% payout on west-side & harbour heists + VG insider front-page quote'}]},
  street_code:{
    title:'Street Dilemma · 501 Code or Kjell T. Ring’s Couriers?',
    desc:'Stand with KingSkurkOne and Jørgen «Jordal» to keep young runners off the corners, or run fast cash on Ring’s timetable.',
    opts:[
      {id:'code501',n:'501 Street Code · Jordal & Vaterland',sub:'+20% front-defence bounty & half as many rival extortion raids'},
      {id:'ring',n:'Kjell T. Ring’s Night Timetable',sub:'+15% getaway driver payout on Night Shift out of Oslo S'}]},
  law_angle:{
    title:'Legal Dilemma · Holding Shield or Basement Leak?',
    desc:'Route your Oslo cash through Peder Paragraf’s holding companies, or trade quiet street tips with Kari Spaner.',
    opts:[
      {id:'peder',n:'Peder Paragraf · Holding Shield',sub:'−25% price on all Oslo Fronts & Lawyer Retainers (33 750 kr)'},
      {id:'kari',n:'Kari Spaner · Basement Backchannel',sub:'Reveals undercover police on map & +18% faster stealth cooldown'}]},
  whip_leak:{
    title:'Løvebakken Dilemma · Publish the Tapes or Leverage the Whip?',
    desc:'Detonate Hannah Bull Thorvik’s encrypted recordings across Stortinget, or hold Frank Løvebakken’s signet-ring audio as quiet leverage.',
    opts:[
      {id:'ronja',n:'Hannah Bull Thorvik · Root Dead-Man Dump',sub:'−25% west-side & harbour district heat buildup + 20% slower IMSI lock'},
      {id:'frank',n:'Frank Løvebakken · Backroom Whip Pact',sub:'+15% Front passive laundering income & +15% Line 0 chapter payouts'}]},
  vice_1986:{
    title:'Aker Brygge ’86 · Hand Over the Eurodollar Logs or Take the Marina Cut?',
    desc:'Turn Preben «Pastell» Palme’s 1986 NMT-450 yacht-credit ledgers over to Kari Spaner & Kjetil Østli, or take a silent marina share.',
    opts:[
      {id:'spaner86',n:'Kari Spaner & Østli · 1986 Harbour File',sub:'−25% harbour & west-side heat + free Fjord Boat Slip heat clearance'},
      {id:'pastell86',n:'Preben «Pastell» · Aker Brygge ’86 Cut',sub:'+20% payout on all boat & Oslo Vice jobs + 15% extra Tjuvholmen front yield'}]},
  brage_psy:{
    title:'Brage Mystery · Who is the Celebrity Psychologist?',
    desc:'Monica Goksøyr never reveals her model. Back the podcast theory on Lars Dehli or the darkroom theory on ex-Dagbladet photographer Richard Eriksen.',
    opts:[
      {id:'dehli',n:'Lars Dehli · Wolfgang Uncut & Glass Lift',sub:'Activates Metacognitive Calm (−25% tailing spook & +20% dark-lights star cooldown)'},
      {id:'eriksen',n:'Richard Eriksen · 35mm Darkroom & Ullevål',sub:'+25% faster IMSI/evidence lock in Undercover Shift & +15% Press/Brage chapter payouts'}]}
};
function selectPersona(id,move=false){
  const p=PERSONAS.find(x=>x.id===id);if(!p)return false;
  mem.persona=p.id;
  applyPersonaCoat();
  if(p.id!=='shadow'){
    if(p.id==='yousef'){
      const ex=(mem.garage||[]).find(g=>g.kind==='yousefgt');
      if(ex){ex.n='VW e-Up!';ex.turbo=false}
    }
    if(!(mem.garage||[]).some(g=>g.kind===p.car.kind))stashSpec(p.car);
    const gCar=(mem.garage||[]).find(g=>g.kind===p.car.kind)||p.car;
    mem.ride=gCar.id;
    if(p.id==='omar'&&mem.talk)mem.talk.guild=true;
    if(p.id==='dehli'&&mem.talk){mem.talk.metacog=true;mem.talk.calm=true}
    if(p.id==='preben'&&!mem.vice){mem.vice=true;G.viceTemp=false;applyViceTheme(st.playing)}
    if(p.id==='ari'&&(mem.fm|0)>0&&(mem.fm|0)!==6)tuneAri('',false);
    if(p.id==='yousef')G.eupBat=100;
    if(st.playing&&S.mode==='free'){
      if(p.id==='yousef'){
        if(He.on)He.stop();if(Fn.on())Fn.stop();
        if(pl.ride||pl.wait){pl.ride=pl.wait=null;panel(null)}
        document.body.classList.remove('ride','ptp');st.ff=false;pl.swim=false;pl.tun=false;pl.sub='';pl.air=false;
        const q=snapRoad(pl.x,pl.y,160);
        if(move&&G.stars===0&&CORNERS?.[p.corner]){
          pl.car=spawnYousefEup(false);
          nightTaxiTo(CORNERS[p.corner].x,CORNERS[p.corner].y,p.short);
        }else{
          if(!pl.car||light(pl.car)){pl.x=q.x;pl.y=q.y;pl.z=0;pl.a=q.a;pl.vx=pl.vy=pl.om=0}
          pl.car=spawnYousefEup(false);pl.jump=true;O.noirTeleport=true;G.body=100;city.siren=false;
        }
      }else if(!He.on&&!Fn.on()){
        if(move&&G.stars===0&&CORNERS?.[p.corner]){
          pl.car=spawnFromSpec(gCar);
          nightTaxiTo(CORNERS[p.corner].x,CORNERS[p.corner].y,p.short);
        }else if(pl.car&&!light(pl.car)){
          pl.car=spawnFromSpec(gCar);G.body=100;city.siren=!!(isPoliceRide(pl.car)&&!pl.car.dark);
        }
      }
    }
  }
  keep();
  if(typeof Sound!=='undefined')(p.id==='omar'?Sound.omar:Sound.safe)?.(.85);
  if(st.playing)say(`${tr('Playing as')}: ${tr(p.n)}`,2600);
  return true;
}
function gainSkill(k,amt){
  if(!mem.rpg||!(amt>0))return 0;
  const old=mem.rpg[k]||15,nx=clamp(old+amt,0,100);
  mem.rpg[k]=nx;
  for(const m of[25,50,75,100])if(old<m&&nx>=m){
    keep();
    const lbl=k==='stealth'?'Stealth':k==='drive'?'Driving':k==='signal'?'Signal & Locks':'Streetwise';
    if(st.playing&&!st.hold)say(`${tr(lbl)} ${m}!`,2000);
  }
  return nx;
}
const isPaladin=()=>!!(mem.rpg?.paladin||((mem.rpg?.honor??50)>=85&&(mem.rpg?.hits||0)<=3));
function checkPaladin(){
  if(!mem.rpg||mem.rpg.paladin)return!!mem.rpg?.paladin;
  if((mem.rpg.honor??50)>=85&&(mem.rpg.hits||0)<=3){
    mem.rpg.paladin=true;
    if(!(mem.garage||[]).some(x=>x.kind==='paladingt'))stashSpec(PALADIN_TROPHY);
    keep();
    if(typeof Sound!=='undefined')Sound.noirWin?.();
    say(tr('★ 501 Paladin Honor! Unlocked Rakeesh Night Paladin in Safehouse Garage!'),3600);
    return true;
  }
  return false;
}
function addHonor(delta){
  if(!mem.rpg||!delta)return mem.rpg?.honor??50;
  mem.rpg.honor=clamp((mem.rpg.honor??50)+delta,0,100);
  checkPaladin();keep();
  return mem.rpg.honor;
}
function quashHalfHeat(){
  if(!mem.distHeat)mem.distHeat={...DEF_DIST};
  for(const d of DISTRICTS)mem.distHeat[d.id]=Math.round((mem.distHeat[d.id]||0)*.5);
  keep();
}
function makeNoirChoice(cid,optId){
  const spec=NOIR_CHOICES[cid];if(!spec||!spec.opts.some(o=>o.id===optId))return false;
  const prev=mem.choices?.[cid]||'';
  mem.choices={...DEF_CHOICES,...(mem.choices||{}),[cid]:optId};
  if(cid==='brage_psy'&&optId==='dehli'&&mem.talk){mem.talk.metacog=true;mem.talk.calm=true}
  if(prev!==optId&&['code501','ronja','ostli','kari','spaner86','dehli'].includes(optId))addHonor(6);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  return true;
}
function districtAt(x,y){
  let best=DISTRICTS[0],bd=1e9;
  for(const d of DISTRICTS){const k=hyp(x-d.x,y-d.y)/d.r;if(k<bd){bd=k;best=d}}
  return best;
}
const distHeatOf=id=>clamp(mem.distHeat?.[id]||0,0,100);
const isHotDistrict=id=>distHeatOf(id)>=60;
function addDistrictHeat(id,delta){
  if(!mem.distHeat)mem.distHeat={...DEF_DIST};
  const d=DISTRICTS.find(x=>x.id===id);if(!d)return 0;
  let k=delta;
  if(k>0&&d.east&&mem.choices?.press_leak==='ostli')k*=.7;
  if(k>0&&!d.east&&mem.choices?.whip_leak==='ronja')k*=.75;
  if(k>0&&!d.east&&mem.choices?.vice_1986==='spaner86')k*=.75;
  if(k>0&&!d.east&&(mem.persona==='astrid'||mem.persona==='baby'))k*=.75;
  if(k>0&&(id==='lokka'||id==='vestkant')&&mem.persona==='drevdal')k*=.75;
  if(k>0&&(id==='lokka'||id==='gronland'||id==='vestkant')&&mem.persona==='ronja'&&mem.pActs?.ronjaDj==='sex')k*=.75;
  if(k>0&&mem.persona==='vibeke'&&mem.pActs?.vibekeAffair==='shred')k*=.75;
  const wasHot=isHotDistrict(id);
  mem.distHeat[id]=Math.round(clamp((mem.distHeat[id]||0)+k,0,100));
  keep();
  if(!wasHot&&isHotDistrict(id)){
    setRadio(`Hot Zone declared in ${tr(d.short)} — Kari Spaner & Aslak Henlegg deployed extra undercover patrols!`,true);
    say(tr('Hot Zone')+': '+tr(d.short)+' — '+tr('undercover patrols active!'),3000);
  }
  return mem.distHeat[id];
}
function quashDistrictHeat(){
  const anyHot=DISTRICTS.some(d=>distHeatOf(d.id)>0);
  if(!anyHot||(mem.cash||0)<25000)return false;
  mem.cash-=25000;
  mem.distHeat={...DEF_DIST};keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  say(tr('Peder Paragraf quashed all district surveillance warrants!'),2800);
  return true;
}
const frontPrice=f=>Math.round(f.cost*(mem.choices?.law_angle==='peder'||mem.persona==='vibeke'?.75:1));
const lawyerPrice=()=>mem.choices?.law_angle==='peder'||mem.persona==='vibeke'||mem.persona==='drevdal'||(mem.persona==='ronja'&&mem.pActs?.gullCareer==='book')||(mem.persona==='baby'&&mem.pActs?.babyArc==='doctor')?33750:45000;
const heistPayOf=h=>Math.round(h.pay*(mem.choices?.press_leak==='nore'&&['repo','fjord','yacht','kollen'].includes(h.id)?1.2:1)*(mem.choices?.vice_1986==='pastell86'&&['fjord','yacht'].includes(h.id)?1.2:1)*(mem.persona==='ostli'?1.15:1)*(mem.persona==='preben'&&['fjord','yacht'].includes(h.id)?1.2:1)*(mem.persona==='astrid'&&['munch','repo','yacht','kollen'].includes(h.id)?1.15:1)*(mem.talk?.prep==='silent'&&(mem.talk?.guild||mem.talk?.tools?.includes('lockpick')||mem.rpg?.arch==='thief')?1.15:1));
const SLIPS=[
  {id:'lindoya',n:'Lindøya Boat Slip',x:-2150,y:-1850,cost:6000},
  {id:'gressholmen',n:'Gressholmen Seaplane Slip',x:-1560,y:-2580,cost:6000}];
const VICE_NEON=[
  [-1193,6,1.95,.16,.88],[-1220,-45,.08,1.65,1.95],[-1155,35,1.95,.16,.88],[-1260,75,.08,1.65,1.95],
  [-1012,22,.08,1.65,1.95],[-945,-18,1.95,.16,.88],[-865,4,.08,1.65,1.95],[-1640,-423,1.95,.16,.88],
  [-1590,-345,.08,1.65,1.95],[-1755,80,1.95,.16,.88],[-2783,-691,.08,1.65,1.95],[-997,-1525,1.95,.16,.88],
  [-2150,-1850,.08,1.65,1.95],[-1560,-2580,1.95,.16,.88],[193,-755,.08,1.65,1.95]];
const NIGHTLIFE_RAW=[
  [185,1230,'Blå',[.18,.72,1.28]],[518,1522,'Parkteatret',[1.14,.34,1.22]],[42,648,'Sentrum Scene',[1.24,.44,.18]],
  [561,354,'Dattera til Hagen',[.22,1.18,.62]],[-20,745,'Revolver',[1.26,.20,.24]],[-1590,-345,'Tjuvholmen',[1.18,.88,.24]]];
const CASES_RAW=[
  [136,-280,'Opera House Roof',true],[-295,-510,'Akershus Fortress'],[-675,-95,'City Hall Square'],[-1605,-348,'Tjuvholmen'],[-1218,105,'Aker Brygge'],
  [ -1145,638,'Palace Square'],[-472,196,'Stortinget'],[172,112,'Jernbanetorget'],[298,-432,'MUNCH · Bjørvika'],[360,-765,'Sørenga Quay'],
  [842,194,'Grønland'],[54,552,'Youngstorget'],[546,1468,'Olaf Ryes plass'],[-175,2852,'Sagene'],[-558,1762,'St. Hanshaugen'],
  [-1938,2228,'Majorstuen'],[-2490,1528,'Frogner Park'],[-1486,878,'Solli plass'],[-1752,98,'Filipstad'],[-2742,-682,'Bygdøynes'],
  [-4672,6055,'Holmenkollen'],[-1582,4378,'Ullevaal'],[1282,982,'Tøyen'],[1975,625,'Ensjø'],[1175,-1615,'Ekeberg']];
const RAMPS_RAW=[
  [335,-610,'Sørenga Bridge Jump'],[225,-340,'Bjørvika Waterfront'],[-655,-60,'Rådhusplassen Harbour'],[-1340,-115,'Aker Brygge Promenade'],
  [-1715,85,'Filipstad Quay'],[-810,395,'Karl Johan West'],[655,155,'Grønland Boulevard'],[490,1220,'Grünerløkka Straight'],
  [-1680,1920,'Bogstadveien Sprint'],[-2180,1180,'Frogner Overpass'],[1410,740,'Tøyen Ramp'],[-3920,4860,'Holmenkollen Descent']];
let STATIONS=null,SHOPS=null,FRONTS=null,NIGHTLIFE=null,LEGEVAKT=null,ADDR=null,CASES=null,RAMPS=null,HEIST_PTS=null,CORNERS=null;
const hasFront=id=>!!(mem.fronts&&mem.fronts.includes(id));
const frontIncOf=f=>Math.round(f.inc*(mem.choices?.whip_leak==='frank'?1.15:1)*(mem.choices?.vice_1986==='pastell86'&&f.id==='seafood'?1.15:1)*(mem.persona==='ari'&&f.id==='burek'?1.2:1)*(mem.persona==='astrid'&&f.id==='seafood'?1.15:1)*(isHotDistrict(f.dist)?.5:1));
const frontYield=()=>FRONTS_RAW.reduce((a,f)=>a+(hasFront(f.id)?frontIncOf(f):0),0);
const shopFreeByFront=shopId=>FRONTS_RAW.some(f=>f.shop===shopId&&hasFront(f.id));
function buyFront(id){
  const f=FRONTS_RAW.find(x=>x.id===id);
  const price=f?frontPrice(f):0;
  if(!f||hasFront(f.id)||(mem.cash||0)<price)return false;
  mem.cash-=price;
  mem.fronts=[...(mem.fronts||[]),f.id];
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  renderDossier();
  return true;
}

function snapRoad(x,y,r=180){
  const n=city.near(x,y,r,e=>e.k<=6&&!(e.f&68))||city.near(x,y,420,e=>e.k<=6&&!(e.f&68));
  if(!n)return{x,y,a:0,e:null};
  const d=!(n.e.f&1)&&city.at(n.e,n.s).dx>0?-1:1,q=city.lane(n.e,d,clamp(d>0?n.s:n.e.L-n.s,2,Math.max(2,n.e.L-2)),-.85);
  return{x:q.x,y:q.y,a:Math.atan2(q.dy,q.dx),e:n.e}}

function snapCurb(x,y,r=170){
  const q=snapRoad(x,y,r),ox=q.x+Math.sin(q.a)*3.0,oy=q.y-Math.cos(q.a)*3.0,m=world.mat(ox,oy);
  return{x:m!==9&&m!==200?ox:q.x,y:m!==9&&m!==200?oy:q.y,rx:q.x,ry:q.y,a:q.a};
}

function ensurePlaces(){
  if(STATIONS)return;
  STATIONS=STATIONS_RAW.map(s=>({...s,...snapRoad(s.x,s.y,160)}));
  SHOPS=SHOPS_RAW.map(s=>({...s,...snapRoad(s.x,s.y,180)}));
  FRONTS=FRONTS_RAW.map(f=>({...f,...snapCurb(f.x,f.y,170)}));
  NIGHTLIFE=NIGHTLIFE_RAW.map(([x,y,n,col],id)=>{const q=snapRoad(x,y,150),ox=q.x+Math.sin(q.a)*3.1,oy=q.y-Math.cos(q.a)*3.1;return{id,x:ox,y:oy,a:q.a,n,col}});
  LEGEVAKT=snapRoad(238,695,150);
  HEIST_PTS=Object.fromEntries(HEISTS.map(h=>[h.id,snapCurb(h.loc[0],h.loc[1],180)]));
  CORNERS={
    gronland:snapCurb(904,156,150),
    yousef:snapCurb(646,224,150),
    akersgata:snapCurb(-420,290,140),
    tinghuset:snapCurb(-230,510,140),
    lovebakken:snapCurb(-642,333,150),
    vice:snapCurb(-990,65,160),
    tjuvholmen:snapCurb(-1590,-345,160),
    guild:snapCurb(355,465,150),
    shift:snapCurb(168,109,150),
    omar:snapCurb(561,354,150),
    jorgen:snapCurb(1854,-92,160),
    ari:snapCurb(409,1547,150),
    sturla:snapCurb(-1310,3220,170),
    litteratur:snapCurb(-1152,1215,160),
    plaza:snapCurb(274,290,150),
    drevdal:snapCurb(18,735,150),
    baby:snapCurb(-1486,878,150)};
  CASES=CASES_RAW.map(([x,y,n,roof],id)=>{
    if(roof)return{id,x,y,n,roof:true,snapped:true};
    const hasT=!!world.tile(x,y),m=world.mat(x,y);
    if(hasT&&m!==9&&m!==200&&!world.roof(x,y))return{id,x,y,n,roof:false,snapped:true};
    const q=snapRoad(x,y,180),ox=q.x+Math.sin(q.a)*3.2,oy=q.y-Math.cos(q.a)*3.2,m2=world.mat(ox,oy);
    return{id,x:m2!==9&&m2!==200&&(!hasT||!world.roof(ox,oy))?ox:q.x,y:m2!==9&&m2!==200&&(!hasT||!world.roof(ox,oy))?oy:q.y,rx:x,ry:y,n,roof:false,snapped:hasT};
  });
  RAMPS=RAMPS_RAW.map(([x,y,n],id)=>{const q=snapRoad(x,y,200);return{id,x:q.x,y:q.y,a:q.a,n}});
}
function snapCaseTile(cs){
  if(cs.snapped||cs.roof||!world.tile(cs.x,cs.y))return;
  cs.snapped=true;
  const m=world.mat(cs.x,cs.y);
  if(m!==9&&m!==200&&!world.roof(cs.x,cs.y))return;
  const q=snapRoad(cs.rx??cs.x,cs.ry??cs.y,180);
  for(const s of[3.2,-3.2]){
    const ox=q.x+Math.sin(q.a)*s,oy=q.y-Math.cos(q.a)*s,m2=world.mat(ox,oy);
    if(m2!==9&&m2!==200&&!world.roof(ox,oy)){cs.x=ox;cs.y=oy;return}
  }
  cs.x=q.x;cs.y=q.y;
}
const loadAddr=()=>ADDR?Promise.resolve(ADDR):fetch(self.osloUrl?self.osloUrl('data/ambulance.json'):'data/ambulance.json').then(r=>r.json()).then(j=>{ADDR=Rounds.places(j).A;return ADDR}).catch(()=>[]);

// ---------- 10 Oslo Heists (each anchored to its real Oslo address)
const HEISTS=[
  {id:'munch',n:'Scream at Bjørvika',pay:250000,stars:3,loc:[295,-425,'MUNCH · Bjørvika'],
    sub:'Boost the getaway car outside MUNCH, shake the 3-star pursuit in the tunnels and reach the boat at Bygdøynes',
    brief:'The alarm at MUNCH just tripped. The canvas is in the boot of a tuned red sedan outside. Dive into Operatunnelen or cut through Kvadraturen, lose the patrol cars and deliver the package to the pier at Bygdøynes.'},
  {id:'repo',n:'Tjuvholmen Repo',pay:320000,stars:3,loc:[-1470,75,'Tjuvholmen'],
    sub:'Boost three luxury sports cars from Tjuvholmen, Aker Brygge and Frogner and deliver them to Sørenga dock',
    brief:'Three over-leveraged finance bros are behind on their off-books loans. Steal all three show cars — gold at Tjuvholmen, pink at Aker Brygge, lime at Solli plass — and park them at Sørenga container quay. Scratches come out of your cut.'},
  {id:'van',n:'Ring 1 Armoured Van',pay:400000,stars:4,loc:[-65,340,'Stortorvet · Ring 1'],
    sub:'Intercept and ram the moving cash transport in Sentrum, take the wheel and reach Sagene Garage',
    brief:'An armoured cash transport is rolling out from Stortorvet along Ring 1. Ram and pin it until the crew bails out, take the heavy van yourself, smash through the 4-star police roadblocks and hide it inside Sagene Garage.'},
  {id:'fjord',n:'Fjord Smuggler',pay:350000,stars:4,loc:[-695,-145,'City Hall Harbour'],
    sub:'Pilot a fast boat through night fog from Gressholmen via the islands to Aker Brygge past harbour police',
    brief:'Thick fog lies over Oslofjorden. Take the motorboat moored at Gressholmen, collect three floating waterproof cases off Lindøya, Hovedøya and Bygdøynes, and slip into Aker Brygge marina while the police boat and searchlight sweep the water.'},
  {id:'driver',n:'The Getaway Driver',pay:600000,stars:5,loc:[-880,488,'Nationaltheatret'],
    sub:'Three timed crew pickups across Karl Johan, Majorstuen and Grünerløkka escalating to a 5-star Delta chase',
    brief:'One night, three simultaneous hits, one driver. Pick up the crew at Nationaltheatret, Majorstuen and Olaf Ryes plass before the 6:30 clock runs out, survive the 5-star Delta and helicopter pursuit, lose direct line-of-sight and drop them at Oslo S.'},
  {id:'yacht',n:'Aker Brygge Yacht Heist',pay:450000,stars:4,loc:[-1218,95,'Aker Brygge Marina'],
    sub:'Raid the anchored yacht off Aker Brygge by boat, switch to a getaway car at Sørenga and reach Loenga Autolakk',
    brief:'A syndicate yacht is anchored off Aker Brygge with an unlocked floor safe. Take the speedboat from Tjuvholmen, pull up beside the yacht to grab the ledger, race across Bjørvika to the waiting getaway car at Sørenga, and vanish into Loenga Autolakk.'},
  {id:'metro',n:'Stortinget Metro Heist',pay:520000,stars:4,loc:[-472,196,'Stortinget T'],
    sub:'Snatch the diamonds at Stortinget, vanish underground on the metro or tram, and deliver to Filipstad Dockyard',
    brief:'You just snatched a diamond briefcase outside Stortinget with patrol cars and the police helicopter overhead. Duck into Stortinget station (R), ride the metro or tram at least 750 m out of the ring, boost a car and deliver the case to Filipstad Dockyard.'},
  {id:'gold',n:'Oslo S Gold Bullion',pay:850000,stars:5,loc:[385,42,'Oslo S Freight Yard'],
    sub:'Drive a 14-ton gold lorry from Oslo S through 5-star Delta roadblocks to Ensjø Body Shop within 5:30',
    brief:'Twelve crates of gold bullion from the night train are loaded into a heavy lorry behind Oslo S. Every Delta unit, roadblock team and police helicopter in Oslo is on you. Smash through the cordon and park the lorry at Ensjø Body Shop before the 5:30 timer expires.'},
  {id:'airlift',n:'Opera Rooftop Airlift',pay:720000,stars:5,loc:[115,-245,'Opera House'],
    sub:'Lift off from the Opera House roof by helicopter, snatch the courier pouch at Palace Square and land in Frogner Park',
    brief:'A getaway chopper is idling on the marble roof of the Opera House in Bjørvika. Lift off into the rainy night sky, touch down at Palace Square to snatch the diplomatic pouch while the police chopper scrambles, then fly low across the west side and set down in Frogner Park.'},
  {id:'kollen',n:'Holmenkollen Midnight Run',pay:950000,stars:5,loc:[-4660,6040,'Holmenkollen'],
    sub:'Tear down from Holmenkollen in a stolen prototype GT through 5-star roadblocks to Filipstad Dockyard within 5:00',
    brief:'You just cracked a collector’s vault high above Oslo at Holmenkollen and took the keys to his prototype GT. Race 470 vertical metres down the winding hillside roads in pouring midnight rain, dodge 5-star Delta roadblocks and the searchlight, and reach Filipstad Dockyard within 5:00.'}];

// ---------- shared runtime state
const S={mode:'menu',t:0,wp:[],wi:0,gps:null,heistHeli:false};
const G={
  stars:0,cool:0,los:false,lastSeen:{x:0,y:0,tun:false},
  body:100,bust:0,fiveT:0,radio:'Police scanner quiet · Midnight in Oslo',radioRaw:false,radioT:0,
  cops:[],blocks:[],pboats:[],heli:null,puffs:[],spikes:[],smokeT:0,gadgetCd:0,
  heist:null,hStep:0,hT:0,hLim:0,hPay:0,targets:[],van:null,yacht:null,metroOrigin:null,rodeTransit:false,autoHeli:false,
  shift:null,shopCd:0,hitT:-9,pedCd:0,gpsWatchId:null,launchTok:0};

// ---------- sub-modules: moored boats (Fun) & helicopters (Heli)
let near=[],pan=null,panT=0;
function panel(kind){pan=kind;panT=0;$('ptp').style.display=kind?'block':'none';document.body.classList.toggle('ptp',!!kind)}
const TILT=.62;
const FlStub={follow(H,dt,snap){
  const g=world.hg(H.x,H.y),h=Math.max(0,H.z-g),c=Math.cos(TILT),d=(68+h*.10)*clamp(st.zoom,.6,2),t=Math.min(1150,Math.max(h/c+d,h/c*1.16));
  H.yaw=wrap(H.yaw+wrap(H.a-H.yaw)*(1-Math.exp(-dt*1.5)));H.ch=H.ch===undefined||snap?t:H.ch+(t-H.ch)*(1-Math.exp(-dt*3));
  H.zc=H.zc===undefined||Math.abs(H.zc-g)>60?g:H.zc+(g-H.zc)*(1-Math.exp(-dt*3));const k=H.z-H.zc;
  let lo=H.zc;for(let i=0;i<4;i++)for(const s of[-.6,-.3,0,.3,.6]){const q=k*(.2+i*.7);lo=Math.min(lo,world.hg(H.x+Math.cos(H.yaw+s)*q,H.y+Math.sin(H.yaw+s)*q))}
  return{low:H.zc-lo+15,x:H.x+Math.cos(H.yaw)*k*Math.tan(TILT),y:H.y+Math.sin(H.yaw)*k*Math.tan(TILT),h:Math.max(H.ch,k/c*1.14+20),zc:H.zc,yaw:H.yaw}}};
const Fn=Fun(O),He=Heli({O,S,panel,Fl:FlStub});
let Wire=null,Talk=null;

// ---------- cards & UI helpers
let cardKeys=null;
const btnFocus=()=>{const a=document.activeElement;return a?.tagName==='BUTTON'&&!a.classList.contains('pri')};
function card(fill){const c=$('card');c.textContent='';cardKeys=null;c.style.display=fill?'block':'none';if(!fill)c.classList.remove('boardCard');document.body.classList.toggle('carded',!!fill);if(fill){c.scrollTop=0;cardKeys=fill(c)}setTimeout(syncSkravle,0)}
function enter(){O.begin();$('start').classList.add('off');document.body.classList.add('play');if(PHONE)$('touch').classList.add('on')}

function setRadio(msg,beep=true,raw=false){
  G.radio=msg;G.radioRaw=!!raw;G.radioT=9;
  if(beep&&typeof Sound!=='undefined')Sound.radio?.();
}
const sayOnce=(m,ms=2400)=>{if(!(G.sayCd>0)){G.sayCd=2;say(m,ms)}};

function streetNear(x,y){
  const n=city.near(x,y,60,e=>e.n>0&&e.k<=8);
  if(n&&O.meta.names[n.e.n])return O.meta.names[n.e.n];
  let a='Sentrum',bd=1e9;for(const p of O.meta.places){const d=hyp(p[1]-x,p[2]-y);if(d<bd){bd=d;a=p[0]}}return a;
}

// ---------- clean teardown
function pushWreck(w){city.idle.push({...w,locked:true,wreck:true});let n=0;for(let i=city.idle.length;i--;)if(city.idle[i].wreck&&++n>12){const[x]=city.idle.splice(i,1);x.out=1;city.gone.push(x)}}
function dropHeat(){
  if(G.fiveT>(mem.survBest||0)){mem.survBest=Math.round(G.fiveT);keep()}
  G.stars=0;G.cool=0;G.los=false;G.bust=0;G.fiveT=0;G.smokeT=0;G.gadgetCd=0;G.underCallT=0;G.boardSeen=false;
  G.cops=[];G.blocks=[];G.pboats=[];G.heli=null;G.puffs=[];G.spikes=[];
  if(!G.jump&&pl)pl.air=false;
  O.noirAudio=null;city.siren=!!(isPoliceRide(pl.car)&&!pl.car?.dark);
}
function clearPursuit(){
  G.jump=null;if(pl)pl.air=false;
  G.turboT=0;G.mdmaT=0;G.mdmaSrc='';O.touch.f=0;O.inp.boost=0;st.ff=false;
  if(city.idle.length)city.idle=city.idle.filter(c=>!c.wreck);
  dropHeat();
  G.autoBoat=false;G.autoHeli=false;G.muscleArmor=false;G.spoofPending=false;
  G.van=null;G.yacht=null;G.raid=null;G.omar=null;G.sturla=null;G.sturlaDoor=null;G.ari=null;G.ostli=null;G.metroOrigin=null;G.rodeTransit=false;G.targets=[];
  S.heistHeli=false;He.away.delete('noir_heli');
}

const viceOn=()=>!!(mem.vice||G.viceTemp);
function tuneViceBoats(on){
  if(!Fn?.BOATS)return;
  if(on){
    const pal=[[.96,.97,.99],[.08,.88,.96],[.98,.24,.62]];
    Fn.BOATS.forEach((b,i)=>{if(b.kind==='boat'){b.maxV=19.5;b.acc=11.5;b.c=pal[i%3].slice()}});
  }else if(!Fn.on())Fn.resetBoats?.();
}
function applyViceTheme(tuneWx){
  const on=viceOn();
  self.OSLO_VICE=on;
  document.body.classList.toggle('vice',on);
  for(const id of['bVice','bMapVice']){const b=$(id);if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}}
  tuneViceBoats(on);
  if(tuneWx){st.light=2;st.wx=on?0:1;st.snow=false}
  O.showLayer?.();
}
function setTempVice(on){
  G.viceTemp=!!on;
  applyViceTheme(true);
}
function toggleViceMode(){
  mem.vice=!viceOn();
  G.viceTemp=false;
  keep();
  applyViceTheme(true);
  if(mem.vice&&(mem.fm|0)>0&&(mem.fm|0)<4)toggleFm(7,true);
  if(typeof Sound!=='undefined')Sound.tap?.();
  say(tr(mem.vice?'1986 Oslo Vice ON · Summer night & offshore speedboats':'1986 Oslo Vice OFF · Classic midnight rain'),2400);
  return mem.vice;
}
if($('bVice'))$('bVice').onclick=e=>{e.currentTarget.blur();toggleViceMode()};
if($('bMapVice'))$('bMapVice').onclick=e=>{e.currentTarget.blur();toggleViceMode()};

let wireLoad=null,talkLoad=null;
function initTalk(){
  if(Talk||typeof NoirTalk!=='function')return Talk;
  Talk=NoirTalk({st,S,G,mem,keep,el,tr,kr,card,say,plotGpsTo,shareNoirHash,renderNoirSceneCanvas,gainSkill,addHonor,isPaladin,checkPaladin,ensureWire,quashHalfHeat,openLitteraturhusetHub,openPlazaHub,PERSONAS,selectPersona,openGullkronikkCard,openRonjaDjCard,openVibekeTapeCard,openFrontPage,chooseRonjaCareer,buildRonjaCareerBox,triggerHannahMdmaRush,chooseYousefGig,buildYousefGigBox,chargeYousefEup,openPersonaMatcher,noteSturlaVisit,openSturlaDoorCard,spawnSturlaDoor});
  if(self.OSLO_NOIR_API)self.OSLO_NOIR_API.talk=Talk;
  return Talk;
}
function ensureTalk(){
  if(Talk)return Promise.resolve(Talk);
  if(typeof NoirTalk==='function')return Promise.resolve(initTalk());
  if(talkLoad)return talkLoad;
  const ver=document.querySelector('meta[name="oslo-ver"]')?.content||'';
  const s=document.createElement('script');
  s.src=(self.osloUrl?self.osloUrl('noir_talk.js'):'noir_talk.js')+(ver?'?v='+ver:'');
  talkLoad=new Promise(r=>{s.onload=()=>r(initTalk());s.onerror=()=>{talkLoad=null;r(null)}});
  document.head.append(s);
  return talkLoad;
}
function openTalkWith(nodeId,onBack){
  if(!st.ready)return;
  if(!Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok)t.openTalk(nodeId,onBack)});return}
  Talk.openTalk(nodeId,onBack);
}
function openNightGuildHub(){
  if(!st.ready)return;
  ensurePlaces();
  if(st.playing&&pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  if(!Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok){if(st.playing)st.hold=true;t.openGuild(closeIt)}});return}
  if(st.playing)st.hold=true;
  Talk.openGuild(closeIt);
}
function initWire(){
  if(Wire||typeof NoirWire!=='function')return Wire;
  Wire=NoirWire({O,st,city,pl,world,say,He,Fn,S,G,mem,keep,el,$,tr,fmt,km,kr,card,panel,enter,clearPursuit,armPlayerHooks,setRadio,addHeat,snapRoad,streetNear,stepAICar,stashSpec,onCarKnock,onWrecked,toMenu,backToStreet,plotGpsTo,renderDossier,ensurePlaces,toggleFm,tuneKs1,tuneAri,tuneSkravleMatch,openFrontPage,callLawyer,viceOn,setTempVice,toggleViceMode,tuneViceBoats,buildChoiceBox,openTalkWith,openLitteraturhusetHub,openPlazaHub,isMetacog,gainSkill,addHonor,SLIPS,SHOPS:()=>SHOPS,SPORTS_Q,PROTO_Q,UNDER_Q,VAN_Q,LORRY_Q,DELTA_Q});
  if(self.OSLO_NOIR_API)self.OSLO_NOIR_API.wire=Wire;
  return Wire;
}
function ensureWire(){
  if(Wire)return Promise.resolve(Wire);
  if(typeof NoirWire==='function')return Promise.resolve(initWire());
  if(wireLoad)return wireLoad;
  const ver=document.querySelector('meta[name="oslo-ver"]')?.content||'';
  const s=document.createElement('script');
  s.src=(self.osloUrl?self.osloUrl('noir_wire.js'):'noir_wire.js')+(ver?'?v='+ver:'');
  wireLoad=new Promise(r=>{s.onload=()=>r(initWire());s.onerror=()=>{wireLoad=null;r(null)}});
  document.head.append(s);
  return wireLoad;
}

function updateGpsFollowUi(){
  const on=!!G.gpsFollow;
  for(const id of['bGpsLive','bMapGps']){const b=$(id);if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}}
}
function stopGpsFollow(silent){
  if(G.gpsWatchId!==null&&navigator.geolocation){try{navigator.geolocation.clearWatch(G.gpsWatchId)}catch(e){}}
  const was=!!G.gpsFollow;
  G.gpsWatchId=null;G.gpsFollow=false;G.gpsTarget=null;G.gpsNearId='';
  updateGpsFollowUi();
  if(was&&!silent)say(tr('GPS follow off'),1800);
}

function toMenu(){
  G.launchTok=(G.launchTok||0)+1;fmTok++;fmListHold=null;SKR.onRefresh=null;stopGpsFollow(true);
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  clearPursuit();Wire?.reset();G.turboT=0;G.stuntCd=0;O.touch.f=0;O.inp.boost=0;city.siren=false;
  G.heist=null;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.gull=null;G.omar=null;G.sturla=null;G.sturlaDoor=null;G.ari=null;G.ostli=null;G.jump=null;G.mdmaT=0;G.mdmaSrc='';G.viceTemp=false;S.mode='menu';S.gps=null;gpsRt=null;
  card(null);panel(null);st.hold=false;st.playing=false;st.ff=false;
  applyViceTheme(false);
  syncSkravle();
  if(st.map)O.act.map(false);
  $('rh').style.display='none';$('nObj').style.display='none';$('count').style.opacity=0;
  $('noirGear')?.classList.remove('on');$('touch')?.classList.remove('on');
  document.body.classList.remove('play','carded','ptp','ride','heli','hdown','look','car','hotchase');
  $('start').classList.remove('off');
  pl.tough=null;pl.onJack=null;city.hitPed=null;
  renderDossier();
}
$('bMenu').onclick=e=>{e.currentTarget.blur();toMenu()};

// ---------- clean start screen, local WGS84 GPS projection, live Follow-GPS pocket mode & serverless #hash corner links
function renderDossier(){
  if($('bHere'))$('bHere').disabled=!st.ready;
  updateGpsFollowUi();
  applyViceTheme(false);
}
$('aPriv')?.addEventListener('click',()=>{const a=$('aPriv'),b=a.getAttribute('href').split('#')[0];a.setAttribute('href',self.OSLO_LANG?.lang==='en'?b+'#english':b)});

// WGS84 latitude/longitude -> Oslo Simulator 1:1 metres east/north of 59.91° N, 10.75° E (100% local in browser)
function gpsToMetres(lat,lon){
  const r=Math.PI/180,s=Math.sin(59.91*r),w=1-.00669437999*s*s,N=6378137/Math.sqrt(w),M=6378137*(1-.00669437999)/w**1.5,f=lat*r,x=(lon-10.75)*r*N*Math.cos(f);
  return[x,(lat-59.91)*r*M+x*x*Math.tan(f)/(2*N)];
}
function insideOsloGrid(x,y){
  const[X0,Y0,NX,NY,T]=O.meta.grid;
  return Number.isFinite(x)&&Number.isFinite(y)&&x>=X0+40&&y>=Y0+40&&x<=X0+NX*T-40&&y<=Y0+NY*T-40;
}

function buildShareUrl(frag){
  const base=location.origin&&location.origin!=='null'?location.origin+location.pathname:'https://oslonoir.no/';
  return base+'#'+frag;
}
function shareNoirHash(frag){
  const url=buildShareUrl(frag);
  try{history.replaceState(null,'','#'+frag)}catch(e){}
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url).catch(()=>{});
  if(typeof Sound!=='undefined')Sound.tap?.();
  say(tr('Corner link copied — share it to open right here!'),2600);
  return url;
}
function applyNoirHash(raw){
  if(!st.ready)return false;
  const h=String(raw??location.hash??'').replace(/^#/,'').trim();
  if(!h)return false;
  ensurePlaces();
  const m=/^([a-z]+)=([^&]+)$/i.exec(h);if(!m)return false;
  let val='';try{val=decodeURIComponent(m[2])}catch(e){return false}
  const kind=m[1].toLowerCase();
  if(kind==='heist'){
    const hs=HEISTS.find(x=>x.id===val);if(!hs)return false;
    if(st.map)O.act.map(false);
    const p=HEIST_PTS[hs.id];startFreeNight({x:p.rx??p.x,y:p.ry??p.y});briefHeist(hs);return true;
  }
  if(kind==='pos'){
    const parts=val.split(',');if(parts.length!==2||!parts[0].trim()||!parts[1].trim())return false;
    const px=Number(parts[0]),py=Number(parts[1]);
    if(!insideOsloGrid(px,py))return false;
    if(st.map)O.act.map(false);
    startFreeNight({x:px,y:py});return true;
  }
  if(kind==='sak'){
    const dot=val.indexOf('.'),paper=dot<0?val:val.slice(0,dot),al=dot<0?'':val.slice(dot+1);
    if(st.map)O.act.map(false);
    if(!st.playing)startFreeNight({x:CORNERS.akersgata.rx,y:CORNERS.akersgata.ry});
    openFrontPage({paper:paper==='vg'?'vg':'aften',...(al?{alias:al}:{})});
    return true;
  }
  if(kind==='hub'){
    if(val==='wire_hannah')val='wire_ronja';
    if(val==='sturla_door_lie'||val==='sturla_door_borgli'){
      const who=val==='sturla_door_borgli'?'borgli':'lie';
      if(st.map)O.act.map(false);
      startFreeNight({x:CORNERS.sturla.x,y:CORNERS.sturla.y});
      noteSturlaVisit(who);spawnSturlaDoor(who,false);openSturlaDoorCard(who);
      return true;
    }
    if(!Wire&&(val==='gronland_hq'||val==='akersgata'||val==='tinghuset'||val==='litteraturhuset'||val==='plaza'||val.startsWith('wire_'))){const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok)applyNoirHash(raw)});return true}
    if(!Talk&&(val==='night_guild'||val==='plaza'||val==='vip_club')){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok)applyNoirHash(raw)});return true}
    const hub=getWorldHubs().find(x=>x.id===val);
    if(!hub)return false;
    if(st.map)O.act.map(false);
    startFreeNight({x:hub.x,y:hub.y});
    hub.open?.();
    return true;
  }
  return false;
}
addEventListener('hashchange',()=>{if(st.ready)applyNoirHash()});

hooks.ready=()=>{
  ensurePlaces();renderDossier();
  const tok=G.launchTok||0;
  ensureWire().then(()=>{if((G.launchTok||0)===tok&&location.hash)applyNoirHash()});
};

function armPlayerHooks(){
  applyPersonaCoat();
  pl.tough=onCarKnock;
  city.hitPed=onHitPed;
  pl.onJack=onCarJack;
}

function parkSafehouseCars(skipId){
  const L=(mem.garage||[]).filter(g=>g.id!==skipId);
  const spots=[[822,184],[810,178],[848,196]];
  L.slice(0,3).forEach((g,i)=>{
    const sp=spots[i],q=snapRoad(sp[0],sp[1],90),car=spawnFromSpec(g);
    city.idle.push({...car,x:q.x,y:q.y,z:0,a:q.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:false,roll:0,pitch:0});
  });
}

function nearestHubRadio(x,y){
  const hubs=getWorldHubs();
  let best=null,bd=1e9;
  for(const h of hubs){const d=hyp(h.x-x,h.y-y);if(d<bd){bd=d;best=h}}
  if(!best)return'Scanner live · Press M for City Map & Oslo locations';
  return`${streetNear(x,y)} · ${tr('Nearest')}: ${tr(best.title)} (${km(bd)}) · ${tr('Press M for City Map')}`;
}

function startFreeNight(opts){
  if(!st.ready)return;ensurePlaces();
  G.launchTok=(G.launchTok||0)+1;G.unplaced=false;
  if(!opts?.keepGps)stopGpsFollow(true);
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  clearPursuit();Wire?.reset();
  G.heist=null;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.gull=null;G.omar=null;G.sturla=null;G.sturlaDoor=null;G.ari=null;G.ostli=null;G.jump=null;
  G.evWait=28;G.omarWait=22;G.sturlaWait=44;G.sturlaDoorWait=18;G.ariWait=34;G.ostliWait=40;G.raidWait=52;G.frontT=0;G.frontFixCd=0;G.hubCd=1.8;G.shopCd=2.5;G.posT=0;G.body=100;
  S.mode='free';card(null);panel(null);
  if(st.map)O.act.map(false);
  let sx=835,sy=190,placeLbl='Grønland';
  if(opts&&typeof opts.x==='number'&&typeof opts.y==='number'&&insideOsloGrid(opts.x,opts.y)){
    sx=opts.x;sy=opts.y;placeLbl='';
  }else if(!opts?.outside&&Array.isArray(mem.lastPos)&&insideOsloGrid(mem.lastPos[0],mem.lastPos[1])){
    sx=mem.lastPos[0];sy=mem.lastPos[1];placeLbl='';
  }else if(!opts?.outside&&Object.hasOwn(SPAWN_RAW,mem.spawn)){
    [sx,sy,placeLbl]=SPAWN_RAW[mem.spawn];
  }
  const q=snapRoad(sx,sy,160);
  const isYf=mem.persona==='yousef';
  const onFoot=!isYf&&mem.ride==='foot';
  const yfSpec=isYf?((mem.garage||[]).find(x=>x.kind==='yousefgt')||PERSONAS.find(x=>x.id==='yousef').car):null;
  const gc=onFoot?null:(isYf?yfSpec:(pickedGarageCar()||mem.garage?.[0]||STARTER_CAR));
  if(gc&&(!mem.ride||isYf)){mem.ride=gc.id;keep()}
  G.viceTemp=false;st.light=2;st.wx=mem.vice?0:1;st.snow=false;applyViceTheme(false);
  st.hold=false;st.free=null;st.zoom=1;
  pl.reset();city.clear();O.restock();
  if(gc){
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:isYf?spawnYousefEup(false):spawnFromSpec(gc)});
    city.siren=!!((gc.police||gc.kind==='delta')&&!gc.dark);
  }else{
    pl.place(q.x,q.y);pl.puff=1;
  }
  O.noirTeleport=true;
  if(!isYf)parkSafehouseCars(gc?.id||'');
  mem.lastPos=[Math.round(pl.x),Math.round(pl.y)];keep();
  armPlayerHooks();
  const area=placeLbl||streetNear(pl.x,pl.y);
  setRadio(nearestHubRadio(pl.x,pl.y),false);
  enter();
  if(opts?.outside)say(tr('Outside the Oslo map — dropping you off at Grønland'),3200);
  else if(opts?.gps)say(tr('Your street in Oslo')+': '+area+(gc?' · '+tr(gc.n):''),3000);
  else say(tr('Free Night')+' · '+area+(gc?' · '+tr(gc.n):''),2600);
}
$('go').onclick=()=>startFreeNight();

function startAtCoords(lat,lon){
  if(!st.ready)return false;
  const[x,y]=gpsToMetres(lat,lon);
  if(!insideOsloGrid(x,y)){startFreeNight({outside:true});return false}
  startFreeNight({x,y,gps:true});
  return true;
}

function setGpsFollowCoords(lat,lon){
  if(!st.ready||st.hold)return false;
  ensurePlaces();
  const[x,y]=gpsToMetres(lat,lon);
  if(!insideOsloGrid(x,y)){
    stopGpsFollow(true);
    say(tr('Outside the Oslo map — GPS follow paused'),2800);
    return false;
  }
  G.gpsFollow=true;updateGpsFollowUi();
  if(!st.playing||S.mode!=='free')startFreeNight({x,y,gps:true,keepGps:true});
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  if(pl.ride||pl.wait){pl.ride=pl.wait=null;panel(null)}
  pl.tun=false;pl.swim=false;pl.z=0;
  const firstFix=!G.gpsTarget;
  const q=snapRoad(x,y,160),dMove=hyp(q.x-pl.x,q.y-pl.y);
  const heading=dMove>3?Math.atan2(q.y-pl.y,q.x-pl.x):q.a;
  if(firstFix||dMove>95){pl.x=q.x;pl.y=q.y;pl.a=heading;pl.vx=pl.vy=0;pl.jump=true;O.noirTeleport=true;G.gpsTarget={x:q.x,y:q.y,a:heading}}
  else{G.gpsTarget={x:q.x,y:q.y,a:heading};pl.vx=0;pl.vy=0}
  let nearH=null,bd=55;
  for(const h of getWorldHubs()){const d=hyp(h.x-q.x,h.y-q.y);if(d<bd){bd=d;nearH=h}}
  if(nearH&&nearH.id!==G.gpsNearId){
    G.gpsNearId=nearH.id;
    setRadio(`${tr('GPS near')}: ${tr(nearH.title)} — ${tr('press E to open')}`,true);
    say(`${tr('GPS near')}: ${tr(nearH.title)}`,2600);
  }else if(!nearH)G.gpsNearId='';
  return true;
}
function stepGpsFollow(dt){
  if(!G.gpsFollow||!G.gpsTarget||S.mode!=='free'||st.hold)return;
  const dx=G.gpsTarget.x-pl.x,dy=G.gpsTarget.y-pl.y,d=hyp(dx,dy);
  if(d>.4){const k=1-Math.exp(-dt*6);pl.x+=dx*k;pl.y+=dy*k;pl.a=G.gpsTarget.a}
}
function toggleGpsFollow(){
  if(!st.ready)return false;
  if(G.gpsFollow){stopGpsFollow(false);return false}
  if(!navigator.geolocation){
    say(tr('Location unavailable — dropping you off at Grønland'),2600);
    return false;
  }
  G.gpsFollow=true;updateGpsFollowUi();
  say(tr('Following your GPS across Oslo …'),2400);
  G.gpsWatchId=navigator.geolocation.watchPosition(
    p=>{if(G.gpsFollow)setGpsFollowCoords(p.coords.latitude,p.coords.longitude)},
    ()=>{if(!G.gpsFollow)return;stopGpsFollow(true);say(tr('Location unavailable — GPS follow paused'),2600)},
    {enableHighAccuracy:true,maximumAge:3000,timeout:10000});
  return true;
}
if($('bGpsLive'))$('bGpsLive').onclick=e=>{e.currentTarget.blur();toggleGpsFollow()};
if($('bMapGps'))$('bMapGps').onclick=e=>{e.currentTarget.blur();toggleGpsFollow()};

function startAtGps(){
  if(!st.ready)return;
  if(!navigator.geolocation){
    startFreeNight();
    say(tr('Location unavailable — dropping you off at Grønland'),2800);
    return;
  }
  const tok=G.launchTok||0,btn=$('bHere');
  if(btn){btn.disabled=true;btn.textContent='Finding your street …'}
  navigator.geolocation.getCurrentPosition(p=>{
    if(btn){btn.disabled=false;btn.textContent='Start where I am'}
    if((G.launchTok||0)!==tok||st.playing||S.mode!=='menu')return;
    startAtCoords(p.coords.latitude,p.coords.longitude);
  },()=>{
    if(btn){btn.disabled=false;btn.textContent='Start where I am'}
    if((G.launchTok||0)!==tok||st.playing||S.mode!=='menu')return;
    startFreeNight();
    say(tr('Location unavailable — dropping you off at Grønland'),2800);
  },{enableHighAccuracy:true,timeout:7000,maximumAge:60000});
}
function openPersonaMatcher(fromStart=false,onBack=null){
  if(!st.ready)return false;
  ensurePlaces();
  const wasHold=!!st.hold,tok=G.launchTok||0;
  if(st.playing)st.hold=true;
  let closed=false,gender='m',age='30_45',zone=st.playing?resolveOsloZone(pl.x,pl.y):'east',gpsPt=null,gpsBusy=false,gpsMsg='';
  const closeIt=()=>{
    closed=true;
    if(onBack){onBack();return}
    card(null);st.hold=false;
  };
  const useGps=()=>{
    if(!navigator.geolocation){gpsMsg=tr('Location unavailable — pick your Oslo area below.');draw();return}
    gpsBusy=true;gpsMsg=tr('Checking browser GPS locally …');draw();
    navigator.geolocation.getCurrentPosition(pos=>{
      if(closed||(G.launchTok||0)!==tok)return;
      gpsBusy=false;
      const[gx,gy]=gpsToMetres(pos.coords.latitude,pos.coords.longitude);
      if(insideOsloGrid(gx,gy)){zone=resolveOsloZone(gx,gy);gpsPt={x:gx,y:gy};gpsMsg=tr('GPS locked in Oslo')+': '+streetNear(gx,gy)}
      else{gpsPt=null;gpsMsg=tr('Outside the Oslo map — pick an Oslo area below.')}
      draw();
    },()=>{
      if(closed||(G.launchTok||0)!==tok)return;
      gpsBusy=false;gpsMsg=tr('Location unavailable — pick your Oslo area below.');draw();
    },{enableHighAccuracy:true,timeout:6000,maximumAge:60000});
  };
  const launchAs=pid=>{
    closed=true;
    const p=PERSONAS.find(x=>x.id===pid)||PERSONAS[0];
    if(!st.playing||fromStart){
      selectPersona(p.id,false);
      const cr=CORNERS?.[p.corner];
      const sx=gpsPt?gpsPt.x:cr?(cr.rx??cr.x):835,sy=gpsPt?gpsPt.y:cr?(cr.ry??cr.y):190;
      startFreeNight({x:sx,y:sy,gps:!!gpsPt});
      return;
    }
    if(gpsPt&&G.stars===0&&S.mode==='free'){
      selectPersona(p.id,false);
      nightTaxiTo(gpsPt.x,gpsPt.y,streetNear(gpsPt.x,gpsPt.y));
      return;
    }
    selectPersona(p.id,G.stars===0&&S.mode==='free');
    card(null);st.hold=false;
  };
  const draw=()=>{
    const t0=performance.now();
    const matchedId=matchPersona({gender,age,zone}),p=PERSONAS.find(x=>x.id===matchedId)||PERSONAS[0];
    const zObj=OSLO_ZONES.find(o=>o.id===zone)||OSLO_ZONES[0];
    const scKey=p.id==='ronja'?'lovebakken':p.id==='ari'?'lokka':p.id==='kari'?'gronland_hq':p.id==='monica'?'litteraturhuset':p.id==='dehli'?'plaza':p.id==='drevdal'?'vip_club':p.id==='ostli'||p.id==='vibeke'?'akersgata':p.id==='sturla'?'blindern':p.id==='preben'||p.id==='astrid'||p.id==='baby'?'vice':'vaterland';
    card(c=>{
      c.classList.remove('boardCard');
      c.append(
        renderNoirSceneCanvas(scKey),
        el('p','over','Oslo Noir · 100% Local Character Intake'),
        el('h2','','Who Are You Tonight in Oslo?'),
        el('p','dim','Gender, age and GPS stay 100% in this window and are never saved or sent anywhere — only your chosen Oslo character is stored locally.'));
      const mkRow=(lbl,opts,cur,set)=>{
        const box=el('div','choiceBox');
        box.append(el('strong','',tr(lbl)));
        const g=el('div','choiceBtns');
        for(const o of opts){
          const on=cur===o.id,b=el('button','cbtn'+(on?' on':''));b.type='button';
          b.append(el('b','',(on?'✓ ':'')+tr(o.n)));
          if(o.sub)b.append(el('small','',tr(o.sub)));
          b.onclick=()=>{set(o.id);if(typeof Sound!=='undefined')Sound.tap?.();draw()};
          g.append(b);
        }
        box.append(g);
        return box;
      };
      c.append(
        mkRow('1 · Gender',[{id:'f',n:'Woman'},{id:'m',n:'Man'},{id:'x',n:'Other / Open'}],gender,v=>{gender=v}),
        mkRow('2 · Age',[{id:'u30',n:'Under 30'},{id:'30_45',n:'30–45'},{id:'45p',n:'45+'}],age,v=>{age=v}));
      const lBox=el('div','choiceBox');
      lBox.append(el('strong','',tr('3 · Where Are You in Oslo?')));
      const lGrid=el('div','choiceBtns');
      const gb=el('button','cbtn'+(gpsPt?' on':''));gb.type='button';gb.disabled=gpsBusy;
      gb.append(el('b','',(gpsPt?'✓ ':'')+tr('Use My GPS')),el('small','',gpsMsg||tr('Match from my real Oslo street')));
      gb.onclick=useGps;
      lGrid.append(gb);
      for(const oz of OSLO_ZONES){
        const on=!gpsPt&&zone===oz.id,b=el('button','cbtn'+(on?' on':''));b.type='button';
        b.append(el('b','',(on?'✓ ':'')+tr(oz.n)));
        b.onclick=()=>{zone=oz.id;gpsPt=null;gpsMsg='';if(typeof Sound!=='undefined')Sound.tap?.();draw()};
        lGrid.append(b);
      }
      lBox.append(lGrid);c.append(lBox);
      const res=el('div','choiceBox');
      res.append(
        el('strong','',`${tr('Matched Character')}: ${tr(p.n)}`),
        el('p','',`${tr(p.sub)} · ${tr('Vehicle')}: ${tr(p.car.n)} · ${gpsPt?tr('Your street in Oslo')+': '+streetNear(gpsPt.x,gpsPt.y):tr(zObj.n)}`));
      c.append(res);
      const B=el('div','btns'),
        go=el('button','pri'),
        sh=el('button','sec','Play as The Shadow'),
        cl=el('button','sec',onBack?'Back':'Close');
      go.type='button';sh.type='button';cl.type='button';
      go.append(el('kbd','','Enter'),el('span','',`${tr('Start as')} ${tr(p.short)}`));
      go.onclick=()=>launchAs(p.id);
      sh.onclick=()=>launchAs('shadow');
      cl.onclick=closeIt;
      B.append(go,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){launchAs(p.id);return true}
      };
    });
  };
  draw();
  return true;
}
if($('bHere'))$('bHere').onclick=()=>openPersonaMatcher(true);

function backToStreet(){
  if(!st.ready){toMenu();return}
  G.launchTok=(G.launchTok||0)+1;
  ensurePlaces();
  const wasWater=Fn.on()||pl.swim||world.mat(pl.x,pl.y)===9,wasAir=He.on||!!G.wasAirOrWater;
  G.wasAirOrWater=false;G.viceTemp=false;
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  pl.wait=pl.ride=null;pl.busy=0;
  clearPursuit();Wire?.reset();
  G.heist=null;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.gull=null;G.jump=null;G.mdmaT=0;G.mdmaSrc='';G.hubCd=4.5;
  S.mode='free';card(null);panel(null);
  document.body.classList.remove('hotchase','ride','ptp');
  $('rh').style.display='none';$('nObj').style.display='none';$('count').style.opacity=0;
  st.light=2;st.wx=mem.vice?0:1;st.snow=false;applyViceTheme(false);
  st.hold=false;st.free=null;
  if(!st.playing||G.unplaced){G.unplaced=false;startFreeNight();return}
  if(wasWater||wasAir||(mem.persona==='yousef'&&(!pl.car||!isEupCar(pl.car)))){
    const q=snapRoad(pl.x,pl.y,360),gc=pickedGarageCar()||mem.garage?.[0]||STARTER_CAR;
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,swim:false,tun:false,air:false,sub:'',jump:true,puff:1,car:mem.persona==='yousef'?spawnYousefEup(true):spawnFromSpec(gc)});
    G.body=100;if((wasWater||wasAir)&&mem.persona==='yousef')chargeYousefEup(100);
    O.noirTeleport=true;
  }else if(pl.car&&!light(pl.car)){
    G.body=100;pl.car.noirBody=100;
  }
  armPlayerHooks();
  setRadio(nearestHubRadio(pl.x,pl.y),false);
}

function plotGpsTo(x,y,name,keepMap){
  if(st.playing&&S.mode!=='free')return;
  hooks.gpsPick(x,y,tr(name||''),keepMap);
}

function nightTaxiTo(x,y,label){
  if(!st.ready)return false;
  if(G.stars>0){say(tr('Cannot take a night taxi while wanted by police!'),2400);return false}
  stopGpsFollow(true);
  ensurePlaces();
  if(!st.playing||S.mode!=='free')startFreeNight({x,y});
  else{
    if(He.on)He.stop();if(Fn.on())Fn.stop();
    const q=snapRoad(x,y,180);
    const car=mem.persona==='yousef'?spawnYousefEup(false):(pl.car&&!light(pl.car)?pl.car:spawnFromSpec(pickedGarageCar()||mem.garage?.[0]||STARTER_CAR));
    panel(null);st.ff=false;G.jump=null;pl.air=false;
    pl.reset();city.clear();O.restock();
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car});
    city.siren=!!(isPoliceRide(car)&&!car.dark);
    document.body.classList.remove('ride','heli','hdown');
    armPlayerHooks();
    O.noirTeleport=true;
    G.body=100;car.noirBody=100;G.hubCd=1.8;G.shopCd=4.5;
    mem.lastPos=[Math.round(pl.x),Math.round(pl.y)];keep();
  }
  card(null);st.hold=false;
  if(st.map)O.act.map(false);
  S.gps=gpsRt=null;gpsK='';
  setRadio(nearestHubRadio(pl.x,pl.y),false);O.hud?.();
  say(tr('Night taxi')+': '+tr(label||streetNear(pl.x,pl.y)),2400);
  return true;
}

// ---------- Procedural 2D Canvas Noir Interior Vignettes, Moral Dilemmas & 5-District Power Grid
function renderNoirSceneCanvas(kind){
  const W=680,H=152,cv=el('canvas','sceneCv');cv.width=W;cv.height=H;
  const g=cv.getContext('2d');
  const bg=g.createLinearGradient(0,0,W,H);
  const pal={
    gronland_hq:['#070d18','#101c2e','#e8b23a','#ef4444'],
    akersgata:['#070c14','#13221d','#34d399','#e8b23a'],
    tinghuset:['#080d18','#132338','#38bdf8','#e8b23a'],
    lovebakken:['#080a14','#1a1226','#f43f5e','#e8b23a'],
    gullkronikk:['#120b14','#2a1621','#f59e0b','#f43f5e'],
    sturla_door_lie:['#071217','#12292e','#2dd4bf','#f59e0b'],
    sturla_door_borgli:['#110a15','#271423','#fbbf24','#e879f9'],
    vice:['#130624','#2c0d3e','#ff2a85','#00f0ff'],
    jordal:['#0c0b10','#1f1712','#f59e0b','#4ade80'],
    lokka:['#0b0916','#1e1230','#e879f9','#38bdf8'],
    vaterland:['#071014','#0e2420','#37d67a','#e8b23a'],
    blindern:['#090e17','#1a2230','#fb923c','#cbd5e1'],
    litteraturhuset:['#0c0a12','#211920','#f59e0b','#fde68a'],
    plaza:['#060b16','#0f2238','#38bdf8','#e8b23a'],
    vip_club:['#0b0614','#240e2e','#c084fc','#f43f5e'],
    shift:['#070b14','#131e32','#e8b23a','#3d9bff'],
    front:['#080f14','#14261e','#22c55e','#e8b23a'],
    guild:['#090712','#1c112c','#a855f7','#e8b23a'],
    heist:['#070a14','#161e34','#3d9bff','#ef4444'],
    workshop:['#070d17','#10243a','#38bdf8','#e8b23a']}[kind]||['#070b14','#121d2e','#e8b23a','#3d9bff'];
  bg.addColorStop(0,pal[0]);bg.addColorStop(.62,pal[1]);bg.addColorStop(1,'#05070c');
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  // Volumetric lamp cone
  const lx=kind==='akersgata'?185:kind==='jordal'?340:510,lg=g.createRadialGradient(lx,18,6,lx,62,230);
  lg.addColorStop(0,pal[2]+'55');lg.addColorStop(.55,pal[3]+'18');lg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=lg;g.fillRect(0,0,W,H);
  // Oslo skyline / window frame & diagonal midnight rain streaks (clear summer night in 1986 Vice!)
  g.fillStyle='rgba(5,8,15,.72)';
  for(let i=0;i<11;i++){const bw=38+(i*19)%34,bh=34+(i*29)%62;g.fillRect(i*64-8,H-bh-22,bw,bh+22)}
  if(kind!=='vice'){
    g.strokeStyle='rgba(186,214,242,.16)';g.lineWidth=1;g.beginPath();
    for(let i=0;i<44;i++){const rx=(i*37)%W,ry=(i*23)%H;g.moveTo(rx,ry);g.lineTo(rx-11,ry+26)}
    g.stroke();
  }
  // Wet asphalt / fjord water reflection bar
  const fg=g.createLinearGradient(0,H-26,0,H);
  fg.addColorStop(0,'rgba(8,12,20,.4)');fg.addColorStop(1,'#04060a');
  g.fillStyle=fg;g.fillRect(0,H-26,W,26);
  g.fillStyle=pal[2]+'33';g.fillRect(50,H-18,160,3);g.fillStyle=pal[3]+'30';g.fillRect(420,H-13,185,2.5);
  // Scene-specific foreground noir art
  if(kind==='gronland_hq'){
    // Basement corkboard with pins & red string + fluorescent tube + detective silhouette
    g.fillStyle='#e2e8f0';g.fillRect(440,12,130,4);
    g.fillStyle='#131c29';g.strokeStyle='#475569';g.lineWidth=2;g.fillRect(410,30,225,92);g.strokeRect(410,30,225,92);
    const pts=[[435,52],[485,46],[545,55],[595,48],[462,92],[524,88],[585,96]];
    g.strokeStyle='#ef4444';g.lineWidth=1.4;g.beginPath();
    for(const[a,b]of[[0,1],[1,2],[2,3],[0,4],[1,5],[2,5],[3,6],[4,5]]){g.moveTo(pts[a][0],pts[a][1]);g.lineTo(pts[b][0],pts[b][1])}
    g.stroke();
    for(const[px,py]of pts){g.fillStyle='#f8fafc';g.fillRect(px-6,py-5,12,10);g.fillStyle='#e8b23a';g.beginPath();g.arc(px,py-3,2.2,0,7);g.fill()}
    g.fillStyle='#06090f';g.beginPath();g.arc(332,68,15,0,7);g.fill();g.fillRect(310,85,46,67);
  }else if(kind==='akersgata'){
    // Green banker's lamp, rotary newsprint webs & Rådhuset twin towers silhouette
    g.fillStyle='#0a101a';g.fillRect(495,38,26,90);g.fillRect(532,38,26,90);
    g.strokeStyle='rgba(241,245,249,.25)';g.lineWidth=2;
    for(let r=0;r<4;r++){g.beginPath();g.arc(330+r*36,88,13,0,7);g.stroke();g.beginPath();g.moveTo(330+r*36,75);g.lineTo(348+r*36,24);g.stroke()}
    g.fillStyle='#064e3b';g.beginPath();g.moveTo(155,58);g.lineTo(205,58);g.lineTo(195,42);g.lineTo(165,42);g.closePath();g.fill();
    g.fillStyle='#6ee7b7';g.fillRect(167,58,26,3);g.fillStyle='#b45309';g.fillRect(178,61,4,46);g.fillRect(164,107,32,5);
  }else if(kind==='tinghuset'){
    // Courthouse columns & brass scales of justice
    g.fillStyle='rgba(203,213,225,.16)';for(let i=0;i<5;i++)g.fillRect(405+i*46,18,18,112);
    g.strokeStyle='#e8b23a';g.lineWidth=2.2;g.beginPath();g.moveTo(280,34);g.lineTo(280,118);g.moveTo(238,52);g.lineTo(322,58);
    g.moveTo(242,52);g.lineTo(230,84);g.lineTo(254,84);g.closePath();g.moveTo(318,58);g.lineTo(306,90);g.lineTo(330,90);g.closePath();g.stroke();
  }else if(kind==='lovebakken'){
    // Stortinget semi-circular rotunda with lit arched parliament windows + stone lion pedestal + Ronja's open OSINT laptop
    g.fillStyle='#141824';g.fillRect(390,48,248,78);g.beginPath();g.arc(514,48,68,Math.PI,0);g.fill();
    g.fillStyle='rgba(232,178,58,.48)';
    for(let i=0;i<7;i++){const wx=456+i*18;g.fillRect(wx,56,10,24);g.beginPath();g.arc(wx+5,56,5,Math.PI,0);g.fill()}
    g.fillStyle='#090c14';g.fillRect(334,92,38,34);g.beginPath();g.moveTo(338,92);g.lineTo(350,74);g.lineTo(366,78);g.lineTo(370,92);g.closePath();g.fill();
    g.fillStyle='#0b0f19';g.strokeStyle='#f43f5e';g.lineWidth=1.6;g.fillRect(184,74,82,46);g.strokeRect(184,74,82,46);
    g.fillStyle='#fda4af';g.fillRect(194,84,48,3);g.fillRect(194,93,62,3);g.fillStyle='#38bdf8';g.fillRect(194,102,38,3);
    g.fillStyle='#1e293b';g.fillRect(174,120,102,5);
  }else if(kind==='gullkronikk'){
    // St. Hanshaugen dawn apartment window + two wine glasses + manuscript pages & Sturla's gleaming gold fountain pen
    g.fillStyle='rgba(251,191,36,.22)';g.fillRect(438,18,162,92);
    g.strokeStyle='#475569';g.lineWidth=2.5;g.strokeRect(438,18,162,92);g.beginPath();g.moveTo(519,18);g.lineTo(519,110);g.moveTo(438,64);g.lineTo(600,64);g.stroke();
    g.fillStyle='#f8fafc';g.fillRect(212,78,128,46);g.fillStyle='#e2e8f0';g.fillRect(218,84,118,40);
    g.fillStyle='#94a3b8';for(let i=0;i<4;i++)g.fillRect(228,92+i*7,88-(i%2)*18,2);
    g.strokeStyle='#fbbf24';g.lineWidth=3.2;g.beginPath();g.moveTo(234,118);g.lineTo(324,72);g.stroke();
    g.fillStyle='#fde047';g.beginPath();g.moveTo(226,122);g.lineTo(236,114);g.lineTo(239,120);g.closePath();g.fill();
    g.strokeStyle='rgba(244,63,94,.75)';g.lineWidth=1.8;
    for(const gx of[154,182]){g.beginPath();g.arc(gx,88,9,0,Math.PI);g.stroke();g.beginPath();g.moveTo(gx,97);g.lineTo(gx,118);g.moveTo(gx-8,118);g.lineTo(gx+8,118);g.stroke()}
  }else if(kind==='sturla_door_lie'||kind==='sturla_door_borgli'){
    // Sturla's half-open stairwell apartment door spilling warm gold-pen light + outgoing visitor silhouette & Rx prescription pad / gold screenplay
    g.fillStyle='rgba(251,191,36,.24)';g.beginPath();g.moveTo(438,16);g.lineTo(548,16);g.lineTo(598,136);g.lineTo(408,136);g.closePath();g.fill();
    g.fillStyle='#141b26';g.strokeStyle='#fb923c';g.lineWidth=2.2;g.fillRect(446,16,96,116);g.strokeRect(446,16,96,116);
    g.fillStyle='rgba(251,191,36,.36)';g.fillRect(452,22,38,106);
    g.fillStyle='#fbbf24';beginPathArc(g,528,76,3.4);
    g.fillStyle='#060a10';beginPathArc(g,364,54,15);g.fillRect(340,70,48,68);
    if(kind==='sturla_door_lie'){
      // Blue-stamped Norwegian prescription pad + blister pack of addictive pills + folded gold op-ed
      g.fillStyle='#ecfeff';g.fillRect(148,54,84,64);g.fillStyle='#0284c7';g.fillRect(148,54,84,13);
      g.fillStyle='#f8fafc';g.font='800 9.5px Overpass,sans-serif';g.fillText('RESEPT · B/A',155,64);
      g.strokeStyle='#0f766e';g.lineWidth=1.5;g.strokeRect(156,96,34,14);
      g.fillStyle='#cbd5e1';g.fillRect(244,76,54,38);
      for(let r=0;r<2;r++)for(let k=0;k<3;k++){g.fillStyle='#2dd4bf';beginPathArc(g,255+k*15,87+r*15,4.2)}
      g.strokeStyle='#fbbf24';g.lineWidth=2.6;g.beginPath();g.moveTo(160,84);g.lineTo(222,74);g.stroke();
    }else{
      // Brass-bradded golden screenplay binder ("GULLMANUS") + clapperboard stripe & Sturla's gold fountain pen
      g.fillStyle='#f59e0b';g.fillRect(152,48,118,74);g.fillStyle='#fef3c7';g.fillRect(158,54,106,62);
      g.fillStyle='#b45309';for(const by of[66,85,104])beginPathArc(g,166,by,2.8);
      g.fillStyle='#1c1917';g.font='900 11px Overpass,sans-serif';g.fillText('GULLMANUS',177,84);
      g.fillStyle='#78350f';g.fillRect(177,92,72,2.5);g.fillRect(177,99,54,2.5);
      g.strokeStyle='#fbbf24';g.lineWidth=3;g.beginPath();g.moveTo(252,116);g.lineTo(318,68);g.stroke();
    }
  }else if(kind==='vice'){
    // 1986 Miami-Vice striped sunset disc over Oslofjorden + Aker Brygge shipyard crane + snow-white Scarab offshore speedboat + NMT-450 phone
    const sg=g.createLinearGradient(0,20,0,104);sg.addColorStop(0,'#ff9e2c');sg.addColorStop(.5,'#ff2a85');sg.addColorStop(1,'#8b1eff');
    g.fillStyle=sg;beginPathArc(g,518,74,44);
    g.fillStyle='#210a33';for(const sy of[72,82,91,99,106])g.fillRect(468,sy,100,3.2);
    for(let i=0;i<7;i++){g.fillStyle=i%2?'rgba(0,240,255,.45)':'rgba(255,42,133,.48)';g.fillRect(458+(i%3)*12,128+i*3,96-i*8,2)}
    g.strokeStyle='#00f0ff';g.lineWidth=2;g.beginPath();g.moveTo(212,126);g.lineTo(234,32);g.lineTo(306,18);g.moveTo(234,54);g.lineTo(292,22);g.stroke();
    g.fillStyle='#f8fafc';g.beginPath();g.moveTo(318,122);g.lineTo(446,112);g.lineTo(426,128);g.lineTo(306,128);g.closePath();g.fill();
    g.strokeStyle='#ff2a85';g.lineWidth=2;g.beginPath();g.moveTo(324,120);g.lineTo(432,115);g.stroke();
    g.fillStyle='#0f172a';g.strokeStyle='#00f0ff';g.lineWidth=1.5;g.fillRect(128,84,32,42);g.strokeRect(128,84,32,42);
    g.beginPath();g.moveTo(154,84);g.lineTo(154,54);g.stroke();
    g.fillStyle='#ff2a85';g.font='900 16px Overpass,sans-serif';g.fillText('OSLO VICE ’86',54,42);
  }else if(kind==='guild'){
    // Vaterland cellar brick arch, iron door with brass peephole & chalk raven emblem + lockpick roll
    g.fillStyle='#120d1d';g.fillRect(432,34,116,96);g.beginPath();g.arc(490,46,58,Math.PI,0);g.fill();
    g.strokeStyle='#a855f7';g.lineWidth=2;g.strokeRect(452,44,76,84);
    g.strokeStyle='#e8b23a';g.lineWidth=1.6;g.strokeRect(474,56,32,14);
    g.strokeStyle='rgba(233,213,255,.85)';g.lineWidth=1.8;g.beginPath();
    g.moveTo(474,96);g.lineTo(490,82);g.lineTo(508,94);g.moveTo(490,82);g.lineTo(498,76);g.moveTo(483,98);g.lineTo(497,98);g.stroke();
    g.fillStyle='#fbbf24';g.beginPath();g.arc(412,52,5,0,7);g.fill();
    g.strokeStyle='#94a3b8';g.lineWidth=1.6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(220+i*14,122);g.lineTo(224+i*14,88+(i%2)*6);g.stroke()}
  }else if(kind==='jordal'){
    // Overhead gym lamp, boxing ring ropes & heavy punching bag
    g.fillStyle='#fde68a';g.beginPath();g.moveTo(318,14);g.lineTo(362,14);g.lineTo(350,4);g.lineTo(330,4);g.closePath();g.fill();
    g.strokeStyle='rgba(248,250,252,.35)';g.lineWidth=2;for(const ry of[84,100,116]){g.beginPath();g.moveTo(150,ry);g.lineTo(520,ry);g.stroke()}
    g.fillStyle='#7f1d1d';g.fillRect(548,34,32,76);g.strokeStyle='#94a3b8';g.beginPath();g.moveTo(564,0);g.lineTo(564,34);g.stroke();
  }else if(kind==='lokka'){
    // Neon 30. AUG studio sign & condenser microphone
    g.strokeStyle='#e879f9';g.lineWidth=2;g.strokeRect(435,34,175,46);
    g.fillStyle='#f5d0fe';g.font='900 20px Overpass,sans-serif';g.fillText('LØKKA · 30. AUG',449,64);
    g.strokeStyle='#cbd5e1';g.lineWidth=2.5;g.beginPath();g.moveTo(310,152);g.lineTo(310,76);g.stroke();
    g.fillStyle='#94a3b8';g.beginPath();g.roundRect(301,46,18,32,8);g.fill();
  }else if(kind==='vaterland'){
    // Akerselva bridge arch & 501 emerald graffiti glow
    g.fillStyle='#060a10';g.beginPath();g.moveTo(320,130);g.lineTo(660,130);g.lineTo(660,72);g.lineTo(320,72);g.closePath();g.fill();
    g.fillStyle='#0e2420';g.beginPath();g.arc(490,130,86,Math.PI,0);g.fill();
    g.fillStyle='#37d67a';g.font='900 22px Overpass,sans-serif';g.fillText('501 G',572,102);
  }else if(kind==='blindern'){
    // Sociology seminar blackboard with arrows & chalk diagram
    g.fillStyle='#0f1c18';g.strokeStyle='#64748b';g.lineWidth=2;g.fillRect(390,26,245,92);g.strokeRect(390,26,245,92);
    g.strokeStyle='rgba(248,250,252,.55)';g.lineWidth=1.5;g.beginPath();g.moveTo(415,52);g.lineTo(505,52);g.lineTo(555,86);g.moveTo(425,92);g.lineTo(505,52);g.stroke();
    g.fillStyle='#fde68a';g.font='700 12px Overpass,sans-serif';g.fillText(self.OSLO_LANG?.lang==='en'?'FIELD · TRUST · MYTH?':'FELT · TILLIT · MYTE?',415,44);
  }else if(kind==='litteraturhuset'){
    // Wergelandsveien 29 neo-classical facade with warm amber arched salon windows + Brage book & headphones
    g.fillStyle='#1c161c';g.fillRect(392,34,242,96);
    g.fillStyle='#2a2024';g.beginPath();g.moveTo(384,34);g.lineTo(513,12);g.lineTo(642,34);g.closePath();g.fill();
    g.fillStyle='rgba(245,158,11,.52)';
    for(let i=0;i<6;i++){const wx=414+i*36;g.fillRect(wx,56,18,36);g.beginPath();g.arc(wx+9,56,9,Math.PI,0);g.fill()}
    g.fillStyle='#1e293b';g.strokeStyle='#f59e0b';g.lineWidth=1.8;g.fillRect(184,72,62,48);g.strokeRect(184,72,62,48);
    g.fillStyle='#f59e0b';g.fillRect(184,88,62,6);
    g.strokeStyle='#fde68a';g.lineWidth=2.2;g.beginPath();g.arc(286,98,18,Math.PI,0);g.stroke();
    g.fillStyle='#0f172a';g.fillRect(263,96,9,18);g.fillRect(299,96,9,18);
  }else if(kind==='plaza'){
    // Oslo Plaza 37-storey dark glass tower with angled prism top, glowing external glass lift at floor 28 & Uncut studio boom mic
    g.fillStyle='#0b1626';g.beginPath();g.moveTo(468,128);g.lineTo(468,26);g.lineTo(548,8);g.lineTo(566,24);g.lineTo(566,128);g.closePath();g.fill();
    g.strokeStyle='rgba(56,189,248,.28)';g.lineWidth=1;
    for(let y=26;y<124;y+=10){g.beginPath();g.moveTo(472,y);g.lineTo(562,y);g.stroke()}
    g.strokeStyle='rgba(148,163,184,.55)';g.lineWidth=1.8;g.beginPath();g.moveTo(462,18);g.lineTo(462,128);g.stroke();
    g.fillStyle='#38bdf8';g.fillRect(455,38,12,18);g.fillStyle='#fef08a';g.fillRect(457,41,8,12);
    g.strokeStyle='#cbd5e1';g.lineWidth=2.4;g.beginPath();g.moveTo(212,148);g.lineTo(234,74);g.lineTo(278,66);g.stroke();
    g.fillStyle='#e8b23a';g.beginPath();g.roundRect(274,56,14,24,6);g.fill();
  }else if(kind==='vip_club'){
    // Youngstorget / Torggata VIP backdoor: neon VIP marquee, dark club doorway, brass stanchions & crimson velvet rope + guestlist clipboard
    g.fillStyle='#0d0716';g.fillRect(452,32,96,98);g.strokeStyle='#c084fc';g.lineWidth=2;g.strokeRect(452,32,96,98);
    g.strokeStyle='#f43f5e';g.lineWidth=1.8;g.strokeRect(210,30,174,40);
    g.fillStyle='#f5d0fe';g.font='900 18px Overpass,sans-serif';g.fillText('VIP · BAKROM',228,57);
    g.fillStyle='#e8b23a';for(const sx of[394,484,574]){g.fillRect(sx-2,84,4,46);g.beginPath();g.arc(sx,82,4.5,0,7);g.fill()}
    g.strokeStyle='#e11d48';g.lineWidth=3.2;g.beginPath();g.moveTo(394,90);g.quadraticCurveTo(439,112,484,90);g.quadraticCurveTo(529,112,574,90);g.stroke();
  }else{
    // Headlights & blue/amber strobe reflection through rainy windshield
    g.fillStyle='rgba(56,189,248,.24)';g.beginPath();g.arc(465,78,34,0,7);g.fill();
    g.fillStyle='rgba(232,178,58,.28)';g.beginPath();g.arc(535,84,28,0,7);g.fill();
    g.strokeStyle='rgba(241,245,249,.22)';g.lineWidth=2;g.beginPath();g.arc(340,148,118,Math.PI*1.12,Math.PI*1.88);g.stroke();
  }
  return cv;
}
function beginPathArc(g,x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fill()}

const hasVisitedSturla=()=>!!((mem.pActs?.sturlaVisits||0)>0||mem.pActs?.gullkronikk||mem.pActs?.gullPrinted||mem.wire?.done?.s1||mem.wire?.done?.s2||mem.wire?.done?.s3);
function ensureSturlaDoorState(){
  if(!mem.pActs||typeof mem.pActs!=='object'||Array.isArray(mem.pActs))mem.pActs={gullkronikk:'',gullPrinted:'',gullCareer:'',bookAdv:false,ronjaDj:'',ronjaDjPay:false,hannahMdma:{drevdal:'',sturla:'',forfatter:''},hannahMdmaPaid:{drevdal:false,sturla:false,forfatter:false},hannahFame:false,hannahFamePaid:false,babyArc:'',babyPaid:false,vibekeAffair:'',vibekePaid:false,krita:[],nattings:0,yousefOpEds:0,yousefVoucher:0,yousefBags:1,yousefGigs:{minister:0,nff:0,nammo:0},yousefLastGig:'',sturlaVisits:0,sturlaDoor:'',sturlaDoorPaid:{lie:false,borgli:false},sturlaDoorRun:{lie:false,borgli:false}};
  mem.pActs.sturlaVisits=clamp(numOr(mem.pActs.sturlaVisits,0)|0,0,999);
  mem.pActs.sturlaDoor=mem.pActs.sturlaDoor==='lie'||mem.pActs.sturlaDoor==='borgli'?mem.pActs.sturlaDoor:'';
  const dp=isObj(mem.pActs.sturlaDoorPaid)?mem.pActs.sturlaDoorPaid:{},dr=isObj(mem.pActs.sturlaDoorRun)?mem.pActs.sturlaDoorRun:{};
  mem.pActs.sturlaDoorPaid={lie:!!dp.lie,borgli:!!dp.borgli};
  mem.pActs.sturlaDoorRun={lie:!!dr.lie,borgli:!!dr.borgli};
}
function noteSturlaVisit(forceWho){
  ensureSturlaDoorState();
  mem.pActs.sturlaVisits=Math.min(999,(mem.pActs.sturlaVisits||0)+1);
  const who=forceWho==='lie'||forceWho==='borgli'?forceWho:mem.pActs.sturlaDoor==='lie'?'borgli':mem.pActs.sturlaDoor==='borgli'?'lie':Math.random()<.5?'lie':'borgli';
  mem.pActs.sturlaDoor=who;
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullmanus'))mem.talk.topics.push('gullmanus');
  keep();
  return who;
}
function claimSturlaDoorDeal(who='lie'){
  const w=who==='borgli'?'borgli':'lie';
  ensureSturlaDoorState();
  if((mem.pActs.sturlaVisits||0)<1)mem.pActs.sturlaVisits=1;
  mem.pActs.sturlaDoor=w;
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullmanus'))mem.talk.topics.push('gullmanus');
  const first=!mem.pActs.sturlaDoorPaid[w];
  let bonus=0;
  if(first){
    mem.pActs.sturlaDoorPaid[w]=true;
    bonus=w==='lie'?38000:40000;
    mem.cash=(mem.cash||0)+bonus;
    if(w==='lie'){
      gainSkill('street',5);
      if(mem.talk){mem.talk.metacog=true;mem.talk.calm=true}
      quashHalfHeat();
    }else{
      gainSkill('street',6);
      gainSkill('signal',3);
      quashHalfHeat();
    }
  }
  keep();
  if(typeof Sound!=='undefined')(first?Sound.noirWin||Sound.safe:Sound.safe)?.(1);
  if(st.playing){
    const msg=w==='lie'?tr('Anders Danielsen Lie paid discreet hush cash in Sturla’s doorway — Rx Gold Op-Ed kept quiet & district heat halved!'):tr('Kristoffer Borgli bought your Oslo street notes for Sturla’s Gold Screenplay — district heat halved!');
    say(msg+(bonus?' +'+kr(bonus):''),3400);
  }
  return{ok:true,who:w,bonus,first,cash:mem.cash};
}
function buildSturlaDoorStory(who='lie',pay=0,elapsed=42){
  const isLie=who!=='borgli',isYf=mem.persona==='yousef';
  const headKey=isLie?'PRESCRIPTION-PAD GOLD OP-ED SHAKES CULTURAL OSLO':'BORGLI’S GOLD SCREENPLAY ESCAPES OSLO INJUNCTION';
  const subKey=isLie?'Sturla Haugsgjerd’s gold pen paid in addictive prescription sedatives — doctor-actor’s 05:00 essay leaves Blindern and Akersgata speechless':'Written at midnight by Sturla Haugsgjerd’s gold pen — Tjuvholmen and Frogner panic as Cannes-bound satire reaches Filmens Hus';
  return{paper:isLie?'aften':'vg',alias:isLie?'Anders Danielsen Lie':'Kristoffer Borgli',head:tr(headKey).toUpperCase(),sub:tr(subKey),headPre:'',headKey,subKey,pay:pay||(isLie?52000:56000),stars:isLie?2:3,time:fmt(Math.max(1,elapsed|0)),area:isLie?'Akersgata 55':'Filmens Hus',car:isYf?'VW e-Up!':isLie?'31. August Coupé':'Cannes Gold Coupé',mode:isLie?'Rx Gold Op-Ed':'Gold Screenplay'};
}
function startSturlaDoorRun(who='lie'){
  if(!st.ready)return false;
  ensurePlaces();ensureSturlaDoorState();
  G.launchTok=(G.launchTok||0)+1;
  stopGpsFollow(true);if(st.map)O.act.map(false);
  const w=who==='borgli'?'borgli':'lie',isLie=w==='lie',isYf=mem.persona==='yousef';
  if((mem.pActs.sturlaVisits||0)<1)mem.pActs.sturlaVisits=1;
  mem.pActs.sturlaDoor=w;
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullmanus'))mem.talk.topics.push('gullmanus');
  const doorCar=()=>isYf?spawnYousefEup(true):isLie?{ty:0,c:[.10,.24,.26],br:0,q:SPORTS_Q,label:'doctor coupé',gName:'31. August Coupé',noirBody:100}:{ty:0,c:[.26,.20,.08],br:0,q:SPORTS_Q,label:'director coupé',gName:'Cannes Gold Coupé',noirBody:100};
  const q=snapRoad(-548,1872,140);
  if(!st.playing||S.mode!=='free'){
    startFreeNight({x:-548,y:1872});
    pl.fresh=null;
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:doorCar()});
    city.siren=false;O.noirTeleport=true;G.body=100;
  }else{
    if(He.on)He.stop();if(Fn.on())Fn.stop();
    dropHeat();
    panel(null);st.ff=false;G.jump=null;pl.air=false;
    pl.reset();city.clear();O.restock();
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:doorCar()});
    city.siren=false;O.noirTeleport=true;G.body=100;
    armPlayerHooks();
  }
  if(isYf)chargeYousefEup(Math.max(clamp(G.eupBat??85,0,100),85));
  card(null);st.hold=false;
  G.event=null;G.raid=null;G.omar=null;G.sturla=null;G.sturlaDoor=null;G.ari=null;G.ostli=null;
  const drop=isLie?snapRoad(-245,485,120):snapRoad(-172,127,120),stars=isLie?2:3,pay=isLie?52000:56000,lim=isLie?150:155;
  G.gull={mode:w,t:lim,lim,pay,drop};
  spawnSturlaDoor(w,true);
  plotGpsTo(drop.x,drop.y,tr(isLie?'Akersgata 55 · 05:00 Rotary Press':'Filmens Hus · NFI Courier Vault'),true);
  addHeat(stars,isLie?'Board of Health & patrol units alerted — stop that coupé before Anders Danielsen Lie’s prescription-bought Gold Op-Ed reaches Akersgata 55!':'Peder Paragraf demanded an emergency injunction — intercept Kristoffer Borgli’s Gold Screenplay before it reaches Filmens Hus!',stars);
  spawnCop(true);
  say(tr(isLie?'05:00 Rx Op-Ed Run — rush Lie’s prescription-paid manuscript to Akersgata 55!':'Midnight Gold Screenplay Run — rush Borgli’s script from Sturla’s door to Filmens Hus!'),3400);
  return true;
}
function openSturlaDoorCard(forceWho,onBack){
  ensureSturlaDoorState();
  const who=forceWho==='lie'||forceWho==='borgli'?forceWho:mem.pActs.sturlaDoor==='borgli'?'borgli':'lie';
  if(mem.persona==='yousef'&&!Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(!st.playing||S.mode==='free'))openSturlaDoorCard(who,onBack)});return true}
  if((mem.pActs.sturlaVisits||0)<1)mem.pActs.sturlaVisits=1;
  mem.pActs.sturlaDoor=who;
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullmanus'))mem.talk.topics.push('gullmanus');
  if(G.sturlaDoor)G.sturlaDoor.talked=true;
  keep();
  if(st.playing)st.hold=true;
  const closeIt=()=>{if(onBack){onBack();return}card(null);if(st.playing){st.hold=false;G.hubCd=4.5}};
  const draw=()=>{
    const isLie=who==='lie',paid=!!mem.pActs.sturlaDoorPaid[who],ran=!!mem.pActs.sturlaDoorRun[who],t0=performance.now();
    card(c=>{
      c.classList.remove('boardCard');
      c.append(
        renderNoirSceneCanvas(isLie?'sturla_door_lie':'sturla_door_borgli'),
        el('p','over',isLie?'In Sturla’s Doorway · Prescription Pad for Sturla’s Gold Pen':'In Sturla’s Doorway · Fresh Gold Screenplay («Gullmanus»)'),
        el('h2','',isLie?'Anders Danielsen Lie · In Sturla’s Doorway':'Kristoffer Borgli · In Sturla’s Doorway'),
        el('p','ask',isLie?'Paid Sturla in addictive prescription meds for a Gold Op-Ed · +38 000 kr Hush & Clinical Calm':'Walked out with a Gold Screenplay («Gullmanus») from Sturla’s pen · +40 000 kr Script Fee'),
        el('p','rules',isLie?'Stepping out of Sturla Haugsgjerd’s flat, you nearly collide in the doorway with actor and medical doctor Anders Danielsen Lie. A folded, ink-wet Gold Op-Ed protrudes from his coat while blister packs of addictive prescription sedatives and a blue-stamped doctor’s pad sit on Sturla’s hallway table — Hannah paid in midnight romance and Yousef in unpaid hash, while Dr. Lie paid Sturla’s gold pen straight off his prescription pad.':'Right in Sturla Haugsgjerd’s doorway you bump shoulders with film director Kristoffer Borgli, tucking a thick brass-bradded Gold Screenplay («et gullmanus») under his arm. Fresh from Sturla’s gold fountain pen, it turns Oslo’s vainest midnight climbers, prescription-pad columnists and Tjuvholmen narcissists into three acts of lacerating festival satire.'));
      const box=el('div','choiceBox'),grid=el('div','choiceBtns'),db=el('button','cbtn'+(paid?' on':''));db.type='button';
      box.append(
        el('strong','',tr(isLie?'Doorway Understanding · Keep the Prescription-Pad Op-Ed Quiet':'Doorway Script Consultant · Feed Oslo Dirt into the Gold Screenplay')),
        el('p','',tr(isLie?'Promise not to tell Akersgata or the Board of Health how Dr. Lie paid Sturla for tomorrow’s razor-sharp culture op-ed.':'Trade anonymous midnight street observations for a consultant cut on Borgli & Sturla’s new gold screenplay.')));
      db.append(
        el('b','',(paid?'✓ ':'')+tr(isLie?'Keep Quiet About the Addictive Meds & Gold Op-Ed':'Sell Oslo Street Notes for Borgli’s Gold Screenplay')),
        el('small','',tr(isLie?(paid?'Hush bonus claimed (+38 000 kr) · Clinical Calm unlocked & Oslo district heat halved':'+38 000 kr discreet doctor-actor hush fee, +5 Streetwise, unlocks Clinical Calm & halves Oslo district heat'):(paid?'Script fee claimed (+40 000 kr) · +6 Streetwise, +3 Signal & Oslo district heat halved':'+40 000 kr A24/NFI script consultant cut, +6 Streetwise, +3 Signal & halves Oslo district heat'))));
      db.onclick=()=>{claimSturlaDoorDeal(who);draw()};
      grid.append(db);box.append(grid);c.append(box);
      if(mem.persona==='yousef'&&Talk){
        const kb=Talk.buildYousefKritaBox(who,draw,closeIt);
        if(kb)c.append(kb);
      }
      const B=el('div','btns'),
        go=el('button','pri'),
        tk=el('button','sec',isLie?'Ask Anders Danielsen Lie …':'Ask Kristoffer Borgli …'),
        sw=el('button','sec',isLie?'Also in the Stairwell: Kristoffer Borgli':'Also in the Stairwell: Anders Danielsen Lie'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec',onBack?'Back':'Back to the street');
      go.append(el('kbd','','Enter'),el('span','',isLie?'05:00 Rx Op-Ed Run · Akersgata 55 (+52 000 kr)':'Gold Screenplay Run · Filmens Hus (+56 000 kr)'));
      go.onclick=()=>startSturlaDoorRun(who);
      tk.onclick=()=>openTalkWith(who,()=>openSturlaDoorCard(who,onBack));
      sw.onclick=()=>{const nxt=isLie?'borgli':'lie';if(st.playing&&S.mode==='free')spawnSturlaDoor(nxt,!!G.sturlaDoor?.atStHans);openSturlaDoorCard(nxt,onBack)};
      sh.onclick=()=>shareNoirHash('hub=sturla_door_'+who);
      cl.onclick=closeIt;
      B.append(go);
      if(ran){
        const fp=el('button','sec','Print Akersgata Front Page');
        fp.onclick=()=>openFrontPage(buildSturlaDoorStory(who),()=>openSturlaDoorCard(who,onBack));
        B.append(fp);
      }
      B.append(tk,sw,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){startSturlaDoorRun(who);return true}
      };
    });
  };
  draw();
  return true;
}

function openGullkronikkCard(mode='sex'){
  const m=mode==='nattings'?'nattings':mode==='meta'?'meta':'sex';
  if(st.playing)st.hold=true;
  const closeIt=()=>{
    if(st.playing&&S.mode==='free'){const who=noteSturlaVisit();spawnSturlaDoor(who,true);openSturlaDoorCard(who);return}
    card(null);if(st.playing)st.hold=false;
  };
  const t0=performance.now();
  card(c=>{
    c.classList.remove('boardCard');
    c.append(
      renderNoirSceneCanvas('gullkronikk'),
      el('p','over',m==='nattings'?'St. Hanshaugen · 03:42 AM · Yousef Hadaoui':m==='sex'?'St. Hanshaugen · 04:38 AM · Hannah Bull Thorvik':'Blindern Metadata · 04:38 AM · Hannah Bull Thorvik'),
      el('h2','',m==='nattings'?'The Nattings Op-Ed · Sturla’s Gold Pen':m==='sex'?'The Gold Op-Ed · Sturla’s Gold Pen':'Coerced Op-Ed · Cold Metadata'),
      el('p','ask',m==='nattings'?'0 kr paid (all on tab!) · −3 Honor · +8 Streetwise · 05:00 Rotary Press (+48 000 kr)':m==='sex'?'−12 Honor · +8 Streetwise · 05:00 Rotary Press (+45 000 kr)':'Honor intact · +5 Signal · 05:00 Rotary Press (+25 000 kr)'),
      el('p','rules',m==='nattings'?'Sweet Moroccan hash smoke curls over St. Hanshaugen’s kitchen table — every gram scored on credit from half of Oslo without paying a single krone. Sturla Haugsgjerd takes one deep puff of nattings, uncaps his gold fountain pen, and writes two thousand lethal sociological words tearing Tjuvholmen and Løvebakken apart. Race your short-range VW e-Up! down to Akersgata 55 before the 05:00 press deadline — and cash in on Kulturministeren, Fotballforbundet or Nammo!':m==='sex'?'Dawn light filters across St. Hanshaugen. Sturla Haugsgjerd — the man who first spotted you out in a small town — has uncapped his gold pen and drafted two thousand lethal sociological words armed with your leaked Løvebakken harbour figures. Race the Salander Night Coupé down to Akersgata 55 before the 05:00 rotary press deadline!':'Faced with his own Blindern server logs, Sturla drafted a reluctant morning column. It lacks the full venom of his gold pen, but it will still dent Løvebakken if you reach Akersgata 55 before 05:00!'));
    const B=el('div','btns'),
      go=el('button','pri'),
      cl=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Race to Akersgata 55 (05:00 Press)'));
    go.onclick=()=>startGullkronikkRun(m);
    cl.onclick=closeIt;
    B.append(go,cl);c.append(B);
    return k=>{
      if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
      if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){startGullkronikkRun(m);return true}
    };
  });
  return true;
}

function startGullkronikkRun(mode='sex'){
  if(!st.ready)return false;
  ensurePlaces();
  G.launchTok=(G.launchTok||0)+1;
  stopGpsFollow(true);if(st.map)O.act.map(false);
  const m=mode==='nattings'?'nattings':mode==='meta'?'meta':'sex',pid=m==='nattings'?'yousef':'ronja';
  selectPersona(pid,false);
  if(!st.playing||S.mode!=='free')startFreeNight({x:-548,y:1872});
  else{
    if(He.on)He.stop();if(Fn.on())Fn.stop();
    dropHeat();
    const q=snapRoad(-548,1872,140),rp=PERSONAS.find(p=>p.id===pid);
    panel(null);st.ff=false;G.jump=null;pl.air=false;
    pl.reset();city.clear();O.restock();
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:m==='nattings'?spawnYousefEup(true):spawnFromSpec(rp.car)});
    city.siren=false;O.noirTeleport=true;G.body=100;
    armPlayerHooks();
  }
  if(m==='nattings')chargeYousefEup(Math.max(clamp(G.eupBat??85,0,100),82));
  card(null);st.hold=false;
  G.event=null;G.raid=null;G.omar=null;G.sturla=null;G.sturlaDoor=null;G.ari=null;G.ostli=null;
  const drop=snapRoad(-245,485,120),stars=m==='sex'?3:2;
  G.gull={mode:m,t:150,lim:150,pay:m==='nattings'?48000:m==='sex'?45000:25000,drop};
  const dWho=noteSturlaVisit();spawnSturlaDoor(dWho,true);
  plotGpsTo(drop.x,drop.y,tr('Akersgata 55 · 05:00 Rotary Press'),true);
  addHeat(stars,m==='nattings'?'Unpaid Grønland & Løkka hash tabs tipped off patrol — Yousef Hadaoui traded krita-nattings for a Sturla op-ed and is bolting for Akersgata 55 in a VW e-Up!!':'Løvebakken’s whip office alerted Henlegg — stop Hannah Bull Thorvik’s coupé before that op-ed reaches Akersgata 55!',stars);
  spawnCop(true);
  say(tr(m==='nattings'?'05:00 Nattings Op-Ed Run — race your VW e-Up! to Akersgata 55!':'05:00 Gold Op-Ed Run — deliver Sturla’s manuscript to Akersgata 55!'),3200);
  return true;
}

function stepGullkronikk(dt){
  const gl=G.gull;if(!gl||S.mode!=='free')return;
  gl.t-=dt;
  if(gl.t<=0){
    G.gull=null;
    say(tr(gl.mode==='borgli'?'Filmens Hus courier missed — Peder Paragraf served his injunction!':'05:00 press deadline missed in Akersgata!'),2800);
    return;
  }
  if(!pl.tun&&!pl.ride&&pl.car&&!light(pl.car)&&hyp(gl.drop.x-pl.x,gl.drop.y-pl.y)<26&&hyp(pl.vx,pl.vy)<9){
    G.gull=null;
    mem.cash=(mem.cash||0)+gl.pay;
    ensureSturlaDoorState();
    if(gl.mode==='lie'||gl.mode==='borgli'){
      const isLie=gl.mode==='lie';
      mem.pActs.sturlaDoorRun[gl.mode]=true;
      if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullmanus'))mem.talk.topics.push('gullmanus');
      if(isLie&&mem.talk){mem.talk.metacog=true;mem.talk.calm=true}
      gainSkill('street',5);gainSkill('drive',3);
      quashHalfHeat();dropHeat();S.gps=gpsRt=null;gpsK='';
      if(mem.persona==='yousef')chargeYousefEup(100);
      const story=buildSturlaDoorStory(gl.mode,gl.pay,Math.max(1,Math.round((gl.lim||150)-gl.t)));
      mem.lastStory=story;keep();
      if(typeof Sound!=='undefined')Sound.noirWin?.(1);
      say(tr(isLie?'Anders Danielsen Lie’s Rx Gold Op-Ed printed in Akersgata 55!':'Kristoffer Borgli’s Gold Screenplay delivered to Filmens Hus!')+' +'+kr(gl.pay),3400);
      openFrontPage(story);
      return;
    }
    mem.pActs.gullPrinted=gl.mode;
    if(gl.mode==='sex'||gl.mode==='nattings')quashHalfHeat();
    dropHeat();S.gps=gpsRt=null;gpsK='';
    const isNat=gl.mode==='nattings';
    if(isNat){
      mem.pActs.yousefOpEds=(mem.pActs.yousefOpEds||0)+1;
      mem.pActs.yousefVoucher=(mem.pActs.yousefVoucher||0)+1;
      mem.pActs.krita=[];mem.pActs.gullkronikk='';
      chargeYousefEup(100);
      if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('yousefgigs'))mem.talk.topics.push('yousefgigs');
    }
    const headKey=isNat?'STURLA’S NATTINGS OP-ED HUMILIATES OSLO ELITE':gl.mode==='sex'?'THE GOLD OP-ED THAT SHATTERED LØVEBAKKEN':'LEAKED OP-ED SHAKES LØVEBAKKEN CAUCUS';
    const subKey=isNat?'Fuelled by hash scored on credit across half of Oslo by Yousef Hadaoui — Sturla Haugsgjerd’s gold pen turns unpaid street smoke into front-page dynamite':gl.mode==='sex'?'Ghostwritten at dawn by Sturla Haugsgjerd’s gold pen — Hannah Bull Thorvik’s ruthless St. Hanshaugen bargain sinks the harbour rider':'Last-minute Blindern column forces Frank Løvebakken onto the defensive before the 09:00 harbour vote';
    const story={paper:'aften',alias:isNat?'Yousef Hadaoui':'Hannah Bull Thorvik',head:tr(headKey).toUpperCase(),sub:tr(subKey),headPre:'',headKey,subKey,pay:gl.pay,stars:gl.mode==='sex'?3:2,time:fmt(Math.max(1,Math.round(150-gl.t))),area:'Akersgata 55',car:isNat?'VW e-Up!':'Salander Night Coupé',mode:isNat?'Nattings Op-Ed':'Gold Op-Ed'};
    if(!isNat&&mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullkarriere'))mem.talk.topics.push('gullkarriere');
    mem.lastStory=story;keep();
    if(typeof Sound!=='undefined')Sound.noirWin?.(1);
    say(tr(isNat?'Nattings Op-Ed printed in Akersgata 55!':'Gold Op-Ed printed in Akersgata 55!')+' +'+kr(gl.pay),3400);
    openFrontPage(story);
  }
}

function openRonjaDjCard(){
  if(st.playing)st.hold=true;
  const closeIt=()=>{card(null);if(st.playing)st.hold=false};
  const t0=performance.now();
  card(c=>{
    c.classList.remove('boardCard');
    c.append(
      renderNoirSceneCanvas('vip_club'),
      el('p','over','Torggata Loft & Youngstorget VIP Booth · 02:35 AM · Hannah Bull Thorvik'),
      el('h2','','Resident VIP DJ · Gaute’s Velvet Booth'),
      el('p','ask','−10 Honor · +6 Streetwise · +4 Signal · +42 000 kr Cash + 10 000 kr/min DJ Fee'),
      el('p','rules','Crimson neon bleeds through the blinds of Gaute Drevdal’s Torggata loft before you step behind the Youngstorget VIP decks at 02:35 AM. Gaute thinks he just booked Oslo’s coolest dark-techno resident; he never notices the tiny packet-sniffer tucked under the Pioneer mixer scraping every Tjuvholmen financier and Løvebakken advisor behind his velvet rope.'));
    const B=el('div','btns'),
      go=el('button','pri'),
      cl=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Spin 02:30 VIP Set (Intercept Guestlist Courier)'));
    go.onclick=()=>startRonjaDjRun();
    cl.onclick=closeIt;
    B.append(go,cl);c.append(B);
    return k=>{
      if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
      if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){startRonjaDjRun();return true}
    };
  });
  return true;
}

function startRonjaDjRun(){
  if(!st.ready)return false;
  ensurePlaces();
  G.launchTok=(G.launchTok||0)+1;
  stopGpsFollow(true);if(st.map)O.act.map(false);
  selectPersona('ronja',false);
  const cx=CORNERS?.drevdal?.x??18,cy=CORNERS?.drevdal?.y??735;
  if(!st.playing||S.mode!=='free')startFreeNight({x:cx,y:cy});
  else{
    if(He.on)He.stop();if(Fn.on())Fn.stop();
    dropHeat();
    const q=snapRoad(cx,cy,140),rp=PERSONAS.find(p=>p.id==='ronja');
    panel(null);st.ff=false;G.jump=null;pl.air=false;
    pl.reset();city.clear();O.restock();
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:spawnFromSpec(rp.car)});
    city.siren=false;O.noirTeleport=true;G.body=100;
    armPlayerHooks();
  }
  card(null);st.hold=false;
  G.gull=null;G.raid=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;
  const pay=132000,lbl='Youngstorget DJ Booth: VIP USB Courier',foe=spawnAIStreetCar(115,225,0,[.20,.08,.26],78,18.1);
  G.event={kind:'courier',foe,pay,lbl,t:95};
  plotGpsTo(foe.x,foe.y,tr(lbl),true);
  setRadio('Sniffed off Gaute’s VIP DJ mixer Wi-Fi: a panicked Tjuvholmen fixer bolted from Torggata with an encrypted guestlist USB — ram his coupé!',true);
  say(tr(lbl)+' · '+kr(pay),3200);
  return true;
}

function openVibekeTapeCard(){
  if(st.playing)st.hold=true;
  const closeIt=()=>{card(null);if(st.playing)st.hold=false};
  const t0=performance.now();
  card(c=>{
    c.classList.remove('boardCard');
    c.append(
      renderNoirSceneCanvas('akersgata'),
      el('p','over','Akersgata 55 · 5th Floor Chief Editor’s Office · 04:32 AM'),
      el('h2','','The Sealed Bhatti PST Wiretap · Cover-Up'),
      el('p','ask','−12 Honor · +6 Streetwise · +4 Stealth · −25% All-Oslo District Heat & +148 000 kr Tape Intercept'),
      el('p','rules','Years before you took the Chief Editor’s chair in Akersgata 55, a PST wiretap on Arfan Bhatti recorded your voice after midnight. You told the board it was deep-cover source work — and tonight Deputy Chief Aslak Henlegg pulled the unredacted cassette to blackmail Akersgata off Fjordvask. Take the Akersgata Press GT and ram Henlegg’s courier before that tape reaches a rival desk!'));
    const B=el('div','btns'),
      go=el('button','pri'),
      cl=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Hunt Down the Bhatti PST Tape Courier'));
    go.onclick=()=>startVibekeTapeRun();
    cl.onclick=closeIt;
    B.append(go,cl);c.append(B);
    return k=>{
      if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
      if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){startVibekeTapeRun();return true}
    };
  });
  return true;
}

function startVibekeTapeRun(){
  if(!st.ready)return false;
  ensurePlaces();
  G.launchTok=(G.launchTok||0)+1;
  stopGpsFollow(true);if(st.map)O.act.map(false);
  selectPersona('vibeke',false);
  const cx=CORNERS?.akersgata?.x??-420,cy=CORNERS?.akersgata?.y??290;
  if(!st.playing||S.mode!=='free')startFreeNight({x:cx,y:cy});
  else{
    if(He.on)He.stop();if(Fn.on())Fn.stop();
    dropHeat();
    const q=snapRoad(cx,cy,140),vp=PERSONAS.find(p=>p.id==='vibeke');
    panel(null);st.ff=false;G.jump=null;pl.air=false;
    pl.reset();city.clear();O.restock();
    Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:spawnFromSpec(vp.car)});
    city.siren=false;O.noirTeleport=true;G.body=100;
    armPlayerHooks();
  }
  card(null);st.hold=false;
  G.gull=null;G.raid=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;
  const pay=148000,lbl='Akersgata Cover-Up: Bhatti PST Tape Courier',foe=spawnAIStreetCar(115,225,0,[.32,.10,.14],80,18.2);
  G.event={kind:'courier',foe,pay,lbl,t:95};
  plotGpsTo(foe.x,foe.y,tr(lbl),true);
  setRadio('Aslak Henlegg’s courier bolted toward Sentrum with the unredacted Bhatti PST wiretap — ram his sedan and shred the tape!',true);
  say(tr(lbl)+' · '+kr(pay),3200);
  return true;
}

function chargeYousefEup(pct=100){
  G.eupBat=clamp(pct,0,100);
  G.eupIdle=0;
  if(pl.car&&isEupCar(pl.car))pl.car.eupBat=G.eupBat;
  return G.eupBat;
}
function stepYousefEup(dt){
  if(mem.persona!=='yousef')return;
  if(yousefLocked()&&pl.car&&!light(pl.car)&&!isEupCar(pl.car)){
    pl.car=spawnYousefEup(true);city.siren=false;
  }
  if(!pl.car||!isEupCar(pl.car)||pl.down||pl.wet)return;
  if(!Number.isFinite(G.eupBat))G.eupBat=Number.isFinite(pl.car.eupBat)?clamp(pl.car.eupBat,0,100):100;
  const sp=hyp(pl.vx,pl.vy),dist=sp*dt;
  if(dist>.04){
    const old=G.eupBat;
    G.eupBat=Math.max(0,old-(dist/2300)*100*(pl.car.dark?.85:1));
    pl.car.eupBat=G.eupBat;
    if(old>25&&G.eupBat<=25){
      setRadio('VW e-Up! range warning (25% battery — ~550 m left)! Stop by any transit sign, front or workshop to charge!',false);
      say(tr('VW e-Up! low battery (25%) — stop by a transit sign, front or workshop to charge!'),2800);
    }else if(old>0&&G.eupBat<=0){
      setRadio('VW e-Up! battery at 0% — turtle mode (20 km/h)! Brake curb-side to plug into an Oslo street-lamp!',true);
      say(tr('VW e-Up! battery empty (0%) — turtle mode! Brake curb-side to charge!'),3200);
    }
  }
  if(G.eupBat<=0&&sp>5.4){const f=5.4/sp;pl.vx*=f;pl.vy*=f}
  if(sp<1.6&&!pl.tun){
    const nearCh=(SHOPS||[]).some(w=>hyp(w.x-pl.x,w.y-pl.y)<32)||(FRONTS||[]).some(f=>hyp(f.x-pl.x,f.y-pl.y)<32)||bus.here(pl.x,pl.y).length>0;
    if(nearCh&&G.eupBat<100){
      const prevB=G.eupBat;
      G.eupBat=Math.min(100,G.eupBat+dt*42);pl.car.eupBat=G.eupBat;G.eupIdle=0;
      if(prevB<99.5&&G.eupBat>=100){
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('VW e-Up! charged to 100% at Oslo street charger!'),2400);
      }
      return;
    }
    if((G.eupBat<=0||(G.eupIdle>1.8&&G.eupBat<45))&&sp<1.1){
      G.eupIdle=(G.eupIdle||0)+dt;
      if(G.eupIdle>1.8){
        G.eupBat=Math.min(45,G.eupBat+dt*26);pl.car.eupBat=G.eupBat;
        if(G.eupBat>=44.5){
          G.eupBat=45;pl.car.eupBat=45;G.eupIdle=0;
          if(typeof Sound!=='undefined')Sound.safe?.();
          say(tr('Emergency street-lamp charge (45%) — stop by a transit sign or workshop for 100%!'),2600);
        }
      }
      return;
    }
  }
  G.eupIdle=0;
}

const yousefNffYield=()=>mem.persona==='yousef'?Math.min(mem.pActs?.yousefGigs?.nff||0,5)*8000:0;
function yousefGigPayPreview(gigId){
  const g0=mem.pActs?.yousefGigs||{},extra=Math.max(0,(mem.pActs?.yousefBags||1)-1);
  if(gigId==='minister')return 75000+extra*10000+Math.min(g0.minister||0,5)*15000;
  if(gigId==='nff')return 95000+extra*12000+Math.min(g0.nff||0,5)*15000;
  return 145000+extra*18000+Math.min(g0.nammo||0,6)*25000;
}
function chooseYousefGig(gigId){
  if(gigId!=='minister'&&gigId!=='nff'&&gigId!=='nammo')return{ok:false,why:tr('Invalid gig choice.')};
  if(!mem.pActs)mem.pActs={gullkronikk:'',gullPrinted:'',gullCareer:'',bookAdv:false,krita:[],nattings:0,yousefOpEds:0,yousefVoucher:0,yousefBags:1,yousefGigs:{minister:0,nff:0,nammo:0},yousefLastGig:''};
  if((mem.pActs.yousefVoucher||0)<1)return{ok:false,why:tr('Feed Sturla krita-nattings and print a new 05:00 Gold Op-Ed in Akersgata first!')};
  if(!mem.pActs.yousefGigs||typeof mem.pActs.yousefGigs!=='object')mem.pActs.yousefGigs={minister:0,nff:0,nammo:0};
  const pay=yousefGigPayPreview(gigId);
  mem.pActs.yousefVoucher=Math.max(0,(mem.pActs.yousefVoucher||1)-1);
  mem.pActs.yousefGigs[gigId]=(mem.pActs.yousefGigs[gigId]||0)+1;
  mem.pActs.yousefLastGig=gigId;
  mem.cash=(mem.cash||0)+pay;
  chargeYousefEup(100);
  if(gigId==='minister'){
    addHonor(6);gainSkill('street',4);quashHalfHeat();dropHeat();
  }else if(gigId==='nff'){
    addHonor(2);gainSkill('street',4);
  }else{
    addHonor(-8);gainSkill('street',5);
  }
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('yousefgigs'))mem.talk.topics.push('yousefgigs');
  keep();
  if(typeof Sound!=='undefined')Sound.noirWin?.(1);
  if(st.playing){
    const msg=gigId==='minister'?tr('Met the Minister of Culture! Oslo district heat halved & +6 Honor!'):gigId==='nff'?tr('Signed NFF TV series at Ullevaal! +8 000 kr/min TV royalty!'):tr('Hosted Nammo corporate defence gala! Maximum payout (−8 Honor)!');
    say(msg+' +'+kr(pay),3400);
  }
  return{ok:true,gig:gigId,pay,cash:mem.cash,vouchers:mem.pActs.yousefVoucher,count:mem.pActs.yousefGigs[gigId]};
}
function buildYousefGigBox(onPick,forceShow=false,onClose=null){
  const v=mem.pActs?.yousefVoucher||0,opEds=mem.pActs?.yousefOpEds||0;
  if((v<1&&opEds<1)||(!forceShow&&mem.persona!=='yousef'))return null;
  const g0=mem.pActs?.yousefGigs||{minister:0,nff:0,nammo:0},last=mem.pActs?.yousefLastGig||'',bags=mem.pActs?.yousefBags||1,roy=Math.min(g0.nff||0,5)*8000;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Yousef Hadaoui · Cash In Sturla’s Nattings Op-Ed (Repeatable Hustle)')),
    el('p','',v>0?`${tr('All of Oslo thinks you wrote Sturla’s razor-sharp 05:00 op-ed! Pick how to cash it in')} (${v} ${tr('unclaimed op-ed')}, ${bags} ${tr('nattings fed to Sturla')}):`:`${tr('Op-Eds cashed in')}: ${opEds} · ${tr('Culture Minister')} ×${g0.minister||0} · ${tr('NFF TV Series')} ×${g0.nff||0}${roy?' (+'+kr(roy)+'/min)':''} · ${tr('Nammo MC')} ×${g0.nammo||0}. ${tr('Drive your short-range VW e-Up! out to score fresh hash on tab and dope Sturla again!')}`));
  const grid=el('div','choiceBtns');
  if(v>0){
    const opts=[
      {id:'minister',n:'Meet the Minister of Culture · Grubbegata',pay:yousefGigPayPreview('minister'),sub:`+${kr(yousefGigPayPreview('minister'))} · ${tr('+6 Honor & halves all Oslo district heat')} (×${(g0.minister||0)+1})`},
      {id:'nff',n:'TV Series for the Football Association (NFF)',pay:yousefGigPayPreview('nff'),sub:`+${kr(yousefGigPayPreview('nff'))} · ${tr('+8 000 kr/min passive TV royalty & +2 Honor')} (${tr('Season')} ${(g0.nff||0)+1})`},
      {id:'nammo',n:'Master of Ceremonies for Nammo · Defence Gala',pay:yousefGigPayPreview('nammo'),sub:`+${kr(yousefGigPayPreview('nammo'))} · ${tr('Max corporate payout · −8 Honor')} (#${(g0.nammo||0)+1})`}];
    for(const o of opts){
      const b=el('button','cbtn'+(last===o.id?' on':''));b.type='button';
      b.append(el('b','',tr(o.n)),el('small','',o.sub));
      b.onclick=()=>{if(chooseYousefGig(o.id).ok)onPick?.()};
      grid.append(b);
    }
  }else{
    const b1=el('button','cbtn on');b1.type='button';
    const hasStash=(mem.pActs?.nattings||0)>0;
    b1.append(
      el('b','',tr(hasStash?'VW e-Up! GPS: Drive Stash Back to Sturla Haugsgjerd':'VW e-Up! GPS: Score Fresh Nattings on Tab Across Oslo')),
      el('small','',tr('Oslo tabs reset after every 05:00 front page — feed Sturla more nattings to stack bigger Nammo, NFF & Minister payouts!')));
    b1.onclick=()=>{
      if(onClose)onClose();else{card(null);st.hold=false}
      if(hasStash)plotGpsTo(-1310,3220,tr('Sturla Haugsgjerd · Nattings Op-Ed'),true);
      else plotGpsTo(646,224,tr('Grønland Torg · Svart Humor'),true);
    };
    grid.append(b1);
  }
  box.append(grid);
  return box;
}

const ronjaOpEdPrinted=()=>mem.pActs?.gullPrinted==='sex'||mem.pActs?.gullPrinted==='meta';
const ronjaColumnYield=()=>mem.persona==='ronja'&&mem.pActs?.gullCareer==='morgenbladet'?12000:0;
const ronjaDjYield=()=>mem.persona==='ronja'&&mem.pActs?.ronjaDj==='sex'?10000:0;
const hannahFameYield=()=>mem.persona==='ronja'&&mem.pActs?.hannahFame?8000:0;
const babyDanceYield=()=>mem.persona==='baby'&&mem.pActs?.babyArc==='corner'?9000:0;
const vibekePressYield=()=>mem.persona==='vibeke'&&mem.pActs?.vibekeAffair==='confess'?11000:0;
function triggerHannahMdmaRush(src='drevdal'){
  G.mdmaT=75;G.mdmaSrc=src;G.turboT=Math.max(G.turboT||0,3.2);G.turboCd=0;
  if(pl.car&&!light(pl.car)&&!isEupCar(pl.car)){pl.car.turbo=true;pl.puff=1}
  return G.mdmaT;
}
function stepHannahMdma(dt){
  if(!(G.mdmaT>0))return;
  const ok=(mem.persona==='ronja'&&G.mdmaSrc!=='lift')||(mem.persona==='baby'&&G.mdmaSrc==='lift');
  if(!ok){G.mdmaT=0;G.mdmaSrc='';if(G.turboT>0&&!O.touch.f)G.turboT=0;return}
  G.mdmaT-=dt;
  if(pl.car&&!light(pl.car)&&!isEupCar(pl.car))pl.puff=1;
  if(G.mdmaT<=0){
    const wasLift=G.mdmaSrc==='lift';
    G.mdmaT=0;G.mdmaSrc='';if(G.turboT>0&&!O.touch.f)G.turboT=0;
    say(tr(wasLift?'Final dance rush fading — nobody puts Baby in a corner.':'MDMA rush fading — back to cold Oslo rain.'),2400);
  }
}
function chooseRonjaCareer(choiceId){
  if(!ronjaOpEdPrinted()||(choiceId!=='morgenbladet'&&choiceId!=='book'))return{ok:false,why:tr('Print Sturla’s Gold Op-Ed in Akersgata 55 first!')};
  if(!mem.pActs)mem.pActs={gullkronikk:'sex',gullPrinted:'sex',gullCareer:'',bookAdv:false,ronjaDj:'',ronjaDjPay:false,hannahMdma:{drevdal:'',sturla:'',forfatter:''},hannahMdmaPaid:{drevdal:false,sturla:false,forfatter:false},hannahFame:false,hannahFamePaid:false,babyArc:'',babyPaid:false,vibekeAffair:'',vibekePaid:false,krita:[],nattings:0,yousefOpEds:0,yousefVoucher:0,yousefBags:1,yousefGigs:{minister:0,nff:0,nammo:0},yousefLastGig:''};
  const prev=mem.pActs.gullCareer||'';
  mem.pActs.gullCareer=choiceId;
  let advance=0;
  if(choiceId==='book'&&!mem.pActs.bookAdv){
    mem.pActs.bookAdv=true;
    advance=90000;
    mem.cash=(mem.cash||0)+advance;
  }
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('gullkarriere'))mem.talk.topics.push('gullkarriere');
  if(prev!==choiceId)gainSkill('street',choiceId==='book'?5:4);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  if(st.playing)say(choiceId==='morgenbladet'?tr('Hannah signed as Morgenbladet commentator (+12 000 kr/min & press card on G)!'):tr('Hannah signed Sehesteds plass Book Contract!')+(advance?' +'+kr(advance):''),3200);
  return{ok:true,career:choiceId,advance,cash:mem.cash};
}
function buildRonjaCareerBox(onPick,forceShow=false){
  if(!ronjaOpEdPrinted()||(!forceShow&&mem.persona!=='ronja'))return null;
  const cur=mem.pActs?.gullCareer||'',advDone=!!mem.pActs?.bookAdv;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Hannah Bull Thorvik · Cash In Sturla’s Gold Op-Ed (08:00 Offers)')),
    el('p','',tr('All of Oslo believes the small-town prodigy wrote that razor-sharp 05:00 op-ed herself. Morgenbladet’s culture desk and Sehesteds plass publishers are both calling — how does Hannah cash it in?')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='morgenbladet'?' on':''));b1.type='button';
  b1.append(
    el('b','',(cur==='morgenbladet'?'✓ ':'')+tr('Commentator Job at Morgenbladet')),
    el('small','',tr('+12 000 kr/min column fee in Free Night · Press G for Morgenbladet press card (−1★) & ministry leaks')));
  b1.onclick=()=>{if(chooseRonjaCareer('morgenbladet').ok)onPick?.()};
  const b2=el('button','cbtn'+(cur==='book'?' on':''));b2.type='button';
  b2.append(
    el('b','',(cur==='book'?'✓ ':'')+tr('Book Contract at Sehesteds plass · Litteraturhuset')),
    el('small','',tr(advDone?'Advance claimed (+90 000 kr) · +20% Løvebakken/Brage/Press pay, −25% Lawyer & press G for proof run':'+90 000 kr instant publisher advance · +20% Løvebakken/Brage/Press pay, −25% Lawyer & press G for proof run')));
  b2.onclick=()=>{if(chooseRonjaCareer('book').ok)onPick?.()};
  grid.append(b1,b2);box.append(grid);
  return box;
}

function buildChoiceBox(cid,onPick){
  const spec=NOIR_CHOICES[cid];if(!spec)return null;
  const cur=mem.choices?.[cid]||'',box=el('div','choiceBox');
  box.append(el('strong','',tr(spec.title)),el('p','',tr(spec.desc)));
  const grid=el('div','choiceBtns');
  for(const o of spec.opts){
    const b=el('button','cbtn'+(cur===o.id?' on':''));b.type='button';
    b.append(el('b','',(cur===o.id?'✓ ':'')+tr(o.n)),el('small','',tr(o.sub)));
    b.onclick=()=>{if(makeNoirChoice(cid,o.id))onPick?.()};
    grid.append(b);
  }
  box.append(grid);
  return box;
}

function buildDistrictGrid(){
  const g=el('div','distGrid');
  for(const d of DISTRICTS){
    const h=distHeatOf(d.id),hot=h>=60,cell=el('div','distCell'+(hot?' hot':''));
    cell.append(el('b','',tr(d.short)),el('span','',hot?`${tr('Hot Zone')} (${h}%)`:`${tr('Calm')} (${h}%)`));
    g.append(cell);
  }
  return g;
}

// ---------- In-world Oslo Location Hubs (Grønland Basement, Akersgata 55, Tinghuset, Løvebakken, Aker Brygge ’86, Vaterland Night Guild, Oslo S, Line 0 corners, 10 Heists, 4 Fronts & 4 Workshops)
function openDossierCard(onBack){
  if(st.playing)st.hold=true;
  const closeIt=()=>{if(onBack){onBack();return}card(null);st.hold=false;G.hubCd=4};
  let clearedH=0;for(const h of HEISTS)if(mem.heists[h.id])clearedH++;
  const clearedW=Wire?Wire.clearedCount():Object.keys(mem.wire?.done||{}).length,totW=Wire?Wire.CHAPTERS.length:39;
  const pCur=curPersona();
  const t0=performance.now();
  card(c=>{
    c.append(
      renderNoirSceneCanvas('gronland_hq'),
      el('p','over','Grønland Basement · Case File'),
      el('h2','','Oslo Noir Dossier'),
      el('p','ask',`${tr('Playing as')}: ${tr(pCur.short)} · ${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Fronts')}: +${kr(frontYield()+ronjaColumnYield()+ronjaDjYield()+hannahFameYield()+babyDanceYield()+vibekePressYield()+yousefNffYield())}/min`));
    if(mem.persona==='yousef'){
      const yb=buildYousefGigBox(()=>openDossierCard(onBack),false,closeIt);
      if(yb)c.append(yb);
    }else if(mem.persona==='vibeke'||mem.persona==='ronja'||mem.persona==='baby'){
      const pSlot=el('div','');
      const fillP=t=>{
        if(!t||!pSlot.isConnected||pSlot.childElementCount)return;
        const b=mem.persona==='vibeke'?t.buildVibekeAffairBox(()=>openDossierCard(onBack)):mem.persona==='ronja'?t.buildAnneHoltBox?.(()=>openDossierCard(onBack)):t.buildBabyDanceBox?.(()=>openDossierCard(onBack));
        if(b)pSlot.append(b);
      };
      if(Talk)fillP(Talk);
      else ensureTalk().then(fillP);
      c.append(pSlot);
    }
    const ab=el('div','aliasBox'),lb=el('label','','Callsign'),inpEl=el('input','');
    inpEl.maxLength=20;inpEl.placeholder=tr('Night driver');inpEl.value=mem.alias||'';inpEl.spellcheck=false;
    inpEl.oninput=inpEl.onchange=()=>{mem.alias=inpEl.value.trim().slice(0,20);keep()};
    inpEl.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeIt()}
      else if(e.key==='Enter'){e.preventDefault();inpEl.blur()}
    });
    ab.append(lb,inpEl);c.append(ab);
    const rpgSlot=el('div','');
    if(Talk)rpgSlot.append(Talk.buildRpgBox(()=>openDossierCard(onBack)));
    else ensureTalk().then(t=>{if(t&&rpgSlot.isConnected&&!rpgSlot.childElementCount)rpgSlot.append(t.buildRpgBox(()=>openDossierCard(onBack)))});
    c.append(rpgSlot);
    const sg=el('div','statGrid');
    for(const[v,l]of[
      [clearedW+' / '+totW,'Line 0 chapters'],
      [clearedH+' / '+HEISTS.length,'Heists cleared'],
      [kr(Math.max(mem.shiftBest||0,mem.spanerBest||0)),'Best shift'],
      [fmt(mem.survBest||0),'Longest 5★ chase'],
      [(mem.cases?.length||0)+' / '+CASES_RAW.length,'Noir briefcases'],
      [(mem.jumps?.length||0)+' / '+RAMPS_RAW.length,'Stunt jumps']]){
      const d=el('div','');d.append(el('b','',v),el('span','',tr(l)));sg.append(d);
    }
    c.append(sg,buildDistrictGrid());
    const B=el('div','btns'),bd=el('button','pri','The Wire Board'),ng=el('button','sec','The Night Guild'),fp=el('button','sec','Akersgata Press'),cl=el('button','sec','Close');
    bd.onclick=()=>ensureWire().then(w=>w?.openBoard(null,()=>openDossierCard(onBack)));
    ng.onclick=()=>ensureTalk().then(t=>t?.openGuild(()=>openDossierCard(onBack)));
    fp.onclick=()=>openFrontPage(null,()=>openDossierCard(onBack));
    cl.onclick=closeIt;
    B.append(bd,ng,fp,cl);c.append(B);
    return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
  });
}

function openGronlandHub(){
  if(!st.ready)return;
  const tok=G.launchTok;
  if(!Wire){ensureWire().then(w=>{if(w&&G.launchTok===tok&&S.mode==='free')openGronlandHub()});return}
  if(mem.persona==='yousef'&&!Talk){ensureTalk().then(t=>{if(t&&G.launchTok===tok&&S.mode==='free')openGronlandHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  let open=true;
  const closeIt=()=>{open=false;card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const clearedW=Wire?Wire.clearedCount():0,totW=Wire?Wire.CHAPTERS.length:39,isKari=mem.persona==='kari',isYousef=mem.persona==='yousef';
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('gronland_hq'),
        el('p','over',isKari?'Grønland Police Station · Playing as Kari Spaner':isYousef?'Grønland & Bøler · Playing as Yousef Hadaoui':'Grønland Police Station · Basement'),
        el('h2','','Kari Spaner · Project Cross'),
        el('p','ask',`${clearedW} / ${totW} ${tr('chapters cleared')} · ${tr('Best shift')}: ${kr(mem.spanerBest||0)}`),
        el('p','rules','Kari Spaner’s corkboard maps every thread between Grønland, Tjuvholmen, City Hall and Akersgata 55. Inspect intercepted wiretaps on The Wire Board, take the unmarked interceptor out for Project Cross, or talk to Yousef Hadaoui from Svart Humor outside on Grønland Torg.'),
        buildDistrictGrid(),
        buildChoiceBox('law_angle',draw));
      if(isYousef){
        const yb=buildYousefGigBox(draw,false,closeIt);
        if(yb)c.append(yb);
      }
      if(isYousef&&Talk){
        const kb=Talk.buildYousefKritaBox('gronland_torg',draw,closeIt);
        if(kb)c.append(kb);
      }
      const B=el('div','btns'),
        bd=el('button','pri','The Wire Board'),
        pb=el('button','sec',isKari?'Switch to The Shadow':'Play as Kari Spaner'),
        yb=el('button','sec',isYousef?'Switch to The Shadow':'Play as Yousef Hadaoui'),
        sp=el('button','sec','Undercover Shift · Project Cross'),
        ds=el('button','sec','Oslo Noir Dossier'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      bd.onclick=()=>Wire?.openBoard('kari',openGronlandHub);
      pb.onclick=()=>{selectPersona(isKari?'shadow':'kari',false);draw()};
      yb.onclick=()=>{selectPersona(isYousef?'shadow':'yousef',false);draw();if(mem.persona==='yousef'&&!Talk)ensureTalk().then(t=>{if(t&&open&&G.launchTok===tok&&S.mode==='free'&&document.body.classList.contains('carded'))draw()})};
      sp.onclick=startSpanerShift;
      ds.onclick=()=>openDossierCard(openGronlandHub);
      sh.onclick=()=>shareNoirHash('hub=gronland_hq');
      cl.onclick=closeIt;
      B.append(bd,pb,yb);
      if(!isKari){
        const tk=el('button','sec','Ask Kari Spaner …');
        tk.onclick=()=>openTalkWith('kari',openGronlandHub);
        B.append(tk);
      }
      if(!isYousef){
        const yt=el('button','sec','Ask Yousef Hadaoui …');
        yt.onclick=()=>openTalkWith('yousef',openGronlandHub);
        B.append(yt);
      }else{
        const sg=el('button','sec','GPS: Sturla Haugsgjerd · Nattings Op-Ed');
        sg.onclick=()=>{closeIt();plotGpsTo(CORNERS.sturla.x,CORNERS.sturla.y,tr('Sturla Haugsgjerd · Nattings Op-Ed'),true)};
        B.append(sg);
      }
      B.append(sp,ds,sh,cl);
      c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){Wire?.openBoard('kari',openGronlandHub);return true}
      };
    });
  };
  draw();
}

function openWireArcHub(actId,title,nodeId){
  if(!st.ready)return;
  const tok=G.launchTok;
  if(!Wire){ensureWire().then(w=>{if(w&&G.launchTok===tok&&S.mode==='free')openWireArcHub(actId,title,nodeId)});return}
  const needTalk=()=>(nodeId==='sturla'&&(mem.persona==='ronja'||mem.persona==='yousef'))||(nodeId==='ronja'&&mem.persona==='ronja')||(mem.persona==='baby'&&(nodeId==='preben'||nodeId==='ari'||nodeId==='jorgen'||nodeId==='omar'));
  if(needTalk()&&!Talk){ensureTalk().then(t=>{if(t&&G.launchTok===tok&&S.mode==='free')openWireArcHub(actId,title,nodeId)});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  let open=true;
  const closeIt=()=>{
    open=false;
    if(nodeId==='sturla'&&st.playing&&S.mode==='free'){
      const who=noteSturlaVisit();spawnSturlaDoor(who,false);openSturlaDoorCard(who);
      return;
    }
    card(null);st.hold=false;G.hubCd=4.5;
  };
  const sceneKey=nodeId==='preben'?'vice':nodeId==='ronja'?'lovebakken':nodeId==='jorgen'?'jordal':nodeId==='ari'?'lokka':nodeId==='sturla'?'blindern':'vaterland';
  const playMap={ronja:'Play as Hannah Bull Thorvik',omar:'Play as KingSkurkOne',ari:'Play as Ari Bajgora',sturla:'Play as Sturla Haugsgjerd',preben:'Play as Preben «Pastell»'};
  const draw=()=>{
    const chs=Wire.CHAPTERS.filter(x=>x.act===actId);
    const nxt=chs.find(x=>!mem.wire?.done?.[x.id])||chs[0];
    const isMe=!!playMap[nodeId]&&mem.persona===nodeId;
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas(sceneKey),
        el('p','over',nodeId==='preben'?'Summer 1986 · Aker Brygge & Oslofjorden':isMe?(nodeId==='ronja'?'Bygda → Stortinget T · Playing as Hannah Bull Thorvik':nodeId==='omar'?'Vaterland · 501 Street Code · Playing as KingSkurkOne':`${tr('Playing as')}: ${tr(curPersona().short)}`):'Line 0 · Oslo Street Contact'),
        el('h2','',title),
        el('p','dim',nodeId==='preben'?'June 1986: pastel linen jackets, Simonsen NMT-450 phones and 70 km/h offshore speedboats across neon-lit Oslofjorden.':isMe&&nodeId==='ronja'?'Discovered in a small town by Sturla Haugsgjerd, your encrypted ThinkPad is live under Stortinget T. Run H1–H3 as Oslo’s Zoe Barnes, revolver-interview Anne Holt for instant fame, or visit Sturla & Gaute after midnight.':'Choose a chapter from this storyline, or inspect the wiretap thread on Kari Spaner’s board.'));
      if(nodeId==='omar'||nodeId==='jorgen')c.append(buildChoiceBox('street_code',draw));
      if(nodeId==='ronja'){
        c.append(buildChoiceBox('whip_leak',draw));
        if(mem.persona==='ronja'&&Talk){const ah=Talk.buildAnneHoltBox?.(draw);if(ah)c.append(ah)}
        if(ronjaOpEdPrinted()){const rcb=buildRonjaCareerBox(draw,true);if(rcb)c.append(rcb)}
      }
      if(nodeId==='preben')c.append(buildChoiceBox('vice_1986',draw));
      if(mem.persona==='baby'&&(nodeId==='preben'||nodeId==='ari'||nodeId==='jorgen'||nodeId==='omar')&&Talk){
        const bb=Talk.buildBabyDanceBox?.(draw);
        if(bb)c.append(bb);
      }
      if(nodeId==='sturla'&&(mem.persona==='ronja'||mem.persona==='yousef')&&Talk){
        const db=Talk.buildSturlaDealBox(draw);
        if(db)c.append(db);
      }
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=Wire.isUnlocked(ch),cPay=Wire.payOf?Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');
        info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
        const meta=el('div','meta');
        meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),go=el('button','pri'),bd=el('button','sec','The Wire Board'),sh=el('button','sec','Share corner'),cl=el('button','sec','Back to the street');
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`));
      go.onclick=()=>Wire.briefChapter(nxt);
      bd.onclick=()=>Wire.openBoard(nodeId,()=>openWireArcHub(actId,title,nodeId));
      sh.onclick=()=>shareNoirHash('hub=wire_'+(nodeId==='preben'?'vice':nodeId));
      cl.onclick=closeIt;
      B.append(go);
      if(playMap[nodeId]){
        const pb=el('button','sec',isMe?'Switch to The Shadow':playMap[nodeId]);
        pb.onclick=()=>{selectPersona(isMe?'shadow':nodeId,false);draw();if(needTalk()&&!Talk)ensureTalk().then(t=>{if(t&&open&&G.launchTok===tok&&S.mode==='free'&&document.body.classList.contains('carded'))draw()})};
        B.append(pb);
      }
      if(!isMe){
        const tk=el('button','sec','Ask About …');
        tk.onclick=()=>openTalkWith(nodeId,()=>openWireArcHub(actId,title,nodeId));
        B.append(tk);
      }else if(nodeId==='ronja'){
        const ah=el('button','sec','Ask Anne Holt …'),sg=el('button','sec','GPS: Sturla Haugsgjerd · Gold Op-Ed'),dg=el('button','sec','GPS: Gaute Drevdal · VIP DJ Gig');
        ah.onclick=()=>openTalkWith('holt',()=>openWireArcHub(actId,title,nodeId));
        sg.onclick=()=>{closeIt();plotGpsTo(CORNERS.sturla.x,CORNERS.sturla.y,tr('Sturla Haugsgjerd · Gold Op-Ed'),true)};
        dg.onclick=()=>{closeIt();plotGpsTo(CORNERS.drevdal.x,CORNERS.drevdal.y,tr('Gaute Drevdal · VIP DJ Gig'),true)};
        B.append(ah,sg,dg);
      }
      if(nodeId==='sturla'){
        const ff=el('button','sec','Ask St. Hanshaugen Novelist …');
        ff.onclick=()=>openTalkWith('forfatter',()=>openWireArcHub(actId,title,nodeId));
        B.append(ff);
        if(hasVisitedSturla()){
          const dl=el('button','sec','In the Doorway: Anders Danielsen Lie …'),kb=el('button','sec','In the Doorway: Kristoffer Borgli …');
          dl.onclick=()=>openSturlaDoorCard('lie',()=>openWireArcHub(actId,title,nodeId));
          kb.onclick=()=>openSturlaDoorCard('borgli',()=>openWireArcHub(actId,title,nodeId));
          B.append(dl,kb);
        }
      }
      if(nodeId==='preben'){
        const vb=el('button','sec',viceOn()?'1986 Vice Sky: ON':'1986 Vice Sky: OFF');
        vb.onclick=()=>{toggleViceMode();draw()};
        B.append(vb);
      }
      B.append(bd,sh,cl);
      c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){Wire.briefChapter(nxt);return true}
      };
    });
  };
  draw();
}

function openAkersgataHub(){
  if(!st.ready)return;
  const tok=G.launchTok||0;
  if(!Wire){ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&S.mode==='free')openAkersgataHub()});return}
  if((mem.persona==='vibeke'||mem.persona==='ronja')&&!Talk){ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openAkersgataHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  let open=true;
  const closeIt=()=>{open=false;card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=Wire?Wire.CHAPTERS.filter(x=>x.act===-3):[],nxt=Wire?.nextOstliChapter(),isOstli=mem.persona==='ostli',isVibeke=mem.persona==='vibeke';
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('akersgata'),
        el('p','over',isVibeke?'Akersgata 55 · 5th Floor Chief Editor’s Office · Playing as Vibeke Vika':'Akersgata 55 · Chief Editor’s Floor & Night Newsroom'),
        el('h2','',isVibeke?'Vibeke Vika · Chief Editor of Akersgata 55':'Vibeke Vika · Kjetil Østli vs. Aslak Nore'),
        el('p','rules','Five floors above the rotary presses in Akersgata 55, Chief Editor Vibeke Vika rules dawn’s front page while crime reporter Kjetil Østli and west-side author Aslak Nore clash over sources — and Police Command threatens to leak sealed PST wiretaps of Vika’s secret past affair with Arfan Bhatti.'),
        buildChoiceBox('press_leak',draw));
      if(isVibeke&&Talk){
        const vb=Talk.buildVibekeAffairBox(draw);
        if(vb)c.append(vb);
      }
      if(mem.persona==='ronja'&&Talk){
        const ah=Talk.buildAnneHoltBox?.(draw);
        if(ah)c.append(ah);
      }
      if(mem.persona==='yousef'){
        const yb=buildYousefGigBox(draw,false,closeIt);
        if(yb)c.append(yb);
      }
      if(chs.length){
        const list=el('div','heistList');
        for(const ch of chs){
          const rec=mem.wire?.done?.[ch.id],open=Wire.isUnlocked(ch),cPay=Wire.payOf?Wire.payOf(ch):ch.pay;
          const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
          const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
          const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)));if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));else if(!open)meta.append(el('span','lock',tr('Locked')));
          b.append(el('b','',ch.num),info,meta);
          b.onclick=()=>Wire.briefChapter(ch);
          list.append(b);
        }
        c.append(list);
      }
      const B=el('div','btns'),
        fp=el('button','pri','Print Akersgata Front Page'),
        vb=el('button','sec',isVibeke?'Switch to The Shadow':'Play as Vibeke Vika'),
        pb=el('button','sec',isOstli?'Switch to The Shadow':'Play as Kjetil Østli'),
        tk=el('button','sec','Ask Østli / Nore …'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      fp.onclick=()=>openFrontPage(null,openAkersgataHub);
      vb.onclick=()=>{selectPersona(isVibeke?'shadow':'vibeke',false);draw();if(mem.persona==='vibeke'&&!Talk)ensureTalk().then(t=>{if(t&&open&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing)&&document.body.classList.contains('carded'))draw()})};
      pb.onclick=()=>{selectPersona(isOstli?'shadow':'ostli',false);draw()};
      tk.onclick=()=>openTalkWith(mem.choices?.press_leak==='nore'||isOstli?'nore':'ostli',openAkersgataHub);
      sh.onclick=()=>shareNoirHash('hub=akersgata');
      B.append(fp);
      if(nxt){
        const plBtn=el('button','sec',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`);
        plBtn.onclick=()=>Wire.briefChapter(nxt);
        B.append(plBtn);
      }
      B.append(vb,pb);
      if(!isVibeke){
        const vt=el('button','sec','Ask Vibeke Vika …');
        vt.onclick=()=>openTalkWith('vibeke',openAkersgataHub);
        B.append(vt);
      }
      B.append(tk,sh,cl);
      cl.onclick=closeIt;
      c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
}

function openTinghusetHub(){
  if(!st.ready)return;
  if(!Wire){const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&S.mode==='free')openTinghusetHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=Wire?Wire.CHAPTERS.filter(x=>x.act===-4):[],nxt=Wire?.nextPederChapter();
    const lCost=lawyerPrice(),anyHeat=DISTRICTS.some(d=>distHeatOf(d.id)>0);
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('tinghuset'),
        el('p','over','Oslo Courthouse · C. J. Hambros plass'),
        el('h2','','Peder Paragraf · Defence Counsel'),
        el('p','ask',`${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Lawyer Retainer')}: ×${mem.lawyer||0}`),
        el('p','rules','Star defence attorney Peder Paragraf turns east-side cash into spotless corporate EBITDA. Put him on retainer (press H during a chase to quash warrants, or keep 100% of your cash at arrest reception) or challenge district surveillance.'),
        buildDistrictGrid(),
        buildChoiceBox('law_angle',draw));
      const ret=el('button','gbtn'+((mem.lawyer||0)>=3?' own':''));ret.type='button';ret.style.width='100%';ret.style.margin='6px 0';
      ret.disabled=(mem.lawyer||0)>=3||(mem.cash||0)<lCost;
      ret.append(el('span','',`Lawyer Retainer (×${mem.lawyer||0})`),el('em','',(mem.lawyer||0)>=3?'Max':kr(lCost)));
      ret.onclick=()=>{
        const pr=lawyerPrice();
        if((mem.lawyer||0)>=3||(mem.cash||0)<pr)return;
        mem.cash-=pr;mem.lawyer=Math.min(3,(mem.lawyer||0)+1);keep();
        if(typeof Sound!=='undefined')Sound.safe?.();
        draw();
      };
      c.append(ret);
      if(anyHeat){
        const qBtn=el('button','gbtn');qBtn.type='button';qBtn.style.width='100%';qBtn.style.margin='4px 0 8px';
        qBtn.disabled=(mem.cash||0)<25000;
        qBtn.append(el('span','','Dismiss District Surveillance (clear all Hot Zones)'),el('em','',kr(25000)));
        qBtn.onclick=()=>{if(quashDistrictHeat())draw()};
        c.append(qBtn);
      }
      if(chs.length){
        const list=el('div','heistList');
        for(const ch of chs){
          const rec=mem.wire?.done?.[ch.id],open=Wire.isUnlocked(ch),cPay=Wire.payOf?Wire.payOf(ch):ch.pay;
          const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
          const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
          const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),...(rec?[el('span','done',tr('Cleared')+' · '+fmt(rec.t))]:[]));
          b.append(el('b','',ch.num),info,meta);
          b.onclick=()=>Wire.briefChapter(ch);
          list.append(b);
        }
        c.append(list);
      }
      const B=el('div','btns');
      if(nxt){
        const go=el('button','pri',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`);
        go.onclick=()=>Wire.briefChapter(nxt);B.append(go);
      }
      const tk=el('button','sec','Ask Peder Paragraf …'),sh=el('button','sec','Share corner'),cl=el('button','sec','Back to the street');
      tk.onclick=()=>openTalkWith('peder',openTinghusetHub);
      sh.onclick=()=>shareNoirHash('hub=tinghuset');
      cl.onclick=closeIt;
      B.append(tk,sh,cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
}

function openNightShiftHub(){
  if(!st.ready)return;ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{G.launchTok=(G.launchTok||0)+1;card(null);st.hold=false;G.hubCd=4.5};
  const t0=performance.now();
  card(c=>{
    c.append(
      renderNoirSceneCanvas('shift'),
      el('p','over','Jernbanetorget · Oslo Central Station'),
      el('h2','','Night Shift · Getaway Driver'),
      el('p','ask',tr('Best Night Shift')+': '+kr(mem.shiftBest||0)+(mem.choices?.street_code==='ring'?' · +15% '+tr('Ring Timetable'):'')),
      el('p','rules','Ten minutes behind the wheel across nocturnal Oslo. Pick up crews from hot crime scenes and drop them at safe houses — higher wanted stars multiply every payout.'));
    const B=el('div','btns'),go=el('button','pri'),sh=el('button','sec','Share corner'),cl=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Start Night Shift'));
    go.onclick=startNightShift;
    sh.onclick=()=>shareNoirHash('hub=night_shift');
    cl.onclick=closeIt;
    B.append(go,sh,cl);c.append(B);
    return k=>{
      if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
      if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){startNightShift();return true}
    };
  });
}

function openFrontCard(f){
  if(!st.ready||!f)return;
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const own=hasFront(f.id),price=frontPrice(f),hot=isHotDistrict(f.dist),effInc=frontIncOf(f),t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas(f.id==='burek'?'lokka':'front'),
        el('p','over','Oslo Front · Money Laundering'),
        el('h2','',f.n),
        el('p','ask',(own?tr('Owned'):kr(price))+' · +'+kr(effInc)+'/min'+(hot?' ('+tr('Hot Zone')+')':'')+' · '+tr('Free via Front')+': '+tr(f.perk)),
        el('p','rules',own?'This front launders night earnings every minute in Free Night, repairs +25% bodywork when you roll past, and covers all resprays and repairs at '+tr(f.perk)+'.':'Acquire this Oslo cash business through Peder Paragraf’s holding structure to launder passive income in Free Night and unlock 0 kr resprays and bodywork at '+tr(f.perk)+'.'));
      const B=el('div','btns');
      if(!own){
        const buy=el('button','pri',`${tr('Buy Front')} · ${kr(price)}`);
        buy.disabled=(mem.cash||0)<price;
        buy.onclick=()=>{if(buyFront(f.id))draw()};
        B.append(buy);
      }
      const sh=el('button','sec','Share corner'),cl=el('button',own?'pri':'sec','Back to the street');
      sh.onclick=()=>shareNoirHash('hub=front_'+f.id);
      cl.onclick=closeIt;
      B.append(sh,cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
}

function openLitteraturhusetHub(){
  if(!st.ready)return;
  if(!Wire){const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openLitteraturhusetHub()});return}
  if(mem.persona==='ronja'&&!Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openLitteraturhusetHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=Wire.CHAPTERS.filter(x=>x.act===-8),d1=chs[0],nxt=Wire.nextDehliChapter(),isMonica=mem.persona==='monica';
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('litteraturhuset'),
        el('p','over',isMonica?'Wergelandsveien 29 · Litteraturhuset · Playing as Monica Goksøyr':'Wergelandsveien 29 · Litteraturhuset'),
        el('h2','','Monica Goksøyr · The Key-Novel'),
        el('p','rules','Half of Litteraturhuset swears the celebrity psychologist in Monica Goksøyr’s Brage Prize novel is Lars Dehli from Wolfgang Wee Uncut, while old press hands swear it’s ex-Dagbladet photographer turned psychologist Richard Eriksen. Tjuvholmen is panicking over Chapter 4 — and since Goksøyr is a trained jurist, Peder Paragraf’s injunction failed cold.'),
        buildChoiceBox('brage_psy',draw));
      if(mem.persona==='ronja'&&Talk){
        const ah=Talk.buildAnneHoltBox?.(draw);
        if(ah)c.append(ah);
      }
      if(mem.persona==='ronja'&&ronjaOpEdPrinted()){
        const rcb=buildRonjaCareerBox(draw,true);
        if(rcb)c.append(rcb);
      }
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=Wire.isUnlocked(ch),cPay=Wire.payOf?Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
        const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),
        go=el('button','pri'),
        pb=el('button','sec',isMonica?'Switch to The Shadow':'Play as Monica Goksøyr'),
        gp=el('button','sec','GPS: Lars Dehli · Oslo Plaza'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      const runCh=!mem.wire?.done?.d1?d1:nxt||d1;
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${runCh.num}: ${tr(runCh.n)}`));
      go.onclick=()=>Wire.briefChapter(runCh);
      pb.onclick=()=>{selectPersona(isMonica?'shadow':'monica',false);draw()};
      gp.onclick=()=>{closeIt();plotGpsTo(CORNERS.plaza.x,CORNERS.plaza.y,tr('Lars Dehli · Oslo Plaza'),true)};
      sh.onclick=()=>shareNoirHash('hub=litteraturhuset');
      cl.onclick=closeIt;
      B.append(go,pb);
      if(!isMonica){
        const tk=el('button','sec','Ask Monica Goksøyr …');
        tk.onclick=()=>openTalkWith('monica',openLitteraturhusetHub);
        B.append(tk);
      }
      const ahBtn=el('button','sec','Ask Anne Holt …');
      ahBtn.onclick=()=>openTalkWith('holt',openLitteraturhusetHub);
      const ffBtn=el('button','sec','Ask St. Hanshaugen Novelist …');
      ffBtn.onclick=()=>openTalkWith('forfatter',openLitteraturhusetHub);
      B.append(ahBtn,ffBtn,gp,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){Wire.briefChapter(runCh);return true}
      };
    });
  };
  draw();
}

function openPlazaHub(){
  if(!st.ready)return;
  if(!Wire||!Talk){const tok=G.launchTok||0;Promise.all([ensureWire(),ensureTalk()]).then(([w,t])=>{if(w&&t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openPlazaHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=Wire.CHAPTERS.filter(x=>x.act===-8),nxt=Wire.nextDehliChapter(),isDehli=mem.persona==='dehli';
    const hasMeta=isDehli||!!mem.talk?.metacog,calmOn=isMetacog(),freeMeta=Talk.canMetacog();
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('plaza'),
        el('p','over',isDehli?'Sonja Henies plass · Oslo Plaza · Playing as Lars Dehli':'Sonja Henies plass · Oslo Plaza Glass Lift'),
        el('h2','','Lars Dehli · Uncut & Metacognition'),
        el('p','ask',`${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Metacognitive Calm')}: ${hasMeta?(calmOn?tr('ON'):tr('OFF')):tr('Locked')}`),
        el('p','rules','Between Høyskolen Kristiania, three-hour Wolfgang Wee Uncut episodes, punk gigs and "Illegal praksis", psychologist Lars Dehli cures elevator phobia in Oslo Plaza’s 34-storey external glass lift — while Oslo debates whether Monica Goksøyr wrote about him or ex-Dagbladet photographer Richard Eriksen.'));
      const mb=el('button','gbtn'+(hasMeta&&calmOn?' own':''));mb.type='button';mb.style.width='100%';mb.style.margin='6px 0';
      mb.disabled=isDehli||(!hasMeta&&!freeMeta&&(mem.cash||0)<20000);
      const mInf=el('div','');
      mInf.append(
        el('span','',hasMeta?(calmOn?'Metacognitive Calm: ON':'Metacognitive Calm: OFF'):'Glass-Lift Exposure · Metacognitive Calm'),
        el('small','','Let the panic thought-train pass: −25% tailing spook & +20% faster star cooldown with lights OFF (L)'));
      mb.append(mInf,el('em','',hasMeta?(calmOn?tr('Active'):tr('Paused')):freeMeta?tr('Free'):kr(20000)));
      mb.onclick=()=>{if(hasMeta)Talk.toggleMetacogCalm();else Talk.trainMetacog();draw()};
      c.append(mb);
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=Wire.isUnlocked(ch),cPay=Wire.payOf?Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear D1 with Monica Goksøyr at Litteraturhuset first.'));
        const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),
        go=el('button','pri'),
        pb=el('button','sec',isDehli?'Switch to The Shadow':'Play as Lars Dehli'),
        gp=el('button','sec','GPS: Monica Goksøyr · Litteraturhuset'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`));
      go.onclick=()=>Wire.briefChapter(nxt);
      pb.onclick=()=>{selectPersona(isDehli?'shadow':'dehli',false);draw()};
      gp.onclick=()=>{closeIt();plotGpsTo(CORNERS.litteratur.x,CORNERS.litteratur.y,tr('Monica Goksøyr · Litteraturhuset'),true)};
      sh.onclick=()=>shareNoirHash('hub=plaza');
      cl.onclick=closeIt;
      B.append(go,pb);
      if(!isDehli){
        const tk=el('button','sec','Ask Lars Dehli …');
        tk.onclick=()=>openTalkWith('dehli',openPlazaHub);
        B.append(tk);
      }
      B.append(gp,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){Wire.briefChapter(nxt);return true}
      };
    });
  };
  draw();
}

function openKulturprofilHub(){
  if(!st.ready)return;
  if(!Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openKulturprofilHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const isDrevdal=mem.persona==='drevdal',isRonja=mem.persona==='ronja',isYousef=mem.persona==='yousef',lCost=lawyerPrice(),t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('vip_club'),
        el('p','over',isDrevdal?'Youngstorget & Torggata · VIP Backdoor · Playing as Gaute Drevdal':isRonja?'Youngstorget & Torggata · VIP DJ Booth · Playing as Hannah Bull Thorvik':'Youngstorget & Torggata · Nightclub VIP Backdoor'),
        el('h2','','Gaute Drevdal · «Kulturprofilen»'),
        el('p','ask',`${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Lawyer Retainer')}: ×${mem.lawyer||0} (${kr(lCost)})`),
        el('p','rules','Behind a velvet rope off Youngstorget and Torggata stands former culture editor and club kingpin Gaute Drevdal — anonymised for years across Akersgata’s crime pages simply as "Kulturprofilen". Every Tjuvholmen financier, Løvebakken advisor and cultural celebrity who partied past 03:00 is terrified of who still appears in his old VIP guestlists — while Peder Paragraf’s courthouse defence bills never stop ticking.'));
      if(isRonja&&Talk){
        const db=Talk.buildDrevdalDealBox(draw);
        if(db)c.append(db);
        const mb=Talk.buildHannahMdmaBox?.('drevdal',draw);
        if(mb)c.append(mb);
      }else if(isYousef&&Talk){
        const kb=Talk.buildYousefKritaBox('drevdal',draw,closeIt);
        if(kb)c.append(kb);
      }
      const B=el('div','btns'),
        pb=el('button','pri',isDrevdal?'Switch to The Shadow':'Play as Gaute Drevdal'),
        rb=el('button','sec',isRonja?'Switch to The Shadow':'Play as Hannah Bull Thorvik'),
        gp=el('button','sec','GPS: Peder Paragraf · Oslo Courthouse'),
        gl=el('button','sec','GPS: Monica Goksøyr · Litteraturhuset'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      pb.onclick=()=>{selectPersona(isDrevdal?'shadow':'drevdal',false);draw()};
      rb.onclick=()=>{selectPersona(isRonja?'shadow':'ronja',false);draw()};
      gp.onclick=()=>{closeIt();plotGpsTo(CORNERS.tinghuset.x,CORNERS.tinghuset.y,tr('Peder Paragraf · Oslo Courthouse'),true)};
      gl.onclick=()=>{closeIt();plotGpsTo(CORNERS.litteratur.x,CORNERS.litteratur.y,tr('Monica Goksøyr · Litteraturhuset'),true)};
      sh.onclick=()=>shareNoirHash('hub=vip_club');
      cl.onclick=closeIt;
      B.append(pb,rb);
      if(!isDrevdal){
        const tk=el('button','sec','Ask Gaute Drevdal …');
        tk.onclick=()=>openTalkWith('drevdal',openKulturprofilHub);
        B.append(tk);
      }
      B.append(gp,gl,sh,cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
}

function getWorldHubs(){
  if(!STATIONS||!CORNERS||!HEIST_PTS)return[];
  const L=[];
  const C=CORNERS;
  L.push({id:'gronland_hq',kind:'hq',pin:'T',col:'#e8b23a',x:C.gronland.x,y:C.gronland.y,a:C.gronland.a,npc:mem.persona==='kari'?null:[.16,.24,.38],title:'Grønland Basement · The Wire Board',hint:'Grønland Basement (The Wire Board & Project Cross)',sub:'17-pin wiretap board, dossier & 8-min undercover shift',open:openGronlandHub});
  L.push({id:'akersgata',kind:'press',pin:'P',col:'#e8b23a',x:C.akersgata.x,y:C.akersgata.y,a:C.akersgata.a,npc:mem.persona==='ostli'||mem.persona==='vibeke'?null:[.20,.24,.30],title:'Akersgata 55 · Vibeke Vika & Night Press',hint:'Akersgata 55 (Chief Editor Vibeke Vika, Press & Front Page)',sub:'Chief Editor Vibeke Vika, P1–P3 scoop chapters & 05:00 front page',open:openAkersgataHub});
  L.push({id:'tinghuset',kind:'law',pin:'§',col:'#38bdf8',x:C.tinghuset.x,y:C.tinghuset.y,a:C.tinghuset.a,npc:[.12,.22,.38],title:'Oslo Courthouse · Peder Paragraf',hint:'Peder Paragraf (Lawyer Retainer & L1–L3)',sub:'Hire defence counsel (H) or run L1–L3 legal chapters',open:openTinghusetHub});
  L.push({id:'night_shift',kind:'shift',pin:'N',col:'#e2e8f0',x:C.shift.x,y:C.shift.y,a:C.shift.a,title:'Oslo S · Night Shift',hint:'Night Shift · 10 min Getaway Driver',sub:'10-minute getaway driver shift out of Jernbanetorget',open:openNightShiftHub});
  L.push({id:'night_guild',kind:'guild',pin:'G',col:'#a855f7',x:C.guild.x,y:C.guild.y,a:C.guild.a,npc:[.22,.12,.32],title:'Vaterland Alley · The Night Guild',hint:'Vaterland Alley (Secret Sign · The Night Guild)',sub:'Hidden cellar fence, lockpicks, signal dazzler & night whispers',open:openNightGuildHub});
  L.push({id:'litteraturhuset',kind:'lit',pin:'M',col:'#f59e0b',x:C.litteratur.x,y:C.litteratur.y,a:C.litteratur.a,npc:mem.persona==='monica'?null:[.18,.14,.20],title:'Litteraturhuset · Monica Goksøyr (D1)',hint:'Talk to Monica Goksøyr (Litteraturhuset · Brage Key-Novel)',sub:'Wergelandsveien 29 · Brage Prize key-novel & D1 manuscript run',open:openLitteraturhusetHub});
  L.push({id:'plaza',kind:'psy',pin:'D',col:'#38bdf8',x:C.plaza.x,y:C.plaza.y,a:C.plaza.a,npc:mem.persona==='dehli'?null:[.09,.11,.15],title:'Oslo Plaza · Lars Dehli (D2–D3)',hint:'Talk to Lars Dehli (Oslo Plaza Glass Lift · Uncut & Metacognition)',sub:'Sonja Henies plass · Metacognitive Calm, Wolfgang Uncut & D2–D3',open:openPlazaHub});
  L.push({id:'vip_club',kind:'club',pin:'U',col:'#c084fc',x:C.drevdal.x,y:C.drevdal.y,a:C.drevdal.a,npc:mem.persona==='drevdal'?null:[.18,.08,.24],title:'Youngstorget VIP · «Kulturprofilen»',hint:'Talk to Gaute Drevdal (Youngstorget VIP Backdoor · Nightclub Contact)',sub:'Torggata & Youngstorget · Velvet-rope guestlists, press secrets & night talk',open:openKulturprofilHub});
  const avoid=[...L,C.lovebakken,C.vice,C.omar,C.jorgen,C.ari,C.sturla,...Object.values(HEIST_PTS),...(FRONTS||[]),...(SHOPS||[])];
  const placeWire=(x,y)=>{
    let q=snapCurb(x,y,170);
    if(avoid.some(h=>hyp(h.x-q.x,h.y-q.y)<24)){
      outer:for(const d of[45,90,145,210])for(let k=0;k<8;k++){
        const a=q.a+k*.7854,c=snapCurb(q.x+Math.cos(a)*d,q.y+Math.sin(a)*d,150);
        if(!avoid.some(h=>hyp(h.x-c.x,h.y-c.y)<24)){q=c;break outer}
      }
    }
    return q;
  };
  if(Wire){
    const mch=Wire.nextChapter(),mq=placeWire(mch.start[0],mch.start[1]);
    L.push({id:'wire_main',kind:'wire',pin:'0',col:'#e8b23a',x:mq.x,y:mq.y,a:mq.a,npc:[.26,.22,.16],title:`Line 0 · ${mch.num}: ${tr(mch.n)}`,hint:`Line 0 (${mch.num}: ${tr(mch.n)})`,sub:mch.sub,open:()=>Wire.briefChapter(mch)});
  }else{
    const mq=placeWire(858,246);
    L.push({id:'wire_main',kind:'wire',pin:'0',col:'#e8b23a',x:mq.x,y:mq.y,a:mq.a,npc:[.26,.22,.16],title:'Line 0 · Next Chapter',hint:'Line 0 · Next Chapter',sub:'Intercepted Oslo storyline chapter',open:()=>ensureWire().then(w=>{if(w&&S.mode==='free')w.briefChapter(w.nextChapter())})});
  }
  L.push({id:'wire_vice',kind:'wire',pin:'V',col:'#00f0ff',x:C.vice.x,y:C.vice.y,a:C.vice.a,npc:mem.persona==='preben'?null:[.96,.36,.68],title:'Preben «Pastell» · Oslo Vice ’86 (V1–V3)',hint:'Talk to Preben «Pastell» (Oslo Vice ’86 · Aker Brygge)',sub:'Summer 1986 · Aker Brygge, NMT-450 & offshore boat chases',open:()=>openWireArcHub(-7,'Preben «Pastell» · Oslo Vice ’86','preben')});
  L.push({id:'wire_ronja',kind:'wire',pin:'R',col:'#f43f5e',x:C.lovebakken.x,y:C.lovebakken.y,a:C.lovebakken.a,npc:mem.persona==='ronja'?null:[.08,.08,.11],title:'Hannah Bull Thorvik · Løvebakken (H1–H3)',hint:'Talk to Hannah Bull Thorvik (Løvebakken & Stortinget)',sub:'Bygda → Stortinget & Theatercaféen · Zoe Barnes chapters',open:()=>openWireArcHub(-6,'Hannah Bull Thorvik · Løvebakken','ronja')});
  L.push({id:'wire_omar',kind:'wire',pin:'K',col:'#37d67a',x:C.omar.x,y:C.omar.y,a:C.omar.a,npc:mem.persona==='omar'?null:[.06,.18,.12],title:'KingSkurkOne · 501 G (O1–O3)',hint:'Talk to KingSkurkOne (501 Street Code)',sub:'Vaterland & Dattera til Hagen · 501 Street Code',open:()=>openWireArcHub(0,'KingSkurkOne · 501 G','omar')});
  L.push({id:'wire_jorgen',kind:'wire',pin:'J',col:'#4ade80',x:C.jorgen.x,y:C.jorgen.y,a:C.jorgen.a,npc:[.12,.30,.18],title:'Jørgen «Jordal» · Night Gym (J1–J3)',hint:'Talk to Jørgen «Jordal» (Night Boxing Gym)',sub:'Jordal & Tøyen boxing gym · Street Code chapters',open:()=>openWireArcHub(-5,'Jørgen «Jordal» · Night Gym','jorgen')});
  L.push({id:'wire_ari',kind:'wire',pin:'A',col:'#e879f9',x:C.ari.x,y:C.ari.y,a:C.ari.a,npc:mem.persona==='ari'?null:[.32,.12,.44],title:'Ari Bajgora · Markveien 32 (A1–A3)',hint:'Talk to Ari Bajgora (Løkka Studio)',sub:'Grünerløkka studio · Oslo, 30. aug chapters',open:()=>openWireArcHub(-2,'Ari Bajgora · Løkka Studio','ari')});
  L.push({id:'wire_sturla',kind:'wire',pin:'S',col:'#fb923c',x:C.sturla.x,y:C.sturla.y,a:C.sturla.a,npc:mem.persona==='sturla'?null:[.52,.30,.12],title:'Sturla Haugsgjerd · Blindern (S1–S3)',hint:'Talk to Sturla Haugsgjerd (Blindern)',sub:'Sociology & street myths · S1–S3 chapters',open:()=>openWireArcHub(-1,'Sturla Haugsgjerd · Blindern','sturla')});
  for(const h of HEISTS){
    const p=HEIST_PTS[h.id],done=!!mem.heists[h.id];
    L.push({id:'heist_'+h.id,kind:'heist',pin:'B',col:done?'#37d67a':'#cbd5e1',x:p.x,y:p.y,a:p.a,title:`${tr('Heist')}: ${tr(h.n)}`,hint:`${tr('Plan Heist')}: ${tr(h.n)}`,sub:`${kr(heistPayOf(h))} · ${'★'.repeat(h.stars)}`,open:()=>briefHeist(h)});
  }
  for(const f of FRONTS){
    const own=hasFront(f.id),price=frontPrice(f),inc=frontIncOf(f);
    L.push({id:'front_'+f.id,kind:'front',pin:'$',col:own?'#e8b23a':'#22c55e',own,x:f.x,y:f.y,a:f.a,title:f.n,hint:(own?tr('Inspect Front')+': ':tr('Buy Front')+': ')+tr(f.n),sub:(own?tr('Owned'):kr(price))+' · +'+kr(inc)+'/min',open:()=>openFrontCard(f)});
  }
  for(const w of SHOPS){
    L.push({id:'shop_'+w.id,kind:'shop',pin:'W',col:'#1b6ec2',x:w.x,y:w.y,a:w.a,title:w.n,hint:`${tr('Enter Workshop')}: ${tr(w.n)}`,sub:'Respray, black-market gear & Safehouse Garage',open:()=>openWorkshop(w)});
  }
  return L;
}

function nearWorldHub(maxD=18.5){
  if(S.mode!=='free'||G.stars>0||pl.tun||pl.swim||pl.ride||pl.wait||pl.down||pl.busy>0||He.on||Fn.on()||(G.hubCd||0)>0)return null;
  let best=null,bd=maxD;
  for(const h of getWorldHubs()){
    if(h.kind==='shop'&&pl.car&&!light(pl.car))continue;
    if(h.kind==='front'&&h.own&&pl.car&&!light(pl.car))continue;
    const d=hyp(h.x-pl.x,h.y-pl.y);
    if(d<bd){bd=d;best=h}
  }
  return best;
}

function openMapPinCard(hub){
  const t0=performance.now(),canTaxi=G.stars===0&&(S.mode==='free'||!st.playing);
  card(c=>{
    c.append(
      el('p','over','Oslo Location · 1:1 Street Address'),
      el('h2','',hub.title),
      el('p','rules',hub.sub));
    const B=el('div','btns'),
      gp=el('button','pri','Plot GPS Route'),
      tx=el('button','sec','Night Taxi Here'),
      sh=el('button','sec','Share corner'),
      cl=el('button','sec','Back to Map');
    gp.onclick=()=>{card(null);plotGpsTo(hub.x,hub.y,hub.title)};
    tx.disabled=!canTaxi;
    tx.onclick=()=>nightTaxiTo(hub.x,hub.y,hub.title);
    sh.onclick=()=>shareNoirHash(hub.id.startsWith('heist_')?'heist='+hub.id.slice(6):'hub='+hub.id);
    cl.onclick=()=>card(null);
    if(hub.kind==='front'&&hub.own&&st.playing&&S.mode==='free'){
      const inf=el('button','sec','Inspect Front');
      inf.onclick=()=>{if(st.map)O.act.map(false);const f=(FRONTS||[]).find(x=>'front_'+x.id===hub.id);if(f)openFrontCard(f)};
      B.append(gp,tx,inf,sh,cl);
    }else B.append(gp,tx,sh,cl);
    c.append(B);
    return k=>{if(k==='Escape'&&performance.now()-t0>180){card(null);return true}};
  });
}

hooks.free=()=>{G.launchTok=(G.launchTok||0)+1;G.viceTemp=false;applyViceTheme(false);stopGpsFollow(true);if(He.on)He.stop();if(Fn.on())Fn.stop();clearPursuit();Wire?.reset();G.heist=null;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.gull=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;G.jump=null;pl.air=false;G.body=100;S.mode='free';armPlayerHooks()};

// ---------- 7-channel Night FM + Skravleklassen (FM 4) + 501 G · KingSkurkOne (FM 5) + Løkka · Ari Bajgora (FM 6) + Oslo Vice ’86 (FM 7)
const coolNeed=()=>(16+G.stars*6)*(mem.jammer?.7:1)*(mem.choices?.law_angle==='kari'?.82:1);
const FM_CH=[
  {tag:'FM',n:'Night FM: OFF'},
  {tag:'FM 1',n:'FM 1 · Oslo Darkwave'},
  {tag:'FM 2',n:'FM 2 · Fjord Ambient'},
  {tag:'FM 3',n:'FM 3 · Tunnel Electro'},
  {tag:'SKR',n:'FM 4 · Skravleklassen'},
  {tag:'501G',n:'FM 5 · 501 G · KingSkurkOne'},
  {tag:'ARI',n:'FM 6 · Løkka · Ari Bajgora'},
  {tag:'V86',n:'FM 7 · Oslo Vice ’86'}];
let fmTok=0,fmListHold=null;
const inRadioVeh=()=>!!((pl.car&&!light(pl.car))||Fn.boat||He.on);
const SKR={loaded:false,loading:null,retryAt:0,waiting:false,blocked:false,failedUrl:'',failStreak:0,pendingSeek:0,onRefresh:null,rssChecked:false,eps:[],audio:null,curUrl:'',saveAt:0};
const KS1={loaded:false,loading:null,retryAt:0,waiting:false,blocked:false,failedUrl:'',failStreak:0,apiChecked:false,tracks:[],audio:null,curUrl:''};
const ARI={loaded:false,loading:null,retryAt:0,waiting:false,blocked:false,failedUrl:'',failStreak:0,apiChecked:false,tracks:[],audio:null,curUrl:''};

function loadSkravle(force){
  if(SKR.loaded)return Promise.resolve(SKR.eps);
  if(SKR.loading)return SKR.loading;
  if(!force&&!SKR.loaded&&performance.now()<(SKR.retryAt||0))return Promise.resolve(SKR.eps);
  const url=self.osloUrl?self.osloUrl('noir_skravle.json'):'noir_skravle.json';
  SKR.loading=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{
    SKR.eps=(j.eps||[]).map(([u,t])=>({title:t,url:/^https?:/.test(u)?u:(j.pre||'')+u+(j.suf||'')}));
    SKR.loaded=true;SKR.loading=null;SKR.retryAt=0;
    // Live RSS refresh on HTTPS so brand-new Skravleklassen episodes appear automatically
    if(j.rss&&!SKR.rssChecked&&location.protocol==='https:'&&!/HeadlessChrome/.test(navigator.userAgent)){
      SKR.rssChecked=true;
      fetch(j.rss).then(r=>r.ok?r.text():'').then(xml=>{
        if(!xml)return;
        const doc=new DOMParser().parseFromString(xml,'text/xml'),seen=new Set(SKR.eps.map(e=>e.title));
        const fresh=[];
        for(const it of doc.querySelectorAll('channel > item')){
          const t=it.querySelector('title')?.textContent?.trim(),u=it.querySelector('enclosure')?.getAttribute('url');
          if(t&&u&&/^https?:\/\//i.test(u)&&!seen.has(t)){seen.add(t);fresh.push({title:t,url:u})}
        }
        if(fresh.length){SKR.eps.unshift(...fresh);mem.skrIdx+=fresh.length;keep();SKR.onRefresh?.()}
      }).catch(()=>{});
    }
    return SKR.eps;
  }).catch(()=>{SKR.loading=null;SKR.retryAt=performance.now()+8000;return SKR.eps});
  return SKR.loading;
}

function loadArtistCatalog(B,file,defArtist,re,force){
  if(B.loaded)return Promise.resolve(B.tracks);
  if(B.loading)return B.loading;
  if(!force&&!B.loaded&&performance.now()<(B.retryAt||0))return Promise.resolve(B.tracks);
  const url=self.osloUrl?self.osloUrl(file):file;
  B.loading=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{
    B.tracks=(j.tracks||[]).map(([u,t,al,a])=>({url:u,title:t,album:al||'',artist:a||defArtist}));
    B.loaded=true;B.loading=null;B.retryAt=0;
    if(j.lookup&&!B.apiChecked&&location.protocol==='https:'&&!/HeadlessChrome/.test(navigator.userAgent)){
      B.apiChecked=true;
      fetch(j.lookup).then(r=>r.ok?r.json():null).then(d=>{
        if(!d?.results)return;
        const byTitle=new Map(B.tracks.map(x=>[x.title.toLowerCase(),x]));
        for(const r of d.results){
          if(r.wrapperType!=='track'||!r.previewUrl||!re.test(r.artistName+' '+r.trackName))continue;
          const k=r.trackName.toLowerCase(),hit=byTitle.get(k);
          if(hit)hit.url=r.previewUrl;
          else{const item={url:r.previewUrl,title:r.trackName,album:(r.collectionName||'').replace(/ - (Single|EP)$/,''),artist:r.artistName};byTitle.set(k,item);B.tracks.push(item)}
        }
      }).catch(()=>{});
    }
    return B.tracks;
  }).catch(()=>{B.loading=null;B.retryAt=performance.now()+8000;return B.tracks});
  return B.loading;
}
const loadKs1=force=>loadArtistCatalog(KS1,'noir_ks1.json','KingSkurkOne',/King\s*Skurk/i,force);
const loadAri=force=>loadArtistCatalog(ARI,'noir_ari.json','Ari Bajgora',/Ari\s*Bajgora/i,force);

function flushSkrTime(){const a=SKR.audio;if(a&&SKR.curUrl&&!SKR.pendingSeek&&Number.isFinite(a.currentTime)&&a.currentTime>1){mem.skrT=Math.floor(a.currentTime);SKR.saveAt=performance.now();keep()}}

function ensureSkrAudio(){
  if(SKR.audio)return SKR.audio;
  const a=new Audio();a.preload='none';
  a.addEventListener('playing',()=>{SKR.failStreak=0;SKR.failedUrl='';SKR.blocked=false});
  a.addEventListener('pause',flushSkrTime);
  a.addEventListener('loadedmetadata',()=>{
    const s=SKR.pendingSeek||0;SKR.pendingSeek=0;
    if(s>2&&Number.isFinite(a.duration)&&s<a.duration-5)try{a.currentTime=s}catch(e){}
  });
  a.addEventListener('error',()=>{
    if(!SKR.curUrl||SKR.failedUrl===SKR.curUrl)return;
    SKR.failedUrl=SKR.curUrl;SKR.failStreak=(SKR.failStreak||0)+1;
    if((mem.fm|0)===4){
      if(SKR.failStreak<2&&SKR.eps.length>1)playSkravle(((mem.skrIdx||0)+1)%SKR.eps.length,true);
      else sayOnce(tr('Radio stream unavailable offline'),2400);
    }
  });
  a.addEventListener('ended',()=>{if((mem.fm|0)===4&&SKR.eps.length)playSkravle(((mem.skrIdx||0)+1)%SKR.eps.length,true)});
  a.addEventListener('timeupdate',()=>{
    const now=performance.now();
    if(!SKR.pendingSeek&&now-SKR.saveAt>4000&&a.currentTime>1){SKR.saveAt=now;mem.skrT=Math.floor(a.currentTime);keep()}
  });
  SKR.audio=a;
  return a;
}

function ensureKs1Audio(){
  if(KS1.audio)return KS1.audio;
  const a=new Audio();a.preload='none';
  a.addEventListener('playing',()=>{KS1.failStreak=0;KS1.failedUrl='';KS1.blocked=false});
  a.addEventListener('error',()=>{
    if(!KS1.curUrl||KS1.failedUrl===KS1.curUrl)return;
    KS1.failedUrl=KS1.curUrl;KS1.failStreak=(KS1.failStreak||0)+1;
    if((mem.fm|0)===5){
      if(KS1.failStreak<2&&KS1.tracks.length>1)playKs1(((mem.ks1Idx||0)+1)%KS1.tracks.length,true);
      else sayOnce(tr('Radio stream unavailable offline'),2400);
    }
  });
  a.addEventListener('ended',()=>{if((mem.fm|0)===5&&KS1.tracks.length)playKs1(((mem.ks1Idx||0)+1)%KS1.tracks.length,true)});
  KS1.audio=a;
  return a;
}

function ensureAriAudio(){
  if(ARI.audio)return ARI.audio;
  const a=new Audio();a.preload='none';
  a.addEventListener('playing',()=>{ARI.failStreak=0;ARI.failedUrl='';ARI.blocked=false});
  a.addEventListener('error',()=>{
    if(!ARI.curUrl||ARI.failedUrl===ARI.curUrl)return;
    ARI.failedUrl=ARI.curUrl;ARI.failStreak=(ARI.failStreak||0)+1;
    if((mem.fm|0)===6){
      if(ARI.failStreak<2&&ARI.tracks.length>1)playAri(((mem.ariIdx||0)+1)%ARI.tracks.length,true);
      else sayOnce(tr('Radio stream unavailable offline'),2400);
    }
  });
  a.addEventListener('ended',()=>{if((mem.fm|0)===6&&ARI.tracks.length)playAri(((mem.ariIdx||0)+1)%ARI.tracks.length,true)});
  ARI.audio=a;
  return a;
}

function playSkravle(idx,resetTime,tok=fmTok){
  loadSkravle().then(eps=>{
    if(tok!==fmTok||(mem.fm|0)!==4||!eps.length)return;
    const i=((idx%eps.length)+eps.length)%eps.length,ep=eps[i],num=eps.length-i;
    if(!resetTime&&SKR.curUrl&&SKR.curUrl!==ep.url)flushSkrTime();
    mem.skrIdx=i;if(resetTime)mem.skrT=0;keep();
    if(!/HeadlessChrome/.test(navigator.userAgent)){
      const a=ensureSkrAudio();
      if(SKR.curUrl!==ep.url){
        SKR.failedUrl='';SKR.curUrl=ep.url;
        SKR.pendingSeek=!resetTime&&(mem.skrT||0)>2?mem.skrT:0;
        a.src=ep.url;
      }else if(resetTime){
        SKR.pendingSeek=0;SKR.failedUrl='';
        try{a.currentTime=0}catch(e){}
      }
    }
    setRadio(`Skravleklassen #${num}: ${ep.title}`,false,true);
    syncSkravle();
  });
}

function playKs1(idx,resetTime,tok=fmTok){
  loadKs1().then(list=>{
    if(tok!==fmTok||(mem.fm|0)!==5||!list.length)return;
    const i=((idx%list.length)+list.length)%list.length,tk=list[i];
    mem.ks1Idx=i;keep();
    if(!/HeadlessChrome/.test(navigator.userAgent)){
      const a=ensureKs1Audio();
      if(KS1.curUrl!==tk.url){KS1.failedUrl='';KS1.curUrl=tk.url;a.src=tk.url}
      else if(resetTime){KS1.failedUrl='';try{a.currentTime=0}catch(e){}}
    }
    setRadio(`501 G · KingSkurkOne — ${tk.title}${tk.album?' ('+tk.album+')':''}`,false,true);
    syncSkravle();
  });
}

function playAri(idx,resetTime,tok=fmTok){
  loadAri().then(list=>{
    if(tok!==fmTok||(mem.fm|0)!==6||!list.length)return;
    const i=((idx%list.length)+list.length)%list.length,tk=list[i];
    mem.ariIdx=i;keep();
    if(!/HeadlessChrome/.test(navigator.userAgent)){
      const a=ensureAriAudio();
      if(ARI.curUrl!==tk.url){ARI.failedUrl='';ARI.curUrl=tk.url;a.src=tk.url}
      else if(resetTime){ARI.failedUrl='';try{a.currentTime=0}catch(e){}}
    }
    setRadio(`Løkka · Ari Bajgora — ${tk.title}${tk.album?' ('+tk.album+')':''}`,false,true);
    syncSkravle();
  });
}

function nextSkravle(rand){
  if((mem.fm|0)===5)return nextKs1(rand);
  if((mem.fm|0)===6)return nextAri(rand);
  const tok=++fmTok;
  if((mem.fm|0)!==4){mem.fm=4;keep();updateFmUi()}
  if(!/HeadlessChrome/.test(navigator.userAgent))ensureSkrAudio();
  loadSkravle().then(eps=>{
    if(tok!==fmTok||(mem.fm|0)!==4||!eps.length)return;
    const nx=rand?Math.random()*eps.length|0:((mem.skrIdx||0)+1)%eps.length;
    playSkravle(nx,true,tok);
    const ep=eps[nx];
    if(ep)say(`Skravleklassen #${eps.length-nx} · ${ep.title}`,2600);
  });
  return true;
}

function nextKs1(rand){
  const tok=++fmTok;
  if((mem.fm|0)!==5){mem.fm=5;keep();updateFmUi()}
  if(!/HeadlessChrome/.test(navigator.userAgent))ensureKs1Audio();
  loadKs1().then(list=>{
    if(tok!==fmTok||(mem.fm|0)!==5||!list.length)return;
    const nx=rand?Math.random()*list.length|0:((mem.ks1Idx||0)+1)%list.length;
    playKs1(nx,true,tok);
    const tk=list[nx];
    if(tk)say(`501 G · ${tk.title}`,2400);
  });
  return true;
}

function nextAri(rand){
  const tok=++fmTok;
  if((mem.fm|0)!==6){mem.fm=6;keep();updateFmUi()}
  if(!/HeadlessChrome/.test(navigator.userAgent))ensureAriAudio();
  loadAri().then(list=>{
    if(tok!==fmTok||(mem.fm|0)!==6||!list.length)return;
    const nx=rand?Math.random()*list.length|0:((mem.ariIdx||0)+1)%list.length;
    playAri(nx,true,tok);
    const tk=list[nx];
    if(tk)say(`Ari Bajgora · ${tk.title}`,2400);
  });
  return true;
}

function tuneKs1(){
  const tok=++fmTok;
  mem.fm=5;keep();updateFmUi();
  loadKs1().then(list=>{if(tok!==fmTok||(mem.fm|0)!==5||!list.length)return;playKs1(clamp(mem.ks1Idx|0,0,list.length-1),false,tok)});
}

function tuneAri(needle,announce){
  const tok=++fmTok;
  mem.fm=6;keep();updateFmUi();
  loadAri().then(list=>{
    if(tok!==fmTok||(mem.fm|0)!==6||!list.length)return;
    const q=String(needle||'').toLowerCase();
    let i=q?list.findIndex(t=>t.title.toLowerCase().includes(q)):-1;
    const reset=i>=0;
    if(i<0)i=clamp(mem.ariIdx|0,0,list.length-1);
    playAri(i,reset,tok);
    if(announce&&list[i])say(`FM 6 · Ari Bajgora: ${list[i].title}`,2600);
  });
  return true;
}

function tuneSkravleMatch(needle,announce){
  const tok=++fmTok;
  mem.fm=4;keep();updateFmUi();
  loadSkravle().then(eps=>{
    if(tok!==fmTok||(mem.fm|0)!==4||!eps.length)return;
    const q=String(needle||'').toLowerCase();
    let i=eps.findIndex(e=>e.title.toLowerCase().includes(q));
    if(i<0)i=clamp(mem.skrIdx|0,0,eps.length-1);
    playSkravle(i,true,tok);
    if(announce&&eps[i])say(`FM 4 · Skravleklassen #${eps.length-i}: ${eps[i].title}`,2800);
  });
  return true;
}

function syncSkravle(){
  const inVeh=inRadioVeh();
  const sndOk=typeof Sound==='undefined'||Sound.on;
  const active=st.playing&&!st.hold&&!st.map&&!document.hidden&&sndOk&&inVeh;
  const wantSkr=(mem.fm|0)===4&&active,wantKs1=(mem.fm|0)===5&&active,wantAri=(mem.fm|0)===6&&active;
  if(!wantSkr&&SKR.audio&&!SKR.audio.paused)try{SKR.audio.pause()}catch(e){}
  if(!wantKs1&&KS1.audio&&!KS1.audio.paused)try{KS1.audio.pause()}catch(e){}
  if(!wantAri&&ARI.audio&&!ARI.audio.paused)try{ARI.audio.pause()}catch(e){}
  const vol=(G.stars>=4?.52:.66)*(pl.tun?.78:1);
  if(wantSkr){
    if(!SKR.loaded){
      if(!SKR.waiting&&!SKR.loading&&performance.now()>=(SKR.retryAt||0)){
        SKR.waiting=true;
        loadSkravle().then(()=>{SKR.waiting=false;if((mem.fm|0)===4)playSkravle(mem.skrIdx||0,false)});
      }
      return;
    }
    if(!SKR.eps.length||/HeadlessChrome/.test(navigator.userAgent))return;
    const a=ensureSkrAudio(),idx=clamp(mem.skrIdx|0,0,SKR.eps.length-1),ep=SKR.eps[idx];
    if(ep&&SKR.curUrl!==ep.url){playSkravle(idx,false);return}
    a.volume=vol;
    if(a.paused&&!SKR.blocked&&SKR.failedUrl!==SKR.curUrl)a.play().catch(err=>{if(err?.name==='AbortError')return;if(err?.name==='NotAllowedError')SKR.blocked=true;else SKR.failedUrl=SKR.curUrl});
  }else if(wantKs1){
    if(!KS1.loaded){
      if(!KS1.waiting&&!KS1.loading&&performance.now()>=(KS1.retryAt||0)){
        KS1.waiting=true;
        loadKs1().then(()=>{KS1.waiting=false;if((mem.fm|0)===5)playKs1(mem.ks1Idx||0,false)});
      }
      return;
    }
    if(!KS1.tracks.length||/HeadlessChrome/.test(navigator.userAgent))return;
    const a=ensureKs1Audio(),idx=clamp(mem.ks1Idx|0,0,KS1.tracks.length-1),tk=KS1.tracks[idx];
    if(tk&&KS1.curUrl!==tk.url){playKs1(idx,false);return}
    a.volume=vol;
    if(a.paused&&!KS1.blocked&&KS1.failedUrl!==KS1.curUrl)a.play().catch(err=>{if(err?.name==='AbortError')return;if(err?.name==='NotAllowedError')KS1.blocked=true;else KS1.failedUrl=KS1.curUrl});
  }else if(wantAri){
    if(!ARI.loaded){
      if(!ARI.waiting&&!ARI.loading&&performance.now()>=(ARI.retryAt||0)){
        ARI.waiting=true;
        loadAri().then(()=>{ARI.waiting=false;if((mem.fm|0)===6)playAri(mem.ariIdx||0,false)});
      }
      return;
    }
    if(!ARI.tracks.length||/HeadlessChrome/.test(navigator.userAgent))return;
    const a=ensureAriAudio(),idx=clamp(mem.ariIdx|0,0,ARI.tracks.length-1),tk=ARI.tracks[idx];
    if(tk&&ARI.curUrl!==tk.url){playAri(idx,false);return}
    a.volume=vol;
    if(a.paused&&!ARI.blocked&&ARI.failedUrl!==ARI.curUrl)a.play().catch(err=>{if(err?.name==='AbortError')return;if(err?.name==='NotAllowedError')ARI.blocked=true;else ARI.failedUrl=ARI.curUrl});
  }
}
addEventListener('visibilitychange',()=>{if(document.hidden)flushSkrTime();syncSkravle()});
addEventListener('pagehide',flushSkrTime);
addEventListener('oslo-sound',syncSkravle);
for(const ev of['pointerdown','keydown'])addEventListener(ev,()=>{if(SKR.blocked||KS1.blocked||ARI.blocked){SKR.blocked=KS1.blocked=ARI.blocked=false;syncSkravle()}},{passive:true});

function openArtistList(ch){
  const isAri=ch===6,loader=isAri?loadAri:loadKs1,idxKey=isAri?'ariIdx':'ks1Idx',playFn=isAri?playAri:playKs1;
  const over=isAri?'FM 6 · Løkka · Ari Bajgora':'FM 5 · 501 G · KingSkurkOne',whoName=isAri?'Ari Bajgora':'KingSkurkOne',toastPre=isAri?'Ari Bajgora':'501 G';
  if(fmListHold===null)fmListHold=st.hold;
  if(st.playing)st.hold=true;
  syncSkravle();
  const lTok=G.launchTok||0,fTok=fmTok;
  loader().then(list=>{
    if((G.launchTok||0)!==lTok||fmTok!==fTok){const wasHold=fmListHold;fmListHold=null;if((G.launchTok||0)===lTok&&!cardKeys){st.hold=st.playing?!!wasHold:false;syncSkravle()}return}
    let q='';
    const closeList=()=>{const wasHold=fmListHold;fmListHold=null;SKR.onRefresh=null;card(null);st.hold=st.playing?!!wasHold:false;syncSkravle()};
    const draw=()=>{
      const t0=performance.now();
      card(c=>{
        const cur=list.length?list[clamp(mem[idxKey]|0,0,list.length-1)]:null;
        const sub=el('p','dim',cur?`${cur.title}${cur.album?' · '+cur.album:''}`:'Select a track to play in your vehicle.');
        if(cur)sub.setAttribute('data-notr','1');
        c.append(
          el('p','over',over),
          el('h2','',whoName+' ('+list.length+')'),
          sub);
        const top=el('div','epTop'),inpS=el('input','epSearch'),rnd=el('button','sec','Random track');
        inpS.placeholder=tr('Search tracks...');inpS.value=q;rnd.type='button';rnd.style.minHeight='40px';rnd.style.padding='4px 12px 2px';
        rnd.disabled=!list.length;
        inpS.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeList()}});
        rnd.onclick=()=>{
          if(!list.length)return;
          const tok=++fmTok;
          mem.fm=ch;keep();updateFmUi();
          if(!/HeadlessChrome/.test(navigator.userAgent))(isAri?ensureAriAudio:ensureKs1Audio)();
          playFn(Math.random()*list.length|0,true,tok);
          closeList();
        };
        top.append(inpS,rnd);c.append(top);
        const box=el('div','epList');
        const fill=()=>{
          box.textContent='';
          if(!list.length){
            const msg=el('p','dim',tr(isAri||ch===5?'No tracks loaded — check connection.':'No episodes loaded — check connection.')),rt=el('button','sec','Retry');
            rt.type='button';rt.onclick=()=>{rt.disabled=true;loader(true).then(res=>{list=res;draw()})};
            box.append(msg,rt);
            return;
          }
          const needle=q.trim().toLowerCase();
          list.forEach((tk,i)=>{
            const label=tk.album&&tk.album!==tk.title?`${tk.title} · ${tk.album}`:tk.title;
            if(needle&&!label.toLowerCase().includes(needle)&&!tk.artist.toLowerCase().includes(needle))return;
            const b=el('button','epBtn'+(i===(mem[idxKey]|0)&&(mem.fm|0)===ch?' on':''));b.type='button';
            b.append(el('b','','#'+(i+1)),el('span','',label));
            b.setAttribute('data-notr','1');
            b.onclick=()=>{
              const tok=++fmTok;
              mem.fm=ch;keep();updateFmUi();
              if(!/HeadlessChrome/.test(navigator.userAgent))(isAri?ensureAriAudio:ensureKs1Audio)();
              playFn(i,true,tok);
              say(`${toastPre} · ${tk.title}`,2400);
              closeList();
            };
            box.append(b);
          });
        };
        inpS.oninput=()=>{q=inpS.value;fill()};
        fill();c.append(box);
        setTimeout(()=>box.querySelector('.epBtn.on')?.scrollIntoView({block:'nearest'}),0);
        const B=el('div','btns'),cl=el('button','pri','Back to car');
        cl.onclick=closeList;B.append(cl);c.append(B);
        return k=>{if((k==='Escape'||(k==='Enter'&&!btnFocus()&&document.activeElement!==inpS))&&performance.now()-t0>200){closeList();return true}};
      });
    };
    draw();
  });
  return true;
}
const openKs1List=()=>openArtistList(5),openAriList=()=>openArtistList(6);

function openSkravleList(){
  if((mem.fm|0)===5)return openKs1List();
  if((mem.fm|0)===6)return openAriList();
  if(fmListHold===null)fmListHold=st.hold;
  if(st.playing)st.hold=true;
  syncSkravle();
  const lTok=G.launchTok||0,fTok=fmTok;
  loadSkravle().then(eps=>{
    if((G.launchTok||0)!==lTok||fmTok!==fTok){const wasHold=fmListHold;fmListHold=null;if((G.launchTok||0)===lTok&&!cardKeys){st.hold=st.playing?!!wasHold:false;syncSkravle()}return}
    let q='';
    const closeList=()=>{const wasHold=fmListHold;fmListHold=null;SKR.onRefresh=null;card(null);st.hold=st.playing?!!wasHold:false;syncSkravle()};
    const draw=()=>{
      const t0=performance.now();
      card(c=>{
        const curIdx=clamp(mem.skrIdx|0,0,Math.max(0,eps.length-1));
        const cur=eps.length?eps[curIdx]:null;
        const h2=el('h2','','Skravleklassen ('+eps.length+')');
        const sub=el('p','dim',cur?`#${eps.length-curIdx}: ${cur.title}`:'Select an episode to stream in your vehicle.');
        if(cur)sub.setAttribute('data-notr','1');
        c.append(
          el('p','over','FM 4 · Skravleklassen Podcast'),
          h2,
          sub);
        const top=el('div','epTop'),inpS=el('input','epSearch'),rnd=el('button','sec','Random episode');
        inpS.placeholder=tr('Search episodes...');inpS.value=q;rnd.type='button';rnd.style.minHeight='40px';rnd.style.padding='4px 12px 2px';
        rnd.disabled=!eps.length;
        inpS.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeList()}});
        rnd.onclick=()=>{
          if(!eps.length)return;
          const tok=++fmTok;
          mem.fm=4;keep();updateFmUi();
          if(!/HeadlessChrome/.test(navigator.userAgent))ensureSkrAudio();
          playSkravle(Math.random()*eps.length|0,true,tok);
          closeList();
        };
        top.append(inpS,rnd);c.append(top);
        const box=el('div','epList');
        const fill=()=>{
          h2.textContent='Skravleklassen ('+eps.length+')';
          box.textContent='';
          if(!eps.length){
            const msg=el('p','dim',tr('No episodes loaded — check connection.')),rt=el('button','sec','Retry');
            rt.type='button';rt.onclick=()=>{rt.disabled=true;loadSkravle(true).then(res=>{eps=res;draw()})};
            box.append(msg,rt);
            return;
          }
          const needle=q.trim().toLowerCase();
          eps.forEach((ep,i)=>{
            const num=eps.length-i;
            if(needle&&!ep.title.toLowerCase().includes(needle)&&!('#'+num).includes(needle))return;
            const b=el('button','epBtn'+(i===(mem.skrIdx|0)&&(mem.fm|0)===4?' on':''));b.type='button';
            b.append(el('b','','#'+num),el('span','',ep.title));
            b.setAttribute('data-notr','1');
            b.onclick=()=>{
              const tok=++fmTok,ci=SKR.eps.indexOf(ep),idx=ci>=0?ci:i,nNow=SKR.eps.length-idx;
              mem.fm=4;keep();updateFmUi();
              if(!/HeadlessChrome/.test(navigator.userAgent))ensureSkrAudio();
              playSkravle(idx,true,tok);
              say(`Skravleklassen #${nNow} · ${ep.title}`,2400);
              closeList();
            };
            box.append(b);
          });
        };
        SKR.onRefresh=fill;
        inpS.oninput=()=>{q=inpS.value;fill()};
        fill();c.append(box);
        setTimeout(()=>box.querySelector('.epBtn.on')?.scrollIntoView({block:'nearest'}),0);
        const B=el('div','btns'),cl=el('button','pri','Back to car');
        cl.onclick=closeList;B.append(cl);c.append(B);
        return k=>{if((k==='Escape'||(k==='Enter'&&!btnFocus()&&document.activeElement!==inpS))&&performance.now()-t0>200){closeList();return true}};
      });
    };
    draw();
  });
  return true;
}

const setTip=(b,en)=>{if(!b)return;delete b._en_title;b.title=tr(en)};
function updateFmUi(){
  const ch=clamp(mem.fm|0,0,7),meta=FM_CH[ch],fk=ch+':'+(self.OSLO_LANG?.lang||'nb');if(updateFmUi._k===fk)return;updateFmUi._k=fk;
  if($('bFm')){$('bFm').textContent=meta.tag;$('bFm').classList.toggle('on',ch>0)}
  const hasPicker=ch>=4&&ch<=6;
  if($('bSkrNext'))$('bSkrNext').style.display=hasPicker?'':'none';
  if($('bSkrList'))$('bSkrList').style.display=hasPicker?'':'none';
  setTip($('bFm'),ch?meta.n+' (B)':'Night FM radio (B)');
  setTip($('bSkrNext'),ch===4?'Next episode (P)':'Next track (P)');
  setTip($('bSkrList'),ch===4?'Skravleklassen episodes':ch===5?'KingSkurkOne tracks':'Ari Bajgora tracks');
}
addEventListener('oslo-lang',updateFmUi);

function toggleFm(setCh,silent){
  const tok=++fmTok;
  mem.fm=typeof setCh==='number'?clamp(setCh|0,0,7):((mem.fm|0)+1)%8;
  keep();updateFmUi();
  if(!silent&&typeof Sound!=='undefined')Sound.tap?.();
  if((mem.fm|0)===4){
    if(!/HeadlessChrome/.test(navigator.userAgent))ensureSkrAudio();
    loadSkravle().then(eps=>{
      if(tok!==fmTok||(mem.fm|0)!==4)return;
      const i=clamp(mem.skrIdx|0,0,Math.max(0,eps.length-1)),ep=eps[i];
      playSkravle(i,false,tok);
      const foot=st.playing&&!inRadioVeh()?' · '+tr('plays in vehicles'):'';
      if(!silent)say(tr('FM 4 · Skravleklassen')+(ep?' — #'+(eps.length-i)+': '+ep.title:'')+foot,2600);
    });
  }else if((mem.fm|0)===5){
    if(!/HeadlessChrome/.test(navigator.userAgent))ensureKs1Audio();
    loadKs1().then(list=>{
      if(tok!==fmTok||(mem.fm|0)!==5)return;
      const i=clamp(mem.ks1Idx|0,0,Math.max(0,list.length-1)),tk=list[i];
      playKs1(i,false,tok);
      const foot=st.playing&&!inRadioVeh()?' · '+tr('plays in vehicles'):'';
      if(!silent)say(tr('FM 5 · 501 G · KingSkurkOne')+(tk?' — '+tk.title:'')+foot,2600);
    });
  }else if((mem.fm|0)===6){
    if(!/HeadlessChrome/.test(navigator.userAgent))ensureAriAudio();
    loadAri().then(list=>{
      if(tok!==fmTok||(mem.fm|0)!==6)return;
      const i=clamp(mem.ariIdx|0,0,Math.max(0,list.length-1)),tk=list[i];
      playAri(i,false,tok);
      const foot=st.playing&&!inRadioVeh()?' · '+tr('plays in vehicles'):'';
      if(!silent)say(tr('FM 6 · Løkka · Ari Bajgora')+(tk?' — '+tk.title:'')+foot,2600);
    });
  }else{
    syncSkravle();
    const foot=(mem.fm|0)>0&&st.playing&&!inRadioVeh()?' · '+tr('plays in vehicles'):'';
    if(!silent)say(tr(FM_CH[mem.fm|0].n)+foot,1800);
  }
  return true;
}
updateFmUi();
if($('bFm'))$('bFm').onclick=e=>{e.currentTarget.blur();toggleFm()};
if($('bSkrNext'))$('bSkrNext').onclick=e=>{e.currentTarget.blur();nextSkravle(false)};
if($('bSkrList'))$('bSkrList').onclick=e=>{e.currentTarget.blur();openSkravleList()};

function toggleLights(){
  if(!st.playing||st.hold||He.on||Fn.on()||pl.ride||!pl.car||light(pl.car)||pl.down||pl.wet)return false;
  pl.car.dark=!pl.car.dark;
  city.siren=!!(isPoliceRide(pl.car)&&!pl.car.dark);
  if(typeof Sound!=='undefined')Sound.tap?.();
  say(tr(pl.car.dark?'Stealth mode — headlights OFF':'Headlights ON'),1800);
  return true;
}
if($('bLite'))$('bLite').onclick=e=>{e.currentTarget.blur();toggleLights()};

function triggerTurbo(hold){
  if(!st.playing||st.hold||He.on||Fn.on()||pl.ride||!pl.car||light(pl.car)||!pl.car.turbo||pl.down||pl.wet)return false;
  if(pl.puff<=.05){say(tr('Turbo spooling — let the boost bar recharge'),1600);return true}
  G.turboT=hold?99:2.2;O.touch.f=1;O.inp.boost=1;
  if(typeof Sound!=='undefined')(Sound.whoosh||Sound.tap)?.();
  return true;
}
if($('bTurbo')){
  $('bTurbo').onpointerdown=e=>{e.currentTarget.blur();triggerTurbo(true)};
  $('bTurbo').onpointerup=$('bTurbo').onpointercancel=()=>{if(G.turboT>2.2)G.turboT=.35};
  $('bTurbo').onclick=e=>{e.currentTarget.blur();if(!O.touch.f)triggerTurbo(false)};
}

function deploySpike(){
  if(!st.playing||st.hold||He.on||Fn.on()||pl.ride||!pl.car||light(pl.car)||G.gadgetCd>0||pl.down||pl.wet)return false;
  if((mem.spikes||0)<=0){say(tr('Out of spike strips — restock in menu or at a workshop'),2000);return true}
  mem.spikes--;keep();G.gadgetCd=.45;
  const x=pl.x-Math.cos(pl.a)*3.4,y=pl.y-Math.sin(pl.a)*3.4;
  G.spikes.push({x,y,z:pl.z,a:pl.a,tun:!!pl.tun,t:32});
  if(typeof Sound!=='undefined')(Sound.grind||Sound.slap||Sound.ui)?.();
  say(tr('Spike strip deployed!'),1900);
  return true;
}

function deploySmoke(){
  if(!st.playing||st.hold||He.on||pl.ride||!((pl.car&&!light(pl.car))||Fn.on())||G.gadgetCd>0||pl.down||pl.wet)return false;
  if((mem.smoke||0)<=0){say(tr('Out of smoke screens — restock in menu or at a workshop'),2000);return true}
  mem.smoke--;keep();G.gadgetCd=.6;
  G.smokeT=6.5;G.los=false;
  for(let i=0;i<22;i++){
    const a=Math.random()*6.28,r=.4+Math.random()*3.2;
    G.puffs.push({x:pl.x-Math.cos(pl.a)*2.2+Math.cos(a)*r,y:pl.y-Math.sin(pl.a)*2.2+Math.sin(a)*r,z:pl.z+.5+Math.random()*.9,vx:Math.cos(a)*1.4,vy:Math.sin(a)*1.4,vz:.75+Math.random()*.8,t:0,life:2.6+Math.random()*1.1,fire:false});
  }
  if(typeof Sound!=='undefined')(Sound.whoosh||Sound.ui)?.();
  if(G.stars>0)setRadio('Visual lost — suspect deployed dense smoke screen!',false);
  say(tr('Smoke screen! Police blinded for 6 s'),2400);
  return true;
}
if($('bSpike'))$('bSpike').onclick=e=>{e.currentTarget.blur();deploySpike()};
if($('bSmoke'))$('bSmoke').onclick=e=>{e.currentTarget.blur();deploySmoke()};

function callLawyer(){
  if(!st.playing||st.hold)return false;
  if(G.stars<=0){say(tr('No active police warrant — Peder Paragraf stays on standby'),2200);return true}
  if((mem.lawyer||0)<=0){say(tr('No lawyer retainer — hire Peder Paragraf at Oslo Courthouse or a workshop'),2400);return true}
  mem.lawyer--;keep();
  if(typeof Sound!=='undefined')(Sound.safe||Sound.radio)?.();
  if(G.stars<=3){
    dropHeat();
    setRadio('Peder Paragraf filed an emergency injunction — Deputy Chief Henlegg ordered all units to stand down!',true);
    say(tr('Peder Paragraf called Aslak Henlegg — warrant quashed!'),3000);
  }else{
    const next=G.stars-2;
    if(G.stars>=5&&G.fiveT>(mem.survBest||0)){mem.survBest=Math.round(G.fiveT);keep()}G.fiveT=0;
    G.stars=next;G.heli=null;G.blocks=[];G.pboats.length=0;G.los=false;G.cool=coolNeed()*.45;
    while(G.cops.length>next)G.cops.pop();
    setRadio('Peder Paragraf challenged the chopper warrant — pursuit downgraded to '+next+'★!',true);
    say(tr('Peder Paragraf grounded the chopper — down to')+' '+next+'★!',3000);
  }
  return true;
}
if($('bLaw'))$('bLaw').onclick=e=>{e.currentTarget.blur();callLawyer()};

function spawnFrontRaid(forceFrontId){
  if(S.mode!=='free')return null;
  ensurePlaces();
  const owned=(FRONTS||[]).filter(f=>hasFront(f.id));
  const near=owned.filter(x=>hyp(x.x-pl.x,x.y-pl.y)<1900),pool=near.length?near:owned;
  const f=forceFrontId?(FRONTS||[]).find(x=>x.id===forceFrontId):pool[Math.random()*pool.length|0];
  if(!f)return null;
  const ang=Math.random()*6.28,sq=snapRoad(f.x+Math.cos(ang)*260,f.y+Math.sin(ang)*260,220);
  const hp=85,foe={x:sq.x,y:sq.y,z:0,a:sq.a,vx:Math.cos(sq.a)*11,vy:Math.sin(sq.a)*11,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty:1,c:[.18,.08,.10],hp,maxHp:hp,topV:15.5,wps:[{x:f.rx??f.x,y:f.ry??f.y}],wi:0,rt:null,ri:0,rtT:.05};
  const pay=Math.round(85000*(mem.choices?.street_code==='code501'?1.2:1)),t=Math.max(95,Math.min(155,Math.round(65+hyp(f.x-pl.x,f.y-pl.y)/28)));
  G.raid={front:f,foe,t,pay};
  if(typeof Sound!=='undefined')Sound.omar?.(.75);
  setRadio(`501 alert: Sindre Snusk sent extortionists toward ${tr(f.n)} — intercept and ram their SUV!`,true);
  say(tr('Turf Raid')+': '+tr('Defend')+' '+tr(f.n)+' · +'+kr(pay),3200);
  return G.raid;
}

function stepFrontRaid(dt){
  if(S.mode!=='free'){G.raid=null;return}
  if(!G.raid){
    const owned=(mem.fronts||[]).length;
    if(!owned||G.stars>=3)return;
    G.raidWait=(G.raidWait??68)-dt;
    if(G.raidWait<=0){
      G.raidWait=(mem.choices?.street_code==='code501'?150:90)+Math.random()*40;
      if(!G.event&&!G.omar?.foe&&!G.sturla?.foe&&!G.ari?.foe&&!G.ostli?.rival&&!G.gull)spawnFrontRaid();
    }
    return;
  }
  const R=G.raid,F=R.foe;R.t-=dt;
  if(R.t<=0){
    const skim=Math.min(mem.cash||0,Math.round(R.front.inc*.6));
    if(skim>0){mem.cash-=skim;keep()}
    say(tr('Sindre Snusk skimmed')+' '+tr(R.front.n)+(skim?' (−'+kr(skim)+')':''),2800);
    G.raid=null;return;
  }
  if(hyp(F.x-(R.front.rx??R.front.x),F.y-(R.front.ry??R.front.y))<26){
    const a2=F.a+2.1;F.wps=[snapRoad(F.x+Math.cos(a2)*340,F.y+Math.sin(a2)*340,220)];F.wi=0;
  }
  stepAICar(F,dt);
  if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
    const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
    const h2=touch2(me,F);
    if(h2){
      const j=collide(me,F,{...h2},false,.22);
      pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
      pl.shake=Math.max(pl.shake,Math.min(1,j/9));
      F.hp=Math.max(0,F.hp-Math.max(15,j*7));
      onCarKnock(j*.3,'the extortion SUV');
    }
  }
  if(F.hp<=0){
    mem.cash=(mem.cash||0)+R.pay;
    addDistrictHeat(R.front.dist,-20);
    addHonor(6,'Front');gainSkill('street',3);
    keep();
    pushWreck({ty:1,c:F.c,x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.4,tun:F.tun,roll:0,pitch:0});
    if(typeof Sound!=='undefined')Sound.noirWin?.();
    say(tr('Front defended!')+' +'+kr(R.pay),3200);
    G.raid=null;G.raidWait=115;
  }
}

function stepFronts(dt){
  if(S.mode!=='free')return;
  if(G.frontFixCd>0)G.frontFixCd-=dt;
  if(G.stars===0){
    G.distCoolT=(G.distCoolT||0)+dt;
    if(G.distCoolT>=15){
      G.distCoolT-=15;
      let chg=false;
      for(const d of DISTRICTS)if(distHeatOf(d.id)>0){mem.distHeat[d.id]=Math.max(0,distHeatOf(d.id)-1);chg=true}
      if(chg)keep();
    }
  }
  stepFrontRaid(dt);
  const fInc=frontYield(),cInc=ronjaColumnYield(),dInc=ronjaDjYield(),hInc=hannahFameYield(),bInc=babyDanceYield(),vInc=vibekePressYield(),nInc=yousefNffYield(),inc=fInc+cInc+dInc+hInc+bInc+vInc+nInc;
  if(inc>0){
    G.frontT=(G.frontT||0)+dt;
    if(G.frontT>=60){
      G.frontT-=60;
      mem.cash=(mem.cash||0)+inc;keep();
      if(typeof Sound!=='undefined')Sound.safe?.();
      say(tr(fInc>0?'Oslo Fronts laundered':nInc>0?'NFF TV series royalty paid':vInc>0?'Akersgata syndicate royalty paid':cInc>0?'Morgenbladet column fee paid':hInc>0?'Anne Holt revolver-fame royalty paid':bInc>0?'Løkka midnight dance-hall share paid':'Torggata VIP DJ fee paid')+' +'+kr(inc),2600);
    }
  }
  if(FRONTS&&pl.car&&!light(pl.car)&&!pl.tun&&(G.body<99||(isEupCar(pl.car)&&(G.eupBat??100)<99))&&(G.frontFixCd||0)<=0&&hyp(pl.vx,pl.vy)<7){
    const hit=FRONTS.find(f=>hasFront(f.id)&&hyp(f.x-pl.x,f.y-pl.y)<16);
    if(hit){
      G.frontFixCd=14;G.body=Math.min(100,G.body+25);pl.car.noirBody=G.body;
      if(isEupCar(pl.car))chargeYousefEup(100);
      if(typeof Sound!=='undefined')Sound.safe?.();
      say(tr(hit.n)+' · +25% '+tr('bodywork'),2000);
    }
  }
}

function addHeat(add,why,minStars=1){
  if(!st.playing||st.hold)return;
  let spoofed=false;
  if(G.spoofPending&&G.heist&&(add>0||minStars>0)){
    G.spoofPending=false;spoofed=true;
    add=Math.max(0,add-1);minStars=minStars>1?minStars-1:0;
  }
  const old=G.stars,next=clamp(Math.max(old+add,minStars),0,5);
  G.stars=next;G.cool=0;G.los=next>0&&!spoofed;
  if(spoofed){G.smokeT=Math.max(G.smokeT||0,14);say(tr('49.4 MHz Signal Spoof active — dispatch scrambled (−1★)!'),2800)}
  if(next>0)G.lastSeen={x:pl.x,y:pl.y,tun:!!pl.tun};
  if(next>=3&&next>old){
    const dist=districtAt(pl.x,pl.y);
    if(dist)addDistrictHeat(dist.id,next>=5?32:next===4?24:16);
  }
  const where=streetNear(pl.x,pl.y);
  if(next>0&&(next>old||G.radioT<=0)){
    setRadio(why+' · '+where+' ('+'★'.repeat(next)+')',next>old);
    if(next>old){$('flash').classList.remove('on');void $('flash').offsetWidth;$('flash').classList.add('on')}
  }
}

function onCarJack(c,live){
  G.body=c.noirBody??100;
  city.siren=!!(isPoliceRide(c)&&!c.dark);
  if(c.garageId&&pl.car)pl.car.garageId=c.garageId;
  if(c.wireId&&Wire){Wire.onVehicleEntered(c.wireId);return}
  if(c.noirId){onHeistVehicleEntered(c.noirId);return}
  if(!live&&(c.garageId||S.mode==='spaner'||S.mode==='vig'))return;
  if(!live&&!isPoliceRide(c)&&mem.talk?.tools?.includes('lockpick')){if(!light(c)){if(!c.jackedXp)gainSkill('signal',1);c.jackedXp=true;if(pl.car)pl.car.jackedXp=true}return}
  const copClose=G.cops.some(p=>hyp(p.x-pl.x,p.y-pl.y)<80&&!!p.tun===!!pl.tun);
  if(isPoliceRide(c)){
    const isDelta=c.q===DELTA_Q||c.label==='Delta SUV';
    addHeat(2,isDelta?'Stolen Delta tactical SUV!':c.under?'Stolen undercover police car!':'Stolen police patrol car!',3);
    say(tr(isDelta?'Stolen Delta SUV — siren clears traffic!':c.under?'Stolen undercover car — press L for full stealth!':'Stolen patrol car — siren clears traffic!'),2800);
  }else if(live){
    addHeat(copClose?2:1,'Carjacking reported',1);
  }else if(copClose||city.peds.some(p=>hyp(p.x-pl.x,p.y-pl.y)<16)&&Math.random()<.45){
    addHeat(1,'Vehicle theft spotted',1);
  }
}

function onHitPed(sp){
  if(!st.playing)return;
  if(S.mode==='wire'&&Wire?.onHitPed?.())return;
  if(G.pedCd>0)return;
  G.pedCd=2.2;
  if(mem.rpg){mem.rpg.hits=(mem.rpg.hits||0)+1;addHonor(mem.persona==='omar'?-10:-8)}
  addHeat(1,sp>11?'High-speed hit-and-run':'Pedestrian knocked down',2);
}

function onCarKnock(j,what){
  if(!pl.car||light(pl.car)||j<1.55)return;
  const drv=Math.max(mem.rpg?.drive||15,mem.persona==='ari'||mem.persona==='baby'?65:0);
  const arm=(pl.car.q===LORRY_Q?.28:pl.car.q===VAN_Q?.36:1)*(mem.armor?.6:1)*(mem.rpg?.arch==='muscle'||G.muscleArmor?.8:1)*(1-clamp(drv,0,100)*.0015);
  let d=1.18*(j-1.1)**1.52*arm;
  if(S.t-G.hitT<.45)d*=.35;G.hitT=S.t;
  G.body=Math.max(0,G.body-d);
  if(pl.car)pl.car.noirBody=G.body;
  if(G.body<=0){
    if(typeof Sound!=='undefined')Sound.boom?.();
    pl.vx*=.25;pl.vy*=.25;
    say(tr('Engine wrecked! Bail out with E!'),3200);
  }
}

// ---------- police AI: patrol cars, undercover sedans (4-5★ or Hot Zone 2★+), Delta SUVs, roadblocks, helicopter & harbour boats
function spawnCop(forceUnder){
  ensurePlaces();
  const hotZone=isHotDistrict(districtAt(pl.x,pl.y).id);
  const delta=!forceUnder&&G.stars>=5&&G.cops.filter(c=>c.delta).length<2;
  const under=!!forceUnder||(!delta&&(G.stars>=4||(hotZone&&G.stars>=2))&&G.cops.filter(c=>c.under).length<(G.stars>=5||hotZone?2:1)&&Math.random()<(hotZone?.68:.55));
  let best=null;
  for(let i=0;i<22;i++){
    const ang=Math.random()*Math.PI*2,dist=145+Math.random()*135;
    const tx=pl.x+Math.cos(ang)*dist,ty=pl.y+Math.sin(ang)*dist;
    const n=city.near(tx,ty,95,e=>e.k<=6&&!(e.f&64)&&!!(e.f&4)===!!pl.tun);
    if(!n)continue;
    const d=hyp(n.x-pl.x,n.y-pl.y);
    if(d<105||d>320||G.cops.some(c=>hyp(c.x-n.x,c.y-n.y)<26))continue;
    const dir=!(n.e.f&1)&&((pl.x-n.x)*city.at(n.e,n.s).dx+(pl.y-n.y)*city.at(n.e,n.s).dy)<0?-1:1;
    const q=city.lane(n.e,dir,clamp(dir>0?n.s:n.e.L-n.s,2,Math.max(2,n.e.L-2)),0);
    best={x:q.x,y:q.y,z:q.z,a:Math.atan2(q.dy,q.dx),tun:!!(n.e.f&4),e:n.e};break;
  }
  if(!best)return null;
  const unit={
    ...best,ty:delta?1:0,mesh:delta?1:under?0:48,delta,under,strobe:!under,revealed:false,
    c:delta?[.03,.035,.05]:under?UNDER_COLS[Math.random()*UNDER_COLS.length|0].slice():[.05,.18,.48],
    vx:Math.cos(best.a)*12,vy:Math.sin(best.a)*12,v:12,om:0,br:0,roll:0,pitch:0,
    rt:null,ri:0,rtT:Math.random()*.4,hp:delta?160:under?125:100,sirenPh:Math.random()*6.28,stuck:0};
  G.cops.push(unit);
  return unit;
}

function spawnRoadblock(){
  if(G.blocks.length>=2||pl.tun)return;
  const sp=hyp(pl.vx,pl.vy);if(sp<7)return;
  const ha=Math.atan2(pl.vy,pl.vx),tx=pl.x+Math.cos(ha)*185,ty=pl.y+Math.sin(ha)*185;
  const n=city.near(tx,ty,75,e=>e.k<=5&&!(e.f&68)&&e.w>=5.5);
  if(!n)return;
  const q=city.at(n.e,n.s),d=hyp(q.x-pl.x,q.y-pl.y);
  if(d<120||d>260||G.blocks.some(b=>hyp(b.x-q.x,b.y-q.y)<90))return;
  const nx=-q.dy,ny=q.dx,ang=Math.atan2(q.dy,q.dx);
  const cars=[-1,1].map(sd=>({
    x:q.x+nx*sd*2.35,y:q.y+ny*sd*2.35,z:q.z,a:ang+sd*1.22,
    ty:0,mesh:48,c:[.05,.18,.48],vx:0,vy:0,om:0,br:1,roll:0,pitch:0,tun:false,ph:sd>0?0:3.14}));
  G.blocks.push({x:q.x,y:q.y,t:45,cars,told:false});
  setRadio('Roadblock set ahead on '+(O.meta.names[n.e.n]||streetNear(q.x,q.y))+'!',true);
}

function spawnPoliceBoat(){
  if(G.pboats.length>=(G.stars>=4?2:1))return;
  for(let i=0;i<24;i++){
    const a=Math.random()*Math.PI*2,r=115+Math.random()*110,x=pl.x+Math.cos(a)*r,y=pl.y+Math.sin(a)*r;
    if(world.mat(x,y)===9&&world.deep(x,y)){
      G.pboats.push({x,y,a:Math.atan2(pl.y-y,pl.x-x),vx:0,vy:0,v:0,ph:Math.random()*6.28,wake:0});
      if(G.pboats.length===1)setRadio('Harbour Police intercepting in Oslofjorden!',true);
      break;
    }
  }
}

function stepCops(dt){
  const inWater=!He.on&&(Fn.on()||pl.swim||world.mat(pl.x,pl.y)===9);
  const incognito=!!pl.ride&&!G.boardSeen,smoked=G.smokeT>0;
  const stealth=!!(pl.car&&!light(pl.car)&&pl.car.dark);
  const fmOn=inRadioVeh()?(mem.fm|0):0;
  if(G.underCallT>0)G.underCallT-=dt;

  // Check direct line-of-sight from any unit (stealth headlights shrink detection radius)
  let saw=false;
  const seeCar=smoked?14:(G.los?115:78)*(stealth?.62:1);
  if(!incognito){
    for(const c of G.cops){
      const d=hyp(c.x-pl.x,c.y-pl.y);
      if((!He.on||He.G.z-world.hg(pl.x,pl.y)<18)&&d<seeCar&&!!c.tun===!!(pl.tun||pl.sub)){saw=true;break}
    }
    if(!He.on&&!pl.tun&&!pl.sub)for(const b of G.pboats)if(hyp(b.x-pl.x,b.y-pl.y)<(smoked?18:inWater?135:72)){saw=true;break}
    if(!smoked&&G.heli&&!pl.tun&&!pl.sub&&(He.on||!world.roof(pl.x,pl.y))){
      if(hyp(G.heli.sx-pl.x,G.heli.sy-pl.y)<(mem.jammer?38:52)*(stealth?.68:1))saw=true;
    }
  }

  if(G.stars>0){
    if(saw){
      G.los=true;G.cool=0;
      G.lastSeen={x:pl.x,y:pl.y,tun:!!pl.tun};
    }else{
      G.los=false;
      gainSkill('stealth',dt*.35);
      const lurk=stealth?(hyp(pl.vx,pl.vy)<4?1.75:1.5):1;
      const effStl=Math.max(mem.rpg?.stealth||15,mem.persona==='omar'?60:0);
      const sMul=(1+clamp(effStl,0,100)*.0025)*(mem.rpg?.arch==='thief'?1.15:1)*(stealth&&isMetacog()?1.2:1);
      G.cool+=dt*Math.max(incognito?1.85:1,(pl.tun?1.35:1)*lurk)*sMul;
      if(G.cool>=coolNeed()){
        const was5=G.stars>=5;
        if(was5&&G.fiveT>(mem.survBest||0)){mem.survBest=Math.round(G.fiveT);keep()}
        dropHeat();
        setRadio('All units stand down — suspect lost in Oslo traffic',false);
        say(tr('Heat cleared — you lost the police!'),2800);
        O.noirAudio={siren:999,doppler:0,heli:999,stars:0,fm:fmOn};
        return;
      }
    }
    if(G.stars>=5)G.fiveT+=dt;else G.fiveT=0;
  }else{
    if(G.cops.length||G.blocks.length||G.heli||G.pboats.length)dropHeat();
    O.noirAudio={siren:999,doppler:0,heli:999,stars:0,fm:fmOn};
    return;
  }

  // Desired counts
  const wantCars=inWater?Math.min(2,G.stars):[0,1,2,3,4,5][G.stars];
  if(G.cops.length<wantCars&&Math.random()<dt*2.4)spawnCop();
  if(G.stars>=3&&(G.blkT=(G.blkT||0)-dt)<=0){G.blkT=G.stars>=5?7:11;if(!inWater)spawnRoadblock()}
  if(G.stars>=2&&inWater&&Math.random()<dt*1.5)spawnPoliceBoat();

  // Helicopter (4+ stars)
  if(G.stars>=4){
    if(!G.heli){
      const a=Math.random()*Math.PI*2;
      G.heli={x:pl.x+Math.cos(a)*240,y:pl.y+Math.sin(a)*240,z:world.hg(pl.x,pl.y)+92,a:0,rot:0,sx:pl.x,sy:pl.y,sw:0};
      setRadio('Police helicopter lifting off — searchlight active!',true);
    }
    const H=G.heli;H.rot=(H.rot+dt*28)%(Math.PI*2);H.sw+=dt;
    const gx=G.los?pl.x+pl.vx*1.1:G.lastSeen.x+Math.cos(H.sw*.65)*58;
    const gy=G.los?pl.y+pl.vy*1.1:G.lastSeen.y+Math.sin(H.sw*.48)*58;
    const ox=gx+Math.cos(H.sw*.55)*34,oy=gy+Math.sin(H.sw*.55)*34;
    const dx=ox-H.x,dy=oy-H.y,d=hyp(dx,dy)||1,sp=Math.min(34,d*1.25);
    H.x+=dx/d*sp*dt;H.y+=dy/d*sp*dt;
    const ceil=Math.max(Math.max(world.top(H.x,H.y),world.hg(H.x,H.y))+82,He.on?He.G.z+22:0);
    H.z+=(ceil-H.z)*Math.min(1,dt*2.5);
    if(sp>1)H.a=wrap(H.a+wrap(Math.atan2(dy,dx)-H.a)*Math.min(1,dt*3));
    const lock=dt*(mem.jammer?2.2:3.4)*(stealth?.65:1);
    H.sx+=(gx-H.sx)*Math.min(1,lock);H.sy+=(gy-H.sy)*Math.min(1,lock);
  }else G.heli=null;

  // Step pursuing patrol cars, undercover interceptors & Delta SUVs
  const meBody=pl.car&&!light(pl.car)&&!pl.ride&&!He.on&&!Fn.on()?{x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty}:null;
  let minSiren=999,bestDop=0;

  for(let i=G.cops.length;i--;){
    const c=G.cops[i],distPl=hyp(c.x-pl.x,c.y-pl.y);
    if(c.flat>0)c.flat-=dt;
    if(distPl>430||c.hp<=0){
      if(c.hp<=0){
        pushWreck({ty:c.ty,c:[.14,.15,.17],x:c.x,y:c.y,z:c.z,a:c.a,v:0,vx:c.vx*.3,vy:c.vy*.3,om:0,dyn:.8,tun:c.tun,roll:0,pitch:0,police:false});
        setRadio('Patrol unit disabled in collision!',false);
      }
      G.cops.splice(i,1);continue;
    }
    c.strobe=!c.under||(G.los&&distPl<62);
    if(c.under&&c.strobe&&!c.revealed){
      c.revealed=true;
      if((G.underCallT||0)<=0){G.underCallT=14;setRadio('Unmarked unit closing in — grille strobes active!',true)}
    }
    if(c.strobe&&distPl<minSiren){
      minSiren=distPl;
      const rx=(pl.x-c.x)/(distPl||1),ry=(pl.y-c.y)/(distPl||1);
      bestDop=clamp(((c.vx-pl.vx)*rx+(c.vy-pl.vy)*ry)*1.4,-45,45);
    }

    // Update A* route every ~0.95s
    const tx=G.los?pl.x+pl.vx*.55:G.lastSeen.x,ty=G.los?pl.y+pl.vy*.55:G.lastSeen.y;
    if((c.rtT-=dt)<=0){
      c.rtT=.85+Math.random()*.35;
      const r=distPl<38&&!!c.tun===!!pl.tun?null:city.route(c.x,c.y,tx,ty,'car');
      if(r&&r.p.length>1){c.rt=r.p;c.ri=1}else{c.rt=null}
    }

    let wx=tx,wy=ty;
    if(c.rt&&c.ri<c.rt.length){
      while(c.ri<c.rt.length-1&&hyp(c.rt[c.ri][0]-c.x,c.rt[c.ri][1]-c.y)<11)c.ri++;
      wx=c.rt[c.ri][0];wy=c.rt[c.ri][1];
    }
    const ang=Math.atan2(wy-c.y,wx-c.x),da=wrap(ang-c.a);
    const maxV=c.flat>0?5.2:(c.under?33.5:c.delta?32:20+G.stars*2.3)*(Math.abs(da)>.75?.52:Math.abs(da)>.35?.78:1);
    c.a=wrap(c.a+clamp(da,-3.2*dt,3.2*dt));
    const acc=c.v<maxV?c.under?11.2:c.delta?10.5:8.2:-11;
    c.v=clamp(c.v+acc*dt,0,35);c.br=acc<0?1:0;
    c.vx+=(Math.cos(c.a)*c.v-c.vx)*Math.min(1,dt*6);
    c.vy+=(Math.sin(c.a)*c.v-c.vy)*Math.min(1,dt*6);
    c.x+=c.vx*dt;c.y+=c.vy*dt;
    c.roll+=(clamp(-da*c.v*.012,-.08,.08)-c.roll)*Math.min(1,dt*7);

    // Road / tunnel snap & walls
    const nr=city.near(c.x,c.y,14,e=>e.k<=7);
    if(nr){c.tun=!!(nr.e.f&4);c.z=c.tun?0:nr.z}
    if(!c.tun&&c.z<2.4){const jw=world.hitWalls(c);if(jw>4)c.v*=.5}
    if(!c.tun&&world.deep(c.x,c.y)&&!nr){city.sunk.push({ty:c.ty,c:c.c,x:c.x,y:c.y,a:c.a,vx:c.vx,vy:c.vy,om:0,roll:0,pitch:0,t:0,d:0,nb:.6});G.cops.splice(i,1);continue}

    if(c.v<1.2){if((c.stuck+=dt)>3.4){c.a=wrap(c.a+1.4);c.v=7;c.stuck=0}}else c.stuck=0;

    // Bump traffic cars aside
    for(const b of city.traffic){
      if(!!b.tun!==!!c.tun||Math.abs(b.x-c.x)>8||Math.abs(b.y-c.y)>8)continue;
      const h=touch2(c,b);if(h){city.touch(b);if(b.om===undefined)b.om=0;collide(c,b,{...h},false,.2)}
    }

    // Collide with player car
    if(meBody&&!!c.tun===!!pl.tun&&Math.abs(c.x-meBody.x)<8&&Math.abs(c.y-meBody.y)<8){
      const h=touch2(meBody,c);
      if(h){
        const j=collide(meBody,c,{...h},false,.22);
        pl.x=meBody.x;pl.y=meBody.y;pl.vx=meBody.vx;pl.vy=meBody.vy;pl.om=meBody.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/10));
        onCarKnock(j*.85,'a police car');
        c.hp-=j*3.2;c.v=hyp(c.vx,c.vy);
        if(j>4.5&&G.stars<3)addHeat(1,'Ramming a police vehicle!',Math.min(5,G.stars+1));
      }
    }
  }

  // Step roadblocks
  for(let i=G.blocks.length;i--;){
    const B=G.blocks[i];B.t-=dt;
    if(B.t<=0||hyp(B.x-pl.x,B.y-pl.y)>360){G.blocks.splice(i,1);continue}
    for(const c of B.cars){
      c.vx*=Math.exp(-4*dt);c.vy*=Math.exp(-4*dt);c.x+=c.vx*dt;c.y+=c.vy*dt;
      if(meBody&&!pl.tun&&Math.abs((c.z||0)-(pl.z||0))<2.8&&Math.abs(c.x-meBody.x)<8&&Math.abs(c.y-meBody.y)<8){
        const h=touch2(meBody,c);
        if(h){
          const j=collide(meBody,c,{...h},false,.25);
          pl.x=meBody.x;pl.y=meBody.y;pl.vx=meBody.vx;pl.vy=meBody.vy;pl.om=meBody.om;
          pl.shake=Math.max(pl.shake,Math.min(1,j/9));
          onCarKnock(j*.8,'a police roadblock');
          if(!B.told&&j>3){B.told=true;addHeat(1,'Smashed through police roadblock!',Math.min(5,G.stars+1))}
        }
      }
    }
  }

  // Step harbour police boats
  for(let i=G.pboats.length;i--;){
    const b=G.pboats[i],d=hyp(b.x-pl.x,b.y-pl.y);
    if(d>460||!inWater&&d>240){G.pboats.splice(i,1);continue}
    if(d<minSiren){minSiren=d;bestDop=0}
    const tx=G.los?pl.x:G.lastSeen.x,ty=G.los?pl.y:G.lastSeen.y;
    const da=wrap(Math.atan2(ty-b.y,tx-b.x)-b.a);
    b.a=wrap(b.a+clamp(da,-2.2*dt,2.2*dt));
    const sp=G.stars>=4?15.5:12.5;
    const nx=b.x+Math.cos(b.a)*sp*dt,ny=b.y+Math.sin(b.a)*sp*dt;
    if(world.mat(nx,ny)===9){b.x=nx;b.y=ny;b.v=sp}else{b.a=wrap(b.a+1.5);b.v=0}
    if((b.wake-=dt)<=0&&b.v>1){b.wake=.24;world.wave(b.x-Math.cos(b.a)*2.2,b.y-Math.sin(b.a)*2.2,.42)}
  }

  // Arrest ("Busted") check when boxed in or caught on foot
  const nearUnit=G.cops.some(c=>!!c.tun===!!pl.tun&&hyp(c.x-pl.x,c.y-pl.y)<5.8)||G.pboats.some(b=>hyp(b.x-pl.x,b.y-pl.y)<7.2);
  const mySpd=hyp(pl.vx,pl.vy);
  if(nearUnit&&mySpd<2.4&&!pl.ride&&!He.on&&!(pl.busy>0)&&!pl.down&&!pl.wet){
    G.bust=Math.min(1,G.bust+dt/2.5);
    if(G.bust>=1){onBusted();return}
  }else G.bust=Math.max(0,G.bust-dt*1.4);

  // Feed procedural audio distances
  O.noirAudio={
    siren:minSiren,
    doppler:bestDop,
    heli:G.heli?hyp(G.heli.x-pl.x,G.heli.y-pl.y):999,
    stars:G.stars,
    fm:fmOn};
}

// ---------- Vigilante mode (patched into Oslo Dispatch in stolen police / undercover / Delta vehicles)
function isPoliceRide(c){return!!(c&&!light(c)&&(c.police||c.q===DELTA_Q||c.label==='Delta SUV'))}
const canVigilante=()=>st.playing&&!st.hold&&(S.mode==='free'||S.mode==='vig')&&isPoliceRide(pl.car);

function spawnAIStreetCar(minD,maxD,ty,c,hp,topV){
  ensurePlaces();
  for(let i=0;i<28;i++){
    const a=Math.random()*6.28,r=minD+Math.random()*(maxD-minD);
    const q=snapRoad(pl.x+Math.cos(a)*r,pl.y+Math.sin(a)*r,140);
    const d=hyp(q.x-pl.x,q.y-pl.y);
    if(q.e&&d>=minD*.75&&d<=maxD*1.25){
      const wps=[0,1,2,3].map(k=>{const ang=a+k*1.55+.5;return snapRoad(q.x+Math.cos(ang)*520,q.y+Math.sin(ang)*520,220)});
      return{x:q.x,y:q.y,z:0,a:q.a,vx:Math.cos(q.a)*11,vy:Math.sin(q.a)*11,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty,c:c.slice(),hp,maxHp:hp,topV,wps,wi:0,rt:null,ri:0,rtT:.1};
    }
  }
  const f=snapRoad(pl.x+210,pl.y+120,260);
  return{x:f.x,y:f.y,z:0,a:f.a,vx:0,vy:0,v:10,om:0,br:0,roll:0,pitch:0,tun:false,ty,c:c.slice(),hp,maxHp:hp,topV,wps:[snapRoad(f.x-420,f.y+360,240)],wi:0,rt:null,ri:0,rtT:.1};
}

function stepAICar(V,dt){
  const wp=V.wps[V.wi];
  if(wp&&hyp(wp.x-V.x,wp.y-V.y)<26&&(!V.noWrap||V.wi<V.wps.length-1))V.wi=(V.wi+1)%V.wps.length;
  if((V.rtT-=dt)<=0&&V.wps[V.wi]){
    V.rtT=1.05;const r=city.route(V.x,V.y,V.wps[V.wi].x,V.wps[V.wi].y,'car');
    if(r&&r.p.length>1){V.rt=r.p;V.ri=1}
  }
  let wx=V.wps[V.wi]?.x??(V.x+Math.cos(V.a)*40),wy=V.wps[V.wi]?.y??(V.y+Math.sin(V.a)*40);
  if(V.rt&&V.ri<V.rt.length){
    while(V.ri<V.rt.length-1&&hyp(V.rt[V.ri][0]-V.x,V.rt[V.ri][1]-V.y)<11)V.ri++;
    wx=V.rt[V.ri][0];wy=V.rt[V.ri][1];
  }
  const da=wrap(Math.atan2(wy-V.y,wx-V.x)-V.a);
  V.a=wrap(V.a+clamp(da,-2.7*dt,2.7*dt));
  const want=V.topV*(Math.abs(da)>.7?.58:1);
  V.v+=(want-V.v)*Math.min(1,dt*3.4);
  V.vx=Math.cos(V.a)*V.v;V.vy=Math.sin(V.a)*V.v;
  const ox=V.x,oy=V.y;
  V.x+=V.vx*dt;V.y+=V.vy*dt;
  const nr=city.near(V.x,V.y,14,e=>e.k<=7&&!!(e.f&4)===!!V.tun);if(nr)V.z=V.tun?0:nr.z;
  if(!V.tun)world.hitWalls(V);
  if(!V.tun&&world.mat(V.x,V.y)===9){const q=snapRoad(ox,oy,90);V.x=q.x;V.y=q.y;V.a=q.a;V.rtT=0}
  V.stuckT=hyp(V.x-ox,V.y-oy)<Math.max(.02,V.topV*dt*.12)?(V.stuckT||0)+dt:0;
  if(V.stuckT>2.8){const q=snapRoad(V.x,V.y,90);V.x=q.x;V.y=q.y;V.a=V.wps[V.wi]?Math.atan2(V.wps[V.wi].y-q.y,V.wps[V.wi].x-q.x):q.a;V.stuckT=0;V.rtT=0}
}

function nextVigWave(){
  const lvl=(G.vig?.lvl||0)+1,van=lvl%3===0;
  const col=van?[.12,.16,.24]:PAINTS[(lvl*2)%PAINTS.length].c;
  const foe=spawnAIStreetCar(165,310,van?2:0,col,80+lvl*15,Math.min(28,17+lvl*1.6));
  const pay=25000+lvl*15000;
  G.vig={lvl,t:Math.min(150,(G.vig?.t||55)+48),foe,pay,done:G.vig?.done||0,earned:G.vig?.earned||0};
  setRadio(`Dispatch Wave ${lvl}: Intercept fleeing getaway vehicle near ${streetNear(foe.x,foe.y)}!`,true);
  say(tr('Vigilante Wave')+' '+lvl+' · '+kr(pay),2600);
}

function toggleVigilante(){
  if(S.mode==='vig'){
    S.mode='free';G.vig=null;city.siren=false;if(pl.car)pl.car.dark=false;$('rh').style.display='none';
    if(typeof Sound!=='undefined')Sound.tap?.();
    setRadio('Unit signed off Oslo Dispatch — back in Free Night',false);
    say(tr('Vigilante mode ended'),2000);
    return true;
  }
  if(!canVigilante()){
    if(S.mode==='free'&&st.playing&&!st.hold&&!hasPersonaPower())say(tr('Hijack a police, undercover or Delta vehicle first!'),2400);
    return false;
  }
  G.launchTok=(G.launchTok||0)+1;stopGpsFollow(true);
  clearPursuit();G.event=null;G.raid=null;G.gull=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;
  S.mode='vig';G.vig={lvl:0,t:47,done:0,earned:0};
  pl.car.dark=false;city.siren=true;
  if(typeof Sound!=='undefined')Sound.radio?.();
  nextVigWave();
  return true;
}
const hasPersonaPower=()=>mem.persona==='omar'||mem.persona==='yousef'||mem.persona==='sturla'||mem.persona==='vibeke'||mem.persona==='drevdal'||mem.persona==='baby'||(mem.persona==='ronja'&&(mem.pActs?.gullCareer==='morgenbladet'||mem.pActs?.gullCareer==='book'||mem.pActs?.ronjaDj==='sex'||mem.pActs?.hannahFame));
const personaPowerLabel=()=>mem.persona==='omar'?'501 Whistle':mem.persona==='yousef'?'Hidden Mic':mem.persona==='sturla'?'Gold Tip':mem.persona==='drevdal'?'VIP Door':mem.persona==='baby'?'Frogner Alibi':'Press Pass';
if($('bVig'))$('bVig').onclick=e=>{e.currentTarget.blur();toggleVigilante()||triggerPersonaAction()};

function stepVigilante(dt){
  const vg=G.vig;if(!vg||S.mode!=='vig')return;
  if(!isPoliceRide(pl.car)){
    vg.outT=(vg.outT||0)+dt;
    if(!vg.warnedOut&&vg.outT>1.5){vg.warnedOut=true;say(tr('Return to a police vehicle within 10 s!'),2400)}
    if(vg.outT>12){say(tr('Left police vehicle — Vigilante shift ended'),2600);toggleVigilante();return}
  }else{vg.outT=0;vg.warnedOut=false}
  vg.t-=dt;
  if(vg.t<=0){
    say(tr('Suspect escaped — Vigilante shift over!'),3000);
    S.mode='free';G.vig=null;city.siren=false;$('rh').style.display='none';
    return;
  }
  const F=vg.foe;if(!F)return;
  stepAICar(F,dt);
  if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
    const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
    const h2=touch2(me,F);
    if(h2){
      const j=collide(me,F,{...h2},false,.22);
      pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
      pl.shake=Math.max(pl.shake,Math.min(1,j/9));
      F.hp=Math.max(0,F.hp-Math.max(10,j*6.2));
      onCarKnock(j*.32,'the suspect vehicle');
      for(let k=0;k<5;k++)G.puffs.push({x:F.x+(Math.random()-.5)*1.4,y:F.y+(Math.random()-.5)*1.4,z:F.z+.4,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,vz:1.3,t:0,life:.6,fire:k<2});
    }
  }
  if(F.hp<=0){
    vg.done++;vg.earned+=vg.pay;
    mem.cash=(mem.cash||0)+vg.pay;
    if(vg.done>(mem.vigBest||0))mem.vigBest=vg.done;
    keep();
    G.body=Math.min(100,G.body+35);if(pl.car)pl.car.noirBody=G.body;
    pushWreck({ty:F.ty,c:[.15,.16,.18],x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.5,tun:F.tun,roll:0,pitch:0});
    if(typeof Sound!=='undefined')Sound.noirWin?.();
    say(tr('Suspect stopped!')+' +'+kr(vg.pay),2800);
    nextVigWave();
  }
}

// ---------- Random Night Events in Free Night (Armoured Cash Transport & Syndicate Courier)
function spawnNightEvent(forceKind){
  if(S.mode!=='free')return null;
  const kind=forceKind||(Math.random()<.5?'van':'courier'),isVan=kind==='van';
  const foe=spawnAIStreetCar(150,320,isVan?2:0,isVan?[.09,.20,.38]:[.92,.62,.10],isVan?95:65,isVan?14.5:21);
  const pay=Math.round((isVan?85000:65000)*(mem.persona==='omar'?1.2:1)),lbl=isVan?'Night Event: Cash Transport':'Night Event: Syndicate Courier';
  G.event={kind,foe,pay,lbl,t:95};
  setRadio(`${lbl} spotted near ${streetNear(foe.x,foe.y)} — ram to intercept!`,true);
  say(tr(lbl)+' · '+kr(pay),3200);
  return G.event;
}

function stepNightEvents(dt){
  if(S.mode!=='free'){G.event=null;return}
  if(!G.event){
    G.evWait=(G.evWait??35)-dt;
    if(G.evWait<=0){G.evWait=52+Math.random()*28;if(G.stars<4&&!G.omar?.foe&&!G.raid&&!G.gull)spawnNightEvent()}
    return;
  }
  const ev=G.event,F=ev.foe;ev.t-=dt;
  if(ev.t<=0||hyp(F.x-pl.x,F.y-pl.y)>680){G.event=null;return}
  stepAICar(F,dt);
  if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
    const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
    const h2=touch2(me,F);
    if(h2){
      const j=collide(me,F,{...h2},false,.22);
      pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
      pl.shake=Math.max(pl.shake,Math.min(1,j/9));
      F.hp=Math.max(0,F.hp-Math.max(12,j*6.5));
      onCarKnock(j*.38,'the target vehicle');
      if(G.stars<2)addHeat(2,ev.kind==='van'?'Armoured cash van under attack!':'High-speed road robbery reported!',2);
    }
  }
  if(F.hp<=0){
    mem.cash=(mem.cash||0)+ev.pay;keep();
    const vp=world.mat(F.x,F.y)===9?snapRoad(F.x,F.y,140):F;
    if(ev.kind==='van'){
      city.idle.push({ty:2,c:F.c,x:vp.x,y:vp.y,z:vp===F?F.z:0,a:vp.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:F.tun,roll:0,pitch:0,br:1,q:VAN_Q,label:'armoured van',noirBody:100});
    }else{
      city.idle.push({ty:0,c:F.c,x:vp.x,y:vp.y,z:vp===F?F.z:0,a:vp.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:F.tun,roll:0,pitch:0,br:1,q:SPORTS_Q,label:'luxury sports car',noirBody:100});
    }
    addHeat(1,'Cash courier looted on the street!',ev.kind==='van'?3:2);
    if(typeof Sound!=='undefined')Sound.noirWin?.();
    say(tr('Night Event cleared!')+' +'+kr(ev.pay),3200);
    G.event=null;G.evWait=58;
  }
}

// ---------- Omar «Ulven» Lovløs in Free Night: 3D street whistler, syndicate raids & code vendetta
const OMAR_SPOTS=[
  [592,342,'Dattera til Hagen · Grønland 10'],[1865,-280,'Enga Pub · Vålerenggata 5'],[-20,745,'Revolver · Møllergata 32'],
  [-760,509,'The Last Train · Karl Johans gate 45'],[3283,3418,'Bjerkebanen'],[-175,2854,'Sagene · Akerselva']];

function triggerOmarWhistle(){
  if(!st.playing||st.hold||S.mode!=='free'||mem.persona!=='omar'||isPoliceRide(pl.car))return false;
  if(typeof Sound!=='undefined')Sound.omar?.(1);
  if(!G.omar?.foe&&!G.gull){
    const pay=138000,foe=spawnAIStreetCar(120,235,0,[.88,.60,.10],82,17.8);
    G.event=null;
    G.omar={x:pl.x,y:pl.y,x0:pl.x,y0:pl.y,a:pl.a,dir:1,ph:0,place:streetNear(pl.x,pl.y),state:'raid',whistleT:9,t:105,pay,foe};
    setRadio('KingSkurkOne’s whistle echoed down the block — Kjell T. Ring’s gold courier panicked and bolted!',true);
    say(tr('501 Raid: Ram Kjell T. Ring’s gold courier!')+' · '+kr(pay),3200);
  }else say(tr('KingSkurkOne whistles the 501 Code through the rain'),2000);
  return true;
}

function triggerPersonaAction(){
  if(mem.persona==='omar')return triggerOmarWhistle();
  if(!st.playing||st.hold||S.mode!=='free'||isPoliceRide(pl.car))return false;
  if(mem.persona==='yousef'){
    if(G.stars>0&&G.stars<=2&&(G.stuntCd||0)<=0){
      G.stuntCd=45;
      if(G.stars<=1)dropHeat();else{G.stars--;G.los=false}
      if(typeof Sound!=='undefined')Sound.radio?.();
      setRadio('Svart Humor hidden camera on Grønland — laughing patrol waved Yousef Hadaoui through!',true);
      say(tr('Svart Humor hidden mic! Patrol disarmed (−1★)'),2800);
      return true;
    }
    if(!G.event&&!G.gull){
      const pay=125000,foe=spawnAIStreetCar(120,235,0,[.92,.62,.10],76,18.2);
      G.event={kind:'courier',foe,pay,lbl:'Svart Humor Stunt: Flustered Bagman',t:95};
      setRadio('Yousef Hadaoui pulled a hidden Svart Humor mic on a Fjordvask bagman — ram his fleeing car!',true);
      say(tr('Svart Humor Stunt: Flustered Bagman')+' · '+kr(pay),3200);
      return true;
    }
    say(tr('Svart Humor hidden-camera crew resetting — hold steady!'),2000);
    return true;
  }
  if(mem.persona==='sturla'){
    if(!G.sturla?.foe&&!G.gull){
      const pay=140000,foe=spawnAIStreetCar(120,240,1,[.42,.16,.12],80,17.5);
      G.event=null;
      G.sturla={x:pl.x,y:pl.y,a:pl.a,ph:0,place:streetNear(pl.x,pl.y),state:'raid',force:'gold',t:105,pay,foe};
      setRadio('Sturla Haugsgjerd’s gold pen verified the tip 100% — Fjordvask’s cash wagon is right ahead!',true);
      say(tr('Sturla’s tip was REAL! Ram the Fjordvask cash car!')+' · '+kr(pay),3200);
    }else say(tr('Sturla’s Fjordvask cash tip is already rolling ahead!'),2000);
    return true;
  }
  if(mem.persona==='vibeke'){
    if(G.stars>0&&G.stars<=3&&(G.stuntCd||0)<=0){
      G.stuntCd=60;
      if(G.stars<=1)dropHeat();else{G.stars--;G.los=false}
      if(typeof Sound!=='undefined')Sound.radio?.();
      setRadio('Akersgata 55 Extra Edition threatened — Deputy Chief Henlegg called back a patrol unit!',true);
      say(tr('Akersgata Extra Edition threatened — Police Command backed off (−1★)!'),2800);
      return true;
    }
    if(G.stars===0&&!G.event&&!G.gull&&mem.pActs?.vibekeAffair){
      const isConf=mem.pActs.vibekeAffair==='confess',pay=isConf?138000:142000;
      const foe=spawnAIStreetCar(120,235,0,isConf?[.14,.20,.28]:[.32,.10,.14],78,18.1);
      const lbl=isConf?'PST Leak Audit: Henlegg’s Fixer':'Akersgata Hush Run: Rival Tabloid Courier';
      G.event={kind:'courier',foe,pay,lbl,t:95};
      setRadio(isConf?'Chief Editor’s PST audit: Aslak Henlegg’s fixer is fleeing Police Command with illegal wiretap logs — ram his car!':'A rival tabloid courier bolted from Sentrum with a leaked copy of the Bhatti PST transcript — ram his sedan before dawn!',true);
      say(tr(lbl)+' · '+kr(pay),3200);
      return true;
    }
    say(tr(G.stars>3?'4–5★ Code Red — even Chief Editor Vibeke Vika cannot call off Delta!':'Press pass ready — press G at 1–3★ to force Police Command back (−1★)'),2400);
    return true;
  }
  if(mem.persona==='drevdal'){
    if(G.stars>0&&G.stars<=2&&(G.stuntCd||0)<=0){
      G.stuntCd=50;
      if(G.stars<=1)dropHeat();else{G.stars--;G.los=false}
      addHonor(-2);
      if(typeof Sound!=='undefined')Sound.radio?.();
      setRadio('Torggata VIP backdoor — club bouncer locked the alley gate behind «Kulturprofilen»!',true);
      say(tr('VIP backdoor slip! Bouncer blocked patrol (−1★)'),2800);
      return true;
    }
    if(!G.event&&!G.gull){
      const pay=130000,foe=spawnAIStreetCar(120,235,0,[.22,.10,.30],78,18.0);
      G.event={kind:'courier',foe,pay,lbl:'VIP Backroom Leak: Hush Courier',t:95};
      setRadio('An afterparty fixer bolted from Youngstorget with the VIP guestlist USB — ram his coupé!',true);
      say(tr('VIP Backroom Leak: Hush Courier')+' · '+kr(pay),3200);
      return true;
    }
    say(tr('VIP backdoor bouncer on alert — hold steady!'),2000);
    return true;
  }
  if(mem.persona==='ronja'&&(mem.pActs?.gullCareer==='morgenbladet'||mem.pActs?.gullCareer==='book'||mem.pActs?.ronjaDj==='sex'||mem.pActs?.hannahFame)){
    const isMb=mem.pActs.gullCareer==='morgenbladet',isBk=mem.pActs.gullCareer==='book',isDj=mem.pActs.ronjaDj==='sex';
    if(G.stars>0&&G.stars<=2&&(G.stuntCd||0)<=0){
      G.stuntCd=isMb?50:isBk?55:isDj?48:45;
      if(G.stars<=1)dropHeat();else{G.stars--;G.los=false}
      if(typeof Sound!=='undefined')Sound.radio?.();
      setRadio(isMb?'Morgenbladet commentator press card — Deputy Chief Henlegg backed off a Friday column!':isBk?'Sehesteds plass publisher counsel threatened an anti-censorship storm — patrol stood down!':isDj?'Torggata VIP resident DJ pass — bouncer slipped Hannah behind Gaute’s soundbooth and bolted the alley door!':'Viral Anne Holt revolver-interview fame — patrol officer recognized Hannah Bull Thorvik from dawn’s front page and waved her past!',true);
      say(tr(isMb?'Morgenbladet press card flashed — patrol backed off (−1★)!':isBk?'Publisher counsel blocked seizure warrant (−1★)!':isDj?'Torggata VIP DJ booth cover — patrol lost you (−1★)!':'Viral Anne Holt fame — patrol waved you past (−1★)!'),2800);
      return true;
    }
    if(!G.event&&!G.gull){
      const pay=isMb?135000:isBk?140000:isDj?132000:136000,foe=spawnAIStreetCar(120,235,0,isMb?[.16,.24,.20]:isBk?[.24,.14,.18]:isDj?[.20,.08,.26]:[.28,.10,.16],78,18.1);
      const lbl=isMb?'Morgenbladet Leak: Ministry Courier':isBk?'Sehesteds plass Proof Run: Paragraf Courier':isDj?'Youngstorget DJ Booth: VIP USB Courier':'Bygdøy Literary Leak: Anne Holt Rebuttal Courier';
      G.event={kind:'courier',foe,pay,lbl,t:95};
      setRadio(isMb?'Tip to Morgenbladet’s desk: a ministry courier bolted with harbour rider memos — ram his car!':isBk?'Peder Paragraf’s courier seized unredacted galley proofs outside Sehesteds plass — ram his coupé!':isDj?'Sniffed off Gaute’s VIP DJ mixer Wi-Fi: a panicked Tjuvholmen fixer bolted from Torggata with an encrypted guestlist USB — ram his coupé!':'Furious after Hannah’s viral revolver interview, a Bygdøy PR courier bolted toward Akersgata with a legal rebuttal dossier — ram his sedan!',true);
      say(tr(lbl)+' · '+kr(pay),3200);
      return true;
    }
    say(tr(isMb?'Morgenbladet culture desk resetting — hold steady!':isBk?'Sehesteds plass typesetters resetting — hold steady!':isDj?'Torggata VIP DJ mixer packet-sniffer scanning — hold steady!':'Akersgata viral press feed resetting — hold steady!'),2000);
    return true;
  }
  if(mem.persona==='baby'){
    if(G.stars>0&&G.stars<=2&&(G.stuntCd||0)<=0){
      G.stuntCd=45;
      if(G.stars<=1)dropHeat();else{G.stars--;G.los=false}
      if(typeof Sound!=='undefined')Sound.radio?.();
      setRadio('«Nobody puts Baby in a corner!» — Overlege Husmann’s Frogner daughter gave the driver her midnight alibi and patrol stood down!',true);
      say(tr('«Nobody puts Baby in a corner!» — Frogner alibi cleared patrol (−1★)'),2800);
      return true;
    }
    if(!G.event&&!G.gull){
      const pay=134000,foe=spawnAIStreetCar(120,235,0,[.92,.58,.68],76,18.0);
      G.event={kind:'courier',foe,pay,lbl:'Dirty Dancing Alibi: Country-Club Frame-Up',t:95};
      setRadio('A Tjuvholmen yacht-club snob framed an East-Side dancer for stolen wallets at Aker Brygge — ram his coupé to clear Johnny’s name!',true);
      say(tr('Dirty Dancing Alibi: Country-Club Frame-Up')+' · '+kr(pay),3200);
      return true;
    }
    say(tr('Løkka & Frogner dance-floor crew resetting — hold steady!'),2000);
    return true;
  }
  return false;
}

function spawnOmar(spotIdx){
  if(S.mode!=='free')return null;
  ensurePlaces();
  let sp=typeof spotIdx==='number'?OMAR_SPOTS[clamp(spotIdx|0,0,OMAR_SPOTS.length-1)]:null;
  if(!sp){
    const near=OMAR_SPOTS.filter(p=>hyp(p[0]-pl.x,p[1]-pl.y)<1450);
    const pool=near.length?near:OMAR_SPOTS;
    sp=pool[Math.random()*pool.length|0];
  }
  const q=snapRoad(sp[0],sp[1],140),ox=q.x+Math.sin(q.a)*2.4,oy=q.y-Math.cos(q.a)*2.4;
  G.omar={x:ox,y:oy,x0:ox,y0:oy,a:q.a,dir:1,ph:0,place:sp[2],state:'walk',whistleT:.3,t:140,pay:115000,foe:null};
  setRadio(`Street word: KingSkurkOne whistling near ${sp[2]} — syndicate couriers panicking!`,true);
  if(hyp(ox-pl.x,oy-pl.y)<190&&typeof Sound!=='undefined')Sound.omar?.(.8);
  return G.omar;
}

function stepOmar(dt){
  if(S.mode!=='free'){G.omar=null;return}
  if(!G.omar){
    G.omarWait=(G.omarWait??38)-dt;
    if(G.omarWait<=0){G.omarWait=68+Math.random()*30;if(G.stars<4&&!G.event&&!G.raid&&!G.gull&&mem.persona!=='omar')spawnOmar()}
    return;
  }
  const om=G.omar;om.t-=dt;
  if(om.t<=0){G.omar=null;return}
  if(om.state==='walk'){
    om.ph+=dt*2.4;
    om.x+=Math.cos(om.a)*om.dir*.72*dt;om.y+=Math.sin(om.a)*om.dir*.72*dt;
    if(hyp(om.x-om.x0,om.y-om.y0)>11){om.dir*=-1;om.a=wrap(om.a+Math.PI)}
    const d=hyp(om.x-pl.x,om.y-pl.y);
    if((om.whistleT-=dt)<=0){
      om.whistleT=9.2;
      if(d<135&&!pl.tun&&typeof Sound!=='undefined')Sound.omar?.(clamp(1-d/145,.25,1));
    }
    if(!pl.tun&&!pl.ride&&!He.on&&!Fn.on()&&!pl.swim){
      const sp=hyp(pl.vx,pl.vy);
      if(d<3.8&&pl.car&&!light(pl.car)&&sp>=8){
        // Player tried to run KingSkurkOne down — he sidesteps and hunts your stash!
        om.state='vendetta';om.t=46;
        om.foe=spawnAIStreetCar(55,115,0,[.06,.16,.12],130,24.5);
        if(typeof Sound!=='undefined')Sound.omar?.(1);
        setRadio('You crossed KingSkurkOne — the Whistler is hunting your stash!',true);
        say(tr('You broke the 501 Code! KingSkurkOne is coming for you!'),3400);
      }else if(pl.car&&!light(pl.car)&&d<9.2&&sp<7){
        // Join KingSkurkOne for a 50/50 501 Brekk stickup against Kjell T. Ring’s fleeing gold courier
        om.state='raid';om.t=105;G.event=null;
        om.foe=spawnAIStreetCar(125,245,0,[.88,.60,.10],85,18.2);
        if(typeof Sound!=='undefined')Sound.omar?.(1);
        setRadio('KingSkurkOne: Kjell T. Ring’s gold courier just bolted — ram him and we split 50/50!',true);
        say(tr('501 Raid: Ram Kjell T. Ring’s gold courier!')+' · '+kr(om.pay),3400);
      }
    }
  }else if(om.state==='raid'&&om.foe){
    const F=om.foe;
    if(hyp(F.x-pl.x,F.y-pl.y)>680){G.omar=null;return}
    stepAICar(F,dt);
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,F);
      if(h2){
        const j=collide(me,F,{...h2},false,.22);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/9));
        F.hp=Math.max(0,F.hp-Math.max(14,j*6.8));
        onCarKnock(j*.32,'the courier car');
      }
    }
    if(F.hp<=0){
      mem.cash=(mem.cash||0)+om.pay;keep();
      pushWreck({ty:0,c:F.c,x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.4,tun:F.tun,roll:0,pitch:0});
      if(typeof Sound!=='undefined')Sound.omar?.(1);
      say(tr('501 Raid cleared!')+' +'+kr(om.pay),3400);
      G.omar=null;G.omarWait=72;
    }
  }else if(om.state==='vendetta'&&om.foe){
    const F=om.foe;
    F.wps=[{x:pl.x,y:pl.y}];F.wi=0;
    stepAICar(F,dt);
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,F);
      if(h2){
        const j=collide(me,F,{...h2},false,.24);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/8));
        onCarKnock(j*.55,'KingSkurkOne’s car');
        if(j>2.5){
          const take=Math.min(mem.cash||0,15000);
          mem.cash=Math.max(0,(mem.cash||0)-take);keep();
          if(typeof Sound!=='undefined')Sound.omar?.(1);
          say(tr('KingSkurkOne took his cut — never cross the man with the code!')+(take?' (−'+kr(take)+')':''),3600);
          G.omar=null;G.omarWait=85;
        }
      }
    }
  }
}

// ---------- Sturla Haugsgjerd («Gullinformanten») in Free Night: 70% real Fjordvask cash tip / 30% mythomane police sting
const STURLA_SPOTS=[
  [821,331,'Tøyengata 12 · Tøyen'],[-389,498,'Akersgata 49'],[-558,1762,'St. Hanshaugen'],
  [-1578,3196,'Eilert Sundts hus · Blindern'],[-1656,3369,'Problemveien 9 · Blindern']];

function spawnSturla(spotIdx,forceKind){
  if(S.mode!=='free')return null;
  ensurePlaces();
  let sp=typeof spotIdx==='number'?STURLA_SPOTS[clamp(spotIdx|0,0,STURLA_SPOTS.length-1)]:null;
  if(!sp){
    const near=STURLA_SPOTS.filter(p=>hyp(p[0]-pl.x,p[1]-pl.y)<1550);
    const pool=near.length?near:STURLA_SPOTS;
    sp=pool[Math.random()*pool.length|0];
  }
  const q=snapRoad(sp[0],sp[1],140),ox=q.x+Math.sin(q.a)*2.5,oy=q.y-Math.cos(q.a)*2.5;
  G.sturla={x:ox,y:oy,a:q.a,ph:0,place:sp[2],state:'talk',force:forceKind||'',t:140,pay:95000,foe:null};
  setRadio(`Blindern rumour: Sturla Haugsgjerd holding court near ${sp[2]} — 70% gold tip, 30% pure myth!`,true);
  return G.sturla;
}

function stepSturla(dt){
  if(S.mode!=='free'){G.sturla=null;return}
  if(!G.sturla){
    G.sturlaWait=(G.sturlaWait??44)-dt;
    if(G.sturlaWait<=0){G.sturlaWait=74+Math.random()*32;if(G.stars<4&&!G.event&&!G.omar?.foe&&!G.raid&&!G.gull&&mem.persona!=='sturla')spawnSturla()}
    return;
  }
  const st0=G.sturla;st0.t-=dt;
  if(st0.t<=0){G.sturla=null;return}
  if(st0.state==='talk'){
    st0.ph+=dt*2.1;
    if(!pl.tun&&!pl.ride&&!He.on&&!Fn.on()&&!pl.swim&&pl.car&&!light(pl.car)){
      const d=hyp(st0.x-pl.x,st0.y-pl.y),sp=hyp(pl.vx,pl.vy);
      if(d<9.2&&sp<7){
        const kind=st0.force||(Math.random()<.7?'gold':'myth');
        if(kind==='gold'){
          st0.state='raid';st0.t=105;G.event=null;
          st0.foe=spawnAIStreetCar(120,240,1,[.42,.16,.12],80,17.5);
          if(typeof Sound!=='undefined')Sound.radio?.();
          setRadio('Sturla Haugsgjerd: Swear on Professor Willy’s monograph — Fjordvask’s cash wagon is right there! Ram it!',true);
          say(tr('Sturla’s tip was REAL! Ram the Fjordvask cash car!')+' · '+kr(st0.pay),3400);
        }else{
          mem.cash=(mem.cash||0)+25000;keep();
          addHeat(3,'Sturla’s tip was pure Blindern myth — you drove straight into an undercover police sting!',3);
          spawnCop(true);
          say(tr('Pure Sturla myth! Undercover sting (+25 000 kr Blindern voucher)!'),3600);
          G.sturla=null;G.sturlaWait=82;
        }
      }
    }
  }else if(st0.state==='raid'&&st0.foe){
    const F=st0.foe;
    if(hyp(F.x-pl.x,F.y-pl.y)>680){G.sturla=null;return}
    stepAICar(F,dt);
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,F);
      if(h2){
        const j=collide(me,F,{...h2},false,.22);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/9));
        F.hp=Math.max(0,F.hp-Math.max(14,j*6.8));
        onCarKnock(j*.32,'the courier car');
      }
    }
    if(F.hp<=0){
      mem.cash=(mem.cash||0)+st0.pay;keep();
      pushWreck({ty:F.ty,c:F.c,x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.4,tun:F.tun,roll:0,pitch:0});
      if(typeof Sound!=='undefined')Sound.noirWin?.();
      say(tr('Sturla’s gold tip paid off!')+' +'+kr(st0.pay),3400);
      G.sturla=null;G.sturlaWait=78;
    }
  }
}

// ---------- Sturla’s Doorway Visitors after visiting Sturla: Anders Danielsen Lie (Rx meds for Gold Op-Ed) or Kristoffer Borgli (Gold Screenplay)
function spawnSturlaDoor(forceWho,atStHans=false){
  if(S.mode!=='free')return null;
  ensurePlaces();ensureSturlaDoorState();
  const who=forceWho==='lie'||forceWho==='borgli'?forceWho:mem.pActs.sturlaDoor==='lie'||mem.pActs.sturlaDoor==='borgli'?mem.pActs.sturlaDoor:Math.random()<.5?'lie':'borgli';
  if((mem.pActs.sturlaVisits||0)<1)mem.pActs.sturlaVisits=1;
  mem.pActs.sturlaDoor=who;keep();
  const bx=atStHans?-548:CORNERS.sturla.x,by=atStHans?1872:CORNERS.sturla.y,ba=atStHans?0:CORNERS.sturla.a;
  let q=snapCurb(bx+Math.cos(ba)*23,by+Math.sin(ba)*23,120);
  if(!atStHans&&hyp(q.x-CORNERS.sturla.x,q.y-CORNERS.sturla.y)<20.5){
    for(let k=0;k<8;k++){
      const a=ba+k*.7854,c=snapCurb(bx+Math.cos(a)*26,by+Math.sin(a)*26,120),m=world.mat(c.x,c.y);
      if(m!==9&&m!==200&&hyp(c.x-CORNERS.sturla.x,c.y-CORNERS.sturla.y)>=20.5){q=c;break}
    }
  }
  G.sturlaDoor={who,x:q.x,y:q.y,a:q.a,ph:0,t:180,talked:false,atStHans:!!atStHans};
  if(!G.gull){
    setRadio(who==='lie'?'Doorway outside Sturla’s flat: Anders Danielsen Lie steps out — prescription pad lighter, fresh Gold Op-Ed in his coat!':'Doorway outside Sturla’s flat: Kristoffer Borgli steps out — clutching a newly inked Gold Screenplay under his arm!',true);
  }
  return G.sturlaDoor;
}
function nearSturlaDoor(maxD=16){
  const d=G.sturlaDoor;
  if(!d||S.mode!=='free'||G.stars>0||pl.tun||pl.swim||pl.ride||pl.wait||pl.down||pl.busy>0||He.on||Fn.on()||(G.hubCd||0)>0)return null;
  if(hyp(d.x-pl.x,d.y-pl.y)>=maxD)return null;
  return{
    id:'sturla_door_'+d.who,kind:'door',x:d.x,y:d.y,a:d.a,
    hint:d.who==='lie'?'Meet in Sturla’s Doorway: Anders Danielsen Lie (Rx Gold Op-Ed)':'Meet in Sturla’s Doorway: Kristoffer Borgli (Gold Screenplay)',
    open:()=>openSturlaDoorCard(d.who)};
}
function stepSturlaDoor(dt){
  if(S.mode!=='free'){G.sturlaDoor=null;return}
  if(!hasVisitedSturla())return;
  if(!G.sturlaDoor){
    G.sturlaDoorWait=(G.sturlaDoorWait??18)-dt;
    if(G.sturlaDoorWait<=0){
      G.sturlaDoorWait=24;
      ensurePlaces();
      const dBlindern=CORNERS?.sturla?hyp(CORNERS.sturla.x-pl.x,CORNERS.sturla.y-pl.y):1e9,dHans=hyp(-548-pl.x,1872-pl.y);
      if(G.stars<4&&(dBlindern<320||dHans<320))spawnSturlaDoor(null,dHans<dBlindern);
    }
    return;
  }
  const d=G.sturlaDoor;d.t-=dt;d.ph+=dt*2.4;
  if(d.t<=0){G.sturlaDoor=null;G.sturlaDoorWait=42;return}
  if(!d.talked&&!pl.car&&!pl.tun&&!pl.swim&&!pl.down&&G.stars===0&&(G.hubCd||0)<=0&&!nearWorldHub()&&hyp(d.x-pl.x,d.y-pl.y)<4.5){
    openSturlaDoorCard(d.who);
  }
}

// ---------- Ari Bajgora («Valget å gå») in Free Night: Løkka & Sentrum Scene studio master-drive rescue
const ARI_SPOTS=[
  [83,326,'Oslo City · Stenersgata'],[42,648,'Sentrum Scene · Torggata'],[518,1522,'Parkteatret · Olaf Ryes plass'],
  [506,1858,'Birkelunden · Thorvald Meyers gate'],[185,1230,'Blå · Brenneriveien']];

function spawnAri(spotIdx){
  if(S.mode!=='free')return null;
  ensurePlaces();
  let sp=typeof spotIdx==='number'?ARI_SPOTS[clamp(spotIdx|0,0,ARI_SPOTS.length-1)]:null;
  if(!sp){
    const near=ARI_SPOTS.filter(p=>hyp(p[0]-pl.x,p[1]-pl.y)<1550);
    const pool=near.length?near:ARI_SPOTS;
    sp=pool[Math.random()*pool.length|0];
  }
  const q=snapRoad(sp[0],sp[1],140),ox=q.x+Math.sin(q.a)*2.5,oy=q.y-Math.cos(q.a)*2.5;
  G.ari={x:ox,y:oy,a:q.a,ph:0,place:sp[2],state:'wait',t:140,pay:105000,foe:null};
  setRadio(`Løkka word: Ari Bajgora outside ${sp[2]} — looking for a fast driver before showtime!`,true);
  return G.ari;
}

function stepAri(dt){
  if(S.mode!=='free'){G.ari=null;return}
  if(!G.ari){
    G.ariWait=(G.ariWait??34)-dt;
    if(G.ariWait<=0){G.ariWait=70+Math.random()*30;if(G.stars<4&&!G.event&&!G.omar?.foe&&!G.sturla?.foe&&!G.raid&&!G.gull&&mem.persona!=='ari')spawnAri()}
    return;
  }
  const ar=G.ari;ar.t-=dt;
  if(ar.t<=0){G.ari=null;return}
  if(ar.state==='wait'){
    ar.ph+=dt*2.3;
    if(!pl.tun&&!pl.ride&&!He.on&&!Fn.on()&&!pl.swim&&pl.car&&!light(pl.car)){
      const d=hyp(ar.x-pl.x,ar.y-pl.y),sp=hyp(pl.vx,pl.vy);
      if(d<9.2&&sp<7){
        ar.state='raid';ar.t=105;G.event=null;
        ar.foe=spawnAIStreetCar(120,235,2,[.34,.12,.48],82,17.6);
        if(typeof Sound!=='undefined')Sound.radio?.();
        setRadio('Ari Bajgora: Sindre Snusk’s crew just boosted our tour van with tonight’s master drive — ram it down!',true);
        say(tr('Løkka Run: Ram Sindre Snusk’s crew to recover Ari’s master drive!')+' · '+kr(ar.pay),3400);
      }
    }
  }else if(ar.state==='raid'&&ar.foe){
    const F=ar.foe;
    if(hyp(F.x-pl.x,F.y-pl.y)>680){G.ari=null;return}
    stepAICar(F,dt);
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&hyp(pl.x-F.x,pl.y-F.y)<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,F);
      if(h2){
        const j=collide(me,F,{...h2},false,.22);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/9));
        F.hp=Math.max(0,F.hp-Math.max(14,j*6.8));
        onCarKnock(j*.32,'the tour van');
      }
    }
    if(F.hp<=0){
      mem.cash=(mem.cash||0)+ar.pay;keep();
      pushWreck({ty:F.ty,c:F.c,x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.4,tun:F.tun,roll:0,pitch:0});
      if(typeof Sound!=='undefined')Sound.noirWin?.();
      say(tr('Master drive recovered for Ari Bajgora!')+' +'+kr(ar.pay),3400);
      G.ari=null;G.ariWait=76;
    }
  }
}

// ---------- Kjetil Østli («Politi og røver») vs. Aslak Nore («Oslo Noir» / Rederhaugen) in Free Night: Akersgata Scoop Duel
const OSTLI_SPOTS=[
  [872,146,'Grønland Police Station'],[-245,485,'Akersgata 55 · Press Desk'],[1310,777,'Old Munch · Tøyengata 53'],
  [306,-421,'MUNCH · Bjørvika'],[-656,-124,'Akershus Fortress'],[4860,425,'Tveita Centre']];
const OSTLI_DROPS=[
  [561,354,'Grønland Alley Source'],[83,326,'Stenersgata Whistleblower'],[306,-421,'Bjørvika Pier Contact'],
  [1310,777,'Tøyen Park Informant'],[-656,-124,'Akershus Quay Insider'],[-1486,878,'Solli plass Fixer']];

function spawnOstli(spotIdx){
  if(S.mode!=='free')return null;
  ensurePlaces();
  const fixed=typeof spotIdx==='number';
  let sp=fixed?OSTLI_SPOTS[clamp(spotIdx|0,0,OSTLI_SPOTS.length-1)]:null;
  if(!sp){
    const near=OSTLI_SPOTS.filter(p=>hyp(p[0]-pl.x,p[1]-pl.y)<1650);
    const pool=near.length?near:OSTLI_SPOTS;
    sp=pool[Math.random()*pool.length|0];
  }
  const q=snapRoad(sp[0],sp[1],140),ox=q.x+Math.sin(q.a)*2.5,oy=q.y-Math.cos(q.a)*2.5;
  G.ostli={x:ox,y:oy,a:q.a,ph:0,place:sp[2],fixed:fixed?(spotIdx|0):-1,state:'wait',t:140,age:0,pay:120000,goal:null,rival:null};
  setRadio(`Press leak: Kjetil Østli waiting outside ${sp[2]} — racing Aslak Nore for tonight’s Fjordvask scoop!`,true);
  return G.ostli;
}

function stepOstli(dt){
  if(S.mode!=='free'){G.ostli=null;return}
  if(!G.ostli){
    G.ostliWait=(G.ostliWait??40)-dt;
    if(G.ostliWait<=0){G.ostliWait=74+Math.random()*32;if(G.stars<4&&!G.event&&!G.omar?.foe&&!G.sturla?.foe&&!G.ari?.foe&&!G.raid&&!G.gull&&mem.persona!=='ostli')spawnOstli()}
    return;
  }
  const os=G.ostli;os.t-=dt;
  if(os.t<=0){G.ostli=null;return}
  if(os.state==='wait'){
    os.ph+=dt*2.0;
    if(!pl.tun&&!pl.ride&&!He.on&&!Fn.on()&&!pl.swim&&pl.car&&!light(pl.car)){
      const d=hyp(os.x-pl.x,os.y-pl.y),sp=hyp(pl.vx,pl.vy);
      if(d<9.2&&sp<7){
        const cands=OSTLI_DROPS.filter(p=>{const dd=hyp(p[0]-pl.x,p[1]-pl.y);return dd>230&&dd<1350});
        const dp=os.fixed===0?OSTLI_DROPS[0]:(cands.length?cands[Math.random()*cands.length|0]:OSTLI_DROPS[0]);
        const gq=snapRoad(dp[0],dp[1],150);
        const ang=Math.atan2(pl.y-gq.y,pl.x-gq.x)+1.85;
        let rq=snapRoad(gq.x+Math.cos(ang)*460,gq.y+Math.sin(ang)*460,360);
        if(!rq.e)rq=snapRoad(gq.x,gq.y,450);
        os.state='race';os.t=105;os.age=0;G.event=null;
        os.goal={x:gq.x,y:gq.y,n:dp[2]};
        os.rival={x:rq.x,y:rq.y,z:0,a:rq.a,vx:0,vy:0,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty:1,c:[.12,.24,.16],hp:100,maxHp:100,topV:14.8,wps:[{x:gq.x,y:gq.y}],wi:0,rt:null,ri:0,rtT:.05};
        if(typeof Sound!=='undefined')Sound.radio?.();
        setRadio('Kjetil Østli: Tip-off on Fjordvask! Beat Aslak Nore’s Rederhaugen 4x4 to the source before VG locks the exclusive!',true);
        say(tr('Scoop Duel: Beat Aslak Nore to the Fjordvask source!')+' · '+kr(os.pay),3400);
      }
    }
  }else if(os.state==='race'&&os.goal&&os.rival){
    const R=os.rival;os.age+=dt;
    stepAICar(R,dt);
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!R.tun&&hyp(pl.x-R.x,pl.y-R.y)<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,R);
      if(h2){
        const j=collide(me,R,{...h2},false,.22);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/9));
        R.v=Math.max(2,R.v*.3);
        onCarKnock(j*.28,'Aslak Nore’s 4x4');
      }
    }
    if(!pl.tun&&hyp(os.goal.x-pl.x,os.goal.y-pl.y)<22){
      mem.cash=(mem.cash||0)+os.pay;keep();
      if(typeof Sound!=='undefined')Sound.noirWin?.();
      say(tr('Front-page scoop for Kjetil Østli! Aslak Nore arrived too late!')+' +'+kr(os.pay),3400);
      G.ostli=null;G.ostliWait=80;
    }else if(os.age>12&&hyp(os.goal.x-R.x,os.goal.y-R.y)<18){
      if(typeof Sound!=='undefined')Sound.busted?.();
      say(tr('Aslak Nore reached the source first — VG & Rederhaugen took the exclusive!'),3400);
      G.ostli=null;G.ostliWait=75;
    }
  }
}

// ---------- 25 Hidden Noir Briefcases & 12 3D Stunt Jumps
const CASE_TROPHY={id:'midgt_10_32_68',n:'Midnight GT',ty:0,c:[.10,.32,.68],police:false,grip:1.25,turbo:true,kind:'midgt'};

function collectBriefcase(cs){
  if(!mem.cases)mem.cases=[];
  if(mem.cases.includes(cs.id))return false;
  mem.cases.push(cs.id);
  const n=mem.cases.length,all=n>=CASES_RAW.length,mile=n===10||all;
  const pay=15000+(all?100000:n===10?40000:0);
  mem.cash=(mem.cash||0)+pay;
  gainSkill('signal',3);
  const hadGt=(mem.garage||[]).some(x=>x.kind==='midgt');
  if(mile&&!hadGt)stashSpec(CASE_TROPHY);
  keep();
  if(typeof Sound!=='undefined')(mile?Sound.noirWin:Sound.magic||Sound.safe)?.();
  const tagTxt=(all?' · '+tr('All 25 briefcases found!'):'')+(mile&&!hadGt?' · '+tr('Midnight GT unlocked!'):'');
  say(`${tr('Noir briefcase')} ${n}/${CASES_RAW.length} (${tr(cs.n)}) · +${kr(pay)}`+tagTxt,3400);
  return true;
}

function stepCollectibles(dt){
  if(S.mode!=='free'&&S.mode!=='vig'){G.jump=null;pl.air=false;return}
  ensurePlaces();
  // 1. Check 25 hidden Noir briefcases
  if(!pl.tun&&!pl.ride&&!(pl.busy>0)&&!pl.down&&!pl.wet&&CASES){
    for(const cs of CASES){
      if(mem.cases.includes(cs.id))continue;
      snapCaseTile(cs);
      if(hyp(cs.x-pl.x,cs.y-pl.y)<8.5){
        if(cs.roof){
          if(He.on?(He.G.z-world.top(cs.x,cs.y)>5.5):(pl.z+world.hgt(pl.x,pl.y)<6))continue;
        }else{
          if(He.on?(!He.G.down&&He.G.z-world.hg(cs.x,cs.y)>5.5):(pl.z>(pl.on?pl.on.z:0)+4.5))continue;
        }
        collectBriefcase(cs);break;
      }
    }
  }
  // 2. Step active 3D car stunt jump arc
  if(G.jump){
    const J=G.jump;
    if(!pl.car||light(pl.car)||pl.tun||pl.down||pl.wet||He.on||Fn.on()||pl.ride){G.jump=null;pl.air=false;return}
    pl.air=true;J.t+=dt;J.vz-=15.5*dt;J.z+=J.vz*dt;
    const onWall=!pl.on&&world.mat(pl.x,pl.y)===200,roofZ=onWall?Math.max(0,world.top(pl.x,pl.y)-world.hg(pl.x,pl.y)):0,floor=Math.max(pl.on?pl.on.z:0,roofZ);
    if(J.z>floor||J.t<.16){
      pl.z=Math.max(floor+.26,J.z);
      pl.pitch=clamp(J.vz*.026,-.22,.26);
      return;
    }
    G.jump=null;pl.air=false;pl.z=floor;pl.pitch=0;pl.shake=Math.max(pl.shake,.3);
    if(!pl.tun&&!pl.on&&world.mat(pl.x,pl.y)===9&&pl.overboard()){pl.sink();return}
    const dist=Math.round(hyp(pl.x-J.x0,pl.y-J.y0));
    if(!onWall&&dist>=15){
      const first=!mem.jumps.includes(J.id),isBaby=mem.persona==='baby';
      if(first)mem.jumps.push(J.id);
      const allJ=first&&mem.jumps.length>=RAMPS_RAW.length,pay=Math.round(((first?20000:4000)+(allJ?75000:0))*(isBaby?1.5:1));
      mem.cash=(mem.cash||0)+pay;gainSkill('drive',first?4:1.5);keep();
      if(typeof Sound!=='undefined')(first?Sound.noirWin:Sound.cheer||Sound.safe)?.();
      say(`${tr(isBaby?'THE LIFT! STUNT JUMP!':'STUNT JUMP!')} ${dist} m (${J.t.toFixed(1)} s) · +${kr(pay)}`+(allJ?' · '+tr('All 12 stunt jumps cleared!'):''),3200);
    }
    return;
  }
  // 3. Check 12 stunt ramps when driving fast
  if(pl.car&&!light(pl.car)&&!pl.tun&&!He.on&&!Fn.on()&&!pl.ride&&!pl.down&&!pl.wet&&RAMPS){
    const sp=hyp(pl.vx,pl.vy);
    if(sp>=12){
      const va=Math.atan2(pl.vy,pl.vx);
      for(const r of RAMPS){
        if(hyp(r.x-pl.x,r.y-pl.y)<7.2){
          if(Math.abs(wrap(va-r.a))>1.15||Math.abs(wrap(pl.a-r.a))>1.25)continue;
          G.jump={id:r.id,x0:pl.x,y0:pl.y,z:(pl.on?pl.on.z:0)+.35,vz:Math.min(13.5,5.2+sp*.34),t:0};
          pl.air=true;pl.z=G.jump.z;pl.pitch=.18;
          if(typeof Sound!=='undefined')(Sound.whoosh||Sound.boing)?.();
          break;
        }
      }
    }
  }
}

// ---------- gadgets, turbo exhaust, spike strips & smoke / fire particles
function stepPuffs(dt){
  if(G.gadgetCd>0)G.gadgetCd-=dt;
  if(G.turboT>0){
    G.turboT-=dt;
    if(G.turboT<=0||pl.puff<=.03){G.turboT=0;O.touch.f=0;O.inp.boost=0}
  }
  if(pl.car&&!light(pl.car)&&pl.car.turbo&&pl.boost>0&&!st.hold&&Math.random()<dt*34){
    const c=Math.cos(pl.a),s=Math.sin(pl.a);
    for(const o of[-.48,.48])G.puffs.push({x:pl.x-c*2.1-s*o,y:pl.y-s*2.1+c*o,z:pl.z+.32,vx:-c*2.4+(Math.random()-.5)*.6,vy:-s*2.4+(Math.random()-.5)*.6,vz:.4,t:0,life:.26,fire:true});
  }
  if(G.smokeT>0){
    G.smokeT-=dt;
    if(G.smokeT>3.8&&!st.hold&&Math.random()<dt*22){
      G.puffs.push({x:pl.x-Math.cos(pl.a)*2.3+(Math.random()-.5)*1.4,y:pl.y-Math.sin(pl.a)*2.3+(Math.random()-.5)*1.4,z:pl.z+.5,vx:(Math.random()-.5)*1.1,vy:(Math.random()-.5)*1.1,vz:.9,t:0,life:2.1,fire:false});
    }
  }
  for(let i=G.spikes.length;i--;){
    const sp=G.spikes[i];sp.t-=dt;
    if(sp.t<=0){G.spikes.splice(i,1);continue}
    const hit=G.cops.find(c=>!c.flat&&!!c.tun===!!sp.tun&&hyp(c.x-sp.x,c.y-sp.y)<4.1);
    if(hit){
      hit.flat=8.5;hit.v=Math.min(hit.v,3.2);hit.a=wrap(hit.a+(Math.random()<.5?1.15:-1.15));hit.hp-=45;
      for(let k=0;k<8;k++)G.puffs.push({x:hit.x+(Math.random()-.5)*1.5,y:hit.y+(Math.random()-.5)*1.5,z:hit.z+.3,vx:(Math.random()-.5)*2.4,vy:(Math.random()-.5)*2.4,vz:1.4,t:0,life:.9,fire:k<3});
      if(typeof Sound!=='undefined')(Sound.crack||Sound.slap)?.();
      setRadio('Patrol unit hit a spike strip — tyres blown!',true);
      say(tr('Cop tyres blown on your spike strip!'),2200);
      G.spikes.splice(i,1);
    }
  }
  for(let i=G.puffs.length;i--;){
    const p=G.puffs[i];p.t+=dt;p.z+=p.vz*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.t>p.life)G.puffs.splice(i,1);
  }
  if(pl.car&&!light(pl.car)&&G.body<42&&!st.hold&&Math.random()<dt*(G.body<18?18:8)){
    const c=Math.cos(pl.a),s=Math.sin(pl.a),fire=G.body<16&&Math.random()<.45;
    G.puffs.push({x:pl.x+c*1.7+(Math.random()-.5)*.5,y:pl.y+s*1.7+(Math.random()-.5)*.5,z:pl.z+.7,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,vz:fire?2.4:1.6,t:0,life:fire?.45:.85,fire});
  }
}

// ---------- workshops (tuning, custom paint, full black-market gear shop, Safehouse Garage & clear stars)
function openWorkshop(s){
  ensurePlaces();s=s||SHOPS[0];
  st.hold=true;pl.vx=pl.vy=pl.om=0;G.turboT=0;O.touch.f=0;
  if(mem.persona==='yousef')chargeYousefEup(100);
  const hasCar=!!(pl.car&&!light(pl.car));
  if(hasCar){
    const hadNew=stashCar(pl.car);
    if(hadNew&&typeof Sound!=='undefined')Sound.safe?.();
  }
  const closeShop=()=>{card(null);st.hold=false;G.shopCd=5.5;G.hubCd=4.5};
  const draw=()=>{
    const inCar=!!(pl.car&&!light(pl.car)),inEup=inCar&&isEupCar(pl.car);
    const sp=inCar?carSpec(pl.car):null,freeFront=shopFreeByFront(s.id),paintCost=freeFront?0:(G.stars>0?s.cost:2500);
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('workshop'),
        el('p','over','Underground Workshop & Black Market · '+s.n),
        el('h2','',inCar?sp.n:s.n),
        el('p','ask','Total stash: '+kr(mem.cash||0)+(inCar?' · Condition: '+Math.round(G.body)+'%':'')+(inEup?' · ⚡100%':'')+(G.stars>0?' · '+'★'.repeat(G.stars):'')+(freeFront?' · '+tr('Free via Front'):'')),
        el('p','dim',mem.persona==='yousef'?'VW e-Up! quick-charged to 100% — Yousef is locked to his short-range VW e-Up! across Oslo.':inCar?'Stored in Safehouse Garage — custom paint and tuning stay on this car.':'Pick up black-market gear or roll out in any vehicle from your Safehouse Garage.'));
      if(inCar&&(G.stars>0||G.body<99)){
        const fix=el('button','gbtn');fix.type='button';fix.style.width='100%';fix.style.margin='6px 0 8px';
        fix.disabled=(mem.cash||0)<paintCost;
        fix.append(el('span','',G.stars>0?'Repair, Respray & Clear Heat':'Repair Bodywork & Restock Gadgets'),el('em','',freeFront?'Free via Front':kr(paintCost)));
        fix.onclick=()=>{
          if((mem.cash||0)<paintCost)return;
          mem.cash=Math.max(0,(mem.cash||0)-paintCost);
          mem.spikes=Math.max(mem.spikes||0,2);mem.smoke=Math.max(mem.smoke||0,2);
          G.body=100;pl.car.noirBody=100;
          if(G.stars>0&&!isPoliceRide(pl.car))pl.car.c=PAINTS[Math.random()*PAINTS.length|0].c.slice();
          syncGarageCar(pl.car);
          if(G.stars>0){dropHeat();setRadio('Scanner lost target — plates and paint no longer match',false)}
          if(typeof Sound!=='undefined')Sound.safe?.();
          draw();
        };
        c.append(fix);
      }
      if(inCar){
        c.append(el('p','ask','Custom Paint ('+(freeFront?tr('Free via Front'):kr(paintCost))+')'));
        const swBox=el('div','swatches');
        for(const p of PAINTS){
          const same=Math.hypot(pl.car.c[0]-p.c[0],pl.car.c[1]-p.c[1],pl.car.c[2]-p.c[2])<.04;
          const b=el('button','swbtn'+(same?' on':'')),dot=el('i','');b.type='button';
          dot.style.background=`rgb(${p.c.map(v=>Math.round(v*255)).join(',')})`;
          const swCost=same&&G.stars===0&&G.body>=99?0:paintCost;
          b.disabled=(mem.cash||0)<swCost;
          b.append(dot,el('span','',p.n));
          b.onclick=()=>{
            if((mem.cash||0)<swCost)return;
            mem.cash=Math.max(0,(mem.cash||0)-swCost);
            pl.car.c=p.c.slice();G.body=100;pl.car.noirBody=100;
            mem.spikes=Math.max(mem.spikes||0,2);mem.smoke=Math.max(mem.smoke||0,2);
            syncGarageCar(pl.car);
            if(G.stars>0){dropHeat();setRadio('Scanner lost target — plates and paint no longer match',false)}
            if(typeof Sound!=='undefined')Sound.safe?.();
            draw();
          };
          swBox.append(b);
        }
        c.append(swBox);
      }
      c.append(el('p','ask','Tuning & Black-Market Gear'));
      const tnBox=el('div','tunes');
      const mods=[
        ...(inCar?[
          {n:'Wet-Asphalt Tyres',cost:18000,own:!!pl.car.grip,buy:()=>{pl.car.grip=1.25}},
          ...(!inEup?[{n:'Twin-Turbo Kit',cost:30000,own:!!pl.car.turbo,buy:()=>{pl.car.turbo=true;pl.puff=1}}]:[])]:[]),
        {n:'+3 Spike Strips (×'+(mem.spikes||0)+')',cost:15000,max:(mem.spikes||0)>=9,buy:()=>{mem.spikes=Math.min(9,(mem.spikes||0)+3)}},
        {n:'+3 Smoke Screens (×'+(mem.smoke||0)+')',cost:12000,max:(mem.smoke||0)>=9,buy:()=>{mem.smoke=Math.min(9,(mem.smoke||0)+3)}},
        {n:'Lawyer Retainer (×'+(mem.lawyer||0)+')',cost:lawyerPrice(),max:(mem.lawyer||0)>=3,buy:()=>{mem.lawyer=Math.min(3,(mem.lawyer||0)+1)}},
        {n:'Police Jammer',cost:90000,own:!!mem.jammer,buy:()=>{mem.jammer=true}},
        {n:'Reinforced Chassis',cost:120000,own:!!mem.armor,buy:()=>{mem.armor=true}}];
      for(const m of mods){
        const b=el('button','gbtn'+(m.own?' own':''));b.type='button';
        b.disabled=m.own||m.max||(mem.cash||0)<m.cost;
        b.append(el('span','',m.n),el('em','',m.own?'Installed':m.max?'Max':kr(m.cost)));
        b.onclick=()=>{
          if(m.own||m.max||(mem.cash||0)<m.cost)return;
          mem.cash-=m.cost;m.buy();
          if(inCar)syncGarageCar(pl.car);else keep();
          if(typeof Sound!=='undefined')Sound.safe?.();
          draw();
        };
        tnBox.append(b);
      }
      c.append(tnBox);
      if((mem.garage||[]).length){
        c.append(el('p','ask','Safehouse Garage'));
        const gBox=el('div','swatches');
        for(const g of mem.garage){
          const cur=inCar&&sp?.id===g.id,lockedOut=mem.persona==='yousef'&&g.kind!=='yousefgt';
          const b=el('button','swbtn'+(cur?' on':'')),dot=el('i','');b.type='button';
          b.disabled=lockedOut;
          dot.style.background=`rgb(${g.c.map(v=>Math.round(clamp(v,0,1)*255)).join(',')})`;
          b.append(dot,el('span','',g.n));
          b.onclick=()=>{
            if(lockedOut){say(tr('Yousef is locked to his short-range VW e-Up!'),2400);return}
            const q=snapRoad(s.x,s.y,120);
            mem.ride=g.id;keep();
            Object.assign(pl,{x:q.x,y:q.y,z:0,a:q.a,vx:0,vy:0,om:0,jump:true,puff:1,car:g.kind==='yousefgt'?spawnYousefEup(false):spawnFromSpec(g)});
            O.noirTeleport=true;
            G.body=100;city.siren=!!((g.police||g.kind==='delta')&&!g.dark);
            if(typeof Sound!=='undefined')Sound.tap?.();
            draw();
          };
          gBox.append(b);
        }
        c.append(gBox);
      }
      const B=el('div','btns'),out=el('button','pri'),sh=el('button','sec','Share corner');
      out.append(el('kbd','','Enter'),el('span','',inCar?'Drive out':'Back to the street'));
      out.onclick=closeShop;sh.onclick=()=>shareNoirHash('hub=shop_'+s.id);B.append(out,sh);c.append(B);
      return k=>{if((k==='Escape'||(!btnFocus()&&(k==='Enter'||k==='Space')))&&performance.now()-t0>200){closeShop();return true}};
    });
  };
  draw();
  return true;
}

function stepWorkshops(dt){
  if(G.shopCd>0){G.shopCd-=dt;return}
  if(!SHOPS||!pl.car||light(pl.car)||pl.tun||hyp(pl.vx,pl.vy)>4.5)return;
  const s=SHOPS.find(w=>hyp(w.x-pl.x,w.y-pl.y)<13.5);
  if(!s)return;
  if(S.mode==='wire'&&Wire?.atWorkshop(s))return;
  // Heist workshop deliveries (Van -> Sagene, Yacht -> Loenga, Metro -> Filipstad, Gold -> Ensjø, Kollen -> Filipstad)
  if(S.mode==='heist'&&((G.heist?.id==='van'&&G.hStep===1&&s.id==='sagene'&&pl.car?.noirId==='cashvan')||(G.heist?.id==='yacht'&&G.hStep===2&&s.id==='loenga'&&pl.car?.noirId==='yachtcar')||(G.heist?.id==='metro'&&G.hStep===1&&s.id==='filipstad')||(G.heist?.id==='gold'&&s.id==='ensjo'&&pl.car?.noirId==='goldlorry')||(G.heist?.id==='kollen'&&s.id==='filipstad'&&pl.car?.noirId==='protogt'))){
    if(G.heist.id==='metro'&&G.los&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<55)){
      G.shopCd=2.2;say(tr('Too hot! Shake the patrol car right behind you first'),2600);return;
    }
    finishHeist();return;
  }
  if(S.mode==='heist'&&((G.heist?.id==='gold'&&s.id==='ensjo')||(G.heist?.id==='kollen'&&s.id==='filipstad')||(G.heist?.id==='van'&&s.id==='sagene')||(G.heist?.id==='yacht'&&s.id==='loenga'))){G.shopCd=2.5;say(tr('Bring the heist vehicle here to finish the job!'),2600);return}
  if(G.stars>0&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<32&&!c.tun)){
    G.shopCd=2.2;say(tr('Too hot! Shake the patrol car right behind you first'),2600);return;
  }
  if(S.mode==='free'){openWorkshop(s);return}
  const inEup=isEupCar(pl.car),needBat=inEup&&(G.eupBat??100)<96;
  if(G.stars===0&&G.body>96){
    if(!needBat)return;
    G.shopCd=4.5;chargeYousefEup(100);
    if(typeof Sound!=='undefined')Sound.safe?.();
    say(s.n+' · '+tr('VW e-Up! quick-charged to 100%!'),2400);return;
  }
  const cost=shopFreeByFront(s.id)?0:(G.stars>0?s.cost:2500);
  if(mem.cash<cost){
    G.shopCd=2.5;say(tr('Need '+kr(cost)+' for respray & repair'),2400);return;
  }
  const wasWanted=G.stars>0;
  mem.cash-=cost;
  mem.spikes=Math.max(mem.spikes||0,2);mem.smoke=Math.max(mem.smoke||0,2);
  G.shopCd=4.5;G.body=100;pl.car.noirBody=100;
  if(inEup)chargeYousefEup(100);
  if(!isPoliceRide(pl.car)&&!pl.car.noirId&&!pl.car.wireId)pl.car.c=SHOW[Math.random()*SHOW.length|0].slice();
  if(S.mode!=='spaner'&&!pl.car.noirId&&!pl.car.wireId)stashCar(pl.car);
  keep();
  dropHeat();
  if(typeof Sound!=='undefined')Sound.safe?.();
  if(wasWanted){setRadio('Scanner lost target — plates and paint no longer match',false);say(s.n+' · '+tr('Resprayed, repaired & heat cleared!'),3000)}
  else say(s.n+' · '+tr('Bodywork repaired & gadgets restocked!'),2600);
}

function stepBoatSlips(dt){
  if(G.slipCd>0){G.slipCd-=dt;return}
  const b=Fn.boat;if(!b||pl.tun||hyp(pl.vx,pl.vy)>8.5)return;
  const s=SLIPS.find(w=>hyp(w.x-pl.x,w.y-pl.y)<22);
  if(!s)return;
  if(S.mode==='wire'&&Wire?.atBoatSlip?.(s))return;
  if(G.stars>0&&G.pboats.some(p=>hyp(p.x-pl.x,p.y-pl.y)<38)){
    G.slipCd=2.2;say(tr('Too hot! Shake the Harbour Police boat right behind you first!'),2600);return;
  }
  const freeSlip=mem.choices?.vice_1986==='spaner86'||hasFront('seafood')||mem.persona==='preben'||mem.persona==='astrid'||mem.persona==='baby',cost=freeSlip?0:(G.stars>0?s.cost:0);
  if(G.stars===0&&b.maxV>=19.5)return;
  if((mem.cash||0)<cost){
    G.slipCd=2.5;say(tr('Need')+' '+kr(cost)+' — '+tr(s.n),2400);return;
  }
  const wasWanted=G.stars>0;
  if(cost>0)mem.cash-=cost;
  G.slipCd=5;
  if(b.kind==='boat'){
    const pal=[[.96,.97,.99],[.08,.88,.96],[.98,.24,.62]];
    b.maxV=19.5;b.acc=11.5;b.c=pal[Math.random()*pal.length|0].slice();
  }
  mem.smoke=Math.max(mem.smoke||0,2);keep();
  if(wasWanted)dropHeat();
  if(typeof Sound!=='undefined')Sound.safe?.();
  if(wasWanted){setRadio('Harbour Police lost radar contact — boat repainted inside island slip',false);say(tr(s.n)+' · '+tr('Offshore hull tuned & harbour heat cleared!'),3000)}
  else say(tr(s.n)+' · '+tr('1986 offshore twin-turbo hull tuned!'),2600);
}

// ---------- Busted ("Pågrepet") & Knocked Out ("Slått ut")
function onBusted(){
  if(typeof Sound!=='undefined')Sound.busted?.();
  G.launchTok=(G.launchTok||0)+1;stopGpsFollow(true);
  const h=G.heist,sh=G.shift,spn=S.mode==='spaner'?G.spaner:null,wch=(S.mode==='wire'||S.mode==='wbrief')&&Wire?Wire.activeChapter():null,wasVig=S.mode==='vig';
  G.wasAirOrWater=!!(He.on||Fn.on());
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  if(S.mode==='vig')S.mode='free';
  else if(wch||h||sh||spn)S.mode='busted';
  clearPursuit();city.siren=false;Wire?.reset();G.vig=null;G.spaner=null;G.event=null;G.raid=null;G.gull=null;G.jump=null;st.hold=true;
  $('rh').style.display='none';$('nObj').style.display='none';
  document.body.classList.remove('hotchase');
  if(st.map)O.act.map(false);
  let fine=S.mode==='free'&&!wasVig?Math.min(mem.cash,15000):0,pederSaved=0,monicaSaved=0;
  if(fine>0&&mem.persona==='monica'){
    monicaSaved=fine;fine=0;
  }else if(fine>0&&(mem.lawyer||0)>0){
    pederSaved=fine;fine=0;mem.lawyer--;keep();
  }else if(fine>0){mem.cash-=fine;keep()}
  const t0=performance.now();
  card(c=>{
    c.append(
      el('p','over','Politiet · Grønland Arrest'),
      el('h2','','Busted'),
      el('p','',wch?'The police boxed you in before '+wch.n+' was finished.':h?'The police boxed you in before '+h.n+' was finished.':sh?'Patrol units pinned you down during Night Shift with '+kr(sh.pay)+' in the bag.':spn?'Your undercover cover was blown in traffic.':'Patrol units boxed you in and hauled you to Grønland police station.'),
      el('p',monicaSaved||pederSaved?'ask':'dim',monicaSaved?'Monica Goksøyr cited statutory procedure at Grønland reception — 0 kr confiscated ('+kr(monicaSaved)+' protected)!':pederSaved?'Peder Paragraf met you at Grønland reception — 0 kr confiscated ('+kr(pederSaved)+' protected)!':fine>0?'Confiscated cash: '+kr(fine)+'.':'Tip: Dive into Operatunnelen, hop on the metro unseen, press H to call Peder Paragraf, or visit a garage workshop to clear your stars.'));
    const B=el('div','btns');
    if(wch){
      const r=el('button','pri','Retry chapter');r.onclick=()=>Wire.startChapter(wch);B.append(r);
    }else if(h){
      const r=el('button','pri','Retry heist');r.onclick=()=>startHeist(h);B.append(r);
    }else if(sh){
      const r=el('button','pri','Another Night Shift');r.onclick=startNightShift;B.append(r);
    }else if(spn){
      const r=el('button','pri','Another Undercover Shift');r.onclick=startSpanerShift;B.append(r);
    }else{
      const r=el('button','pri','Back on the street');
      r.onclick=()=>{card(null);st.hold=false;ensurePlaces();G.wasAirOrWater=false;const g=STATIONS[0];pl.reset();city.siren=false;pl.place(g.x,g.y);O.noirTeleport=true;G.body=100;if(mem.persona==='yousef')chargeYousefEup(100);armPlayerHooks();say(tr('Released outside Grønland police station'),2800)};
      B.append(r);
    }
    const m=el('button','sec','Menu');m.onclick=toMenu;B.append(m);c.append(B);
    return k=>{if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>600){B.firstChild.click();return true}};
  });
}

function onWrecked(why){
  if(typeof Sound!=='undefined')Sound.busted?.();
  G.launchTok=(G.launchTok||0)+1;stopGpsFollow(true);
  const h=G.heist,sh=G.shift,spn=S.mode==='spaner'?G.spaner:null,wch=(S.mode==='wire'||S.mode==='wbrief')&&Wire?Wire.activeChapter():null,wasVig=S.mode==='vig';
  G.wasAirOrWater=!!(He.on||Fn.on());
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  if(wasVig)S.mode='free';
  else if(wch||h||sh||spn)S.mode='wrecked';
  clearPursuit();city.siren=false;Wire?.reset();G.vig=null;G.spaner=null;G.event=null;G.raid=null;G.gull=null;G.jump=null;st.hold=true;
  $('rh').style.display='none';$('nObj').style.display='none';
  document.body.classList.remove('hotchase');
  if(st.map)O.act.map(false);
  const t0=performance.now();
  card(c=>{
    c.append(
      el('p','over','Oslo Legevakt · Storgata'),
      el('h2','','Knocked out'),
      el('p','',why+'.'),
      el('p','dim',h||wch?'The heist fell apart in the wreck.':'Patched up at Oslo Emergency Ward in Storgata.'));
    const B=el('div','btns');
    if(wch){
      const r=el('button','pri','Retry chapter');r.onclick=()=>Wire.startChapter(wch);B.append(r);
    }else if(h){
      const r=el('button','pri','Retry heist');r.onclick=()=>startHeist(h);B.append(r);
    }else if(sh){
      const r=el('button','pri','Another Night Shift');r.onclick=startNightShift;B.append(r);
    }else if(spn){
      const r=el('button','pri','Another Undercover Shift');r.onclick=startSpanerShift;B.append(r);
    }else{
      const r=el('button','pri','Walk out of Legevakten');
      r.onclick=()=>{card(null);st.hold=false;ensurePlaces();G.wasAirOrWater=false;pl.reset();city.siren=false;pl.place(LEGEVAKT.x,LEGEVAKT.y);O.noirTeleport=true;G.body=100;if(mem.persona==='yousef')chargeYousefEup(100);armPlayerHooks();say(tr('Back on your feet in Storgata'),2600)};
      B.append(r);
    }
    const m=el('button','sec','Menu');m.onclick=toMenu;B.append(m);c.append(B);
    return k=>{if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>600){B.firstChild.click();return true}};
  });
}

// ---------- The 10 Oslo Heists
function briefHeist(h){
  if(!st.ready)return;ensurePlaces();
  if(!st.playing)G.unplaced=true;
  G.launchTok=(G.launchTok||0)+1;stopGpsFollow(true);
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  pl.wait=pl.ride=null;pl.busy=0;document.body.classList.remove('ride','ptp');
  if(st.map)O.act.map(false);
  clearPursuit();Wire?.reset();G.heist=h;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.gull=null;G.omar=null;G.jump=null;S.mode='hbrief';
  enter();st.hold=true;panel(null);
  if(!Talk)ensureTalk().then(t=>{if(t&&S.mode==='hbrief'&&G.heist===h)draw()});
  const draw=()=>{
    const rec=mem.heists[h.id],t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('heist'),
        el('p','over','Oslo Heist · '+tr(h.loc[2])+' · '+'★'.repeat(h.stars)),
        el('h2','',h.n),
        el('p','ask',tr('Payout')+': '+kr(heistPayOf(h))+(rec?' · '+tr('Best time')+': '+fmt(rec.t):'')),
        el('p','rules',h.brief));
      if(Talk)c.append(Talk.buildHeistPrepBox(h,draw));
      const B=el('div','btns'),go=el('button','pri'),sh=el('button','sec','Share corner'),bk=el('button','sec','Back to the street');
      go.append(el('kbd','','Enter'),el('span','','Start heist'));
      go.onclick=()=>startHeist(h);sh.onclick=()=>shareNoirHash('heist='+h.id);bk.onclick=backToStreet;
      B.append(go,sh,bk);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>200){backToStreet();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>250){startHeist(h);return true}
      };
    });
  };
  draw();
}

function startHeist(h){
  ensurePlaces();
  G.launchTok=(G.launchTok||0)+1;G.unplaced=false;stopGpsFollow(true);
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  pl.wait=pl.ride=null;pl.busy=0;document.body.classList.remove('ride','ptp');
  clearPursuit();Wire?.reset();card(null);panel(null);
  G.heist=h;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.omar=null;G.gull=null;G.jump=null;G.hStep=0;G.hT=0;G.hLim=0;G.hPay=heistPayOf(h);G.body=100;G.sayCd=0;G.wasAirOrWater=false;
  S.mode='heist';st.hold=false;st.free=null;st.zoom=1;
  enter();
  pl.reset();city.siren=false;city.clear();O.restock();O.noirTeleport=true;
  // Ensure moody night rain (or fog for Fjord Smuggler)
  st.light=2;st.wx=h.id==='fjord'?2:1;st.snow=false;O.showLayer?.();
  armPlayerHooks();
  const prep=mem.talk?.prep||'';
  if(prep==='muscle'){G.muscleArmor=true;mem.spikes=Math.min(9,(mem.spikes||0)+1);keep()}
  if(prep==='spoof'&&(mem.persona==='ronja'||mem.talk?.tools?.includes('dazzler')||mem.talk?.topics?.includes('frekvens49')||(mem.rpg?.arch==='hacker'&&(mem.rpg?.signal||0)>=30))){
    G.spoofPending=true;G.smokeT=14;gainSkill('signal',2);
  }

  if(h.id==='munch'){
    const s=snapRoad(293,-435,140),drop=snapRoad(-2745,-685,160);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,car:{ty:0,c:[.86,.08,.10],br:0,q:SPORTS_Q,label:'getaway car'}});
    G.targets=[{x:drop.x,y:drop.y,n:'Bygdøynes Pier',r:20}];
    addHeat(3,'Alarm at MUNCH! Red getaway car fleeing Bjørvika',3);
  }
  else if(h.id==='repo'){
    const start=snapRoad(-1420,-180,140),drop=snapRoad(355,-760,160);
    pl.place(start.x,start.y);pl.jump=true;
    const spots=[
      {id:'rp1',n:'Gold GT · Tjuvholmen',x:-1585,y:-335,c:[.88,.56,.08]},
      {id:'rp2',n:'Neon Coupé · Aker Brygge',x:-1225,y:115,c:[.92,.05,.36]},
      {id:'rp3',n:'Emerald Turbo · Frogner',x:-1490,y:880,c:[.22,.82,.08]}];
    G.targets=[];
    spots.forEach(sp=>{
      const q=snapRoad(sp.x,sp.y,140);
      const car={ty:0,c:sp.c,x:q.x,y:q.y,z:0,a:q.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:false,roll:0,pitch:0,br:0,q:SPORTS_Q,label:'luxury sports car',noirId:sp.id};
      city.idle.push(car);
      G.targets.push({id:sp.id,n:sp.n,car,drop,done:false});
    });
    setRadio('Broker on line: Boost all 3 sports cars and park them at Sørenga quay',true);
  }
  else if(h.id==='van'){
    const s=snapRoad(-56,544,130),v0=snapRoad(-182,260,120);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,car:{ty:1,c:[.08,.09,.12],br:0,label:'heavy SUV'}});
    const wps=[[310,160],[840,180],[520,890],[-280,780],[-880,488],[-182,260]].map(p=>snapRoad(p[0],p[1],140));
    G.van={x:v0.x,y:v0.y,z:0,a:v0.a,ty:2,c:[.08,.18,.36],vx:0,vy:0,v:11,om:0,br:0,roll:0,pitch:0,tun:false,hp:100,wps,wi:0,rt:null,ri:0,rtT:0,stopped:false};
    G.targets=[{x:v0.x,y:v0.y,n:'Armoured Van',r:16}];
    setRadio('Target rolling from Stortorvet — ram the armoured van until it halts!',true);
  }
  else if(h.id==='fjord'){
    // Start right beside Gressholmen motorboat (gr1 in fun.js: -1560, -2580)
    Fn.resetBoats?.();
    if(!Fn.boardBoat?.('gr1')){pl.place(-1555,-2574);pl.jump=true;G.autoBoat=true}else{pl.jump=true;G.autoBoat=false}
    G.targets=[
      {x:-2160,y:-1910,n:'Crate 1 · Lindøya',r:32,done:false},
      {x:-955,y:-1475,n:'Crate 2 · Hovedøya',r:32,done:false},
      {x:-2640,y:-780,n:'Crate 3 · Bygdøynes',r:34,done:false}];
    G.fjordDrop={x:-1193,y:-24,n:'Aker Brygge Marina',r:34};
    addHeat(3,'Unlit speedboat reported off Gressholmen — Harbour Police scrambled',3);
  }
  else if(h.id==='driver'){
    const s=snapRoad(-182,260,120);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,car:{ty:0,c:[.04,.045,.06],br:0,q:SPORTS_Q,label:'tuned getaway car'}});
    G.hLim=390; // 6:30
    G.targets=[
      {...snapRoad(-863,505,120),n:'Crew 1 · Nationaltheatret',stars:3},
      {...snapRoad(-1944,2235,120),n:'Crew 2 · Majorstuen',stars:4},
      {...snapRoad(468,1441,120),n:'Crew 3 · Olaf Ryes plass',stars:5},
      {...snapRoad(213,64,120),n:'Extraction · Oslo S',stars:5,final:true}];
    addHeat(2,'Getaway car rolling in Sentrum — first pickup at Nationaltheatret',2);
  }
  else if(h.id==='yacht'){
    // Start beside Tjuvholmen motorboat (tj1 in fun.js: -1640, -423)
    Fn.resetBoats?.();
    if(!Fn.boardBoat?.('tj1')){pl.place(-1636,-420);pl.jump=true;G.autoBoat=true}else{pl.jump=true;G.autoBoat=false}
    G.yacht={x:-1120,y:-210,a:.45};
    const sr=snapRoad(215,-735,160),lo=SHOPS.find(w=>w.id==='loenga')||SHOPS[3];
    const car={ty:0,c:[.92,.68,.12],x:sr.x,y:sr.y,z:0,a:sr.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:false,roll:0,pitch:0,br:0,q:SPORTS_Q,label:'getaway car',noirId:'yachtcar',noirBody:100};
    city.idle.push(car);
    G.targets=[
      {x:G.yacht.x,y:G.yacht.y,n:'Syndicate Yacht · Aker Brygge',r:28},
      {x:sr.x,y:sr.y,n:'Getaway Car · Sørenga',r:18,car},
      {x:lo.x,y:lo.y,n:lo.n,r:15}];
    setRadio('Speedboat ready at Tjuvholmen — pull alongside the anchored yacht off Aker Brygge',true);
  }
  else if(h.id==='metro'){
    const s=snapRoad(-455,325,100),fp=SHOPS.find(w=>w.id==='filipstad')||SHOPS[2];
    pl.place(s.x,s.y);pl.jump=true;
    G.metroOrigin={x:s.x,y:s.y};G.rodeTransit=false;
    G.targets=[
      {x:-459,y:313,n:'Stortinget Station (R)',r:24},
      {x:fp.x,y:fp.y,n:fp.n,r:16}];
    addHeat(4,'Diamond courier robbed at Stortinget! Helicopter overhead!',4);
  }
  else if(h.id==='gold'){
    const s=snapRoad(265,95,140),en=SHOPS.find(w=>w.id==='ensjo')||SHOPS[1];
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,car:{ty:7,c:[.78,.55,.08],br:0,q:LORRY_Q,label:'gold lorry',noirId:'goldlorry'}});
    mem.spikes=Math.max(mem.spikes||0,3);mem.smoke=Math.max(mem.smoke||0,2);keep();
    G.hLim=330; // 5:30
    G.targets=[{x:en.x,y:en.y,n:en.n,r:16}];
    addHeat(5,'All units, Code Red! Gold bullion lorry hijacked at Oslo S!',5);
  }
  else if(h.id==='airlift'){
    S.heistHeli=true;
    pl.place(134,-282);pl.jump=true;G.autoHeli=true;
    G.targets=[
      {x:-1148,y:640,n:'Palace Square',r:38},
      {x:-2496,y:1532,n:'Frogner Park',r:48}];
    setRadio('Chopper idling on the Opera roof — hold Space (or Up) to lift off toward Palace Square',true);
  }
  else if(h.id==='kollen'){
    const s=snapRoad(-4675,6060,180),fp=SHOPS.find(w=>w.id==='filipstad')||SHOPS[2];
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,car:{ty:0,c:[.96,.16,.08],br:0,q:PROTO_Q,label:'prototype GT',noirId:'protogt'}});
    mem.spikes=Math.max(mem.spikes||0,3);mem.smoke=Math.max(mem.smoke||0,3);keep();
    G.hLim=300; // 5:00
    G.targets=[{x:fp.x,y:fp.y,n:fp.n,r:16}];
    addHeat(5,'Code Red at Holmenkollen! Stolen prototype GT racing downhill toward Sentrum!',5);
  }
}

const findIdleCar=id=>city.idle.find(c=>c.noirId===id)||null;
const isCarSunk=id=>city.sunk.some(c=>c.noirId===id);

function onHeistVehicleEntered(noirId){
  if(S.mode!=='heist'||!G.heist)return;
  if(G.heist.id==='repo'){
    const t=G.targets.find(x=>x.id===noirId);
    if(t&&!t.done){
      if(!t.alerted){t.alerted=true;addHeat(2,'Stolen supercar GPS tracker triggered!',3)}
      say(tr('Deliver to Sørenga container dock — keep the paint clean!'),3000);
    }
  }else if(G.heist.id==='van'&&noirId==='cashvan'){
    const first=G.hStep===0;
    G.hStep=1;G.van=null;
    const sg=SHOPS.find(w=>w.id==='sagene')||SHOPS[0];
    G.targets=[{x:sg.x,y:sg.y,n:sg.n,r:14}];
    if(first)addHeat(4,'Armoured cash transport hijacked! Helicopter & roadblocks authorized!',4);
    say(tr('Get the armoured van inside Sagene Garage!'),3400);
  }else if(G.heist.id==='yacht'&&noirId==='yachtcar'){
    if(G.hStep<1){say(tr('Raid the anchored yacht off Aker Brygge first!'),2600);return}
    if(G.hStep===1)addHeat(1,'Suspect switched to gold getaway car at Sørenga!',4);
    G.hStep=2;
    say(tr('Floor it to Loenga Autolakk to swap plates!'),3200);
  }
}

function stepHeist(dt){
  const h=G.heist;if(!h)return;
  if(G.sayCd>0)G.sayCd-=dt;
  G.hT+=dt;
  if(G.hLim>0&&G.hT>=G.hLim){onWrecked('The crew ran out of time before extraction');return}

  if(h.id==='munch'){
    const g=G.targets[0],d=hyp(g.x-pl.x,g.y-pl.y);
    if(d<g.r&&hyp(pl.vx,pl.vy)<5){
      if(G.los&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<65)){
        sayOnce(tr('Shake the cops right on your tail before handing off the painting!'),2200);
      }else finishHeist();
    }
  }
  else if(h.id==='repo'){
    for(const t of G.targets)if(!t.done){const ic=findIdleCar(t.id);if(ic)t.car=ic;if(pl.car?.noirId!==t.id&&!ic){onWrecked('One of the repo sports cars was lost in Oslofjorden');return}}
    const cur=G.targets.find(t=>!t.done&&pl.car?.noirId===t.id);
    if(cur){
      const d=hyp(cur.drop.x-pl.x,cur.drop.y-pl.y);
      if(d<19&&hyp(pl.vx,pl.vy)<3.5){
        cur.done=true;
        const cut=Math.round((100-G.body)*350);
        G.hPay=Math.max(120000,G.hPay-cut);
        if(pl.car){pl.air=false;pl.on=null;pl.z=0;pl.vx=pl.vy=0;pl.down=0;pl.toggle()} // step out of delivered car
        // lock delivered car at dock
        const parked=findIdleCar(cur.id);if(parked)parked.locked=true;G.body=100;
        if(typeof Sound!=='undefined')Sound.safe?.();
        const left=G.targets.filter(t=>!t.done).length;
        if(!left){finishHeist();return}
        G.stars=Math.max(0,G.stars-1);
        say(tr('Car delivered!')+' '+left+' '+tr('left'),2800);
      }
    }
  }
  else if(h.id==='van'){
    if(G.hStep===0&&G.van){
      const V=G.van;
      // Drive armoured van along its Sentrum circuit
      if(!V.stopped){
        const wp=V.wps[V.wi];
        if(hyp(wp.x-V.x,wp.y-V.y)<22)V.wi=(V.wi+1)%V.wps.length;
        if((V.rtT-=dt)<=0){
          V.rtT=1.1;const r=city.route(V.x,V.y,V.wps[V.wi].x,V.wps[V.wi].y,'car');
          if(r&&r.p.length>1){V.rt=r.p;V.ri=1}
        }
        let wx=V.wps[V.wi].x,wy=V.wps[V.wi].y;
        if(V.rt&&V.ri<V.rt.length){
          while(V.ri<V.rt.length-1&&hyp(V.rt[V.ri][0]-V.x,V.rt[V.ri][1]-V.y)<10)V.ri++;
          wx=V.rt[V.ri][0];wy=V.rt[V.ri][1];
        }
        const da=wrap(Math.atan2(wy-V.y,wx-V.x)-V.a);
        V.a=wrap(V.a+clamp(da,-2.3*dt,2.3*dt));
        const want=V.hp<60?16:12.5;
        V.v+=(want-V.v)*Math.min(1,dt*3);
        V.vx=Math.cos(V.a)*V.v;V.vy=Math.sin(V.a)*V.v;
        V.x+=V.vx*dt;V.y+=V.vy*dt;
        const nr=city.near(V.x,V.y,10,e=>e.k<=7&&!!(e.f&4)===!!V.tun)||city.near(V.x,V.y,14,e=>e.k<=7);if(nr){V.tun=!!(nr.e.f&4);V.z=V.tun?0:nr.z}
        if(!V.tun)world.hitWalls(V);
        G.targets[0].x=V.x;G.targets[0].y=V.y;

        // Collide player car against armoured van
        if(pl.car&&!light(pl.car)&&!!pl.tun===!!V.tun&&hyp(pl.x-V.x,pl.y-V.y)<10){
          const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
          const h2=touch2(me,V);
          if(h2){
            const j=collide(me,V,{...h2},false,.2);
            pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
            pl.shake=Math.max(pl.shake,Math.min(1,j/9));
            V.hp=Math.max(0,V.hp-Math.max(4,j*4.8));
            onCarKnock(j*.45,'the armoured van');
            if(G.stars<2)addHeat(2,'Armoured cash van under attack on Ring 1!',2);
            if(V.hp<=0){
              V.stopped=true;V.v=V.vx=V.vy=0;
              const vp=world.mat(V.x,V.y)===9?snapRoad(V.x,V.y,140):V;
              city.idle.push({ty:2,c:V.c,x:vp.x,y:vp.y,z:vp===V?V.z:0,a:vp.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:V.tun,roll:0,pitch:0,br:1,q:VAN_Q,label:'armoured van',noirId:'cashvan',noirBody:100});
              say(tr('Guards bailed out! Get out (E) and hijack the armoured van!'),3800);
              setRadio('Cash van disabled! Suspect boarding the armoured vehicle!',true);
            }
          }
        }
      }else if(pl.car?.noirId!=='cashvan'&&(!findIdleCar('cashvan')||isCarSunk('cashvan'))){
        onWrecked('The heist vehicle was lost before delivery');return;
      }
    }else if(G.hStep===1&&pl.car?.noirId!=='cashvan'&&!findIdleCar('cashvan')){
      onWrecked('The heist vehicle was lost before delivery');return;
    }
  }
  else if(h.id==='fjord'){
    if(G.autoBoat){G.autoBoat=false;Fn.use()}
    const rem=G.targets.filter(t=>!t.done);
    if(rem.length){
      for(const t of rem){
        if(hyp(t.x-pl.x,t.y-pl.y)<t.r){
          t.done=true;if(typeof Sound!=='undefined')Sound.plop?.();
          const left=G.targets.filter(x=>!x.done).length;
          if(!left){
            addHeat(1,'Smuggler heading for Aker Brygge — helicopter joining search!',4);
            say(tr('All crates aboard! Dock at Aker Brygge Marina!'),3200);
          }else say(tr('Contraband crate secured!')+' ('+(3-left)+'/3)',2400);
        }
      }
    }else if(hyp(G.fjordDrop.x-pl.x,G.fjordDrop.y-pl.y)<G.fjordDrop.r){
      finishHeist();
    }
  }
  else if(h.id==='driver'){
    const g=G.targets[G.hStep];if(!g)return;
    const d=hyp(g.x-pl.x,g.y-pl.y);
    if(d<19&&(!pl.car||light(pl.car))){sayOnce(tr('You need a four-wheel getaway car to pick up the crew!'));return}
    if(d<19&&hyp(pl.vx,pl.vy)<4.5&&pl.car&&!light(pl.car)){
      if(g.final){
        if(G.los&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<75)){
          sayOnce(tr('Too hot! Break police line-of-sight before dropping the crew at Oslo S!'),2400);
          return;
        }
        finishHeist();return;
      }
      G.hStep++;
      if(typeof Sound!=='undefined')Sound.safe?.();
      const nx=G.targets[G.hStep];
      addHeat(1,tr(g.n)+' '+tr('aboard — heading toward')+' '+tr(nx.n),g.stars);
      say(tr(g.n)+' '+tr('aboard! Next:')+' '+tr(nx.n),3000);
    }
  }
  else if(h.id==='yacht'){
    if(G.autoBoat){G.autoBoat=false;Fn.use()}
    if(G.hStep>=1&&pl.car?.noirId!=='yachtcar'&&!findIdleCar('yachtcar')){onWrecked('The heist vehicle was lost before delivery');return}
    if(G.hStep===0&&G.yacht&&hyp(G.yacht.x-pl.x,G.yacht.y-pl.y)<28){
      G.hStep=1;
      if(typeof Sound!=='undefined')Sound.safe?.();
      addHeat(4,'Alarm on Aker Brygge yacht! Harbour Police & helicopter deployed!',4);
      say(tr('Ledger secured! Race across the harbour to Sørenga getaway car!'),3400);
    }else if(G.hStep===2){
      const lo=G.targets[2];
      if(lo&&hyp(lo.x-pl.x,lo.y-pl.y)<15&&hyp(pl.vx,pl.vy)<4.5&&pl.car?.noirId==='yachtcar'){
        finishHeist();
      }
    }
  }
  else if(h.id==='metro'){
    if(G.hStep===0){
      if(pl.ride)G.rodeTransit=true;else if(pl.car)G.rodeTransit=false;
      if(G.rodeTransit&&G.metroOrigin&&hyp(pl.x-G.metroOrigin.x,pl.y-G.metroOrigin.y)>=750){
        G.hStep=1;
        if(typeof Sound!=='undefined')Sound.safe?.();
        setRadio('Suspect used Ruter transit to slip the Sentrum cordon!',true);
        say(tr('Out of the ring! Get off at the next stop, boost a car and reach Filipstad Dockyard!'),3600);
      }
    }else{
      const fp=G.targets[1];
      if(fp&&!pl.ride&&hyp(fp.x-pl.x,fp.y-pl.y)<16&&hyp(pl.vx,pl.vy)<4.5){
        if(!pl.car||light(pl.car)){
          sayOnce(tr('Boost a car to deliver the diamond case into Filipstad Dockyard!'));
        }else if(G.los&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<55)){
          sayOnce(tr('Too hot! Shake the patrol car right behind you first'));
        }else finishHeist();
      }
    }
  }
  else if(h.id==='gold'){
    if(pl.car?.noirId!=='goldlorry'&&!findIdleCar('goldlorry')){onWrecked('The heist vehicle was lost before delivery');return}
    const en=G.targets[0];
    if(en&&hyp(en.x-pl.x,en.y-pl.y)<16&&hyp(pl.vx,pl.vy)<4.5){
      if(pl.car?.noirId!=='goldlorry'){
        sayOnce(tr('You need the gold bullion lorry to make the delivery!'),2400);
      }else finishHeist();
    }
  }
  else if(h.id==='airlift'){
    if(G.autoHeli&&(world.tile(134,-282)||G.hT>3.5)){
      G.autoHeli=false;
      const z=Math.max(world.hg(134,-282)+14.5,...[[0,0],[2,0],[-2,0],[0,2],[0,-2]].map(([a,b])=>world.top(134+a,-282+b)));
      He.board({k:'noir_heli',x:134,y:-282,z,a:2.45});
    }
    if(He.on&&He.G.end>1.35){const w=He.G.why||'The getaway helicopter crashed';onWrecked(w);return}
    if(G.hStep===0){
      const g=G.targets[0];
      if(g&&hyp(g.x-pl.x,g.y-pl.y)<g.r&&(!He.on||He.G.down||He.G.z-world.top(He.G.x,He.G.y)<9&&Math.abs(He.G.v)<7)){
        G.hStep=1;
        if(typeof Sound!=='undefined')Sound.safe?.();
        addHeat(5,'Blackout chopper lifted diplomatic pouch at Palace Square! All units pursue!',5);
        say(tr('Pouch aboard! Fly low to Frogner Park and set the chopper down!'),3400);
      }
    }else{
      const g=G.targets[1];
      if(g&&hyp(g.x-pl.x,g.y-pl.y)<g.r&&(He.on&&He.G.down||!He.on&&!G.autoHeli&&hyp(pl.vx,pl.vy)<4)){
        finishHeist();
      }
    }
  }
  else if(h.id==='kollen'){
    if(pl.car?.noirId!=='protogt'&&!findIdleCar('protogt')){onWrecked('The heist vehicle was lost before delivery');return}
    const fp=G.targets[0];
    if(fp&&hyp(fp.x-pl.x,fp.y-pl.y)<16&&hyp(pl.vx,pl.vy)<4.5){
      if(pl.car?.noirId!=='protogt'){
        sayOnce(tr('You need the prototype GT from Holmenkollen to finish!'),2400);
      }else finishHeist();
    }
  }
}

const TROPHY_CARS={
  repo:{id:'sports_88_56_8',n:'Sports Coupé',ty:0,c:[.88,.56,.08],police:false,kind:'sports'},
  van:{id:'van_8_18_36',n:'Armoured Van',ty:2,c:[.08,.18,.36],police:false,kind:'van'},
  gold:{id:'lorry_78_55_8',n:'Gold Lorry',ty:7,c:[.78,.55,.08],police:false,kind:'lorry'},
  kollen:{id:'proto_96_16_8',n:'Prototype GT',ty:0,c:[.96,.16,.08],police:false,kind:'proto'}};

function finishHeist(){
  const h=G.heist;if(!h)return;
  if(typeof Sound!=='undefined')Sound.noirWin?.();
  const endCar=He.on?'Getaway Helicopter':Fn.on()?'Speedboat':pl.car?.gName||(pl.car?.label?pl.car.label[0].toUpperCase()+pl.car.label.slice(1):'')||(pickedGarageCar()?.n)||'Night Coupé';
  G.wasAirOrWater=!!(He.on||Fn.on()||h.id==='airlift'||h.id==='fjord');
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  const t=Math.round(G.hT),pay=G.hPay,prev=mem.heists[h.id];
  const best=!prev||t<prev.t;
  mem.cash=(mem.cash||0)+pay;
  mem.heists[h.id]={t:best?t:prev.t,pay:Math.max(pay,prev?.pay||0)};
  gainSkill('drive',2.5);if(mem.talk?.prep==='silent')gainSkill('stealth',2.5);
  let unlocked='';
  if(TROPHY_CARS[h.id]&&!(mem.garage||[]).some(x=>x.kind===TROPHY_CARS[h.id].kind)){
    stashSpec(TROPHY_CARS[h.id]);unlocked=TROPHY_CARS[h.id].n;
  }
  const story={paper:h.stars>=5?'vg':'aften',head:tr(h.n).toUpperCase(),sub:tr(h.sub),headKey:h.n,subKey:h.sub,pay,stars:h.stars,time:fmt(t),area:streetNear(pl.x,pl.y),car:endCar,mode:'Oslo Heist'};
  mem.lastStory=story;
  keep();
  clearPursuit();S.mode='hdone';st.hold=true;
  document.body.classList.remove('hotchase');
  if(st.map)O.act.map(false);
  const showWin=()=>{
    const t0=performance.now();
    card(c=>{
      c.append(
        el('p','over','Heist Cleared · Oslo Noir'),
        el('h2','',kr(pay)),
        el('p','',h.n+' completed in '+fmt(t)+(best&&prev?' — new personal best!':'.')),
        ...(unlocked?[el('p','ask','Unlocked in Safehouse Garage: '+unlocked)]:[]),
        el('p','dim',tr('Total stash')+': '+kr(mem.cash)));
      const B=el('div','btns'),bk=el('button','pri','Back to the street'),ag=el('button','sec','Play again'),fp=el('button','sec','Print Akersgata Front Page');
      bk.onclick=backToStreet;ag.onclick=()=>startHeist(h);fp.onclick=()=>openFrontPage(story,showWin);
      B.append(bk,ag,fp);c.append(B);
      return k=>{if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>600){backToStreet();return true}};
    });
  };
  showWin();
}

// ---------- 10-Minute Night Shift (getaway driver jobs across real Oslo addresses)
const CONTACTS=[
  ['Safe-cracker waiting in the alley',22000,2],
  ['Card counter fleeing a backroom game',16000,1],
  ['Art courier with a rolled canvas',28000,3],
  ['Watchmaker after a late vault job',32000,3],
  ['Lookout stranded near patrol route',18000,2],
  ['Diamond cutter needing clean transit',36000,4]];

function startNightShift(){
  if(!st.ready)return;ensurePlaces();
  const tok=(G.launchTok=(G.launchTok||0)+1);G.unplaced=false;stopGpsFollow(true);
  card(null);if(st.map)O.act.map(false);
  loadAddr().then(A=>{
    if(tok!==G.launchTok)return;
    if(He.on)He.stop();if(Fn.on())Fn.stop();
    if(st.map)O.act.map(false);
    clearPursuit();Wire?.reset();card(null);panel(null);
    G.heist=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;G.gull=null;G.jump=null;G.body=100;G.sayCd=0;
    const s=snapRoad(168,109,130),isYf=mem.persona==='yousef',gc=isYf?null:pickedGarageCar();
    st.light=2;st.wx=1;st.snow=false;O.showLayer?.();
    st.hold=false;st.free=null;st.zoom=1;
    pl.reset();city.clear();O.restock();
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,puff:1,car:isYf?spawnYousefEup(false):(gc?spawnFromSpec(gc):{ty:0,c:[.07,.08,.11],br:0,q:SPORTS_Q,label:'night sedan'})});
    O.noirTeleport=true;
    city.siren=!isYf&&!!((gc?.police||gc?.kind==='delta')&&!gc?.dark);
    armPlayerHooks();
    G.shift={t:600,pay:0,done:0,phase:'pick',job:nextShiftJob(A,s.x,s.y),A};
    S.mode='shift';
    enter();
    setRadio('Burner phone active — pick up contacts and get them to safe houses',true);
    say(tr('Night Shift started · 10:00 on the clock'),2800);
  });
}
if($('bShift'))$('bShift').onclick=startNightShift;

function nextShiftJob(A,x,y){
  const item=CONTACTS[Math.random()*CONTACTS.length|0];
  let pick=null,drop=null;
  if(A&&A.length){
    for(let i=0;i<35;i++){const p=A[Math.random()*A.length|0],d=hyp(p.x-x,p.y-y);if(d>380&&d<1900){const qp=snapRoad(p.x,p.y,140);if(qp.e){pick={x:qp.x,y:qp.y,n:p.st+' '+p.nr};break}}}
    if(!pick){const p=A[Math.random()*A.length|0],qp=snapRoad(p.x,p.y,140);if(qp.e&&hyp(qp.x-x,qp.y-y)>220)pick={x:qp.x,y:qp.y,n:p.st+' '+p.nr}}
    if(pick)for(let i=0;i<35;i++){const p=A[Math.random()*A.length|0],d=hyp(p.x-pick.x,p.y-pick.y);if(d>650&&d<2600){const qd=snapRoad(p.x,p.y,140);if(qd.e&&hyp(qd.x-pick.x,qd.y-pick.y)>550){drop={x:qd.x,y:qd.y,n:p.st+' '+p.nr};break}}}
  }
  if(!pick){const f1=snapRoad(-880,488,120),f2=snapRoad(-1944,2235,120);pick=hyp(f1.x-x,f1.y-y)>350?{...f1,n:'Nationaltheatret'}:{...f2,n:'Majorstuen'}}
  if(!drop||hyp(drop.x-pick.x,drop.y-pick.y)<420){const d1=snapRoad(468,1441,120),d2=snapRoad(-1470,75,140);drop=hyp(d1.x-pick.x,d1.y-pick.y)>450?{...d1,n:'Olaf Ryes plass'}:{...d2,n:'Tjuvholmen'}}
  return{who:item[0],base:item[1],heat:item[2],pick,drop};
}

function stepShift(dt){
  const sh=G.shift;if(!sh)return;
  if(G.sayCd>0)G.sayCd-=dt;
  sh.t-=dt;
  if(sh.t<=0){finishNightShift();return}
  const j=sh.job;if(!j)return;
  if(sh.phase==='pick'){
    if(!pl.tun&&!pl.ride&&hyp(j.pick.x-pl.x,j.pick.y-pl.y)<18&&hyp(pl.vx,pl.vy)<4){
      if(!pl.car||light(pl.car)){sayOnce(tr('Get a car to pick up your contact!'));return}
      sh.phase='drop';
      if(typeof Sound!=='undefined')Sound.safe?.();
      addHeat(1,j.who+' picked up at '+j.pick.n,j.heat);
      say(tr('Contact aboard! Deliver to')+' '+j.drop.n,2800);
    }
  }else{
    if(!pl.tun&&!pl.ride&&hyp(j.drop.x-pl.x,j.drop.y-pl.y)<20&&hyp(pl.vx,pl.vy)<4){
      if(!pl.car||light(pl.car)){sayOnce(tr('Get a car to pick up your contact!'));return}
      const mult=(1+G.stars*.35)*(mem.choices?.street_code==='ring'?1.15:1)*(mem.persona==='ari'||mem.persona==='baby'?1.2:1),got=Math.round(j.base*mult/500)*500;
      sh.pay+=got;sh.done++;
      mem.cash=(mem.cash||0)+got;keep();
      if(typeof Sound!=='undefined')Sound.noirWin?.();
      say('+'+kr(got)+' · '+tr('Safe house reached!'),2600);
      sh.phase='pick';sh.job=nextShiftJob(sh.A,pl.x,pl.y);
    }
  }
}

function finishNightShift(){
  const sh=G.shift;if(!sh)return;
  if(typeof Sound!=='undefined')Sound.noirWin?.();
  const best=sh.pay>(mem.shiftBest||0);
  if(best)mem.shiftBest=sh.pay;
  const car=pl.car?.gName||(pl.car?.label?pl.car.label[0].toUpperCase()+pl.car.label.slice(1):'')||'Night Coupé';
  const story={paper:'aften',storyKind:'shift',storyCount:sh.done,head:tr('NIGHT SHIFT OVER OSLO')+': '+sh.done+' '+tr('DELIVERED').toUpperCase(),sub:tr('Unmarked getaway driver slipped every roadblock across nocturnal Oslo before dawn.'),subKey:'Unmarked getaway driver slipped every roadblock across nocturnal Oslo before dawn.',pay:sh.pay,stars:Math.max(2,G.stars||3),time:'10:00',area:streetNear(pl.x,pl.y),car,mode:'Night Shift'};
  mem.lastStory=story;keep();
  clearPursuit();S.mode='sdone';st.hold=true;
  $('rh').style.display='none';
  document.body.classList.remove('hotchase');
  if(st.map)O.act.map(false);
  const showWin=()=>{
    const t0=performance.now();
    card(c=>{
      c.append(
        el('p','over','Dawn in Oslo · Shift Complete'),
        el('h2','',kr(sh.pay)),
        el('p','',sh.done+' '+(sh.done===1?'contact':'contacts')+' delivered to safe houses'+(best&&sh.pay>0?' — new record!':'.')),
        el('p','dim',tr('Total stash')+': '+kr(mem.cash)));
      const B=el('div','btns'),bk=el('button','pri','Back to the street'),ag=el('button','sec','Another Night Shift'),fp=el('button','sec','Print Akersgata Front Page');
      bk.onclick=backToStreet;ag.onclick=startNightShift;fp.onclick=()=>openFrontPage(story,showWin);
      B.append(bk,ag,fp);c.append(B);
      return k=>{if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>600){backToStreet();return true}};
    });
  };
  showWin();
}

// ---------- Undercover Shift · Project Cross ("Spanerskiftet · Prosjekt Kryss"): 8-min wiretap, stealth tail & PIT takedown mode
const SPANER_SPOTS=[
  [561,354,'Grønland Cash Kiosk'],[1980,620,'Ensjø Container Yard'],[-1590,-345,'Tjuvholmen Quay'],
  [546,1468,'Olaf Ryes plass'],[-1752,98,'Filipstad Pier'],[1310,777,'Tøyen Courier Point'],[-675,-95,'City Hall Harbour']];

function nextSpanerCase(){
  const sp=G.spaner;if(!sp)return;
  const cands=SPANER_SPOTS.filter(p=>hyp(p[0]-pl.x,p[1]-pl.y)>240);
  const pick=(cands.length?cands:SPANER_SPOTS)[Math.random()*(cands.length||SPANER_SPOTS.length)|0];
  const zq=snapRoad(pick[0],pick[1],160);
  sp.caseN++;sp.phase='peil';sp.peil=0;sp.intel=0;sp.spook=0;sp.foe=null;
  sp.zone={x:zq.x,y:zq.y,n:pick[2]};
  if(pl.car&&!light(pl.car)){pl.car.dark=true;city.siren=false}
  setRadio(`Project Cross #${sp.caseN}: Burner ping near ${pick[2]} — move within 140 m to triangulate!`,true);
}

function startSpanerShift(){
  if(!st.ready)return;ensurePlaces();
  G.launchTok=(G.launchTok||0)+1;G.unplaced=false;stopGpsFollow(true);
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  if(st.map)O.act.map(false);
  clearPursuit();Wire?.reset();card(null);panel(null);
  G.heist=null;G.shift=null;G.vig=null;G.event=null;G.raid=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;G.gull=null;G.jump=null;G.body=100;
  const s=snapRoad(904,156,140);
  st.light=2;st.wx=1;st.snow=false;O.showLayer?.();
  st.hold=false;st.free=null;st.zoom=1;
  pl.reset();city.clear();O.restock();
  Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,puff:1,car:{ty:0,c:[.09,.12,.18],br:0,police:true,under:true,dark:true,grip:1.25,turbo:true,q:UNDER_Q,label:'undercover sedan',noirBody:100,gName:'Spaner Unmarked'}});
  O.noirTeleport=true;
  city.siren=false;
  armPlayerHooks();
  G.spaner={t:480,pay:0,done:0,dismissed:0,streak:0,caseN:0,phase:'peil',peil:0,intel:0,spook:0,warnT:0,zone:null,foe:null};
  S.mode='spaner';
  enter();
  nextSpanerCase();
  say(tr('Undercover Shift · Project Cross started (8:00)'),2800);
}
if($('bSpaner'))$('bSpaner').onclick=startSpanerShift;

function stepSpaner(dt){
  const sp=G.spaner;if(!sp||S.mode!=='spaner')return;
  if(G.stars>0)dropHeat();
  if(sp.warnT>0)sp.warnT-=dt;
  sp.t-=dt;
  if(sp.t<=0){finishSpanerShift();return}
  if(sp.phase==='peil'&&sp.zone){
    const d=hyp(sp.zone.x-pl.x,sp.zone.y-pl.y);
    if(d<140){
      if(pl.tun||pl.ride||!pl.car||light(pl.car)){
        if(sp.warnT<=0&&!pl.tun){sp.warnT=2.4;say(tr('Return to your undercover car to run the IMSI scanner!'),2400)}
      }else{
        const peilBoost=(mem.persona==='ronja'?1.25:1)*(mem.choices?.brage_psy==='eriksen'?1.25:1);
        sp.peil=Math.min(100,sp.peil+dt*(d<65?48:34)*peilBoost);
        if(sp.peil>=100){
          const ang=pl.a+(Math.random()-.5)*.8,fq=snapRoad(sp.zone.x+Math.cos(ang)*75,sp.zone.y+Math.sin(ang)*75,160);
          const wps=[0,1,2,3].map(k=>{const a=fq.a+k*1.52+.4;return snapRoad(fq.x+Math.cos(a)*540,fq.y+Math.sin(a)*540,220)});
          const van=sp.caseN%3===0,hp=82+sp.done*10;
          sp.foe={x:fq.x,y:fq.y,z:0,a:fq.a,vx:Math.cos(fq.a)*11,vy:Math.sin(fq.a)*11,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty:van?2:0,c:van?[.12,.18,.30]:[.88,.60,.10],hp,maxHp:hp,topV:14.8,wps,wi:0,rt:null,ri:0,rtT:.05};
          sp.phase='tail';sp.intel=0;sp.spook=0;
          if(pl.car&&!light(pl.car)){pl.car.dark=true;city.siren=false}
          if(typeof Sound!=='undefined')Sound.radio?.();
          setRadio('IMSI locked! Keep headlights OFF (L) and tail courier to 100% evidence before ramming!',true);
          say(tr('Burner locked! Tail with lights OFF (L) for probable cause!'),2800);
        }
      }
    }
  }else if(sp.phase==='tail'&&sp.foe){
    const F=sp.foe,intelBoost=mem.choices?.brage_psy==='eriksen'?1.25:1;
    stepAICar(F,dt);
    const d=hyp(F.x-pl.x,F.y-pl.y),lit=!!(pl.car&&!light(pl.car)&&!pl.car.dark);
    let rammed=false;
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&d<9.2){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      if(touch2(me,F))rammed=true;
    }
    if(rammed){
      sp.dismissed++;sp.streak=0;
      if(typeof Sound!=='undefined')Sound.busted?.();
      setRadio('Deputy Chief Henlegg: No probable cause! Arrest dismissed before trial — move to next burner!',true);
      say(tr('Dismissed by Aslak Henlegg! Gather 100% wiretap intel before ramming!'),3200);
      nextSpanerCase();return;
    }
    if(d>520){
      sp.streak=0;
      say(tr('Lost courier signal — triangulating next burner'),2400);
      nextSpanerCase();return;
    }
    if(pl.ride||!!pl.tun!==!!F.tun||!pl.car||light(pl.car)){
      if(d<=225&&sp.warnT<=0){sp.warnT=2.4;say(tr('Get back in a car with headlights OFF (L) to tail!'),2400)}
    }else if(d>=24&&d<=225&&!lit){
      sp.intel=Math.min(100,sp.intel+dt*18*intelBoost);
      sp.spook=Math.max(0,sp.spook-dt*12);
    }else if(d<24||d<85&&lit){
      sp.spook=Math.min(100,sp.spook+dt*(lit?28:18)*(isMetacog()?.75:1));
      if(sp.warnT<=0){sp.warnT=2.2;say(tr(lit?'Kill headlights (L) — courier sees your police beams!':'Too close — hold back until intel hits 100%!'),2000)}
      if(sp.spook>=100){
        sp.dismissed++;sp.streak=0;
        if(typeof Sound!=='undefined')Sound.busted?.();
        setRadio('Courier dumped the burner phone — Deputy Chief Henlegg dismissed the file!',true);
        say(tr('Cover blown! Case dismissed by Aslak Henlegg!'),3000);
        nextSpanerCase();return;
      }
    }else if(d<=225){
      sp.intel=Math.min(100,sp.intel+dt*7*intelBoost);
    }
    if(sp.intel>=100){
      sp.phase='bust';F.topV=20.2;
      if(pl.car&&!light(pl.car)){pl.car.dark=false;if(pl.car.police)city.siren=true}
      if(typeof Sound!=='undefined')Sound.radio?.();
      setRadio('Probable cause locked! Grille strobes ON — ram and PIT-stop the courier!',true);
      say(tr('Probable cause 100%! Strobes ON — ram the suspect!'),3000);
    }
  }else if(sp.phase==='bust'&&sp.foe){
    const F=sp.foe;
    stepAICar(F,dt);
    const d=hyp(F.x-pl.x,F.y-pl.y);
    if(d>680){sp.streak=0;say(tr('Suspect slipped away — next wiretap ping'),2400);nextSpanerCase();return}
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!F.tun&&d<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,F);
      if(h2){
        const j=collide(me,F,{...h2},false,.22);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/9));
        F.hp=Math.max(0,F.hp-Math.max(14,j*7.2)*(mem.rpg?.arch==='muscle'?1.2:1));
        onCarKnock(j*.28,'the courier car');
        for(let k=0;k<5;k++)G.puffs.push({x:F.x+(Math.random()-.5)*1.4,y:F.y+(Math.random()-.5)*1.4,z:F.z+.4,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,vz:1.3,t:0,life:.6,fire:k<2});
      }
    }
    if(F.hp<=0){
      const basePay=75000+sp.streak*15000,mult=(mem.choices?.press_leak==='ostli'?1.15:1)*(mem.persona==='ostli'?1.15:1),pay=mult>1?Math.round(basePay*mult/500)*500:basePay;
      sp.streak++;sp.done++;sp.pay+=pay;
      mem.cash=(mem.cash||0)+pay;
      gainSkill('signal',4);addHonor(4,'Project Cross');
      for(const d of DISTRICTS)if(distHeatOf(d.id)>0)mem.distHeat[d.id]=Math.max(0,distHeatOf(d.id)-25);
      if(sp.pay>(mem.spanerBest||0))mem.spanerBest=sp.pay;
      mem.lastStory={paper:'aften',storyKind:'spaner',storyCount:sp.done,head:tr('PROJECT CROSS')+': '+sp.done+' '+tr('ARRESTED').toUpperCase(),sub:tr('Kari Spaner’s wiretap unit locked probable cause across Oslo despite Police Command pressure.'),subKey:'Kari Spaner’s wiretap unit locked probable cause across Oslo despite Police Command pressure.',pay:sp.pay,stars:3,time:'8:00',area:streetNear(F.x,F.y),car:'Spaner Unmarked',mode:'Project Cross'};
      keep();
      G.body=Math.min(100,G.body+35);if(pl.car)pl.car.noirBody=G.body;
      pushWreck({ty:F.ty,c:[.15,.16,.18],x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.5,tun:F.tun,roll:0,pitch:0});
      if(typeof Sound!=='undefined')Sound.noirWin?.();
      say(tr('Evidence & arrest locked!')+' +'+kr(pay),3000);
      nextSpanerCase();
    }
  }
}

function finishSpanerShift(){
  const sp=G.spaner;if(!sp)return;
  if(typeof Sound!=='undefined')Sound.noirWin?.();
  const best=sp.pay>(mem.spanerBest||0);
  if(best)mem.spanerBest=sp.pay;
  const story={paper:'aften',storyKind:'spaner',storyCount:sp.done,head:tr('PROJECT CROSS')+': '+sp.done+' '+tr('ARRESTED').toUpperCase(),sub:tr('Kari Spaner’s wiretap unit locked probable cause across Oslo despite Police Command pressure.'),subKey:'Kari Spaner’s wiretap unit locked probable cause across Oslo despite Police Command pressure.',pay:sp.pay,stars:4,time:'8:00',area:streetNear(pl.x,pl.y),car:'Spaner Unmarked',mode:'Project Cross'};
  mem.lastStory=story;keep();
  clearPursuit();S.mode='spdone';st.hold=true;
  $('rh').style.display='none';
  document.body.classList.remove('hotchase');
  if(st.map)O.act.map(false);
  const showWin=()=>{
    const t0=performance.now();
    card(c=>{
      c.append(
        el('p','over','Grønland Basement · Project Cross Complete'),
        el('h2','',kr(sp.pay)),
        el('p','',`${sp.done} ${tr('conviction-grade arrests')} · ${sp.dismissed} ${tr('dismissed by Henlegg')}`+(best&&sp.pay>0?' — '+tr('new record!'):'.')),
        el('p','dim',tr('Total stash')+': '+kr(mem.cash)));
      const B=el('div','btns'),bk=el('button','pri','Back to the street'),ag=el('button','sec','Another Undercover Shift'),fp=el('button','sec','Print Akersgata Front Page');
      bk.onclick=backToStreet;ag.onclick=startSpanerShift;fp.onclick=()=>openFrontPage(story,showWin);
      B.append(bk,ag,fp);c.append(B);
      return k=>{if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>600){backToStreet();return true}};
    });
  };
  showWin();
}

// ---------- Akersgata 55 Front-Page Newspaper Generator (100% local HTML5 Canvas, zero server uploads)
function wrapCanvasText(ctx,text,x,y,maxW,lineH,maxLines){
  const words=String(text||'').split(/\s+/).filter(Boolean);
  let line='',n=0;
  for(let i=0;i<words.length;i++){
    const test=line?line+' '+words[i]:words[i];
    if(ctx.measureText(test).width>maxW&&line){
      ctx.fillText(line,x,y+n*lineH);n++;line=words[i];
      if(maxLines&&n>=maxLines-1){
        let rest= words.slice(i).join(' ');
        while(rest.length>4&&ctx.measureText(rest+'…').width>maxW)rest=rest.slice(0,-2);
        ctx.fillText(rest+(i<words.length-1?'…':''),x,y+n*lineH);
        return n+1;
      }
    }else line=test;
  }
  if(line){ctx.fillText(line,x,y+n*lineH);n++}
  return n;
}

function renderFrontPageCanvas(opts){
  const o={...(isObj(mem.lastStory)?mem.lastStory:{}),...(isObj(opts)?opts:{})},str=v=>typeof v==='string'?v:'';
  const en=self.OSLO_LANG?.lang==='en';
  const isVg=o.paper==='vg';
  const alias=str(o.alias||mem.alias).trim()||tr('Night driver');
  const gc=pickedGarageCar()||mem.garage?.[0]||STARTER_CAR;
  const carName=tr(str(o.car)||gc.n||'Night Coupé');
  const carRgb=Array.isArray(gc.c)&&gc.c.length>=3?gc.c.slice(0,3):[.14,.18,.26];
  const pay=numOr(o.pay,numOr(mem.cash,25000));
  const stars=clamp(numOr(o.stars,G.stars||4)|0,1,5);
  const area=str(o.area)||(st.playing?streetNear(pl.x,pl.y):(Object.hasOwn(SPAWN_RAW,mem.spawn)?SPAWN_RAW[mem.spawn][2]:'Grønland'));
  const hPre=str(o.headPre),hKey=str(o.headKey),sKey=str(o.subKey);
  const head=(o.storyKind==='spaner'?`${tr('PROJECT CROSS')}: ${o.storyCount|0} ${tr('ARRESTED')}`:o.storyKind==='shift'?`${tr('NIGHT SHIFT OVER OSLO')}: ${o.storyCount|0} ${tr('DELIVERED')}`:hKey?hPre+tr(hKey):str(o.head)||(en?(isVg?'FJORDVASK SCANDAL BREAKS AT TJUVHOLMEN':'MIDNIGHT GETAWAY CAR SHOOK CENTRAL OSLO'):(isVg?'FJORDVASK-SKANDALEN SPREKKER PÅ TJUVHOLMEN':'NATTENS FLUKTBIL RYSTET OSLO SENTRUM'))).toUpperCase();
  const sub=sKey?tr(sKey):(str(o.sub)||tr('Flashing blue lights, helicopter searchlights and wiretaps from Grønland to Tjuvholmen as Akersgata 55 went to press at 05:00.'));

  const cv=document.createElement('canvas');
  cv.width=720;cv.height=940;cv.className='paperCv';
  const g=cv.getContext('2d');

  // Newsprint stock + subtle vignette border
  g.fillStyle=isVg?'#f5f0e6':'#f2ede1';
  g.fillRect(0,0,720,940);
  g.strokeStyle='#151a22';g.lineWidth=3;g.strokeRect(22,22,676,896);
  g.strokeStyle='rgba(21,26,34,.35)';g.lineWidth=1;g.strokeRect(28,28,664,884);

  // Masthead
  if(isVg){
    g.fillStyle='#c81e24';g.fillRect(42,42,636,88);
    g.fillStyle='#fff';g.font='900 54px Overpass,system-ui,sans-serif';g.fillText('VG · OSLO NOIR',58,105);
    g.fillStyle='#fde047';g.font='800 15px Overpass,system-ui,sans-serif';g.textAlign='right';
    g.fillText(en?'NIGHT EXTRA · AKERSGATA 55':'NATTEKSTRA · AKERSGATA 55',662,72);
    g.fillStyle='#fff';g.font='700 13px Overpass,system-ui,sans-serif';
    g.fillText(en?'05:00 · oslonoir.no':'KL. 05:00 · oslonoir.no',662,96);
    g.textAlign='left';
  }else{
    g.fillStyle='#10151e';g.font='900 46px Georgia,serif';g.fillText('AFTENPOSTEN · NOIR',44,90);
    g.fillStyle='#8c1d18';g.fillRect(44,104,632,4);
    g.fillStyle='#1e2633';g.font='800 13.5px Overpass,system-ui,sans-serif';
    g.fillText(en?'MORNING EDITION · AKERSGATA 55 · OSLO':'MORGENUTGAVE · AKERSGATA 55 · OSLO',44,126);
    g.textAlign='right';g.fillText(en?'PRESS DEADLINE 05:00 · oslonoir.no':'TRYKKFRIST 05:00 · oslonoir.no',676,126);g.textAlign='left';
  }

  // Byline strip (Kjetil Østli vs. Aslak Nore)
  const yBy=152;
  g.fillStyle='#18202c';g.fillRect(42,yBy-18,636,28);
  g.fillStyle='#f5b82e';g.font='800 13px Overpass,system-ui,sans-serif';
  g.fillText(en?(isVg?'BY ASLAK NORE · REDERHAUGEN & WEST-SIDE DESK':'BY KJETIL ØSTLI · CRIME & WIRETAP DESK'):(isVg?'AV ASLAK NORE · REDERHAUGEN & VESTKANT-DESKEN':'AV KJETIL ØSTLI · POLITI OG RØVER-REDAKSJONEN'),54,yBy);
  g.fillStyle='#e2e8f0';g.textAlign='right';
  g.fillText('★'.repeat(stars)+'☆'.repeat(5-stars)+' · '+area.toUpperCase(),666,yBy);
  g.textAlign='left';

  // Procedural Midnight-Oslo Noir Photo Plate (skyline, searchlight, rain, strobes & getaway car)
  const px=42,py=174,pw=636,ph=296;
  const sky=g.createLinearGradient(0,py,0,py+ph);
  sky.addColorStop(0,'#060a14');sky.addColorStop(.58,'#101d33');sky.addColorStop(1,'#090d16');
  g.fillStyle=sky;g.fillRect(px,py,pw,ph);

  // Helicopter searchlight cone
  const cone=g.createLinearGradient(px+490,py+10,px+280,py+ph);
  cone.addColorStop(0,'rgba(225,240,255,.42)');cone.addColorStop(1,'rgba(225,240,255,.02)');
  g.fillStyle=cone;g.beginPath();g.moveTo(px+500,py+12);g.lineTo(px+190,py+ph);g.lineTo(px+410,py+ph);g.closePath();g.fill();

  // Red & blue police strobe wash on wet asphalt
  const rg=g.createRadialGradient(px+130,py+235,10,px+130,py+235,180);
  rg.addColorStop(0,'rgba(255,52,42,.42)');rg.addColorStop(1,'rgba(255,52,42,0)');
  g.fillStyle=rg;g.fillRect(px,py,pw,ph);
  const bg=g.createRadialGradient(px+515,py+230,10,px+515,py+230,190);
  bg.addColorStop(0,'rgba(45,140,255,.44)');bg.addColorStop(1,'rgba(45,140,255,0)');
  g.fillStyle=bg;g.fillRect(px,py,pw,ph);

  // Oslo City Hall twin towers + Barcode / MUNCH silhouette
  g.fillStyle='#070b12';
  const blds=[[0,145,52],[56,128,44],[118,86,34],[158,118,28],[190,84,34],[242,150,48],[296,112,38],[338,96,30],[372,122,34],[410,78,42],[456,108,36],[498,132,46],[548,92,52],[604,138,34]];
  for(const[bx,bh,bw]of blds){
    g.fillRect(px+bx,py+218-bh,bw,bh);
    g.fillStyle='rgba(245,184,46,.32)';
    for(let wy=py+226-bh;wy<py+206;wy+=14)for(let wx=px+bx+6;wx<px+bx+bw-8;wx+=11)if((wx*7+wy*3)%5<2)g.fillRect(wx,wy,5,7);
    g.fillStyle='#070b12';
  }
  // Wet asphalt road & getaway coupé silhouette
  g.fillStyle='#05070c';g.fillRect(px,py+218,pw,78);
  g.fillStyle=`rgb(${carRgb.map(v=>Math.round(clamp(+v||0,0,1)*255)).join(',')})`;
  g.beginPath();g.moveTo(px+205,py+246);g.lineTo(px+245,py+222);g.lineTo(px+355,py+220);g.lineTo(px+412,py+242);g.lineTo(px+418,py+262);g.lineTo(px+198,py+262);g.closePath();g.fill();
  g.fillStyle='rgba(210,232,255,.55)';g.beginPath();g.moveTo(px+252,py+225);g.lineTo(px+346,py+224);g.lineTo(px+378,py+240);g.lineTo(px+236,py+241);g.closePath();g.fill();
  for(const wx of[px+238,px+376]){g.fillStyle='#090c12';g.beginPath();g.arc(wx,py+262,15,0,7);g.fill();g.strokeStyle='#94a3b8';g.lineWidth=2;g.stroke()}
  // Headlight beam
  const hb=g.createLinearGradient(px+416,py+248,px+615,py+274);
  hb.addColorStop(0,'rgba(255,244,200,.65)');hb.addColorStop(1,'rgba(255,244,200,0)');
  g.fillStyle=hb;g.beginPath();g.moveTo(px+416,py+244);g.lineTo(px+626,py+228);g.lineTo(px+626,py+288);g.lineTo(px+416,py+256);g.closePath();g.fill();

  // Rain streaks
  g.strokeStyle='rgba(200,222,255,.22)';g.lineWidth=1;g.beginPath();
  for(let i=0;i<95;i++){const rx=px+((i*73)%pw),ry=py+((i*47)%(ph-28));g.moveTo(rx,ry);g.lineTo(rx-9,ry+22)}
  g.stroke();
  g.strokeStyle='#151a22';g.lineWidth=2;g.strokeRect(px,py,pw,ph);

  // Caption under photo
  g.fillStyle='#2a3342';g.font='700 12.5px Overpass,system-ui,sans-serif';
  g.fillText(en?` NIGHT PHOTO FROM ${area.toUpperCase()}: "${alias}" spotted in ${carName} before the police chopper lost contact.`:` NATTFOTO FRA ${area.toUpperCase()}: «${alias}» observert i ${carName} før politihelikopteret mistet kontakten.`,px+2,py+ph+19);

  // Bold Banner Headline
  g.fillStyle='#0f141d';g.font='900 37px Overpass,system-ui,sans-serif';
  const hLines=wrapCanvasText(g,head,42,534,636,41,3);
  const ySub=534+hLines*41+6;
  g.fillStyle='#222b38';g.font='700 17px Georgia,serif';
  const sLines=wrapCanvasText(g,sub,42,ySub,636,23,3);

  // Two-column noir body copy
  const yBody=ySub+sLines*23+18;
  g.fillStyle='#8c1d18';g.fillRect(42,yBody-12,636,2);
  g.fillStyle='#1b222e';g.font='400 13.8px Georgia,serif';
  const col1=en?`OSLO (Akersgata 55): As midnight rain lashed from ${area} to Operatunnelen, tonight’s most talked-about getaway car tore through the cordons with ${kr(pay)} at stake. At Grønland police station, sources close to Kari Spaner confirm Project Cross tracked the radio traffic minute by minute.`:`OSLO (Akersgata 55): Mens regnet pisket fra ${area} til Operatunnelen, rullerte nattens mest omtalte bil gjennom sperringene med ${kr(pay)} i potten. På Grønland politistasjon bekrefter kilder nær Kari Spaner at Prosjekt Kryss fulgte sambandet minutt for minutt.`;
  const pressLine=mem.choices?.press_leak==='nore'&&isVg?(en?' Exclusive VG source confirms internal Fjordvask account numbers at Aker Brygge.':' Eksklusiv VG-kilde bekrefter interne Fjordvask-kontonumre på Aker Brygge.'):mem.choices?.press_leak==='ostli'&&!isVg?(en?' Kjetil Østli cites unfiltered IMSI wiretap logs from the Grønland basement.':' Kjetil Østli siterer ufiltrerte IMSI-logger fra Grønland-kjelleren.'):'';
  const whipLine=mem.choices?.whip_leak==='ronja'?(en?' Encrypted Løvebakken audio leaked from Stortinget T shakes the Standing Committee.':' Krypterte Løvebakken-opptak fra Stortinget T ryster komiteen.'):mem.choices?.whip_leak==='frank'?(en?' On Løvebakken, the party whip dismissed all harbour-clause rumours after two taps of his signet ring.':' På Løvebakken avviste innpiskeren alle rykter om havneklausulen med to dunk av signetringen.'):'';
  const viceLine=mem.choices?.vice_1986==='spaner86'?(en?' Harbour Police link 1986 NMT-450 yacht ledgers at Aker Brygge straight to young Kjell T. Ring.':' Havnepolitiet kobler NMT-450-loggene fra Aker Brygge ’86 rett til unge Kjell T. Ring.'):mem.choices?.vice_1986==='pastell86'||hPre.startsWith('V')?(en?' In pastel linen at Aker Brygge Marina, broker Preben «Pastell» Palme hailed the 1986 credit boom over champagne.':' I pastellrosa linjakke på Aker Brygge feiret megler Preben «Pastell» Palme 1986-jappetiden i champagne.'):'';
  const doorLine=o.mode==='Rx Gold Op-Ed'?(en?' Sources on St. Hanshaugen say Dr. Anders Danielsen Lie paid Sturla Haugsgjerd’s gold pen in addictive prescription sedatives.':' Kilder på St. Hanshaugen hevder fastlege og skuespiller Anders Danielsen Lie betalte Sturlas gullpenn med vanedannende medisiner på resept.'):o.mode==='Gold Screenplay'?(en?' Peder Paragraf failed to seize Kristoffer Borgli’s newly inked Gold Screenplay from Sturla Haugsgjerd before it reached Filmens Hus.':' Peder Paragraf mislyktes i å beslaglegge Kristoffer Borglis nyskrevne gullmanus fra Sturla Haugsgjerd før kureren nådde Filmens hus.'):'';
  const leakLine=doorLine||(hPre.startsWith('V')&&viceLine?viceLine:hPre.startsWith('H')&&whipLine?whipLine:(pressLine||whipLine||viceLine));
  const col2=(en?(isVg?`At Tjuvholmen, star defence lawyer Peder Paragraf denies every tie to Kjell T. Ring and Fjordvask Development. Meanwhile witnesses report KingSkurkOne whistling along Akerselva, while Ari Bajgora and Sturla Haugsgjerd were spotted before closing time in Løkka.`:`“Police Command tried to shelve the case before dawn, but wet asphalt never lies,” says a source familiar with Tveita veterans, Jørgen “Jordal” and the cash fronts along Ring 2. Defence counsel Peder Paragraf promises legal action at 09:00.`):(isVg?`På Tjuvholmen avviser stjerneadvokat Peder Paragraf enhver kobling til Kjell T. Ring og Fjordvask Utvikling AS. Samtidig meldes det om fløyting langs Akerselva fra KingSkurkOne, mens Ari Bajgora og Sturla Haugsgjerd ble observert før stengetid på Løkka.`:`— Politiledelsen ville henlegge saken før daggry, men asfalten lyver aldri, sier en kilde med kjennskap til både Tveita-miljøet, Jørgen «Jordal» og dekkbedriftene rundt Ring 2. Forsvarsadvokat Peder Paragraf varsler rettslige skritt kl. 09:00.`))+leakLine;
  const yBox=836,maxBodyLines=Math.max(3,Math.floor((yBox-18-(yBody+10))/19)+1),sepH=Math.max(44,yBox-10-(yBody-2));
  wrapCanvasText(g,col1,42,yBody+10,304,19,maxBodyLines);
  g.fillStyle='rgba(21,26,34,.22)';g.fillRect(359,yBody-2,1,sepH);
  g.fillStyle='#1b222e';
  wrapCanvasText(g,col2,374,yBody+10,304,19,maxBodyLines);

  // Bottom Dossier Fact Strip
  g.fillStyle='#10151e';g.fillRect(42,yBox,636,64);
  const cells=[
    [tr('CALLSIGN').toUpperCase(),alias],
    [tr('VEHICLE').toUpperCase(),carName],
    [tr('PAYOUT / STASH').toUpperCase(),kr(pay)],
    [tr('DISTRICT').toUpperCase(),area]];
  cells.forEach(([k,v],i)=>{
    const cx0=56+i*158;
    g.fillStyle='#f5b82e';g.font='800 10.5px Overpass,system-ui,sans-serif';g.fillText(k,cx0,yBox+22);
    g.fillStyle='#fff';g.font='900 15px Overpass,system-ui,sans-serif';
    let s=String(v);while(s.length>4&&g.measureText(s).width>146)s=s.slice(0,-2)+'…';
    g.fillText(s,cx0,yBox+46);
  });
  return cv;
}

function openFrontPage(opts,onBack){
  const wasPlaying=st.playing,wasHold=st.hold;
  if(wasPlaying)st.hold=true;
  syncSkravle();
  let curPaper=(opts?.paper||mem.lastStory?.paper||'aften');
  const closePaper=()=>{
    if(onBack){onBack();return}
    card(null);
    st.hold=false;G.hubCd=Math.max(G.hubCd||0,2.5);
    syncSkravle();
  };
  const draw=()=>{
    const t0=performance.now();
    const cv=renderFrontPageCanvas({...(opts||{}),paper:curPaper});
    card(c=>{
      c.classList.remove('boardCard');
      c.append(
        el('p','over','Akersgata 55 · 05:00 Rotary Press'),
        el('h2','',curPaper==='vg'?'VG · Aslak Nore Edition':'Aftenposten · Kjetil Østli Edition'),
        el('p','dim','Generated 100% locally in your browser — nothing is uploaded to any server.'));
      const wrap=el('div','paperWrap');wrap.append(cv);c.append(wrap);
      if(opts?.mode==='Gold Op-Ed'||(mem.persona==='ronja'&&ronjaOpEdPrinted())){
        const cb=buildRonjaCareerBox(draw,true);
        if(cb)c.append(cb);
      }
      if(opts?.mode==='Nattings Op-Ed'||(mem.persona==='yousef'&&((mem.pActs?.yousefVoucher||0)>0||(mem.pActs?.yousefOpEds||0)>0))){
        const yb=buildYousefGigBox(draw,true,closePaper);
        if(yb)c.append(yb);
      }
      const needAh=opts?.mode==='Anne Holt Revolver'||(mem.persona==='ronja'&&mem.pActs?.hannahFame);
      const needVb=opts?.mode==='Bhatti Confession'||mem.persona==='vibeke';
      if(needAh||needVb){
        const pSlot=el('div','');
        const fillP=t=>{
          if(!t||!pSlot.isConnected||pSlot.childElementCount)return;
          if(needAh){const ah=t.buildAnneHoltBox?.(draw);if(ah)pSlot.append(ah)}
          if(needVb){const vb=t.buildVibekeAffairBox?.(draw);if(vb)pSlot.append(vb)}
        };
        if(Talk)fillP(Talk);
        else ensureTalk().then(fillP);
        c.append(pSlot);
      }
      const B=el('div','btns'),dl=el('button','pri','Download PNG'),sw=el('button','sec',curPaper==='vg'?'Switch to Kjetil Østli (Aftenposten)':'Switch to Aslak Nore (VG)'),sh=el('button','sec','Share front-page link'),cl=el('button','sec','Close');
      dl.type='button';sw.type='button';sh.type='button';cl.type='button';
      dl.onclick=()=>{
        const a=document.createElement('a');
        a.download=`oslonoir-${curPaper}-akersgata.png`;
        a.href=cv.toDataURL('image/png');
        a.click();
        say(tr('Front page saved locally as PNG!'),2400);
      };
      sw.onclick=()=>{curPaper=curPaper==='vg'?'aften':'vg';if(typeof Sound!=='undefined')Sound.tap?.();draw()};
      sh.onclick=()=>shareNoirHash('sak='+curPaper+(mem.alias?'.'+encodeURIComponent(mem.alias):''));
      cl.onclick=closePaper;
      B.append(dl,sw,sh,cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closePaper();return true}};
    });
  };
  draw();
  return true;
}
if($('bPaper'))$('bPaper').onclick=e=>{e.currentTarget.blur();openFrontPage()};

// ---------- public transport boarding (metro, tram, bus, ferry — great for incognito escapes!)
const yousefLocked=()=>mem.persona==='yousef'&&S.mode!=='heist'&&S.mode!=='wire'&&S.mode!=='spaner'&&S.mode!=='vig';
const canTransit=()=>{
  if(yousefLocked())return false;
  if(He.on||Fn.on()||G.jump||pl.down||pl.wet)return false;
  if(S.mode==='vig'||S.mode==='spaner'||S.mode==='shift')return false;
  if(S.mode==='heist')return G.heist?.id==='metro';
  if(S.mode==='wire')return Wire?.activeChapter()?.kind==='transit';
  return true;
};
function openStops(){
  if(yousefLocked()){say(tr('Yousef is locked to his short-range VW e-Up!'),2400);return}
  if(He.on||Fn.on()||G.jump)return;if(pl.swim){say('Climb ashore first');return}
  if(pl.ride||pl.busy>0||pl.down||pl.wet)return;
  if(pl.wait){pl.wait=null;panel(null);return}
  if(pan==='dep'){panel(null);return}
  if(!canTransit()){say(tr('Finish or leave the current job before taking transit'),2400);return}
  bus.me=[pl.x,pl.y];near=bus.here(pl.x,pl.y);
  if(!near.length){say('No stop here. Look for the T, train, tram, bus and ferry signs');return}
  if(pl.car){const m=pl.toggle();if(m||pl.car){say(m||'Brake first');return}}
  panel('dep');drawPanel();
}
const badge=(m,r)=>{const b=el('b','ln',r);b.style.background=MODE[m].c;return b};
let deps=[],offs=[],openP=false,wideP=true,press=false;
$('ptp').addEventListener('pointerdown',()=>press=true);
for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>press=false,80));
const unfold=v=>{openP=v;if(!PHONE)wideP=v;drawPanel()};
const bit=(t,c,f,l)=>{const b=el('button','sec '+c,t);b.type='button';if(l)b.setAttribute('aria-label',l);b.onclick=f;return b};
const skipB=()=>{const b=bit('Skip','ff'+(st.ff?' on':''),()=>{st.ff=!st.ff;drawPanel()},st.ff?'Skipping ahead':'Skip ahead');b.setAttribute('aria-pressed',!!st.ff);return b};
const ffB=()=>{const b=el('button','sec ff',st.ff?'Skipping ahead':'Skip ahead');b.onclick=()=>{st.ff=!st.ff;drawPanel()};return b};

function drawPanel(){
  const P=$('ptp'),y=P.scrollTop;P.textContent='';P.classList.toggle('slim',!!(pl.ride&&!openP||pl.wait&&PHONE));
  if(pl.wait&&PHONE){const d=pl.wait,t=el('span','pn');t.append(el('small','','To '+d.l.to),el('b','',d.at>bus.t?'Leaves in '+fmt(d.at-bus.t,0):'Boarding now'));P.append(badge(d.l.m,d.l.r),t,skipB(),bit('Cancel','',()=>{pl.wait=null;panel(null)}));return}
  if(pl.wait){const d=pl.wait,h=el('h3','');h.append(badge(d.l.m,d.l.r),el('span','','To '+d.l.to));P.append(h,el('p','',(d.at>bus.t?'Leaves '+d.l.st[d.i].n+' in '+fmt(d.at-bus.t,0):'Boarding now')));const b=el('button','sec','Cancel');b.onclick=()=>{pl.wait=null;panel(null)};P.append(ffB(),b);return}
  if(pl.ride){const r=pl.ride,l=r.l,n=bus.next(r);const at=i=>fmt(Math.max(1,l.ph+r.k*l.H+l.A[i]+bus.late(l,r.k)-bus.t),0);
    offs=[];for(let i=n;i<=l.end&&offs.length<7;i++)if(l.st[i].n)offs.push(i);
    if(!openP){const i=r.off??n,t=el('span','pn');t.append(el('small','',r.off===null||r.off===undefined?'Next stop':'You get off at'),el('b','',l.st[i].n||l.to),el('em','',at(i)));P.append(badge(l.m,l.r),t,bit('Stops','fold',()=>unfold(true),'Choose where to get off'),skipB());return}
    {const h=el('h3','');h.append(badge(l.m,l.r),el('span','','To '+l.to),bit('Hide','fold',()=>unfold(false)));P.append(h,el('p','dim',PHONE?'Tap the stop where you want to get off':'Pick where to get off, or press E for the next stop.'))}
    offs.forEach((i,q)=>{const b=el('button','dep'+(r.off===i?' on':''));b.append(el('kbd','',q+1),el('span','',l.st[i].n),el('em','',at(i)));b.onclick=()=>{r.off=i;if(PHONE)openP=false;drawPanel()};P.append(b)});P.append(ffB());P.scrollTop=y;return}
  if(pan==='dep'){deps=bus.departures(near,14).slice(0,9);const h=el('h3','');h.append(el('span','',near[0][0].st[near[0][1]].n),bit('Close','fold',()=>panel(null)));P.append(h);deps.forEach((d,q)=>{const b=el('button','dep'),t=el('span','',d.l.to);b.append(el('kbd','',(q+1)%10),badge(d.l.m,d.l.r),t,el('em','',d.at-bus.t<2?'now':fmt(d.at-bus.t,0)));b.onclick=()=>{pl.wait=d;drawPanel()};P.append(b)});P.append(el('p','dim',PHONE?'Tap a departure to board.':'Choose a departure. R closes this.'))}
}
hooks.ride=e=>{
  if(e==='on'){
    G.boardSeen=G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<28&&!!c.tun===!!pl.tun)||(!pl.tun&&((G.heli&&G.smokeT<=0&&hyp(G.heli.sx-pl.x,G.heli.sy-pl.y)<(mem.jammer?38:52))||G.pboats.some(b=>hyp(b.x-pl.x,b.y-pl.y)<72)));
    if(G.stars>0&&!G.boardSeen)say(tr('Slipped onto transit unseen — laying low!'),2600);
    openP=!PHONE&&wideP;panel('ride');drawPanel();
  }else{G.boardSeen=false;st.ff=false;panel(null);say(pl.busy>0?pl.why:'You got off',1800)}
};
hooks.exit=()=>{const g=activeGoals()[0]||S.gps;return g?[g.x,g.y]:null};
$('pR').onclick=openStops;

// ---------- GPS route on map
let gpsArm=false,gpsRt=null,gpsK='',gpsT=0,gpsX=0,gpsY=0;
const gpsMode=()=>pl.car?light(pl.car)?'bike':'car':'foot';
const drawGps=(c,X,Y,w)=>{if(!gpsRt||gpsRt.p.length<2)return;c.save();c.lineCap='round';c.lineJoin='round';for(const[s,lw]of[['rgba(7,10,16,.82)',w+3],['#38b6ff',w]]){c.strokeStyle=s;c.lineWidth=lw;c.beginPath();gpsRt.p.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.stroke()}c.restore()};
hooks.gpsArm=()=>gpsArm;
hooks.gpsPick=(x,y,n,keepMap)=>{S.gps={x:Math.round(x),y:Math.round(y),n:n||''};gpsArm=false;gpsK='';updateGps(9);say((n?n+' · ':'Route · ')+km(gpsRt?gpsRt.L:hyp(x-pl.x,y-pl.y)),2600);if(!keepMap&&!cardKeys)O.act.map(false);return true};
function updateGps(real){
  if(!S.gps){gpsRt=null;return}
  if(hyp(S.gps.x-pl.x,S.gps.y-pl.y)<18){S.gps=gpsRt=null;gpsK='';say('You have arrived',2200);return}
  const k=gpsMode()+':'+S.gps.x+','+S.gps.y;
  if(k!==gpsK||(gpsT-=real)<=0&&hyp(pl.x-gpsX,pl.y-gpsY)>14){gpsK=k;gpsT=.85;gpsX=pl.x;gpsY=pl.y;gpsRt=city.route(pl.x,pl.y,S.gps.x,S.gps.y,gpsMode())}
}
if($('bGps'))$('bGps').onclick=()=>{gpsArm=!gpsArm;$('bGps').setAttribute('aria-pressed',gpsArm);$('bClear').style.display=S.gps?'':'none'};
if($('bClear'))$('bClear').onclick=()=>{S.gps=gpsRt=null;gpsK='';gpsArm=false;$('bGps')?.setAttribute('aria-pressed',false);$('bClear').style.display='none'};

// ---------- active target list for objective HUD, world tags, minimap & city map
function activeGoals(){
  const L=[];
  if(S.mode==='heist'&&G.heist){
    const h=G.heist;
    if(h.id==='munch'&&G.targets[0])L.push({...G.targets[0],col:'#f5b82e',lbl:G.targets[0].n});
    else if(h.id==='repo'){
      const cur=G.targets.find(t=>!t.done&&pl.car?.noirId===t.id);
      if(cur)L.push({x:cur.drop.x,y:cur.drop.y,col:'#f5b82e',lbl:'Sørenga Dock'});
      else for(const t of G.targets)if(!t.done){const ic=findIdleCar(t.id)||t.car;L.push({x:ic.x,y:ic.y,col:'#ff4438',lbl:t.n})}
    }
    else if(h.id==='van'){
      if(G.hStep===0&&G.van){
        if(G.van.stopped){const cv=findIdleCar('cashvan')||G.van;L.push({x:cv.x,y:cv.y,col:'#ff4438',lbl:'Hijack Armoured Van (E)'})}
        else L.push({x:G.van.x,y:G.van.y,col:'#ff4438',lbl:`Ram Van (${Math.ceil(G.van.hp)}%)`});
      }else if(G.hStep===1){
        if(pl.car?.noirId!=='cashvan'){const cv=findIdleCar('cashvan');if(cv)L.push({x:cv.x,y:cv.y,col:'#ff4438',lbl:'Hijack Armoured Van (E)'})}
        else if(G.targets[0])L.push({x:G.targets[0].x,y:G.targets[0].y,col:'#f5b82e',lbl:G.targets[0].n});
      }
    }
    else if(h.id==='fjord'){
      const rem=G.targets.filter(t=>!t.done);
      if(rem.length)for(const t of rem)L.push({x:t.x,y:t.y,col:'#ff4438',lbl:t.n});
      else if(G.fjordDrop)L.push({...G.fjordDrop,col:'#f5b82e',lbl:G.fjordDrop.n});
    }
    else if(h.id==='driver'&&G.targets[G.hStep]){
      const g=G.targets[G.hStep];L.push({x:g.x,y:g.y,col:g.final?'#f5b82e':'#ff4438',lbl:g.n});
    }
    else if(h.id==='yacht'){
      if(G.hStep===1||(G.hStep===2&&pl.car?.noirId!=='yachtcar')){
        const yc=findIdleCar('yachtcar')||G.targets[1];
        if(yc)L.push({x:yc.x,y:yc.y,col:'#ff4438',lbl:G.targets[1].n});
      }else if(G.targets[G.hStep]){
        const g=G.targets[G.hStep];L.push({x:g.x,y:g.y,col:G.hStep===2?'#f5b82e':'#ff4438',lbl:g.n});
      }
    }
    else if(h.id==='metro'){
      if(G.hStep===0){
        const left=G.metroOrigin?Math.max(0,750-hyp(pl.x-G.metroOrigin.x,pl.y-G.metroOrigin.y)):750;
        if(pl.ride&&G.targets[1])L.push({x:G.targets[1].x,y:G.targets[1].y,col:'#ff4438',lbl:`Ride transit (${km(left)})`});
        else if(G.targets[0])L.push({x:G.targets[0].x,y:G.targets[0].y,col:'#ff4438',lbl:G.targets[0].n});
      }else if(G.targets[1])L.push({x:G.targets[1].x,y:G.targets[1].y,col:'#f5b82e',lbl:G.targets[1].n});
    }
    else if(h.id==='gold'){
      if(pl.car?.noirId!=='goldlorry'){const gl=findIdleCar('goldlorry');if(gl)L.push({x:gl.x,y:gl.y,col:'#ff4438',lbl:'Re-enter Gold Lorry (E)'})}
      else if(G.targets[0])L.push({x:G.targets[0].x,y:G.targets[0].y,col:'#f5b82e',lbl:G.targets[0].n});
    }
    else if(h.id==='airlift'&&G.targets[G.hStep]){const g=G.targets[G.hStep];L.push({x:g.x,y:g.y,col:G.hStep===1?'#f5b82e':'#ff4438',lbl:g.n})}
    else if(h.id==='kollen'){
      if(pl.car?.noirId!=='protogt'){const pg=findIdleCar('protogt');if(pg)L.push({x:pg.x,y:pg.y,col:'#ff4438',lbl:'Re-enter Prototype GT (E)'})}
      else if(G.targets[0])L.push({x:G.targets[0].x,y:G.targets[0].y,col:'#f5b82e',lbl:G.targets[0].n});
    }
  }else if(S.mode==='shift'&&G.shift?.job){
    const j=G.shift.job,p=G.shift.phase==='pick'?j.pick:j.drop;
    L.push({x:p.x,y:p.y,col:G.shift.phase==='pick'?'#ff4438':'#f5b82e',lbl:(G.shift.phase==='pick'?'Pick up: ':'Drop off: ')+p.n});
  }else if(S.mode==='spaner'&&G.spaner){
    const sp=G.spaner;
    if(sp.phase==='peil'&&sp.zone)L.push({x:sp.zone.x,y:sp.zone.y,col:'#38b6ff',lbl:`Wiretap Ping: ${tr(sp.zone.n)} (${Math.round(sp.peil)}%)`});
    else if(sp.phase==='tail'&&sp.foe)L.push({x:sp.foe.x,y:sp.foe.y,col:'#38b6ff',lbl:`Stealth Tail · Lights OFF (${Math.round(sp.intel)}%)`});
    else if(sp.phase==='bust'&&sp.foe)L.push({x:sp.foe.x,y:sp.foe.y,col:'#ff4438',lbl:`Probable Cause · PIT Takedown (${Math.max(1,Math.ceil(sp.foe.hp/sp.foe.maxHp*100))}%)`});
  }else if(S.mode==='vig'&&G.vig?.foe){
    const F=G.vig.foe;
    L.push({x:F.x,y:F.y,col:'#ff4438',lbl:`Intercept Suspect (${Math.max(1,Math.ceil(F.hp/F.maxHp*100))}%)`});
  }else if(S.mode==='free'&&G.gull?.drop){
    const gm=G.gull.mode,glbl=gm==='lie'?`05:00 Rx Gold Op-Ed · Akersgata 55 (${fmt(G.gull.t)})`:gm==='borgli'?`Gold Screenplay · Filmens Hus (${fmt(G.gull.t)})`:`05:00 Gold Op-Ed · Akersgata 55 (${fmt(G.gull.t)})`;
    L.push({x:G.gull.drop.x,y:G.gull.drop.y,col:gm==='borgli'?'#fbbf24':gm==='lie'?'#2dd4bf':'#f43f5e',lbl:glbl});
  }else if(S.mode==='free'&&G.raid?.foe){
    const F=G.raid.foe;
    L.push({x:F.x,y:F.y,col:'#ef4444',lbl:`Defend Front: ${tr(G.raid.front.n)} (${Math.max(1,Math.ceil(F.hp/F.maxHp*100))}%)`});
  }else if(S.mode==='free'&&G.omar?.state==='raid'&&G.omar.foe){
    const F=G.omar.foe;
    L.push({x:F.x,y:F.y,col:'#37d67a',lbl:`501 Raid: Kjell T. Ring Courier (${Math.max(1,Math.ceil(F.hp/F.maxHp*100))}%)`});
  }else if(S.mode==='free'&&G.sturla?.state==='raid'&&G.sturla.foe){
    const F=G.sturla.foe;
    L.push({x:F.x,y:F.y,col:'#fb923c',lbl:`Sturla Tip: Fjordvask Cash Car (${Math.max(1,Math.ceil(F.hp/F.maxHp*100))}%)`});
  }else if(S.mode==='free'&&G.ari?.state==='raid'&&G.ari.foe){
    const F=G.ari.foe;
    L.push({x:F.x,y:F.y,col:'#e879f9',lbl:`Løkka Run: Ari’s Master Van (${Math.max(1,Math.ceil(F.hp/F.maxHp*100))}%)`});
  }else if(S.mode==='free'&&G.ostli?.state==='race'&&G.ostli.goal&&G.ostli.rival){
    const g=G.ostli.goal,R=G.ostli.rival;
    L.push({x:g.x,y:g.y,col:'#fde047',lbl:`Scoop Duel: Beat Aslak Nore (${km(hyp(R.x-g.x,R.y-g.y))})`});
    L.push({x:R.x,y:R.y,col:'#a3e635',lbl:'Aslak Nore · Rederhaugen 4x4'});
  }else if(S.mode==='free'&&G.event?.foe){
    const F=G.event.foe;
    L.push({x:F.x,y:F.y,col:'#f5b82e',lbl:G.event.lbl});
  }else if(S.mode==='wire'&&Wire){
    L.push(...Wire.goals());
  }
  return L;
}

// ---------- simulation step
hooks.racing=()=>S.mode==='heist'||S.mode==='shift'||S.mode==='spaner'||S.mode==='vig'||S.mode==='wire';
hooks.flying=()=>He.on;
hooks.air=dt=>He.air(dt);

hooks.tick=(dt,real)=>{
  S.t+=real;if(G.pedCd>0)G.pedCd-=real;if(G.radioT>0)G.radioT-=real;if(G.hubCd>0)G.hubCd-=real;if(G.stuntCd>0)G.stuntCd-=real;
  if(!st.playing||st.hold)return;
  He.tick(real);updateGps(real);stepGpsFollow(real);
  // Keep disabled engine sluggish
  if(pl.car&&!light(pl.car)&&G.body<=0){pl.vx*=.9;pl.vy*=.9}
  stepYousefEup(dt);
  stepHannahMdma(dt);
  if((pl.car&&!light(pl.car)||Fn.on())&&!pl.down&&!pl.wet){
    const sp=hyp(pl.vx,pl.vy);
    if(sp>18)gainSkill('drive',dt*.16);
    if(pl.car?.dark&&sp>8)gainSkill('stealth',dt*.16);
  }

  // Steal a stopped pursuing cop car right off the street!
  stepCops(dt);
  stepPuffs(dt);
  stepWorkshops(dt);
  stepBoatSlips(dt);
  if(S.mode==='heist')stepHeist(dt);
  else if(S.mode==='shift')stepShift(dt);
  else if(S.mode==='spaner')stepSpaner(dt);
  else if(S.mode==='vig')stepVigilante(dt);
  else if(S.mode==='wire'&&Wire)Wire.step(dt);
  if(S.mode==='free'){
    stepFronts(dt);stepGullkronikk(dt);stepNightEvents(dt);stepOmar(dt);stepSturla(dt);stepSturlaDoor(dt);stepAri(dt);stepOstli(dt);
    if(G.stars===0&&!pl.swim&&((G.posT=(G.posT||0)+real)>6)){G.posT=0;mem.lastPos=[Math.round(pl.x),Math.round(pl.y)];keep()}
  }
  stepCollectibles(dt);
  syncSkravle();

  // Player injury / sinking handling
  if(pl.hurt&&pl.down>1.6&&!(pl.wet&&pl.wet.t<3.1)){
    onWrecked(pl.hurt.why);return;
  }
  if(pan||pl.wait||pl.ride){
    if(pl.wait&&pan!=='wait')panel('wait');
    if((panT-=real)<=0){panT=.5;if(pan==='dep'&&!bus.here(pl.x,pl.y).length)panel(null);else if(!press)drawPanel()}
  }
};

// ---------- world tags & 3D rendering hook
const tags=new Map();let tagN=0;
function tag(k,text,x,y,z,cls,col,edge){
  let p=Gfx.project(x,y,z+world.hgt(x,y));const W=innerWidth,H=innerHeight;let off=false;if(!p){if(!edge)return;p=[W/2,0]}
  if(edge){const big=W>900,cx=W/2,cy=H/2,dx=p[0]-cx,dy=p[1]-cy,s=Math.min(1,(cx-(dx<0?(big?320:105):(big?250:145)))/Math.abs(dx||1),(cy-(dy<0?(big?150:90):(big?70:240)))/Math.abs(dy||1));if(s<1){p=[cx+dx*s,cy+dy*s];off=true}}else if(p[0]<-60||p[1]<-30||p[0]>W+60||p[1]>H+30)return;
  let t=tags.get(k);if(!t){t=el('div','tag');t.setAttribute('data-notr','1');$('tags').append(t);tags.set(k,t)}
  if(t._c!==cls){t.className='tag '+cls;t._c=cls}
  const tx=tr(text);if(t._t!==tx){t.textContent=tx;t._t=tx}
  if(t._k!==col){t.style.setProperty('--c',col||'#fff');t._k=col}
  t.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-50%)`;t._n=tagN;t.classList.toggle('off',off);
}

const hexRgb=h=>{const v=parseInt(h.slice(1),16);return[((v>>16)&255)/255,((v>>8)&255)/255,(v&255)/255]};
let signs=[],signT=0;
hooks.frame=({add,who,beams,li,see,cx,cy,dt})=>{
  tagN++;const nt=pl.tun?1:st.L.night;
  Fn.frame(add,see,S.t,who);He.frame(add,li,see,dt);

  // Police beacons helper (red/blue Noir flash + rapid hidden grille strobes on undercover cars)
  const sirenLight=(x,y,a,ph)=>{
    const f=k=>(.5+.5*Math.sin(S.t*11+ph+k))**3*(.45+1.45*nt),c=Math.cos(a),s=Math.sin(a);
    li.push(x-cx-s*1.5,y-cy+c*1.5,16,0,.06*f(0),.38*f(0),1.55*f(0),0,x-cx+s*1.5,y-cy-c*1.5,16,0,1.25*f(3.14),.10*f(3.14),.18*f(3.14),0);
  };
  const grilleLight=(x,y,a,ph)=>{
    const f=k=>(.5+.5*Math.sin(S.t*17+ph+k))**4*(.45+1.45*nt),c=Math.cos(a),s=Math.sin(a),gx=x-cx+c*1.95,gy=y-cy+s*1.95;
    li.push(gx-s*.58,gy+c*.58,12,0,.06*f(0),.42*f(0),1.65*f(0),0,gx+s*.58,gy-c*.58,12,0,1.35*f(3.14),.10*f(3.14),.18*f(3.14),0);
  };
  if(pl.car&&!light(pl.car)&&pl.car.under&&!pl.car.dark&&!pl.tun&&see(pl.x,pl.y))grilleLight(pl.x,pl.y,pl.a,0);

  // Pursuing patrol cars, undercover interceptors & Delta SUVs
  for(const c of G.cops){
    if(!!c.tun!==!!pl.tun||!see(c.x,c.y))continue;
    add(c.mesh,c.x,c.y,c.z,c.a,c.c,c.br,c.roll,c.pitch);
    beams(c.x,c.y,c.a,c.ty,c.br);
    if(c.under){if(c.strobe)grilleLight(c.x,c.y,c.a,c.sirenPh)}
    else sirenLight(c.x,c.y,c.a,c.sirenPh);
  }

  // Roadblocks
  if(!pl.tun)for(const B of G.blocks)for(const c of B.cars)if(see(c.x,c.y)){
    add(48,c.x,c.y,c.z,c.a,c.c,1,0,0);
    sirenLight(c.x,c.y,c.a,c.ph);
  }

  // Harbour police boats
  if(!pl.tun)for(const b of G.pboats)if(see(b.x,b.y)){
    add(27,b.x,b.y,.55,b.a,[.06,.16,.38],0,Math.sin(S.t*3+b.ph)*.05,0,0,0);
    sirenLight(b.x,b.y,b.a,b.ph);
  }

  // 4+ Star Police Helicopter & moving ground searchlight
  if(G.heli&&!pl.tun){
    const H=G.heli,zg=H.z-world.hg(H.x,H.y);
    if(see(H.x,H.y)){
      add(19,H.x,H.y,zg,H.a,[.05,.11,.24],0,0,-.06,0,1.5);
      add(21,H.x,H.y,zg,H.a,[.05,.11,.24],0,0,-.06,2.15,1.5);
      sirenLight(H.x,H.y,H.a,0);
    }
    if(see(H.sx,H.sy)){
      li.push(H.sx-cx,H.sy-cy,28,0,2.15,2.25,2.6,0);
    }
  }

  // Heist 3 moving Armoured Cash Van
  if(G.van&&!G.van.stopped&&!!G.van.tun===!!pl.tun&&see(G.van.x,G.van.y)){
    add(2,G.van.x,G.van.y,G.van.z,G.van.a,G.van.c,0,0,0);
    beams(G.van.x,G.van.y,G.van.a,2,0);
    li.push(G.van.x-cx,G.van.y-cy,12,0,.9*nt,.65*nt,.12*nt,0);
  }
  if(S.mode==='wire'&&Wire)Wire.frame({add,who,beams,li,see,cx,cy,nt,tag});

  // Living Midnight Oslo: 3D club crowds & neon marquees outside Blå, Parkteatret, Sentrum Scene, Dattera til Hagen, Revolver & Tjuvholmen
  if(NIGHTLIFE&&!pl.tun&&who){
    for(const nl of NIGHTLIFE){
      if(!see(nl.x,nl.y))continue;
      const ca=Math.cos(nl.a),sa=Math.sin(nl.a);
      who(0,nl.x-ca*1.2,nl.y-sa*1.2,0,nl.a+.8,[.14,.16,.24],Math.sin(S.t*2.1+nl.id)*.16,null,0,0);
      who(0,nl.x+ca*1.2,nl.y+sa*1.2,0,nl.a+2.3,[.28,.14,.26],Math.sin(S.t*2.5+nl.id+1.4)*.18,null,0,0);
      li.push(nl.x-cx,nl.y-cy,15,0,nl.col[0]*nt,nl.col[1]*nt,nl.col[2]*nt,0);
    }
  }

  // Physical Oslo Location Hubs in Free Night (contacts, heists, unowned fronts, Grønland HQ, Akersgata 55, Tinghuset & Oslo S Night Shift)
  if(S.mode==='free'&&!pl.tun){
    for(const h of getWorldHubs()){
      if(h.kind==='shop'||(h.kind==='front'&&h.own))continue;
      const d=hyp(h.x-pl.x,h.y-pl.y);
      if(see(h.x,h.y)){
        const rgb=hexRgb(h.col);
        if(h.npc&&who){
          who(0,h.x,h.y,0,Math.atan2(pl.y-h.y,pl.x-h.x),h.npc,Math.sin(S.t*2+h.x)*.14,null,0,0);
        }
        add(12,h.x,h.y,.28+Math.sin(S.t*2.5+h.y)*.08,S.t*1.4,rgb,0,0,0,0,0);
        li.push(h.x-cx,h.y-cy,14,0,rgb[0]*1.15*nt,rgb[1]*1.15*nt,rgb[2]*1.15*nt,0);
      }
      if(d<145&&G.stars===0)tag('hb_'+h.id,h.title,h.x,h.y,3.5,'loc',h.col);
    }
  }

  // Owned Oslo Fronts (golden neon doorway & passive dividend tag)
  if(st.playing&&!pl.tun&&FRONTS){
    for(const f of FRONTS){
      if(!hasFront(f.id))continue;
      const d=hyp(f.x-pl.x,f.y-pl.y);
      if(see(f.x,f.y)){
        add(12,f.x,f.y,.35+Math.sin(S.t*2.6)*.1,S.t*1.3,[.95,.72,.14],0,0,0,0,0);
        li.push(f.x-cx,f.y-cy,14,0,1.15*nt,.82*nt,.18*nt,0);
      }
      if(d<150){
        const effInc=frontIncOf(f);
        tag('fr_'+f.id,f.n+' · +'+kr(effInc)+'/min'+(isHotDistrict(f.dist)?' ('+tr('Hot Zone')+')':''),f.x,f.y,3.6,'fin','#e8b23a');
      }
    }
  }

  // KingSkurkOne walking & whistling + Sturla Haugsgjerd holding court + Ari Bajgora + Kjetil Østli in Free Night
  if(S.mode==='free'&&G.omar&&G.omar.state==='walk'&&!pl.tun){
    const om=G.omar;
    if(see(om.x,om.y)){
      who(0,om.x,om.y,0,om.a,[.07,.14,.11],om.ph,null,0,0);
      li.push(om.x-cx,om.y-cy,12,0,.20*nt,1.15*nt,.62*nt,0);
    }
    if(hyp(om.x-pl.x,om.y-pl.y)<180)tag('omar_fn','KingSkurkOne · '+kr(om.pay),om.x,om.y,2.6,'fin','#37d67a');
  }
  if(S.mode==='free'&&G.sturla&&G.sturla.state==='talk'&&!pl.tun){
    const st0=G.sturla;
    if(see(st0.x,st0.y)){
      who(0,st0.x,st0.y,0,Math.atan2(pl.y-st0.y,pl.x-st0.x),[.52,.30,.12],Math.sin(st0.ph)*.18,null,0,0);
      li.push(st0.x-cx,st0.y-cy,12,0,1.15*nt,.62*nt,.18*nt,0);
    }
    if(hyp(st0.x-pl.x,st0.y-pl.y)<180)tag('sturla_fn','Sturla Haugsgjerd · 70/30',st0.x,st0.y,2.6,'fin','#fb923c');
  }
  if(S.mode==='free'&&G.sturlaDoor&&!pl.tun){
    const sd=G.sturlaDoor,isLie=sd.who==='lie';
    if(see(sd.x,sd.y)){
      who(0,sd.x,sd.y,0,Math.atan2(pl.y-sd.y,pl.x-sd.x),isLie?[.12,.26,.28]:[.36,.14,.22],Math.sin(sd.ph)*.16,null,0,0);
      li.push(sd.x-cx,sd.y-cy,12,0,(isLie?.24:1.18)*nt,(isLie?1.08:.82)*nt,(isLie?.95:.24)*nt,0);
    }
    if(hyp(sd.x-pl.x,sd.y-pl.y)<175)tag('sturla_door_fn',isLie?'Anders Danielsen Lie · Rx & Gold Op-Ed':'Kristoffer Borgli · Gold Screenplay',sd.x,sd.y,2.7,'fin',isLie?'#2dd4bf':'#fbbf24');
  }
  if(S.mode==='free'&&G.ari&&G.ari.state==='wait'&&!pl.tun){
    const ar=G.ari;
    if(see(ar.x,ar.y)){
      who(0,ar.x,ar.y,0,Math.atan2(pl.y-ar.y,pl.x-ar.x),[.34,.12,.48],Math.sin(ar.ph)*.22,null,0,0);
      li.push(ar.x-cx,ar.y-cy,12,0,1.05*nt,.36*nt,1.18*nt,0);
    }
    if(hyp(ar.x-pl.x,ar.y-pl.y)<180)tag('ari_fn','Ari Bajgora · '+kr(ar.pay),ar.x,ar.y,2.6,'fin','#e879f9');
  }
  if(S.mode==='free'&&G.ostli&&G.ostli.state==='wait'&&!pl.tun){
    const os=G.ostli;
    if(see(os.x,os.y)){
      who(0,os.x,os.y,0,Math.atan2(pl.y-os.y,pl.x-os.x),[.20,.24,.30],Math.sin(os.ph)*.16,null,0,0);
      li.push(os.x-cx,os.y-cy,12,0,1.18*nt,1.02*nt,.24*nt,0);
    }
    if(hyp(os.x-pl.x,os.y-pl.y)<180)tag('ostli_fn','Kjetil Østli · '+kr(os.pay),os.x,os.y,2.6,'fin','#fde047');
  }

  // Vigilante / Project Cross suspect vehicle, Free Night dynamic event / extortion raid vehicle, KingSkurkOne, Sturla, Ari & Aslak Nore rival vehicles
  for(const[on,F,cr,cg,cb]of[[S.mode==='vig',G.vig?.foe,1.25,.18,.14],[S.mode==='spaner',G.spaner?.foe,G.spaner?.phase==='bust'?1.28:.24,G.spaner?.phase==='bust'?.20:.76,G.spaner?.phase==='bust'?.14:1.30],[S.mode==='free',G.raid?.foe,1.32,.16,.14],[S.mode==='free',G.event?.foe,1.15,.78,.14],[S.mode==='free',G.omar?.foe,G.omar?.state==='vendetta'?1.35:.22,G.omar?.state==='vendetta'?.14:1.15,.14],[S.mode==='free',G.sturla?.foe,1.18,.62,.14],[S.mode==='free',G.ari?.foe,1.08,.36,1.18],[S.mode==='free',G.ostli?.rival,.72,1.15,.26]]){
    if(on&&F&&!!F.tun===!!pl.tun&&see(F.x,F.y)){
      add(F.ty,F.x,F.y,F.z,F.a,F.c,F.br,F.roll,F.pitch);
      beams(F.x,F.y,F.a,F.ty,F.br);
      li.push(F.x-cx,F.y-cy,14,0,cr*nt,cg*nt,cb*nt,0);
    }
  }

  // 25 Hidden Noir Briefcases & 12 Stunt Ramps (Free Night & Vigilante)
  if((S.mode==='free'||S.mode==='vig')&&!pl.tun){
    if(CASES)for(const cs of CASES){
      if(mem.cases.includes(cs.id))continue;
      snapCaseTile(cs);
      const d=hyp(cs.x-pl.x,cs.y-pl.y);
      if(see(cs.x,cs.y)){
        const z0=cs.roof?Math.max(0,world.top(cs.x,cs.y)-world.hgt(cs.x,cs.y)):0;
        add(12,cs.x,cs.y,z0+.55+Math.sin(S.t*3.2+cs.id)*.14,S.t*1.8,[.22,.86,.52],0,0,0,0,0);
        li.push(cs.x-cx,cs.y-cy,11,0,.22*nt,1.05*nt,.58*nt,0);
      }
      if(d<75)tag('cs_'+cs.id,'Noir Briefcase',cs.x,cs.y,cs.roof?16:3.2,'fin','#37d67a');
    }
    if(RAMPS)for(const r of RAMPS)if(see(r.x,r.y)){
      const done=mem.jumps.includes(r.id),col=done?[.22,.82,.48]:[.98,.52,.12],c=Math.cos(r.a),s=Math.sin(r.a);
      for(const[d,z]of[[-1.6,.12],[0,.38],[1.6,.68]])add(12,r.x+c*d,r.y+s*d,z,r.a,col,0,0,-.22,0,0);
      li.push(r.x-cx,r.y-cy,12,0,(done?.25:1.15)*nt,(done?.95:.52)*nt,.14*nt,0);
    }
  }

  // Heist 6 anchored Syndicate Yacht off Aker Brygge
  if(G.yacht&&!pl.tun&&see(G.yacht.x,G.yacht.y)){
    add(27,G.yacht.x,G.yacht.y,.7,G.yacht.a,[.95,.96,.98],0,Math.sin(S.t*1.8)*.03,0,0,0);
    li.push(G.yacht.x-cx,G.yacht.y-cy,22,0,1.4,.95,.28,0);
  }

  // Fjord Smuggler floating flare crates
  if(S.mode==='heist'&&G.heist?.id==='fjord'&&!pl.tun){
    for(const t of G.targets)if(!t.done&&see(t.x,t.y)){
      add(12,t.x,t.y,.75+Math.sin(S.t*3)*.14,S.t,[.98,.25,.12],0,0,0,0,0);
      li.push(t.x-cx,t.y-cy,18,0,1.6,.35,.12,0);
    }
  }

  // Deployed spike strips across the asphalt
  for(const sp of G.spikes)if(!!sp.tun===!!pl.tun&&see(sp.x,sp.y)){
    const nx=-Math.sin(sp.a),ny=Math.cos(sp.a);
    for(const o of[-1.25,0,1.25])add(12,sp.x+nx*o,sp.y+ny*o,sp.z+.08,sp.a+1.57,[.95,.22,.16],0,0,0,0,0);
    li.push(sp.x-cx,sp.y-cy,8,0,1.1*nt,.18*nt,.12*nt,0);
  }

  // Smoke & fire puffs on damaged car / smoke screen
  for(const p of G.puffs)if(see(p.x,p.y)){
    add(p.fire?25:26,p.x,p.y,p.z,S.t*2,p.fire?[.98,.42,.08]:[.22,.24,.28],0,0,0,0,0);
  }

  // Workshops (blue neon ring & tag when nearby)
  if(st.playing&&!pl.tun&&SHOPS)for(const w of SHOPS){
    const d=hyp(w.x-pl.x,w.y-pl.y);
    if(see(w.x,w.y)){
      add(12,w.x,w.y,.25+Math.sin(S.t*2.4)*.1,S.t,[.16,.58,.98],0,0,0,0,0);
      li.push(w.x-cx,w.y-cy,14,0,.18*nt,.55*nt,1.2*nt,0);
    }
    if(d<165)tag('sh_'+w.id,w.n+' · '+(shopFreeByFront(w.id)?tr('Free via Front'):kr(G.stars>0?w.cost:2500)),w.x,w.y,4,'shop','');
  }

  // 1986 Oslo Vice waterfront neon reflections on Oslofjorden & Fjord Boat Slips (Lindøya & Gressholmen)
  if(self.OSLO_VICE&&!pl.tun){
    for(const[nx,ny,r0,g0,b0]of VICE_NEON)if(see(nx,ny))li.push(nx-cx,ny-cy,34,0,r0*nt,g0*nt,b0*nt,0);
  }
  if(st.playing&&!pl.tun&&(Fn.on()||self.OSLO_VICE)){
    const freeSlip=mem.choices?.vice_1986==='spaner86'||hasFront('seafood')||mem.persona==='preben'||mem.persona==='astrid'||mem.persona==='baby';
    for(const s of SLIPS){
      const d=hyp(s.x-pl.x,s.y-pl.y);
      if(see(s.x,s.y)){
        add(12,s.x,s.y,.68+Math.sin(S.t*2.8)*.12,S.t*1.6,[.05,.94,1],0,0,0,0,0);
        li.push(s.x-cx,s.y-cy,20,0,.12*nt,1.45*nt,1.75*nt,0);
      }
      if(d<220)tag('sl_'+s.id,s.n+' · '+(freeSlip||G.stars===0?tr('Free Slip'):kr(s.cost)),s.x,s.y,3.5,'shop','#00f0ff');
    }
  }

  // Active heist / Night Shift / Project Cross / Vigilante / Night Event objective markers
  const goals=activeGoals();
  goals.forEach((g,i)=>{
    if(!pl.tun&&see(g.x,g.y)){
      const gold=g.col==='#f5b82e'||g.col==='#e8b23a'||g.col==='#fde047',blue=g.col==='#38b6ff';
      add(10,g.x,g.y,0,S.t*(gold?1.2:2),gold?[.95,.72,.12]:blue?[.22,.72,.98]:[.98,.22,.18],0);
      li.push(g.x-cx,g.y-cy,20,0,gold?1.1:blue?.25:.95,gold?.8:blue?.75:.2,blue?1.25:.15,0);
    }
    tag('gl_'+i,tr(g.lbl)+' · '+km(hyp(g.x-pl.x,g.y-pl.y)),g.x,g.y,5,g.col==='#f5b82e'||g.col==='#e8b23a'||g.col==='#fde047'?'fin':g.col==='#38b6ff'?'way':'hot',g.col==='#38b6ff'?'#38b6ff':'',true);
  });

  // GPS marker
  if(S.gps){
    if(see(S.gps.x,S.gps.y))add(12,S.gps.x,S.gps.y,Math.sin(S.t*3)*.15,S.t,[.10,.55,.98],0,0,0,0,0);
    tag('gps',(S.gps.n||'Route')+' · '+km(gpsRt?gpsRt.L:hyp(S.gps.x-pl.x,S.gps.y-pl.y)),S.gps.x,S.gps.y,5,'way','#38b6ff',true);
  }

  // Transit stop signs when on foot / low camera
  if(st.playing&&cam.h<400&&!He.on&&!pl.sub){
    for(const c of city.svc){const m=c.mods[0];if(!m.tun)tag('v'+c.l.i+':'+c.k,c.l.r,m.x,m.y,4,'veh',c.l.M.c)}
    if((signT-=.016)<0){signT=.6;signs=bus.signs(cam.x,cam.y,Math.min(cam.r+20,250)).slice(0,12)}
    signs.forEach(s=>{const nr=hyp(s.x-pl.x,s.y-pl.y)<45;tag('s'+s.m+s.n+Math.round(s.x),(s.m==='T'?'T':s.m==='r'?'Train':[...s.r].join(' '))+(nr||UNDER(s.m)?'  '+s.n:''),s.x,s.y,3,'stop'+(UNDER(s.m)?' met':''),MODE[s.m].c)});
  }

  for(const[k,t]of tags)if(t._n!==tagN){t.remove();tags.delete(k)};
};

// ---------- vehicle detection, interaction hints & HUD
function nearStoppedCop(){
  if(pl.car||pl.swim)return null;
  return G.cops.find(c=>!!c.tun===!!pl.tun&&c.v<4.5&&hyp(c.x-pl.x,c.y-pl.y)<4.3)||null;
}

function vehicleHint(){
  if(yousefLocked()){
    let b=4.5,n='';
    for(const c of city.idle){if(c.locked||!isEupCar(c))continue;const d=hyp(c.x-pl.x,c.y-pl.y)-1;if(d<b){b=d;n='Enter VW e-Up!'}}
    return[b,n];
  }
  const sc=nearStoppedCop();
  if(sc)return[1,sc.under?'Hijack undercover car':'Hijack police car'];
  let b=4.3,n='';
  for(const c of city.idle){if(c.locked)continue;const d=hyp(c.x-pl.x,c.y-pl.y)-(c.ty<8?1:0);if(d<b){b=d;n=c.noirId==='cashvan'||c.wireId==='wirevan'?'Hijack armoured van':c.ty===8?'Take a bike':c.ty===9?'Take the e-scooter':'Steal '+(c.gName||c.label||'car')}}
  for(const c of city.traffic){if(c.v>=12||!!c.tun!==!!pl.tun)continue;const d=hyp(c.x-pl.x,c.y-pl.y)-1;if(d<b){b=d;n='Carjack '+CAR[c.ty].n.toLowerCase()}}
  if(!pl.tun)world.parked(pl.x,pl.y,5,(t,i,c)=>{const d=hyp(c.x-pl.x,c.y-pl.y)-1;if(d<b){b=d;n='Steal parked car'}});
  return[b,n];
}

const astray=()=>!!st.free&&st.playing&&!st.hold&&!st.map&&hyp(st.free.x-pl.x,st.free.y-pl.y)>Math.max(20,cam.hx*.6);
const backMe=()=>{st.free=null;pl.jump=true;say('You are here',1500)};
$('bHeli').onclick=()=>{if(yousefLocked()){say(tr('Yousef is locked to his short-range VW e-Up!'),2400);return}He.fly()};$('bBackMe').onclick=backMe;
if($('bMapBoard'))$('bMapBoard').onclick=e=>{e.currentTarget.blur();const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok)w.openBoard()})};
hooks.tap=(x,y)=>He.tap(x,y);
hooks.mapTap=(x,y,s)=>{
  if(He.mapTap(x,y,s))return true;
  if(S.mode==='free'||!st.playing){
    let best=null,bd=17/Math.max(s,.05);
    for(const h of getWorldHubs()){
      const d=hyp(h.x-x,h.y-y);
      if(d<bd){bd=d;best=h}
    }
    if(best){openMapPinCard(best);return true}
  }
  const[X0,Y0,NX,NY,T]=O.meta.grid;
  if(x>=X0&&y>=Y0&&x<=X0+NX*T&&y<=Y0+NY*T)hooks.gpsPick(x,y,streetNear(x,y));
  return true;
};

hooks.use=()=>{
  if(cardKeys)return true;
  if(He.pick){if(yousefLocked()){say(tr('Yousef is locked to his short-range VW e-Up!'),2400);return true}return He.fly()}
  if(!He.on&&astray()){backMe();return true}
  if(He.on){He.use();return true}
  if(!yousefLocked()&&Fn.use())return true;
  const hub=nearWorldHub()||nearSturlaDoor();
  if(hub&&hyp(pl.vx,pl.vy)<9&&!pl.ride&&!pl.wait){hub.open();return true}
  if(yousefLocked()){
    if(Fn.on()){Fn.use();return true}
    if(pl.ride){pl.ride.off=bus.next(pl.ride);drawPanel();return true}
    if(pl.wait||pl.busy>0||st.hold||pl.down||pl.swim||pl.car)return!!(pl.wait||pl.busy>0||st.hold||pl.down);
    const eup=city.idle.find(c=>!c.locked&&isEupCar(c)&&!!c.tun===!!pl.tun&&hyp(c.x-pl.x,c.y-pl.y)<5.2);
    if(eup){
      city.idle.splice(city.idle.indexOf(eup),1);
      pl.car=spawnYousefEup(true);
      pl.car.c=(eup.c||pl.car.c).slice();
      if(Number.isFinite(eup.eupBat)){G.eupBat=clamp(eup.eupBat,0,100);pl.car.eupBat=G.eupBat}
      if(Number.isFinite(eup.noirBody)){G.body=eup.noirBody;pl.car.noirBody=G.body}
      pl.x=eup.x;pl.y=eup.y;pl.z=eup.z||0;pl.a=eup.a;pl.vx=pl.vy=pl.om=pl.steer=pl.roll=0;
      onCarJack(pl.car,false);
      return true;
    }
    const anyNearEup=city.idle.some(c=>isEupCar(c)&&hyp(c.x-pl.x,c.y-pl.y)<55);
    if(!anyNearEup){
      const q=snapRoad(pl.x,pl.y,80),nc=spawnYousefEup(true);
      city.idle.push({...nc,x:q.x,y:q.y,z:0,a:q.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:!!pl.tun,roll:0,pitch:0});
      say(tr('Yousef only drives his short-range VW e-Up! — parked curb-side!'),2600);
    }else say(tr('Yousef is locked to his short-range VW e-Up! — no stealing other cars!'),2400);
    return true;
  }
  if(!pl.car&&!pl.swim&&He.near()&&(S.heistHeli||vehicleHint()[0]>1.6)&&He.board())return true;
  const cop=nearStoppedCop();
  if(cop){
    G.cops.splice(G.cops.indexOf(cop),1);
    pl.car={ty:cop.ty,c:cop.c.slice(),br:0,police:!cop.delta,...(cop.under&&{under:true}),q:cop.delta?DELTA_Q:cop.under?UNDER_Q:undefined,label:cop.delta?'Delta SUV':cop.under?'undercover sedan':'police car',noirBody:100};
    pl.x=cop.x;pl.y=cop.y;pl.z=cop.z||0;pl.a=cop.a;pl.vx=pl.vy=pl.om=pl.steer=pl.roll=0;
    onCarJack(pl.car,true);
    return true;
  }
  if(pl.ride){pl.ride.off=bus.next(pl.ride);drawPanel();return true}
  return!!(pl.wait||pl.busy>0||st.hold||pl.down);
};

hooks.key=e=>{
  const k=e.code;if(st.map){if(cardKeys){if((k==='Enter'||k==='Space')&&document.activeElement?.tagName==='BUTTON'&&document.activeElement.closest('#card')&&(!document.activeElement.classList.contains('pri')||!cardKeys(k)))return false;return cardKeys(k)||true}return false}
  if(cardKeys){if((k==='Enter'||k==='Space')&&document.activeElement?.tagName==='BUTTON'&&document.activeElement.closest('#card')&&(!document.activeElement.classList.contains('pri')||!cardKeys(k)))return false;return cardKeys(k)||!st.playing||!/^Key[TNCVY]$/.test(k)}
  if(!st.playing){if(k==='KeyY'){toggleViceMode();return true}return true}
  if(k==='KeyY'){toggleViceMode();return true}
  if(k==='KeyR'){openStops();return true}
  if(k==='KeyB')return toggleFm();
  if(k==='KeyP'&&(mem.fm|0)>=4&&(mem.fm|0)<=6)return nextSkravle(e.shiftKey);
  if(k==='KeyH'&&callLawyer())return true;
  if(k==='KeyG'&&(toggleVigilante()||triggerPersonaAction()))return true;
  if(k==='KeyL'&&toggleLights())return true;
  if(k==='KeyQ'&&deploySpike())return true;
  if(k==='KeyX'&&deploySmoke())return true;
  const m=/^(Digit|Numpad)([0-9])$/.exec(k);
  if(m&&pan){const q=(+m[2]+9)%10;if(pl.ride){if(offs[q]!==undefined){pl.ride.off=offs[q];drawPanel()}}else if(!pl.wait&&deps[q]){pl.wait=deps[q];drawPanel()}return true}
  if(k==='Escape'&&pan&&!pl.ride){pl.wait=null;panel(null);return true}
  return false;
};

hooks.hud=()=>{
  He.hud();
  document.body.classList.toggle('ride',st.playing&&!!(pl.ride||pl.wait));
  document.body.classList.toggle('hotchase',st.playing&&!st.hold&&G.stars>=4&&G.los);

  // Noir HUD: stars, cash, Night FM, vehicle condition, cooldown, arrest bar & radio
  const stEl=$('nStars');
  if(stEl){
    for(let i=0;i<5;i++)stEl.children[i].classList.toggle('on',i<G.stars);
    stEl.classList.toggle('hot',G.stars>0&&G.los);
    stEl.classList.toggle('cool',G.stars>0&&!G.los);
  }
  if($('nCash'))$('nCash').textContent=kr(S.mode==='shift'&&G.shift?G.shift.pay:S.mode==='spaner'&&G.spaner?G.spaner.pay:mem.cash||0);
  updateFmUi();

  const hasCar=!!(pl.car&&!light(pl.car)),onBoat=Fn.on(),inEup=hasCar&&isEupCar(pl.car);
  const bb=$('nBodyBar'),cb=$('nCoolBar'),ab=$('nBustBar'),bars=$('nBars'),gear=$('noirGear');
  if(bb){
    bb.style.display=hasCar?'':'none';
    if(hasCar){
      bb.firstChild.style.width=Math.round(G.body)+'%';
      bb.firstChild.style.background=G.body>50?'#37d67a':G.body>22?'#e8b23a':'#ef4444';
    }
  }
  if(bars){
    let eb=$('nBatBar'),et=$('nBatTxt');
    if(!eb&&inEup){
      eb=el('div','nbar');eb.id='nBatBar';eb.title=tr('VW e-Up! short-range battery');eb.append(el('i',''));
      et=el('span','');et.id='nBatTxt';et.style.cssText='font-size:10px;line-height:6px;font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums';
      bars.append(eb,et);
    }
    if(eb&&et){
      eb.style.display=inEup?'':'none';et.style.display=inEup?'':'none';
      if(inEup){
        const bat=Math.round(clamp(G.eupBat??100,0,100)),col=bat>45?'#38bdf8':bat>20?'#f59e0b':'#ef4444';
        eb.firstChild.style.width=bat+'%';eb.firstChild.style.background=col;
        et.style.color=col;et.textContent=(bat>0?'⚡':'🐢')+bat+'%';
      }
    }
  }
  if(cb){
    const showC=G.stars>0&&!G.los;
    cb.style.display=showC?'':'none';
    if(showC)cb.firstChild.style.width=Math.min(100,Math.round(G.cool/coolNeed()*100))+'%';
  }
  if(ab){
    ab.style.display=G.bust>.02?'':'none';
    if(G.bust>.02)ab.firstChild.style.width=Math.min(100,Math.round(G.bust*100))+'%';
  }
  if(gear){
    const inPol=isPoliceRide(pl.car),pPow=S.mode==='free'&&!inPol&&hasPersonaPower(),showL=(mem.lawyer||0)>0&&G.stars>0;
    const showG=st.playing&&!st.hold&&!He.on&&!pl.ride&&!pl.down&&!pl.wet&&(hasCar||onBoat||pPow||showL);
    gear.classList.toggle('on',showG);
    if(showG){
      if($('nSpikeN'))$('nSpikeN').textContent='×'+(mem.spikes||0);
      if($('nSmokeN'))$('nSmokeN').textContent='×'+(mem.smoke||0);
      if($('bSpike')){$('bSpike').style.display=hasCar||onBoat?'':'none';$('bSpike').disabled=!hasCar||(mem.spikes||0)<=0}
      if($('bSmoke')){$('bSmoke').style.display=hasCar||onBoat?'':'none';$('bSmoke').disabled=(mem.smoke||0)<=0}
      if($('bLite')){
        $('bLite').style.display=hasCar?'':'none';
        $('bLite').classList.toggle('off',!!(hasCar&&pl.car.dark));
        if($('nLiteN'))$('nLiteN').textContent=tr(hasCar&&pl.car.dark?'Stealth':'Lights');
      }
      if($('bTurbo')){
        const hasTb=!!(hasCar&&pl.car.turbo&&!inEup);
        $('bTurbo').style.display=hasTb?'':'none';
        $('bTurbo').disabled=!hasTb||pl.puff<=.05;
        $('bTurbo').classList.toggle('act',!!(hasTb&&pl.boost>0));
      }
      if($('bVig')){
        const showV=((S.mode==='free'||S.mode==='vig')&&inPol)||pPow;
        $('bVig').style.display=showV?'':'none';
        $('bVig').classList.toggle('act',S.mode==='vig');
        if($('nVigN'))$('nVigN').textContent=tr(S.mode==='vig'?'End Vig.':inPol?'Dispatch':personaPowerLabel());
      }
      if($('bLaw')){
        $('bLaw').style.display=showL?'':'none';
        if($('nLawN'))$('nLawN').textContent='×'+(mem.lawyer||0);
      }
    }
  }

  // Objective line & clock box
  const obj=$('nObj'),goals=activeGoals();
  if(obj){
    if(goals.length){
      obj.style.display='block';
      obj.textContent=tr(goals[0].lbl)+(goals[0].noDist?'':' ('+km(hyp(goals[0].x-pl.x,goals[0].y-pl.y))+')');
    }else obj.style.display='none';
  }
  const nr=$('nRadio');
  if(nr){
    if(G.radioRaw)nr.setAttribute('data-notr','1');else nr.removeAttribute('data-notr');
    const rTxt=G.radioRaw?G.radio:tr(G.radio);
    if(nr.textContent!==rTxt)nr.textContent=rTxt;
  }

  if(!He.on||S.mode==='heist'||S.mode==='wire'){
    const showClock=S.mode==='heist'||S.mode==='shift'||S.mode==='spaner'||S.mode==='vig'||S.mode==='wire';
    $('rh').style.display=showClock?'':'none';
    if(S.mode==='heist'&&G.heist){
      $('rhLeg').textContent=tr(G.heist.n);
      $('rhT').textContent=fmt(G.hLim>0?Math.max(0,G.hLim-G.hT):G.hT);
      $('rhS').textContent=tr('Cut')+': '+kr(G.hPay);
    }else if(S.mode==='shift'&&G.shift){
      $('rhLeg').textContent=tr('Night Shift');
      $('rhT').textContent=fmt(G.shift.t);
      $('rhS').textContent=G.shift.done+' '+tr('delivered')+' · ×'+((1+G.stars*.35)*(mem.choices?.street_code==='ring'?1.15:1)*(mem.persona==='ari'||mem.persona==='baby'?1.2:1)).toFixed(2);
    }else if(S.mode==='spaner'&&G.spaner){
      const sp=G.spaner;
      $('rhLeg').textContent=tr('Project Cross')+' #'+sp.caseN;
      $('rhT').textContent=fmt(sp.t);
      $('rhS').textContent=sp.phase==='peil'?tr('IMSI lock')+': '+Math.round(sp.peil)+'%':sp.phase==='tail'?(pl.car?.dark?tr('Evidence'):tr('LIGHTS ON (L)!'))+' '+Math.round(sp.intel)+'%':sp.done+' '+tr('arrested')+' · '+kr(75000+sp.streak*15000);
    }else if(S.mode==='vig'&&G.vig){
      $('rhLeg').textContent=tr('Vigilante Wave')+' '+G.vig.lvl;
      $('rhT').textContent=fmt(G.vig.t);
      $('rhS').textContent=G.vig.done+' '+tr('stopped')+' · +'+kr(G.vig.pay)+(G.vig.earned?' ('+kr(G.vig.earned)+')':'');
    }else if(S.mode==='wire'&&Wire){
      Wire.hud();
    }
  }

  // Touch E / R buttons & bottom action hint
  const isYousefLock=yousefLocked(),fw=isYousefLock?'':Fn.word(),[vb,vn]=vehicleHint(),nearHub=nearWorldHub()||nearSturlaDoor(),slow=hyp(pl.vx,pl.vy)<9;
  const w=He.on?(He.G.down?'Get out':''):He.pick&&!isYousefLock?'Fly':astray()?'':pl.ride?'Get off':fw?fw:pl.swim?(pl.ashore(true)?'Climb ashore':''):(nearHub&&slow)?'Open':pl.car?(pl.car.ty<8?'Get out':'Get off'):!isYousefLock&&(S.heistHeli||vb>1.6)&&He.near()?'Fly':vn?'Jack':'';
  const E=$('pE'),et=tr(w||'In/out'),f=!!He.pick&&!isYousefLock,a=astray();
  if(E._t!==et){E._t=et;E.textContent=et}
  E.classList.toggle('pale',!w);
  $('bHeli').style.display=f?'':'none';$('bBackMe').style.display=a?'':'none';
  document.body.classList.toggle('look',f||a);

  let h='';
  if(He.on){h=He.hint();$('pR').style.display='none'}
  else if(st.playing&&!st.hold&&!pl.wait&&!pl.ride&&!pan){
    const fh=isYousefLock?'':Fn.hint(),s=bus.here(pl.x,pl.y);
    if(G.bust>.15)h='Police closing in — floor it or sprint away!';
    else if(fh)h=fh;
    else if(pl.swim&&pl.ashore(true))h='E  Climb ashore';
    else if(nearHub&&slow)h='E  '+nearHub.hint;
    else if(!pl.swim&&canTransit()&&s.length&&slow)h='R  '+[...new Set(s.map(q=>q[0].M.n))].join(' and ')+' at '+s[0][0].st[s[0][1]].n;
    else if(!pl.car&&!pl.swim){if(!isYousefLock&&(S.heistHeli||vb>1.6)&&He.near())h='E  Fly the helicopter';else if(vn)h='E  '+vn}
    const R=$('pR');R.style.display=!pl.swim&&canTransit()&&s.length?'':'none';
  }else $('pR').style.display='none';

  if(PHONE)h=self.OSLO_LANG?.phoneHint(h)??h;
  if(h!==hooks._h){
    hooks._h=h;const H=$('hint'),act=/^[ER]  /.test(h)?h[0]:'';H.textContent='';
    if(act)H.append(el('kbd','',act),document.createTextNode(tr(h.slice(3))));
    else H.textContent=tr(h);
    H.style.opacity=h?1:0;H.style.pointerEvents=act?'auto':'none';H.style.cursor=act?'pointer':'';
    H.onclick=act==='R'?openStops:act==='E'?()=>O.act.use():null;
  }
};

// ---------- minimap & full city map overlays (Oslo locations, workshops, fronts, cops, helicopter cone, briefcases, ramps & goals)
function pin(c,x,y,txt,bg){
  c.save();c.fillStyle=bg;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,10,0,7);c.fill();c.stroke();
  c.fillStyle=bg==='#f5b82e'||bg==='#e8b23a'||bg==='#fde047'||bg==='#a3e635'||bg==='#cbd5e1'||bg==='#e2e8f0'||bg==='#4ade80'||bg==='#38bdf8'||bg==='#00f0ff'?'#0b0f17':'#fff';
  c.font='900 12px Overpass,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.translate(x,y);c.rotate(-(c._rot||0));c.fillText(txt,0,1);c.restore();
}

hooks.mini=(c,X,Y)=>{
  if(S.gps){drawGps(c,X,Y,5);pin(c,X(S.gps.x),Y(S.gps.y),'•','#38b6ff')}
  if(S.mode==='free'){
    for(const h of getWorldHubs())if(Math.abs(h.x-cam.x)<340&&Math.abs(h.y-cam.y)<340)pin(c,X(h.x),Y(h.y),h.pin,h.col);
  }else{
    if(SHOPS)for(const w of SHOPS)if(Math.abs(w.x-cam.x)<340&&Math.abs(w.y-cam.y)<340)pin(c,X(w.x),Y(w.y),'W','#1b6ec2');
    if(FRONTS)for(const f of FRONTS)if(hasFront(f.id)&&Math.abs(f.x-cam.x)<340&&Math.abs(f.y-cam.y)<340)pin(c,X(f.x),Y(f.y),'$','#e8b23a');
  }
  if(Fn.on()||self.OSLO_VICE)for(const sl of SLIPS)if(Math.abs(sl.x-cam.x)<340&&Math.abs(sl.y-cam.y)<340)pin(c,X(sl.x),Y(sl.y),'~','#00f0ff');
  if(S.mode==='free'&&G.omar?.state==='walk'&&Math.abs(G.omar.x-cam.x)<340&&Math.abs(G.omar.y-cam.y)<340)pin(c,X(G.omar.x),Y(G.omar.y),'K','#37d67a');
  if(S.mode==='free'&&G.sturla?.state==='talk'&&Math.abs(G.sturla.x-cam.x)<340&&Math.abs(G.sturla.y-cam.y)<340)pin(c,X(G.sturla.x),Y(G.sturla.y),'S','#fb923c');
  if(S.mode==='free'&&G.sturlaDoor&&Math.abs(G.sturlaDoor.x-cam.x)<340&&Math.abs(G.sturlaDoor.y-cam.y)<340)pin(c,X(G.sturlaDoor.x),Y(G.sturlaDoor.y),G.sturlaDoor.who==='lie'?'L':'B',G.sturlaDoor.who==='lie'?'#2dd4bf':'#fbbf24');
  if(S.mode==='free'&&G.ari?.state==='wait'&&Math.abs(G.ari.x-cam.x)<340&&Math.abs(G.ari.y-cam.y)<340)pin(c,X(G.ari.x),Y(G.ari.y),'A','#e879f9');
  if(S.mode==='free'&&G.ostli?.state==='wait'&&Math.abs(G.ostli.x-cam.x)<340&&Math.abs(G.ostli.y-cam.y)<340)pin(c,X(G.ostli.x),Y(G.ostli.y),'Ø','#fde047');
  for(const s of bus.signs(cam.x,cam.y,260)){c.fillStyle=MODE[s.m].c;c.strokeStyle='#fff';c.lineWidth=1.8;c.beginPath();c.arc(X(s.x),Y(s.y),UNDER(s.m)?7:4.5,0,7);c.fill();c.stroke()}
  if(S.mode==='free'||S.mode==='vig'){
    if(CASES)for(const cs of CASES)if(!mem.cases.includes(cs.id)&&Math.abs(cs.x-cam.x)<270&&Math.abs(cs.y-cam.y)<270){
      c.fillStyle='#37d67a';c.strokeStyle='#070a10';c.lineWidth=1.6;c.beginPath();c.arc(X(cs.x),Y(cs.y),4.4,0,7);c.fill();c.stroke();
    }
    if(RAMPS)for(const r of RAMPS)if(!mem.jumps.includes(r.id)&&Math.abs(r.x-cam.x)<270&&Math.abs(r.y-cam.y)<270){
      c.fillStyle='#ff8c24';c.fillRect(X(r.x)-3.5,Y(r.y)-3.5,7,7);
    }
  }
  for(const sp of G.spikes){c.fillStyle='#e8b23a';c.fillRect(X(sp.x)-4,Y(sp.y)-4,8,8)}
  // Flashing red/blue cop blips (undercover cars stay cloaked off radar until strobes light up unless Police Jammer, Kari/Ronja or Kari's leak is active)
  const pulse=Math.sin(S.t*12)>0?'#ef4444':'#3d9bff',seeUnder=!!(mem.jammer||mem.persona==='kari'||mem.persona==='ronja'||mem.persona==='ostli'||mem.persona==='vibeke'||mem.choices?.law_angle==='kari'||(mem.rpg?.arch==='hacker'&&(mem.rpg?.signal||0)>=40));
  for(const p of G.cops){
    if(p.under&&!p.strobe&&!seeUnder)continue;
    let px=p.x,py=p.y;
    if(mem.jammer){const dx=px-pl.x,dy=py-pl.y,d=hyp(dx,dy);if(d>235){px=pl.x+dx/d*235;py=pl.y+dy/d*235}}
    c.fillStyle=p.flat>0?'#9fb2c8':p.under&&!p.strobe?'#c084fc':pulse;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(X(px),Y(py),6.5,0,7);c.fill();c.stroke();
  }
  for(const b of G.pboats){c.fillStyle=pulse;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(X(b.x),Y(b.y),6.5,0,7);c.fill();c.stroke()}
  for(const B of G.blocks){c.fillStyle='#ef4444';c.fillRect(X(B.x)-5,Y(B.y)-5,10,10)}
  if(G.heli&&G.smokeT<=0){
    c.fillStyle='rgba(210,230,255,.24)';c.strokeStyle='#7cc4ff';c.lineWidth=1.5;
    c.beginPath();c.arc(X(G.heli.sx),Y(G.heli.sy),mem.jammer?21:28,0,7);c.fill();c.stroke();
  }
  const goals=activeGoals();
  goals.forEach((g,i)=>{
    const dx=g.x-pl.x,dy=g.y-pl.y,d=hyp(dx,dy);
    const gx=d>250?pl.x+dx/d*250:g.x,gy=d>250?pl.y+dy/d*250:g.y;
    pin(c,X(gx),Y(gy),i+1,g.col);
  });
};

hooks.mapOpen=(h)=>{
  He.mark();gpsArm=false;
  if($('bGps'))$('bGps').setAttribute('aria-pressed',false);
  if($('bClear'))$('bClear').style.display=S.gps?'':'none';
  h.textContent=tr('Click any pin for missions & night taxi, or click any street for GPS route.');
  syncSkravle();
};
hooks.mapClose=()=>{syncSkravle()};

hooks.point=(x,y)=>{hooks.gpsPick(x,y,'')};

hooks.map=(c,X,Y,s,used)=>{
  for(const l of bus.L){if(l.m==='b'&&s<.2)continue;c.strokeStyle=l.M.c;c.globalAlpha=l.m==='b'?.3:.78;c.lineWidth=UNDER(l.m)?3.2:2.2;if(l.m==='f')c.setLineDash([7,5]);c.beginPath();for(let i=0;i<l.x.length;i+=s<.2?3:1)i?c.lineTo(X(l.x[i]),Y(l.y[i])):c.moveTo(X(l.x[i]),Y(l.y[i]));c.stroke();if(l.m==='f')c.setLineDash([])}c.globalAlpha=1;
  for(const d of DISTRICTS)if(isHotDistrict(d.id)){
    c.save();c.strokeStyle='rgba(239,68,68,.55)';c.fillStyle='rgba(239,68,68,.08)';c.lineWidth=2;c.setLineDash([8,6]);
    c.beginPath();c.arc(X(d.x),Y(d.y),d.r*s,0,7);c.fill();c.stroke();c.restore();
  }
  if(S.gps){drawGps(c,X,Y,4);pin(c,X(S.gps.x),Y(S.gps.y),'•','#38b6ff')}
  if(S.mode==='free')He.dots(c,X,Y,true);
  if((S.mode==='free'||S.mode==='vig')&&s>.08){
    if(CASES)for(const cs of CASES)if(!mem.cases.includes(cs.id)){
      c.fillStyle='#37d67a';c.strokeStyle='#070a10';c.lineWidth=1.6;c.beginPath();c.arc(X(cs.x),Y(cs.y),4.6,0,7);c.fill();c.stroke();
    }
    if(RAMPS&&s>.11)for(const r of RAMPS)if(!mem.jumps.includes(r.id)){
      c.fillStyle='#ff8c24';c.strokeStyle='#070a10';c.lineWidth=1.4;c.fillRect(X(r.x)-4,Y(r.y)-4,8,8);c.strokeRect(X(r.x)-4,Y(r.y)-4,8,8);
    }
  }
  if(S.mode==='free'&&G.omar?.state==='walk')pin(c,X(G.omar.x),Y(G.omar.y),'K','#37d67a');
  if(S.mode==='free'&&G.sturla?.state==='talk')pin(c,X(G.sturla.x),Y(G.sturla.y),'S','#fb923c');
  if(S.mode==='free'&&G.sturlaDoor)pin(c,X(G.sturlaDoor.x),Y(G.sturlaDoor.y),G.sturlaDoor.who==='lie'?'L':'B',G.sturlaDoor.who==='lie'?'#2dd4bf':'#fbbf24');
  if(S.mode==='free'&&G.ari?.state==='wait')pin(c,X(G.ari.x),Y(G.ari.y),'A','#e879f9');
  if(S.mode==='free'&&G.ostli?.state==='wait')pin(c,X(G.ostli.x),Y(G.ostli.y),'Ø','#fde047');
  if(STATIONS)for(const p of STATIONS){const x=X(p.x),y=Y(p.y);pin(c,x,y,'P','#273852')}
  if(Fn.on()||self.OSLO_VICE)for(const sl of SLIPS){
    const x=X(sl.x),y=Y(sl.y);pin(c,x,y,'~','#00f0ff');
    if(s>.13){const t=tr(sl.n),tw=c.measureText(t).width+14;c.fillStyle='rgba(8,14,24,.88)';c.beginPath();c.roundRect(x+13,y-11,tw,22,5);c.fill();c.fillStyle='#00f0ff';c.fillText(t,x+20,y+1)}
  }
  if(S.mode==='free'||!st.playing){
    for(const h of getWorldHubs()){
      const x=X(h.x),y=Y(h.y);pin(c,x,y,h.pin,h.col);
      if(s>.16){
        const t=tr(h.title),tw=c.measureText(t).width+14,bx0=[x+13,y-11,tw,22];
        if(!used.some(u=>u[0]<bx0[0]+bx0[2]&&bx0[0]<u[0]+u[2]&&u[1]<bx0[1]+bx0[3]&&bx0[1]<u[1]+u[3])){
          used.push(bx0);
          c.fillStyle='rgba(8,14,24,.9)';c.beginPath();c.roundRect(x+13,y-11,tw,22,5);c.fill();
          c.fillStyle=h.kind==='shop'?'#7cc4ff':'#f1f5f9';c.fillText(t,x+20,y+1);
        }
      }
    }
  }else{
    if(FRONTS)for(const f of FRONTS)if(hasFront(f.id))pin(c,X(f.x),Y(f.y),'$','#e8b23a');
    if(SHOPS)for(const w of SHOPS){
      const x=X(w.x),y=Y(w.y);pin(c,x,y,'W','#1b6ec2');
      if(s>.13){const t=tr(w.n),tw=c.measureText(t).width+14;c.fillStyle='rgba(8,14,24,.88)';c.beginPath();c.roundRect(x+13,y-11,tw,22,5);c.fill();c.fillStyle='#7cc4ff';c.fillText(t,x+20,y+1)}
    }
  }
  const goals=activeGoals();
  goals.forEach((g,i)=>{
    const x=X(g.x),y=Y(g.y);pin(c,x,y,i+1,g.col);
    const t=tr(g.lbl),tw=c.measureText(t).width+16;c.fillStyle=g.col;c.beginPath();c.roundRect(x+14,y-12,tw,24,5);c.fill();
    c.fillStyle=g.col==='#f5b82e'||g.col==='#e8b23a'||g.col==='#fde047'||g.col==='#a3e635'||g.col==='#00f0ff'?'#111318':'#fff';c.fillText(t,x+22,y+1);
  });
  const seeUnder2=!!(mem.jammer||mem.persona==='kari'||mem.persona==='ronja'||mem.persona==='ostli'||mem.persona==='vibeke'||mem.choices?.law_angle==='kari'||(mem.rpg?.arch==='hacker'&&(mem.rpg?.signal||0)>=40));
  for(const u of G.cops){if(u.under&&!u.strobe&&!seeUnder2)continue;c.fillStyle='#ef4444';c.beginPath();c.arc(X(u.x),Y(u.y),5,0,7);c.fill()}
  // Legend in bottom-left above #credit
  const K=[
    ['#e8b23a',tr('Line 0, Wire Board & Press (0/T/P)')],
    ['#cbd5e1',tr('Oslo Heists & Night Shift (B/N)')],
    ['#22c55e',tr('Oslo Fronts & Briefcases ($)')],
    ['#1b6ec2',tr('Workshop, Gear & Garage (W)')]];
  const sm=innerWidth<420||innerHeight<460,lh=sm?17:22,bh=K.length*lh+(sm?10:14);
  if(sm)c.font='700 11.5px Overpass,sans-serif';
  const kw=Math.min(innerWidth-24,Math.max(150,...K.map(k=>c.measureText(k[1]).width+(sm?34:48))));
  const cr=$('credit')?.getBoundingClientRect();
  const bot=cr&&cr.height>0&&cr.left<14+kw?Math.round(cr.top-10):innerHeight-16;
  let y=bot-bh;
  c.fillStyle='rgba(7,10,16,.88)';c.beginPath();c.roundRect(14,y,kw,bh,7);c.fill();used.push([14,y,kw,bh]);
  y+=sm?12:16;for(const[f,t]of K){c.fillStyle=f;c.beginPath();c.arc(sm?25:28,y,sm?4.5:5.5,0,7);c.fill();c.fillStyle='#fff';c.fillText(t,sm?36:42,y+1);y+=lh}
};

initWire();
{const own=/^(localhost|127\.|\[::1\])/.test(location.hostname)&&!/[?&]app\b/.test(location.search);
if(!own&&isSecureContext&&'serviceWorker'in navigator){const arm=()=>{if(!st.ready)return setTimeout(arm,1200);navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(r=>{const ver=document.querySelector('meta[name="oslo-ver"]')?.content||'',wu=new URL((self.osloUrl?self.osloUrl('noir_wire.js'):'noir_wire.js')+(ver?'?v='+ver:''),location.href).href,tu=new URL((self.osloUrl?self.osloUrl('noir_talk.js'):'noir_talk.js')+(ver?'?v='+ver:''),location.href).href;
r.active?.postMessage({ver,keep:[location.href,wu,tu,...performance.getEntriesByType('resource').map(e=>e.name)]})}).catch(()=>{})};setTimeout(arm,800)}}
renderDossier();
self.OSLO_RACE={Fn,He,S,G,mem,keep,toMenu};
self.OSLO_NOIR_API={G,S,mem,PERSONAS,OSLO_ZONES,HEISTS,PAINTS,SLIPS,FRONTS_RAW,FRONTS:()=>FRONTS,DISTRICTS,NOIR_CHOICES,HUBS:getWorldHubs,CASES:()=>CASES,RAMPS:()=>RAMPS,SKR,KS1,ARI,wire:Wire,ensureWire,talk:Talk,ensureTalk,selectPersona,resolveOsloZone,matchPersona,openPersonaMatcher,triggerPersonaAction,triggerOmarWhistle,hasVisitedSturla,noteSturlaVisit,claimSturlaDoorDeal,buildSturlaDoorStory,startSturlaDoorRun,openSturlaDoorCard,spawnSturlaDoor,nearSturlaDoor,openGullkronikkCard,startGullkronikkRun,openRonjaDjCard,startRonjaDjRun,openVibekeTapeCard,startVibekeTapeRun,chooseRonjaCareer,buildRonjaCareerBox,ronjaColumnYield,ronjaDjYield,hannahFameYield,babyDanceYield,triggerHannahMdmaRush,vibekePressYield,EUP_Q,isEupCar,chargeYousefEup,chooseYousefGig,buildYousefGigBox,yousefNffYield,openTalkWith,openNightGuildHub,openLitteraturhusetHub,openPlazaHub,openKulturprofilHub,isMetacog,gainSkill,addHonor,isPaladin,checkPaladin,quashHalfHeat,viceOn,toggleViceMode,setTempVice,makeNoirChoice,districtAt,distHeatOf,isHotDistrict,addDistrictHeat,quashDistrictHeat,frontPrice,lawyerPrice,heistPayOf,spawnFrontRaid,gpsToMetres,insideOsloGrid,toggleGpsFollow,stopGpsFollow,setGpsFollowCoords,shareNoirHash,applyNoirHash,renderNoirSceneCanvas,startFreeNight,startAtCoords,startAtGps,backToStreet,nightTaxiTo,openGronlandHub,openDossierCard,openAkersgataHub,openTinghusetHub,openNightShiftHub,openFrontCard,openMapPinCard,startHeist,briefHeist,startNightShift,startSpanerShift,buyFront,callLawyer,openFrontPage,renderFrontPageCanvas,addHeat,spawnCop,deploySpike,deploySmoke,setRadio,syncSkravle,toggleFm,nextSkravle,openSkravleList,tuneSkravleMatch,nextKs1,openKs1List,nextAri,openAriList,tuneAri,toggleLights,triggerTurbo,toggleVigilante,spawnNightEvent,spawnOmar,spawnSturla,spawnAri,spawnOstli,openWorkshop,stashCar,stashSpec,canTransit,openStops,toMenu};
}

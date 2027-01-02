// Oslo Noir — "Line 0" ("Linje 0"): 5-act Oslo crime & wiretap campaign + dedicated 3-chapter KingSkurkOne ("501 G") Omar-code arc + interactive corkboard ("Tavla").
// Inspired by The Wire: burner phones, fjord containers, Tjuvholmen real-estate money, KingSkurkOne’s street code and the 05:00 Akersgata press deadline.

function NoirWire(C){
const{O,st,city,pl,world,say,He,Fn,S,G,mem,keep,el,$,tr,fmt,km,kr,card,panel,enter,clearPursuit,armPlayerHooks,setRadio,addHeat,snapRoad,streetNear,stepAICar,stashSpec,toMenu}=C;
const hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,light=c=>c.ty>=8;

if(!mem.wire||typeof mem.wire!=='object'||Array.isArray(mem.wire))mem.wire={done:{},sel:'omar'};
if(!mem.wire.done||typeof mem.wire.done!=='object'||Array.isArray(mem.wire.done))mem.wire.done={};
if(mem.wire.sel==='ola'||mem.wire.sel==='mona')mem.wire.sel='ostli';
if(!mem.tab)mem.tab='wire';

const SPANER_TROPHY={id:'under_9_12_18',n:'Spaner Unmarked',ty:0,c:[.09,.12,.18],police:true,under:true,grip:1.25,turbo:false,kind:'under'};
const RING_TROPHY={id:'ringgt_88_60_10',n:'Ring Gold GT',ty:0,c:[.88,.60,.10],police:false,grip:1.25,turbo:true,kind:'ringgt'};
const OMAR_TROPHY={id:'omargt_6_16_12',n:'501 G Wolf Coupé',ty:0,c:[.06,.16,.12],police:false,dark:true,grip:1.25,turbo:true,kind:'omargt'};
const STURLA_TROPHY={id:'sturlagt_42_16_12',n:'Blindern Field Wagon',ty:1,c:[.42,.16,.12],police:false,grip:1.25,turbo:true,kind:'sturlagt'};
const ARI_TROPHY={id:'arigt_34_12_48',n:'Løkka 30. Aug Coupé',ty:0,c:[.34,.12,.48],police:false,dark:true,grip:1.25,turbo:true,kind:'arigt'};
const OSTLI_TROPHY={id:'ostligt_5_6_8',n:'Tveita Svart RS',ty:0,c:[.05,.06,.08],police:false,dark:true,grip:1.25,turbo:true,kind:'ostligt'};
const PEDER_TROPHY={id:'pedergt_12_22_38',n:'Paragraf Executive GT',ty:0,c:[.12,.22,.38],police:false,grip:1.25,turbo:true,kind:'pedergt'};
const JORGEN_TROPHY={id:'jordalgt_14_36_22',n:'Jordal Cutty Classic',ty:0,c:[.14,.36,.22],police:false,grip:1.25,turbo:true,kind:'jordalgt'};
const RONJA_TROPHY={id:'ronjagt_6_7_10',n:'Salander Night Coupé',ty:0,c:[.06,.07,.10],police:false,dark:true,grip:1.25,turbo:true,kind:'ronjagt'};
const VICE_TROPHY={id:'vicegt_96_97_99',n:'’86 Blanco GT',ty:0,c:[.96,.97,.99],police:false,grip:1.25,turbo:true,kind:'vicegt'};
const DEHLI_TROPHY={id:'dehligt_14_11_18',n:'Zugly Uncut Wagon',ty:1,c:[.14,.11,.18],police:false,dark:true,grip:1.25,turbo:true,kind:'dehligt'};
const OLLI_TROPHY={id:'olligt_14_20_28',n:'Brugata Fragment Coupé',ty:0,c:[.14,.20,.28],police:false,dark:true,grip:1.25,turbo:true,kind:'olligt'};

const ACTS=[
  {id:-7,n:'Oslo Vice 1986 · Summer on the Fjord',place:'Aker Brygge ’86 · Hovedøya · Lindøya · Gressholmen · Bygdøynes'},
  {id:0,n:'The Street Code · KingSkurkOne',place:'Grønland 10 · Oslo Courthouse · Bjerkebanen · St. Hanshaugen'},
  {id:-6,n:'House of Cards on Løvebakken · Hedda Bjerke Tangen',place:'Stortinget T · Theatercaféen · Regjeringskvartalet · Akersgata'},
  {id:-1,n:'The Gold Informant · Sturla Haugsgjerd',place:'Blindern · Ullevål · Tøyen · Ring 2'},
  {id:-2,n:'The Choice to Walk Away · Ari Bajgora',place:'Grünerløkka · Oslo City · Torggata · Sentrum Scene'},
  {id:-3,n:'Politi og røver vs. Oslo Noir · Østli & Nore',place:'Akersgata · Tveita · Old Munch · Bygdøy'},
  {id:-4,n:'The Briefcase & The Bar · Peder Paragraf',place:'Oslo Courthouse · Tjuvholmen · Grønland · Ensjø'},
  {id:-5,n:'The Corner & The Gym · Jordal & Tøyen',place:'Jordal · Old Munch · Grünerløkka · Akerselva'},
  {id:1,n:'Act I · The Street & The Burners',place:'Grønland · Tøyen · Operatunnelen'},
  {id:2,n:'Act II · The Pier & The Fjord',place:'Filipstad · Hovedøya · Sørenga'},
  {id:3,n:'Act III · Follow the Money',place:'Tjuvholmen · City Hall · Stortinget'},
  {id:4,n:'Act IV · The Rails & The Lone Wolf',place:'T-bane Line 5 · Sagene · Akerselva'},
  {id:5,n:'Act V · Akersgata & Endgame',place:'Holmenkollen · Tjuvholmen · Akersgata'}];

// ---------- "Tavla": 17 cast nodes (5-4-3-5 grid) & 38 thread connections on the Prosjekt Kryss wiretap corkboard
const NODES=[
  {id:'borre',n:'Børre Brekk',org:'Grønland & Tøyen Cash Network',role:'Street Logistics Boss',x:11,y:14,col:'#ff4438',at:0,
    bio:'Runs the east-side courier kiosks with twelve prepaid burner phones in his puffer jacket. Starting to suspect Kjell T. Ring is fleecing him upstairs.'},
  {id:'ring',n:'Kjell T. Ring',org:'Fjordvask Utvikling AS · Tjuvholmen',role:'Real-Estate Baron',x:30,y:13,col:'#f5b82e',at:0,
    bio:'Chairman of Fjordvask Utvikling AS at Tjuvholmen. Talks about holistic urban renewal at champagne breakfasts while unmarked cash bags roll in from the container pier.'},
  {id:'peder',n:'Peder Paragraf',org:'Advokatfirmaet Paragraf & Partner · Tjuvholmen',role:'Star Defence Lawyer',x:50,y:13,col:'#38bdf8',at:0,
    bio:'Silk-suited Tjuvholmen defence attorney and shell-company architect (Oslo’s Maurice Levy). Turns east-side cash into spotless holding-company EBITDA, quashes police warrants with procedural injunctions (H), and keeps your stash untouched at Grønland arrest reception.'},
  {id:'lasse',n:'Lasse Bestikk',org:'City Hall Zoning Committee',role:'Committee Chair',x:70,y:14,col:'#c084fc',at:6,
    bio:'Chairs the waterfront zoning committee with an undeclared cabin in Holmenkollen and an ever-open ear for Kjell T. Ring’s fast-track permits.'},
  {id:'kari',n:'Kari Spaner',org:'Project Cross · Grønland Basement',role:'Wiretap Investigator',x:89,y:14,col:'#38b6ff',at:0,
    bio:'Stubborn detective working out of a windowless broom closet at Grønland Police Station with borrowed frequency scanners and a thermos of black coffee.'},
  {id:'svein',n:'Svein Smuge',org:'Filipstad Crane & Pier Union',role:'Dock Foreman',x:14,y:38,col:'#2dd4bf',at:3,
    bio:'Veteran crane foreman squeezed by waterfront gentrification. Waves one unregistered container too many through the night fog to keep the dockworkers paid.'},
  {id:'sturla',n:'Sturla Haugsgjerd',org:'Blindern Café & Skravleklassen · St. Hanshaugen',role:'The Gold Informant',x:38,y:38,col:'#fb923c',at:0,
    bio:'Velvet-voiced nocturnal raconteur and sociology’s legendary "gold informant" at Blindern. Discovered hungry young reporter Hedda Bjerke Tangen out in a small town and brought her into Oslo’s salons — while decoding how a forgotten toilet brush triggers moral war in lawless rooms.'},
  {id:'aslak',n:'Aslak Henlegg',org:'Oslo Police Command',role:'Deputy Chief of Statistics',x:62,y:38,col:'#94a3b8',at:2,
    bio:'Loves tidy clearance charts and quiet donors. Wants Project Cross dismissed for lack of evidence before Thursday’s City Hall budget vote.'},
  {id:'nore',n:'Aslak Nore',org:'VG & Rederhaugen · Oslo Noir & Falck',role:'Oslo Noir · Rival Author',x:86,y:38,col:'#a3e635',at:0,
    bio:'Former Telemark Battalion soldier, VG commentator and Riverton Prize novelist behind "Oslo Noir", "Ulvefellen" and the Falck dynasty saga. Reads Oslo from the top down — old West-End shipping money on Bygdøy and intelligence whispers at Akershus Fortress — racing Kjetil Østli for tonight’s scoop.'},
  {id:'preben',n:'Preben «Pastell»',org:'Aker Brygge Marina ’86 · Offshore Yacht Credit',role:'1986 Yacht Broker',x:14,y:63,col:'#00f0ff',at:0,
    bio:'Pastel-pink linen blazer with rolled sleeves, white espadrilles without socks and a four-kilo Simonsen NMT-450 mobile phone on the quay. Turned the summer 1986 opening of Aker Brygge and Norway’s credit boom into a midnight offshore runway of Eurodollar briefcases and 70 km/h Scarab speedboats for a young Kjell T. Ring.'},
  {id:'ronja',n:'Hedda Bjerke Tangen',org:'Bygda → Stortinget T & Akersgata · Zoe Barnes',role:'Bygda Prodigy · OSINT',x:50,y:63,col:'#f43f5e',at:0,
    bio:'Ambitious young reporter from bygda discovered in a small town by Sturla Haugsgjerd and unleashed on Oslo like Zoe Barnes. Trades midnight favours on St. Hanshaugen and Torggata, navigates MDMA afterparties, ambushes Anne Holt in a viral revolver interview, and cracks encrypted Løvebakken drafts under Stortinget T.'},
  {id:'frank',n:'Frank Løvebakken',org:'Stortinget · Standing Finance & Harbour Caucus',role:'Parliamentary Whip',x:86,y:63,col:'#a78bfa',at:0,
    bio:'Soft-spoken Stortinget party whip with a gold signet ring he taps twice on mahogany tables before burying a minister. Feeds bygda newcomer Hedda Bjerke Tangen calculated leaks at Theatercaféen thinking she’s an easy pawn — until Oslo’s Zoe Barnes turns his own signal against him.'},
  {id:'sindre',n:'Sindre Snusk',org:'Ring 2 Scooter & Coupe Crew',role:'Ruthless Challenger',x:11,y:87,col:'#fb7185',at:8,
    bio:'Ice-cold upstart who scorns Børre’s suit meetings at Tjuvholmen, recruits sixteen-year-old scooter runners around Tøyen, and moves to seize Ring 2 by force.'},
  {id:'jorgen',n:'Jørgen «Jordal»',org:'Jordal & Tøyen Night Boxing',role:'Boxing Coach · Cutty',x:30,y:87,col:'#4ade80',at:0,
    bio:'Former Tveita getaway wheelman who served ten quiet years, hung up the crowbar, and opened a free late-night boxing gym at Jordal with a beat room wired to Ari Bajgora’s Markveien studio — standing between Sindre Snusk’s recruiters and Oslo’s sixteen-year-olds.'},
  {id:'ari',n:'Ari Bajgora',org:'Grünerløkka · Parkteatret & Sentrum Scene',role:'Voice of Løkka',x:50,y:87,col:'#e879f9',at:0,
    bio:'Started rapping for coins on Grünerløkka sidewalks at eleven and sold out Sentrum Scene before turning twenty-one. Knows every corner from Birkelunden to Oslo City, took "the choice to walk away" — and refuses to let Kjell T. Ring or Sindre Snusk wash syndicate money through Løkka’s clubs.'},
  {id:'omar',n:'KingSkurkOne',org:'501 G · Rap, Tags & The Street Code',role:'The Whistler · 501 G',x:70,y:87,col:'#37d67a',at:0,
    bio:'Oslo rapper, old-school graffiti writer and lone wolf of the night streets. Spray can in one pocket, microphone in the other, and an unbreakable code: never touches working folks — only tags and strips Kjell T. Ring’s and Sindre Snusk’s stashes. When KingSkurkOne whistles outside Dattera til Hagen or down by Akerselva, the couriers run.'},
  {id:'ostli',n:'Kjetil Østli',org:'Aftenposten & Harvest · Politi og røver',role:'Politi og røver · Author',x:89,y:87,col:'#fde047',at:0,
    bio:'Brage Prize-winning journalist and author of "Politi og røver" and "Gudfaren". Reads Oslo from the street up — 03:30 paper-cup coffee with Tveita getaway drivers, B-gang veterans and Grønland detectives buried in paperwork — racing Aslak Nore to break the Fjordvask story in Akersgata before 05:00.'}];

const EDGES=[
  ['borre','ring','Cash bags'],['kari','borre','IMSI tap'],['aslak','kari','Gag order'],
  ['svein','ring','Containers'],['borre','svein','Harbour couriers'],['lasse','ring','Zoning permits'],
  ['aslak','lasse','Budget pact'],['kari','ring','Shell audit'],['sindre','borre','Turf war'],
  ['omar','ring','Robbed stashes'],['omar','sindre','Vendetta'],['omar','kari','Court witness'],
  ['ari','sindre','Løkka extortion'],['ari','omar','Street pact'],['ari','ring','Club wash'],
  ['sturla','kari','Blindern myth'],['sturla','aslak','Fake leads'],['sturla','ostli','Skravleklassen'],
  ['ostli','kari','Politi og røver'],['ostli','borre','Gudfaren sources'],['ostli','nore','Scoop rivalry'],
  ['nore','ring','Rederhaugen / Falck'],['nore','lasse','West-End lodge'],['nore','aslak','Intel leak'],
  ['peder','ring','Escrow & shell trusts'],['peder','aslak','Procedural motions'],['peder','omar','Courthouse duel'],
  ['jorgen','sindre','Corner recruits'],['jorgen','ari','Jordal studio'],['jorgen','omar','Tveita code'],
  ['ronja','frank','Platform leak'],['frank','ring','Harbour bill'],['frank','lasse','Committee whip'],
  ['ronja','kari','Dead-drop drive'],['ronja','ostli','Løvebakken files'],
  ['preben','ring','’86 Marina credit'],['preben','peder','Eurodollar trusts'],['preben','kari','Harbour vice file']];

// ---------- 24 Character Arc Chapters (unlocked Day 1) + 15 Line 0 Story Chapters = 39 Chapters
const CHAPTERS=[
  // OSLO VICE 1986: SUMMER ON THE FJORD (act -7 — playable immediately!)
  {id:'v1',num:'V1',seq:-1,act:-7,vice86:true,n:'Aker Brygge ’86 · Pastell & NMT-450',pay:135000,stars:3,kind:'fjord_vice',lim:225,start:[-1193,6],boatId:'ab1',boatV:19.5,
    npc:{x:-1172,y:58,n:'Preben «Pastell»'},
    node:'preben',tap:'[VICE ’86 #01] Preben «Pastell» (on Simonsen NMT-450): Darling, the shipyard cranes are painted flamingo pink and credit limits are history! Pick up the Eurodollar float off Hovedøya before Harbour Police wake up!',
    sub:'Summer 1986: roar out from brand-new Aker Brygge Marina in a 70 km/h offshore speedboat, snatch three neon Eurodollar drops across the islands and outrun Harbour Police to Bygdøynes',
    brief:'June 1986. The old Aker shipyard has just reopened as Aker Brygge in a blaze of pastel neon, champagne coolers and freshly deregulated bank credit. On the pier, yacht broker Preben «Pastell» Palme — pink linen blazer, no socks, four-kilo Simonsen NMT-450 mobile phone — tosses you the keys to a snow-white twin-turbo offshore Cigarette boat while FM 7 synthwave echoes across Oslofjorden. Race a rival jappe courier across the warm summer night water to snatch three floating Eurodollar cases off Hovedøya, Bleikøya and Gressholmen, dodge Harbour Police patrol boats, and dock at Bygdøynes Marina.',
    rboat:{x:-955,y:-1475,v:15.2,n:'Rival Jappe Scarab ’86',wps:[[-1220,-2100],[-1500,-2600],[-2160,-1910],[-2550,-920],[-1230,-75],[-955,-1475]]},
    crates:[
      {x:-955,y:-1475,n:'Eurodollar Float 1 · Hovedøya Sound',r:26},
      {x:-1220,y:-2100,n:'Eurodollar Float 2 · Bleikøya Channel',r:26},
      {x:-1500,y:-2600,n:'Eurodollar Float 3 · Gressholmen Lagoon',r:26}],
    drop:{x:-2650,y:-820,n:'Bygdøynes Marina ’86',r:34}},
  {id:'v2',num:'V2',prev:'v1',seq:-1,act:-7,vice86:true,n:'White Testarossa on Frognerstranda',pay:165000,stars:4,kind:'vice_cross',lim:240,start:[-2220,-15],car:'vice',
    npc:{x:-990,y:65,n:'Preben «Pastell»'},
    node:'preben',tap:'[VICE ’86 #02] Preben «Pastell»: That hot-pink coupe stole my NMT-450 client ledger for young Kjell T. Ring! Catch him on Frognerstranda and vanish into the Lindøya boat slip!',
    sub:'Chase down a rival jappe syndicate coupe in the snow-white ’86 Blanco GT, switch to a 70 km/h offshore Scarab at Rådhusbryggene and lose 4-star chopper heat in Lindøya Boat Slip',
    brief:'A rival offshore broker just lifted Preben «Pastell» Palme’s leather NMT-450 ledger — every secret 1986 yacht loan tying young Kjell T. Ring to Panama shell trusts — and is tearing east from Frognerstranda in a flamingo-pink turbo coupe. Push the snow-white ’86 Blanco GT down the waterfront, ram the rival coupe to seize the ledger, sprint onto the waiting offshore Scarab moored at Rådhusbryggene, and plane across neon-drenched Oslofjorden into the hidden Lindøya Boat Slip before the 4-star police chopper locks on.',
    foe:{ty:0,col:[.98,.18,.58],hp:90,v:17.4,spawn:[-1760,95],wps:[[-1218,105],[-675,-95],[172,112],[-1486,878]]},
    pier:{x:-1012,y:38,n:'Offshore Scarab · Rådhusbryggene',r:24,boatId:'rb1'},
    slip:{x:-2150,y:-1850,n:'Lindøya Boat Slip',r:30,slipId:'lindoya'}},
  {id:'v3',num:'V3',prev:'v2',seq:-1,act:-7,vice86:true,n:'Midnight Sun Over Gressholmen',pay:230000,stars:5,trophy:'vice',kind:'fjord_vice',lim:260,start:[-1012,22],boatId:'rb1',boatV:20.5,
    npc:{x:-865,y:5,n:'Preben «Pastell»'},
    node:'preben',tap:'[VICE ’86 #03] Preben «Pastell»: Half past one in June and the horizon is still electric magenta! Bring the last three trunks into Aker Brygge and the snow-white ’86 Blanco GT is yours!',
    sub:'5-star 1986 midsummer finale: outrun Harbour Police, searchlight chopper and a rival offshore boat across Hovedøya, Gressholmen and Lindøya to Aker Brygge Marina',
    brief:'Midsummer night 1986, 01:30 AM — the sky over Bærum still burns magenta and turquoise on the ripples of Oslofjorden. Both Kari Spaner’s Harbour Police task force and a rival offshore syndicate crew have triangulated tonight’s final Eurodollar buoy drops. Launch from Rådhusbryggene in the 20.5 m/s twin-turbo Scarab, sweep Hovedøya Monastery Cove, Gressholmen Seaplane Lagoon and Lindøya Sound under a 5-star helicopter searchlight, and storm back into Aker Brygge Marina to claim the snow-white ’86 Blanco GT.',
    rboat:{x:-920,y:-1420,v:16.4,n:'Syndicate Interceptor ’86',wps:[[-1500,-2600],[-2350,-2100],[-2550,-920],[-1120,-210],[-920,-1420]]},
    crates:[
      {x:-920,y:-1420,n:'Midsummer Drop 1 · Hovedøya Cove',r:26},
      {x:-1500,y:-2600,n:'Midsummer Drop 2 · Gressholmen Seaplane Lagoon',r:26},
      {x:-2350,y:-2100,n:'Midsummer Drop 3 · Lindøya Sound',r:26}],
    drop:{x:-1230,y:-75,n:'Aker Brygge ’86 Marina',r:36}},

  // THE STREET CODE: KINGSKURKONE (act 0 — playable immediately!)
  {id:'o1',num:'O1',seq:-1,act:0,n:'KingSkurkOne Is Coming!',pay:115000,stars:3,kind:'omar_hunt',omarCode:true,lim:210,start:[565,348],car:'omar',
    npc:{x:561,y:354,n:'KingSkurkOne'},
    node:'omar',tap:'[CODE #01] KingSkurkOne: You come at the king of Tjuvholmen, you best not miss. 501 style — rap, tags and the code.',
    sub:'KingSkurkOne’s whistle outside Dattera til Hagen sends three of Sindre Snusk’s stash cars bolting — hunt down all three without harming a single civilian',
    brief:'Rain drums on Grønland 10 outside Dattera til Hagen as KingSkurkOne steps out in his dark coat, tags "501 G" on the brick wall and whistles into the alley. Shutters slam and runners shout "KINGSKURKONE IS COMING!" Three of Sindre Snusk’s stash cars panic and scatter across Grønland, Revolver in Møllergata and Grünerløkka. With KingSkurkOne riding shotgun and 501 G on the stereo, ram and strip all three stash cars — and keep the code: never hit an innocent pedestrian.',
    foes:[
      {ty:0,col:[.88,.14,.18],hp:75,v:16.2,spawn:[685,220],wps:[[920,240],[1865,-280],[1282,982]],n:'Stash Coupé 1 · Grønland'},
      {ty:0,col:[.90,.62,.10],hp:75,v:16.5,spawn:[225,215],wps:[[-20,745],[-760,509],[-655,-60]],n:'Stash Coupé 2 · Sentrum'},
      {ty:1,col:[.12,.16,.24],hp:85,v:15.5,spawn:[495,880],wps:[[546,1468],[-180,2200],[54,552]],n:'Stash SUV 3 · Løkka'}]},
  {id:'o2',num:'O2',prev:'o1',seq:-1,act:0,n:'Keeg in the Courthouse',pay:140000,stars:4,kind:'stops',omarCode:true,lim:240,start:[-182,260],car:'omar',
    npc:{x:-342,y:432,n:'KingSkurkOne (in necktie)',pickStep:0},
    node:'omar',tap:'[CODE #02] KingSkurkOne (at Oslo Courthouse): I got the spray can and the truth, you got the briefcase, Peder Paragraf. It’s all in the game though, right?',
    sub:'Pick up KingSkurkOne in his silk necktie outside Oslo Courthouse after he testifies against Kjell T. Ring’s lawyer Peder Paragraf, and break Sindre Snusk’s ambush via Bjerkebanen',
    brief:'Sindre Snusk framed an innocent Filipstad crane worker for a pier shooting — violating the code. Detective Kari Spaner subpoenaed KingSkurkOne into Oslo Courthouse, where he wore a silk tie like a scarf, sipped a cold Keeg soda and dismantled star defence lawyer Peder Paragraf on the stand. Now Sindre’s hit squad and 4-star patrols surround Tinghuset. Pick KingSkurkOne up on the courthouse steps, lure the ambush up past Bjerkebanen, break line-of-sight and drop him safely by Akerselva.',
    pts:[
      {x:-345,y:435,n:'KingSkurkOne · Oslo Courthouse Steps',r:22,stars:3,msg:'KingSkurkOne aboard! Sindre Snusk’s ambush & patrol cars closing in!'},
      {x:3283,y:3418,n:'Decoy Pass · Bjerkebanen',r:26,stars:4,msg:'Bjerkebanen cleared — ambush split! Lose line-of-sight and get KingSkurkOne to Sagene!'},
      {x:-180,y:2860,n:'501 Hideout · Akerselva Bridge',r:24,needClearLos:true}]},
  {id:'o3',num:'O3',prev:'o2',seq:-1,act:0,n:'The Jump at St. Hanshaugen',pay:195000,stars:5,kind:'omar_revenge',omarCode:true,trophy:'omar',lim:255,start:[-210,1320],car:'omar',
    npc:{x:-555,y:1758,n:'KingSkurkOne'},
    node:'omar',tap:'[CODE #03] KingSkurkOne: Money ain’t got no owners — only spenders. Tell Kjell T. Ring that SkurkOne tagged his vault van and burned his cut on Filipstad pier.',
    sub:'Rescue a limping KingSkurkOne after his 4th-floor balcony jump at St. Hanshaugen, hijack Kjell T. Ring’s armoured vault van and torch the stash at Filipstad',
    brief:'Sindre Snusk and Kjell T. Ring’s mercenaries cornered KingSkurkOne on a fourth-floor balcony at St. Hanshaugen. He jumped straight off the balcony into the rain — "that defies physics right there" — and vanished into the courtyard. Pick up a limping, ice-cold KingSkurkOne at St. Hanshaugen, intercept and hijack (E) Kjell T. Ring’s armoured vault transport heading for Tjuvholmen, tag "501 G" across the doors and smash through a 5-star cordon to Filipstad to burn Kjell’s cash on the quay.',
    pickup:{x:-558,y:1762,n:'KingSkurkOne · St. Hanshaugen Courtyard',r:22},
    foe:{ty:2,col:[.08,.18,.34],hp:115,v:14.2,spawn:[-1145,638],wps:[[-1486,878],[-1590,-345],[-1218,105],[-675,-95]]},
    dropShop:'filipstad'},

  // THE GOLD INFORMANT: STURLA HAUGSGJERD (act -1 — playable immediately!)
  {id:'s1',num:'S1',seq:-1,act:-1,n:'The Gold Informant at Blindern',pay:95000,stars:3,kind:'stops',skrMatch:'Free Willy',lim:225,start:[-1414,2914],car:'sturla',
    npc:{x:-1574,y:3200,n:'Sturla Haugsgjerd',pickStep:0},
    node:'sturla',tap:'[MYTH #01] Sturla Haugsgjerd: If Professor Willy at Blindern wants a secret syndicate in Ullevål hageby, who am I to disappoint qualitative sociology?',
    sub:'Chauffeur "gold informant" Sturla Haugsgjerd from Blindern as his completely invented fieldwork narrative accidentally crashes a real cash drop',
    brief:'At Blindern’s sociology department, Professor Willy is finishing a landmark qualitative study based entirely on his "gold informant" — Sturla Haugsgjerd, who serves the professor whichever dark underworld narrative confirms his academic biases. Pick Sturla up outside Eilert Sundts hus with his dictaphone rolling and "Free Willy" on FM 4, drive him to his fictional cartel site in Ullevål hageby — where you accidentally interrupt an actual Børre Brekk cash drop — survive the 3-star chase via Tøyen and return the tape to Problemveien 9!',
    pts:[
      {x:-1578,y:3196,n:'Sturla · Eilert Sundts hus (Blindern)',r:22,stars:1,msg:'Sturla aboard with dictaphone! Driving to his "secret cartel villa" in Ullevål hageby...'},
      {x:-908,y:3733,n:'"Invented" Cartel Drop · Ullevål hageby',r:24,stars:3,msg:'Wait — that was an ACTUAL cash handoff! Couriers & patrol cars pursuing!'},
      {x:975,y:455,n:'Fieldwork Alibi · Tøyengata 28',r:22,stars:3,msg:'Sturla is still narrating! Lose police line-of-sight and get back to Problemveien 9!'},
      {x:-1656,y:3369,n:'Sociology Archive · Problemveien 9',r:24,needClearLos:true}]},
  {id:'s2',num:'S2',prev:'s1',seq:-1,act:-1,n:'The Toilet-Brush War on Ring 2',pay:125000,stars:3,kind:'omar_hunt',sturlaMoral:true,skrMatch:'Harald Eia',lim:220,start:[-558,1762],car:'sturla',
    npc:{x:-552,y:1758,n:'Sturla Haugsgjerd'},
    node:'sturla',tap:'[MYTH #02] Sturla Haugsgjerd (with Harald Eia on FM 4): In A4 life systems create trust. Outside the state, explicit hyper-morality is social currency — so a forgotten toilet brush triggers war!',
    sub:'A forgotten toilet brush in a Tøyen safehouse triggers a violent moralist reprisal along Ring 2 — ram all three enforcer cars while Harald Eia plays on FM 4',
    brief:'As Harald Eia dissects on FM 4, people in A4 life rarely need explicit moralism because state institutions enforce contracts — whereas in lawless spaces, personal reliability is the only proxy for trust. Someone in the Tøyen safehouse collective forgot to use the toilet brush, and Sindre Snusk drew the only logical conclusion: "Sloppy with the brush, sloppy in police interrogation!" Three moralist enforcer cars are racing along Ring 2 to torch the flat over a 29-krone toilet brush. With Sturla riding shotgun, ram and halt all three!',
    radioStart:'TOILET-BRUSH FEUD ON RING 2! Stop Sindre Snusk’s three moralist enforcer cars before they reach Tøyen!',
    foes:[
      {ty:0,col:[.92,.24,.16],hp:75,v:16.0,spawn:[821,331],wps:[[1282,982],[546,1468],[975,455]],n:'Moral Enforcer 1 · Tøyen'},
      {ty:1,col:[.14,.16,.22],hp:80,v:15.6,spawn:[1260,1760],wps:[[-180,2200],[-1580,2150],[546,1468]],n:'Moral Enforcer 2 · Ring 2'},
      {ty:0,col:[.88,.54,.12],hp:75,v:16.4,spawn:[-180,2200],wps:[[-558,1762],[495,880],[1260,1760]],n:'Moral Enforcer 3 · Sagene'}]},
  {id:'s3',num:'S3',prev:'s2',seq:-1,act:-1,n:'The Mythomane Smoke Screen',pay:155000,stars:4,kind:'stops',trophy:'sturla',skrMatch:'Harald Eia',lim:235,start:[-390,498],car:'sturla',
    npc:{x:-385,y:495,n:'Sturla Haugsgjerd',pickStep:0},
    node:'sturla',tap:'[MYTH #03] Sturla Haugsgjerd: Deputy Chief Henlegg swallowed every word! Half of Police Command is dragging Sognsvann for a fictional narco-submarine!',
    sub:'Weaponize confirmation bias: feed Aslak Henlegg a tailor-made sociological myth to lure patrols north to Ullevål, then lift Kjell T. Ring’s unguarded Tjuvholmen drop',
    brief:'Kari Spaner realizes Sturla’s mythomane gift can be turned against Deputy Chief Aslak Henlegg’s confirmation bias. Pick Sturla up in Akersgata, plant his peer-reviewed "East-Side Submarine Dossier" outside Sentrum Police Station, trigger a decoy burner beacon up on Sognsveien so Henlegg sends every unit north, then swoop down to Tjuvholmen to lift Kjell T. Ring’s unguarded cash bag and vanish into Sagene Garage.',
    pts:[
      {x:-389,y:498,n:'Sturla · Akersgata 49 Bookshop',r:22,stars:1,msg:'Sturla aboard with the fake Blindern report — drop it at Sentrum Police!'},
      {x:-315,y:360,n:'Fake Dossier Drop · Sentrum Police',r:22,stars:3,msg:'Henlegg took the bait! Light the decoy beacon on Sognsveien!'},
      {x:-1110,y:3244,n:'Decoy Beacon · Sognsveien (Ullevål)',r:24,stars:4,msg:'All patrols stampeding north! Sweep down to Tjuvholmen quay for Kjell’s cash!'},
      {x:-1590,y:-345,n:'Unguarded Cash Bag · Tjuvholmen',r:24,stars:4,msg:'Fjordvask cash bag secured! Get Sturla to Sagene Garage!'},
      {x:-180,y:2860,n:'Sagene Garage',r:16,shopId:'sagene'}]},

  // THE CHOICE TO WALK AWAY: ARI BAJGORA (act -2 — playable immediately!)
  {id:'a1',num:'A1',seq:-1,act:-2,n:'Situasjon at Olaf Ryes plass',pay:110000,stars:3,kind:'omar_hunt',ariMode:true,ariMatch:'Situasjon',lim:215,start:[518,1522],car:'ari',
    npc:{x:513,y:1532,n:'Ari Bajgora'},
    node:'ari',tap:'[LØKKA #01] Ari Bajgora: Sindre Snusk thinks he can tax Parkteatret and wash Kjell T. Ring’s cash through our door? Not on Thorvald Meyers gate.',
    sub:'Sindre Snusk’s crew tries to extort Grünerløkka’s clubs before Ari Bajgora’s Parkteatret soundcheck — ram all three extortion cars off Løkka',
    brief:'Neon reflects off wet trams on Thorvald Meyers gate as Ari Bajgora steps out of Parkteatret before a sold-out night. Sindre Snusk and Kjell T. Ring want to use Løkka’s clubs ("Utested") to launder Fjordvask cash through the door receipts — and sent three extortion cars to shake down the venues. With Ari riding shotgun and "Situasjon" booming on FM 6, ram and clear all three extortion cars out of Grünerløkka and Torggata!',
    radioStart:'SITUASJON ON GRÜNERLØKKA! Ram Sindre Snusk’s three club-extortion cars before doors open at Parkteatret!',
    foes:[
      {ty:0,col:[.38,.12,.48],hp:75,v:16.2,spawn:[506,1858],wps:[[546,1468],[631,1208],[185,1230]],n:'Extortion Coupé 1 · Løkka'},
      {ty:1,col:[.14,.15,.22],hp:82,v:15.8,spawn:[220,818],wps:[[54,552],[83,326],[528,996]],n:'Extortion SUV 2 · Torggata'},
      {ty:0,col:[.86,.56,.12],hp:75,v:16.4,spawn:[631,1208],wps:[[1282,982],[506,1858],[409,1547]],n:'Extortion Coupé 3 · Schous plass'}]},
  {id:'a2',num:'A2',prev:'a1',seq:-1,act:-2,n:'Oslo City Taxi (Ville Vesten)',pay:135000,stars:4,kind:'stops',ariMode:true,ariMatch:'Ville Vesten',lim:230,start:[168,109],car:'aritaxi',
    npc:{x:86,y:328,n:'Ari Bajgora',pickStep:0},
    node:'ari',tap:'[LØKKA #02] Ari Bajgora (in an Oslo City Taxi): Kjell T. Ring’s bagman offered double cash to wash Fjordvask tickets at Sentrum Scene — and our engineer recorded every word.',
    sub:'Pick up Ari Bajgora in a tuned Oslo City taxi at Stenersgata, grab the recorded Fjordvask pitch & late-night burek on Løkka, and get him to Sentrum Scene before showtime',
    brief:'"Fra en Oslo City Taxi..." Kjell T. Ring’s fixers tried to buy tonight’s sold-out Sentrum Scene box office — unaware Ari’s sound engineer recorded the whole Fjordvask laundering pitch onto a studio drive. Swing an Oslo City night taxi past Stenersgata to pick Ari up, grab the master drive (and late-night burek) at his Markveien studio on Løkka, shake the 4-star pursuit past Blå in Brenneriveien and drop Ari outside Sentrum Scene before curtain call!',
    pts:[
      {x:83,y:326,n:'Ari Bajgora · Oslo City (Stenersgata)',r:22,stars:2,msg:'Ari in the Oslo City taxi! Floor it up to Markveien studio on Løkka!'},
      {x:409,y:1547,n:'Studio Master & Burek · Markveien 32',r:22,stars:4,msg:'Master drive secured! Shake the 4-star tail via Brenneriveien!'},
      {x:185,y:1230,n:'Akerselva Cut-Through · Blå (Brenneriveien)',r:24,stars:4,msg:'Almost showtime! Lose police line-of-sight and drop Ari at Sentrum Scene!'},
      {x:42,y:648,n:'Stage Door · Sentrum Scene',r:24,needClearLos:true}]},
  {id:'a3',num:'A3',prev:'a2',seq:-1,act:-2,n:'The Choice to Walk Away',pay:175000,stars:4,kind:'stops',omarCode:true,ariMode:true,trophy:'ari',ariMatch:'Falle og slå seg',lim:245,start:[506,1858],car:'ari',
    npc:{x:509,y:1862,n:'Ari Bajgora',pickStep:0},
    node:'ari',tap:'[LØKKA #03] Ari Bajgora & KingSkurkOne: You fall and get bruised on Løkka, you get back up. We had the choice to walk away — and we walked.',
    sub:'Team up with Ari Bajgora and KingSkurkOne to free a young Løkka producer from Sindre Snusk’s debt trap without harming a single civilian',
    brief:'Sindre Snusk seized a 17-year-old Løkka beatmaker’s laptop and studio gear to force him into driving syndicate drops. Ari Bajgora calls in KingSkurkOne under the Street Code: pick Ari up at Birkelunden with "Falle og slå seg" on FM 6, link up with KingSkurkOne outside Dattera til Hagen, raid Sindre’s Torggata lockup to take back the kid’s gear, and escape clean into Sagene Garage without hitting a single pedestrian.',
    pts:[
      {x:506,y:1858,n:'Ari Bajgora · Birkelunden (Løkka)',r:22,stars:1,msg:'Ari aboard! Link up with KingSkurkOne at Grønland 10!'},
      {x:561,y:354,n:'KingSkurkOne · Dattera til Hagen',r:22,stars:3,msg:'501 G & Løkka united! Hit Sindre Snusk’s lockup in Torggata 35!'},
      {x:220,y:818,n:'Sindre’s Lockup · Torggata 35',r:22,stars:4,msg:'Producer’s studio gear recovered! Get everyone clean into Sagene Garage!'},
      {x:-180,y:2860,n:'Sagene Garage',r:16,shopId:'sagene'}]},

  // POLITI OG RØVER VS. OSLO NOIR: KJETIL ØSTLI & ASLAK NORE (act -3 — playable immediately!)
  {id:'p1',num:'P1',seq:-1,act:-3,n:'Politi og røver vs. Oslo Noir',pay:115000,stars:3,kind:'stops',pressMode:true,skrMatch:'Politi og røver',lim:225,start:[880,152],car:'ostli',
    npc:{x:908,y:160,n:'Kjetil Østli',pickStep:0},
    rival:{ty:1,col:[.12,.24,.16],v:13.2,spawn:[-1486,878],wps:[[1310,777],[306,-421],[-1752,98]],n:'Aslak Nore · Rederhaugen 4x4'},
    node:'ostli',tap:'[PRESS #01] Kjetil Østli: Aslak Nore thinks Fjordvask is a Falck shipping thriller on Bygdøy — meanwhile my Tveita car thief and Grønland detective have the actual licence plates!',
    sub:'Pick up "Politi og røver" author Kjetil Østli at Grønland and outrun rival novelist Aslak Nore’s Rederhaugen 4x4 to three midnight Fjordvask sources',
    brief:'02:15 AM in Akersgata. Both Aftenposten’s Kjetil Østli ("Politi og røver", "Gudfaren") and VG’s Aslak Nore ("Oslo Noir", "Familien Falck") catch wind of the same Fjordvask leak — from opposite ends of Oslo’s class ladder. Pick Østli up outside Grønland Police Station in a black Tveita estate with "Politi og røver!" on FM 4, and race Aslak Nore’s olive-green Rederhaugen 4x4 live across Old Munch at Tøyen, MUNCH in Bjørvika and Filipstad Pier before Nore locks the witnesses into an exclusive!',
    pts:[
      {x:904,y:156,n:'Kjetil Østli · Grønland Police Basement',r:22,stars:1,msg:'Østli aboard! Aslak Nore just rolled out from Frogner — beat him to Tøyen!'},
      {x:1310,y:777,n:'Tveita Getaway Source · Old Munch (Tøyengata 53)',r:24,stars:2,msg:'East-side tape secured! Beat Aslak Nore down to MUNCH in Bjørvika!'},
      {x:306,y:-421,n:'Night Guard · MUNCH (Bjørvika)',r:24,stars:3,msg:'Two sources locked! Outrun patrols and beat Nore to Filipstad Pier!'},
      {x:-1752,y:98,n:'Harbour Whistleblower · Filipstad Pier',r:24}]},
  {id:'p2',num:'P2',prev:'p1',seq:-1,act:-3,n:'Five Hours After Munch',pay:145000,stars:4,kind:'intercept',omarCode:true,pressMode:true,skrMatch:'Politi og røver',lim:230,start:[-390,498],car:'ostli',
    npc:{x:-385,y:495,n:'Kjetil Østli'},
    node:'nore',tap:'[RIVAL #02] Aslak Nore (in Rederhaugen 4x4): Østli sees Tveita crowbars everywhere — follow the old shipping trusts from Akershus Fortress to Bygdøy!',
    sub:'While Police Command buries Kari Spaner in paperwork, intercept Aslak Nore’s Rederhaugen 4x4 leaving Akershus Fortress with the leaked shipping dossier',
    brief:'Just like the famous chapter in Østli’s "Politi og røver" — where Police Command ordered their detective to write reports five hours after the Munch robbery while the trail went cold — Aslak Henlegg has buried Kari Spaner in paperwork. Worse: rival author Aslak Nore just used his military-intelligence contacts at Akershus Fortress to grab the Fjordvask shipping ledger first! With Kjetil Østli riding shotgun, chase down and bump Nore’s Rederhaugen 4x4 to a halt without harming any civilians, copy half the folder, and get it to Kari Spaner at Tøyen!',
    foe:{ty:1,col:[.12,.24,.16],hp:95,v:16.0,spawn:[-656,-124],wps:[[-1486,878],[-2216,765],[-2745,-685]]},
    dropPt:{x:1310,y:777,n:'Kari Spaner · Old Munch (Tøyengata 53)',r:24}},
  {id:'p3',num:'P3',prev:'p2',seq:-1,act:-3,n:'Truce in Akersgata (Brage vs. Riverton)',pay:190000,stars:4,kind:'stops',pressMode:true,trophy:'ostli',skrMatch:'Politi og røver',lim:255,start:[4795,415],car:'ostli',
    npc:{x:4856,y:428,n:'Kjetil Østli',pickStep:0},
    npc2:{x:-2212,y:768,n:'Aslak Nore',pickStep:1},
    node:'ostli',tap:'[PRESS #03] Kjetil Østli & Aslak Nore (arguing in the back seat): East-side getaway drivers plus West-End shipping trusts — neither of us had the whole board alone. Roll the presses!',
    sub:'Rescue both Kjetil Østli at Tveita and rival Aslak Nore on Bygdøy allé from syndicate hit squads, unite east- and west-side files, and hit Akersgata 55',
    brief:'Kjell T. Ring and Sindre Snusk finally agree on one thing: neither Kjetil Østli’s east-side tapes nor Aslak Nore’s Rederhaugen shipping files can reach print. Pick Østli up at Tveita Centre in the black Tveita RS, tear clear across Oslo to rescue an ambushed Aslak Nore on Bygdøy allé while both authors argue Brage vs. Riverton in the back seat, collect Kari Spaner’s wiretap key at Akershus Fortress, shake line-of-sight and deliver the joint exposé to Akersgata 55!',
    pts:[
      {x:4860,y:425,n:'Kjetil Østli · Tveita Centre',r:24,stars:2,msg:'Østli aboard with the Tveita tapes! Sindre’s crew is ambushing Aslak Nore on Frogner — floor it west!'},
      {x:-2216,y:765,n:'Aslak Nore · Rederhaugen (Bygdøy allé 33)',r:24,stars:4,msg:'Østli & Nore debating in the back seat! Grab Spaner’s wiretap key at Akershus Fortress!'},
      {x:-656,y:-124,n:'Kari Spaner’s Key · Akershus Fortress',r:24,stars:4,msg:'East & West dossiers combined! Lose police line-of-sight and hit Akersgata 55!'},
      {x:-245,y:485,n:'Rotary Presses · Akersgata 55',r:24,needClearLos:true}]},

  // THE BRIEFCASE & THE BAR: PEDER PARAGRAF (act -4 — playable immediately!)
  {id:'l1',num:'L1',seq:-1,act:-4,n:'Procedural Error at Tinghuset',pay:120000,stars:3,kind:'stops',lim:220,start:[-345,435],car:'peder',
    npc:{x:-340,y:432,n:'Peder Paragraf',pickStep:0},
    node:'peder',tap:'[LAW #01] Peder Paragraf: Never break a lock when a procedural motion at Oslo Courthouse can freeze Kari Spaner’s warrant before lunch.',
    sub:'Pick up star defence lawyer Peder Paragraf at Oslo Courthouse, serve an emergency injunction at Sentrum Police, and clear Tjuvholmen’s escrow vault',
    brief:'Kari Spaner finally got a midnight search warrant for Fjordvask’s Tjuvholmen escrow room — until star defence lawyer Peder Paragraf spotted a wrong date on page four. Pick Peder up on the steps of Oslo Courthouse in his Executive GT, serve his emergency injunction at Sentrum Police Station to freeze the raid for twelve minutes, lift the escrow binders at Tjuvholmen and slip clean to his Solli plass chambers!',
    pts:[
      {x:-345,y:435,n:'Peder Paragraf · Oslo Courthouse',r:22,stars:1,msg:'Peder Paragraf aboard with signed injunction — serve Sentrum Police!'},
      {x:-315,y:360,n:'Emergency Injunction · Sentrum Police',r:22,stars:3,msg:'Raid frozen on a technicality! Sweep down to Tjuvholmen escrow vault!'},
      {x:-1590,y:-345,n:'Fjordvask Escrow Vault · Tjuvholmen',r:24,stars:3,msg:'Escrow binders secured! Break line-of-sight and reach Solli plass chambers!'},
      {x:-1486,y:878,n:'Paragraf Chambers · Solli plass',r:24,needClearLos:true}]},
  {id:'l2',num:'L2',prev:'l1',seq:-1,act:-4,n:'Cayman Wire before Dawn',pay:150000,stars:4,kind:'intercept',lim:225,start:[-1565,-310],car:'peder',
    npc:{x:-1560,y:-306,n:'Peder Paragraf'},
    node:'peder',tap:'[LAW #02] Peder Paragraf: My junior auditor panicked and bolted toward Økokrim with the Cayman token — stop his silver coupé before privilege becomes Exhibit A!',
    sub:'Chase down a panicked junior auditor fleeing Aker Brygge with Peder Paragraf’s Cayman escrow token before he reaches Grønland Police Station',
    brief:'A sleepless junior auditor at Advokatfirmaet Paragraf & Partner copied the Cayman shell-company token drive and bolted from Aker Brygge toward Økokrim and Grønland Police. With Peder Paragraf barking legal clauses from the passenger seat, ram the auditor’s silver coupé to a halt, recover the token drive and vanish into Filipstad Dockyard!',
    foe:{ty:0,col:[.74,.78,.84],hp:92,v:16.5,spawn:[-1218,105],wps:[[-472,196],[172,112],[904,156]]},
    dropShop:'filipstad'},
  {id:'l3',num:'L3',prev:'l2',seq:-1,act:-4,n:'Follow the Fronts',pay:195000,stars:4,kind:'stops',trophy:'peder',lim:245,start:[-1590,-345],car:'peder',
    npc:{x:-1586,y:-341,n:'Peder Paragraf',pickStep:0},
    node:'peder',tap:'[LAW #03] Peder Paragraf: Burek on Løkka, car wash at Ensjø, seafood holding at Tjuvholmen — every krone is now corporate EBITDA. Keep the Executive GT.',
    sub:'Drive Peder Paragraf across Oslo’s four laundering fronts from Tjuvholmen via Grønland and Løkka to Ensjø before the 05:00 audit freeze',
    brief:'Before Økokrim’s morning freeze hits, Peder Paragraf needs wet-ink holding deeds stamped across Oslo’s night fronts. Pick Peder up at Tjuvholmen Seafood Holding, notarize the east-side cash register at Grønland Night Kiosk, sign the Markveien studio lease on Grünerløkka, and smash through a 4-star cordon into Ensjø Body Shop to unlock the Paragraf Executive GT!',
    pts:[
      {x:-1590,y:-345,n:'Peder Paragraf · Tjuvholmen Seafood Holding',r:24,stars:2,msg:'Peder aboard with holding deeds — stamp the night register at Grønland!'},
      {x:842,y:194,n:'Cash Register · Grønland Night Kiosk',r:22,stars:3,msg:'East-side receipts notarized! Head up to Markveien 32 on Løkka!'},
      {x:409,y:1547,n:'Studio Lease · Markveien 32 (Løkka)',r:22,stars:4,msg:'All fronts papered! Shake the 4-star cordon into Ensjø Body Shop!'},
      {x:1980,y:620,n:'Ensjø Body Shop',r:16,shopId:'ensjo'}]},

  // THE CORNER & THE GYM: JØRGEN «JORDAL» (act -5 — The Wire Season 4 in Oslo, playable immediately!)
  {id:'j1',num:'J1',seq:-1,act:-5,n:'Corners & Boxing Gloves',pay:115000,stars:3,kind:'omar_hunt',omarCode:true,jordalMode:true,ariMatch:'Thorvald Meyers Sønner',lim:215,start:[1854,-92],car:'jordal',
    npc:{x:1850,y:-88,n:'Jørgen Jordal'},
    node:'jorgen',tap:'[JORDAL #01] Jørgen «Jordal»: I did ten quiet years for Tveita jobs so fifteen-year-olds at Tøyen wouldn’t have to. Keep Sindre Snusk’s recruiters away from my gym!',
    sub:'Ex-Tveita wheelman Jørgen «Jordal» opened a free night boxing gym — clear Sindre Snusk’s three corner-recruiter vehicles off Jordal, Tøyen and Løkka without hitting civilians',
    brief:'After ten years inside, former Tveita getaway driver Jørgen «Jordal» hung up the crowbar and opened a free midnight boxing gym at Jordal — wired to Ari Bajgora’s Løkka studio so east-side kids have somewhere to go besides Sindre Snusk’s scooter drops. Tonight Sindre sent three recruiter cars to poach Jørgen’s young boxers outside Jordal, Tøyen and Olaf Ryes plass. With Jørgen riding shotgun under the Street Code, ram all three recruiter cars off the block without harming a single pedestrian!',
    radioStart:'NIGHT GYM AT JORDAL! Ram Sindre Snusk’s three corner-recruiter cars off Jordal, Tøyen and Løkka!',
    foes:[
      {ty:1,col:[.88,.16,.22],hp:78,v:15.8,spawn:[1620,210],wps:[[1854,-92],[1980,620],[1310,777]],n:'Recruiter SUV 1 · Jordal'},
      {ty:0,col:[.12,.15,.22],hp:74,v:16.2,spawn:[1282,982],wps:[[975,455],[546,1468],[1854,-92]],n:'Recruiter Coupé 2 · Tøyen'},
      {ty:1,col:[.86,.56,.12],hp:78,v:15.8,spawn:[546,1468],wps:[[506,1858],[1282,982],[631,1208]],n:'Recruiter SUV 3 · Løkka'}]},
  {id:'j2',num:'J2',prev:'j1',seq:-1,act:-5,n:'The Sixteen-Year-Old on Ring 2',pay:145000,stars:4,kind:'stops',omarCode:true,jordalMode:true,ariMatch:'Falle og slå seg',lim:235,start:[1854,-92],car:'jordal',
    npc:{x:1850,y: -88,n:'Jørgen Jordal',pickStep:0},
    npc2:{x:1314,y:780,n:'Lille-Leo (16)',pickStep:1},
    node:'jorgen',tap:'[JORDAL #02] Jørgen «Jordal» & Ari Bajgora: Sindre put a burner phone and a fake debt on sixteen-year-old Lille-Leo. Get the kid off the corner and into the booth!',
    sub:'Pick up Jørgen «Jordal», pull 16-year-old runner Lille-Leo off a hot Tøyen corner before Sindre’s sweep, and get him via Ari Bajgora’s Løkka studio to safety',
    brief:'Sixteen-year-old amateur featherweight Lille-Leo missed boxing training — Sindre Snusk’s crew handed him a burner phone and planted a fake debt on him at Old Munch. Pick Jørgen «Jordal» up outside Jordal gym, pull Lille-Leo off the corner at Tøyen right as a police raid and Sindre’s enforcers converge, drop the burner for a studio pass at Ari Bajgora’s Markveien booth, break police line-of-sight and get the kid safely to Sagene without hitting any civilians!',
    pts:[
      {x:1854,y:-92,n:'Jørgen «Jordal» · Jordal Boxing Gym',r:22,stars:1,msg:'Jørgen aboard! Get to Old Munch at Tøyen before Sindre corners Lille-Leo!'},
      {x:1310,y:777,n:'Lille-Leo (16) · Old Munch (Tøyen)',r:24,stars:3,msg:'Lille-Leo in the car! Swing up to Ari Bajgora’s studio in Markveien 32!'},
      {x:409,y:1547,n:'Ari’s Beat Booth · Markveien 32 (Løkka)',r:22,stars:4,msg:'Burner ditched & studio key handed over! Lose line-of-sight and reach Akerselva!'},
      {x:-180,y:2860,n:'Safe House · Akerselva Bridge',r:24,needClearLos:true}]},
  {id:'j3',num:'J3',prev:'j2',seq:-1,act:-5,n:'Open Night Gym at Jordal',pay:185000,stars:4,kind:'intercept',omarCode:true,jordalMode:true,trophy:'jordal',lim:240,start:[1310,777],car:'jordal',
    npc:{x:1306,y:774,n:'Jørgen Jordal'},
    node:'jorgen',tap:'[JORDAL #03] Jørgen «Jordal» & KingSkurkOne: Sindre sent a van to torch the boxing ring — we stopped it clean, kept the code, and hung fresh heavy bags!',
    sub:'Stop Sindre Snusk’s arson van heading for Jordal Boxing Gym without harming a single civilian, and haul the salvaged gear crate to Ensjø Body Shop',
    brief:'Furious at losing his young runners to boxing gloves and studio beats, Sindre Snusk dispatches a dark van from Grønland to torch Jordal Night Gym before dawn. KingSkurkOne tips off Jørgen «Jordal» on the street channel: intercept and ram Sindre’s van to a standstill under the 501 Street Code (zero civilian hits), seize the cash Sindre put on Jørgen’s head to buy new heavy bags, and pull clean into Ensjø Body Shop!',
    foe:{ty:2,col:[.18,.08,.10],hp:98,v:15.6,spawn:[920,240],wps:[[1854,-92],[1980,620],[2780,-1420]]},
    dropShop:'ensjo'},

  // HOUSE OF CARDS ON LØVEBAKKEN: HEDDA BJERKE TANGEN & FRANK LØVEBAKKEN (act -6 — playable immediately!)
  {id:'h1',num:'H1',seq:-1,act:-6,n:'Two Taps on Løvebakken',pay:125000,stars:2,kind:'tail',lim:215,start:[-455,325],car:'ronja',
    npc:{x:-459,y:313,n:'Hedda Bjerke Tangen'},
    node:'ronja',tap:'[WHIP #01] Frank Løvebakken: Democracy is so overrated when a leaked committee draft at 01:40 can topple a minister before breakfast. Keep your headlights dark, Hedda.',
    sub:'After a midnight dead-drop at Stortinget T, shadow parliamentary whip Frank Løvebakken’s black limousine past Theatercaféen to his secret meeting with Kjell T. Ring',
    brief:'01:40 AM behind the stone lions on Løvebakken. Parliamentary whip Frank Løvebakken taps his gold signet ring twice on the railing at Stortinget T and slips hungry bygda-born reporter Hedda Bjerke Tangen — Sturla Haugsgjerd’s small-town protégée — a burner SD card meant to destroy a rival minister. Like Zoe Barnes, Hedda refuses to stay anyone’s provincial pawn: she plants a micro-beacon under his fender instead. With headlights OFF (L), tail Frank’s black ministerial limousine discretely past Eidsvolls plass and Theatercaféen all the way to his secret waterfront handoff at Tjuvholmen!',
    foeStart:[-642,333],foeCol:[.06,.07,.11],foeV:13.6,
    wps:[[-926,476],[-1218,105],[-1590,-345]]},
  {id:'h2',num:'H2',prev:'h1',seq:-1,act:-6,n:'Root Access in Grubbegata',pay:155000,stars:4,kind:'stops',peil:true,lim:235,start:[-459,313],car:'ronja',
    npc:{x:-455,y:318,n:'Hedda Bjerke Tangen',pickStep:0},
    node:'frank',tap:'[WHIP #02] Frank Løvebakken: That bygda reporter cloned my caucus tablet! Sweep Grubbegata and triangulate her laptop before she reaches City Hall!',
    sub:'Keep moving to beat the IMSI-catcher while Hedda Bjerke Tangen pulls encrypted Harbour Bill metadata across Stortinget, Grubbegata, Theatercaféen and City Hall',
    brief:'Hedda’s micro-beacon paid off: Frank Løvebakken didn’t leak the draft for reform — he’s blackmailing the Finance Committee into slipping Kjell T. Ring’s Fjordvask harbour clause into tomorrow’s vote. Now Frank’s security detail is sweeping downtown with an IMSI-catcher! Pick Hedda Bjerke Tangen up outside Stortinget T with her black laptop open on her knees, keep your speed up or dive through tunnels so the IMSI lock never hits 100%, relay-clone the servers in Grubbegata, Theatercaféen and City Hall, and vanish into Sagene Garage!',
    pts:[
      {x:-459,y:313,n:'Hedda Bjerke Tangen · Stortinget T-bane',r:22,stars:2,msg:'Hedda aboard with open terminal! Hit Grubbegata and keep moving so the IMSI scanner loses lock!'},
      {x:-289,y:427,n:'Committee Relay · Grubbegata 1',r:22,stars:3,msg:'Draft metadata cloned (1/3)! Sweep west to Frank’s corner booth at Theatercaféen!'},
      {x:-926,y:476,n:'Whip’s Corner Booth · Theatercaféen',r:24,stars:4,msg:'Signet-ring audio backed up (2/3)! Pull the zoning rider at City Hall Square!'},
      {x:-675,y:-95,n:'Harbour Clause Server · City Hall Square',r:24,stars:4,msg:'Full Løvebakken archive encrypted! Escape into Sagene Garage!'},
      {x:-180,y:2860,n:'Sagene Garage',r:16,shopId:'sagene'}]},
  {id:'h3',num:'H3',prev:'h2',seq:-1,act:-6,n:'Platform Edge at Stortinget T',pay:210000,stars:5,kind:'stops',omarCode:true,trophy:'ronja',lim:255,start:[-642,333],car:'ronja',
    npc:{x:-459,y:313,n:'Hedda Bjerke Tangen',pickStep:0},
    npc2:{x:-646,y:336,n:'Frank Løvebakken'},
    node:'ronja',tap:'[WHIP #03] Hedda Bjerke Tangen: You thought a girl from bygda was going under the eastbound train at Stortinget T, Frank? Smile — your own microphone just streamed every word to Akersgata 55.',
    sub:'Pull Hedda Bjerke Tangen out of Frank Løvebakken’s midnight subway trap at Stortinget T without harming civilians, upload the audio at Akershus and hit Akersgata 55',
    brief:'Classic House of Cards endgame — except Oslo’s Zoe Barnes read the script two moves ahead. Frank Løvebakken lured Hedda Bjerke Tangen onto the late-night platform at Stortinget T hoping an "accident" by the yellow line would silence the Fjordvask rider forever. Instead, Hedda recorded Frank’s confession onto a dead-man server and bolted up the stairs! Rescue Hedda at Stortinget T under a 5-star lockdown without hitting a single civilian, bounce the dead-man key off Akershus Fortress, break police line-of-sight and deliver the Løvebakken tapes to Akersgata 55 to unlock the Salander Night Coupé!',
    pts:[
      {x:-459,y:313,n:'Hedda Bjerke Tangen · Stortinget T Exit',r:22,stars:4,msg:'Hedda escaped the platform trap with Frank’s confession! Bounce the key at Akershus Fortress!'},
      {x:-656,y:-124,n:'Dead-Man Uplink · Akershus Fortress',r:24,stars:5,msg:'Mirror servers armed! Break 5-star line-of-sight and hit Akersgata 55!'},
      {x:-245,y:485,n:'Night Desk · Akersgata 55',r:24,needClearLos:true}]},

  // ACT I
  {id:'w1',num:'1',seq:0,act:1,n:'Twelve Burners',pay:45000,stars:2,kind:'stops',lim:165,peil:true,start:[858,246],car:'std',
    node:'borre',tap:'[TAP #01] Børre Brekk: Toss the phone in Akerselva at the bridge. Never dial Tjuvholmen directly.',
    sub:'Collect three hot burner drops across Grønland, Tøyen and Grünerløkka before Kari Spaner’s scanner van triangulates the signal',
    brief:'Børre Brekk swaps prepaid SIM cards every forty-eight hours. An unmarked frequency van out of Grønland is sweeping the east-side towers tonight. Sweep the three kiosk drops at Grønland, Tøyen and Olaf Ryes plass, then dump the master handset by Akerselva before the signal lock hits 100%.',
    pts:[
      {x:920,y:240,n:'Burner Kiosk 1 · Grønland',r:20,stars:1,msg:'IMSI-catcher ping detected on Grønland tower!'},
      {x:1282,y:982,n:'Burner Kiosk 2 · Tøyen',r:20,stars:2,msg:'Second handset cleared — scanner van closing in!'},
      {x:546,y:1468,n:'Burner Kiosk 3 · Olaf Ryes plass',r:20,stars:2,msg:'All SIM cards pulled! Dump the phone by Akerselva!'},
      {x:355,y:1060,n:'Akerselva Bridge Drop',r:22}]},
  {id:'w2',num:'2',seq:1,act:1,n:'The Broom Closet at Grønland',pay:55000,stars:1,kind:'tail',start:[860,170],car:'stealth',
    node:'kari',tap:'[TAP #02] Kari Spaner: Six sports bags onto Filipstad pier, zero customs forms. And Henlegg tells me to write parking tickets?',
    sub:'Switch off your headlights (L) and tail the dark unmarked sedan from Grønland to Filipstad without spooking the driver',
    brief:'Someone sat outside Børre Brekk’s counting house for three hours with binoculars. Kill your headlights with L, keep a clean 35–170 m tail behind the dark sedan leaving Grønland, and see where it goes when the shift ends.',
    foeStart:[775,145],foeCol:[.10,.13,.19],foeV:13.2,
    wps:[[172,112],[-470,190],[-810,-65],[-1640,65]]},
  {id:'w3',num:'3',seq:2,act:1,n:'Decoy in Operatunnelen',pay:65000,stars:3,kind:'stops',lim:195,start:[54,552],car:'decoy',
    node:'aslak',tap:'[TAP #03] Aslak Henlegg: Put blue lights on the evening news at Grønland, and keep your hands off the west-side developers.',
    sub:'Draw Deputy Chief Aslak Henlegg’s PR sweep onto a red decoy car, break the helicopter lock in Operatunnelen and respray at Filipstad',
    brief:'Deputy Chief Aslak Henlegg ordered a flashy street sweep for the TV cameras while freezing Kari Spaner’s financial warrants. Pull every patrol unit onto your bright red decoy coupé at Youngstorget, dive into Operatunnelen to blind the chopper, and vanish into Filipstad Dockyard.',
    pts:[
      {x:210,y:-265,n:'Operatunnelen Portal',r:42,needTun:true,stars:3,msg:'Inside Operatunnelen — helicopter searchlight blinded!'},
      {x:-1760,y:95,n:'Filipstad Dockyard',r:16,shopId:'filipstad'}]},

  // ACT II
  {id:'w4',num:'4',seq:3,act:2,n:'Svein Smuge’s Fog Shift',pay:75000,stars:3,kind:'fjord',start:[-1636,-420],
    node:'svein',tap:'[TAP #04] Svein Smuge: Last container I wave through, Kjell. My crane crew loses everything if they shut the pier down.',
    sub:'Pilot a speedboat from Tjuvholmen through thick fjord fog to Hovedøya and Lindøya, swap container manifests and dock at Aker Brygge',
    brief:'Dock foreman Svein Smuge is in too deep: to save the crane union fund, he agreed to wave an unlogged feeder container past Filipstad gate. Take the moored speedboat at Tjuvholmen into the fog, collect the two waterproof manifest tubes off Hovedøya and Lindøya past Harbour Police, and slip into Aker Brygge Marina.',
    crates:[
      {x:-955,y:-1475,n:'Manifest Buoy 1 · Hovedøya',r:34},
      {x:-2160,y:-1910,n:'Manifest Buoy 2 · Lindøya',r:34}],
    drop:{x:-1193,y:-24,n:'Aker Brygge Marina',r:34}},
  {id:'w5',num:'5',seq:4,act:2,n:'The Missing Manifest',pay:85000,stars:3,kind:'intercept',start:[355,-760],car:'suv',
    node:'ring',tap:'[TAP #05] Kjell T. Ring: Svein is getting sentimental. We build glass facades at Tjuvholmen, not charity shelters.',
    sub:'Ram and stop the panicked shipping clerk’s van fleeing Sørenga before he hands Svein Smuge’s manifest to Police Command, then reach Loenga',
    brief:'A nervous freight clerk copied Svein Smuge’s container log and bolted from Sørenga toward Grønland Police Station. Intercept and ram his van until he ditches the folder, snatch the manifest and get off the streets at Loenga Autolakk.',
    foe:{ty:2,col:[.18,.24,.34],hp:90,v:14.5,spawn:[240,-390],wps:[[170,105],[680,165],[880,160],[460,820]]},
    dropShop:'loenga'},
  {id:'w6',num:'6',seq:5,act:2,n:'Last Crane at Filipstad',pay:100000,stars:4,kind:'stops',lim:220,start:[-675,-95],car:'sports',
    npc:{x:-1712,y:88,n:'Svein Smuge',pickStep:0},
    node:'svein',tap:'[TAP #06] Svein Smuge: Every krone went straight into Fjordvask Utvikling AS at Tjuvholmen! Ask Lasse Bestikk at City Hall!',
    sub:'Race to Filipstad to extract dock foreman Svein Smuge before Kjell T. Ring’s cleaners silence him, and hide him at Sagene Garage',
    brief:'Kjell T. Ring decided Svein Smuge knows too much and tipped off both his own cleaners and a 4-star tactical unit. Floor it to Filipstad Pier to pull Svein into the passenger seat, survive the 4-star roadblocks, and get him behind closed doors at Sagene Garage.',
    pts:[
      {x:-1715,y:85,n:'Svein Smuge · Filipstad Pier',r:22,stars:4,msg:'Svein Smuge aboard! All units converging on Filipstad!'},
      {x:-180,y:2860,n:'Sagene Garage',r:16,shopId:'sagene'}]},

  // ACT III
  {id:'w7',num:'7',seq:6,act:3,n:'Champagne Breakfast at Tjuvholmen',pay:95000,stars:2,kind:'tail',start:[-1565,-310],car:'stealth',
    node:'lasse',tap:'[TAP #07] Lasse Bestikk: The rezoning passes Thursday, Kjell — provided my Holmenkollen renovation invoice gets settled in cash.',
    sub:'Kill your lights (L) at Tjuvholmen and tail Kjell T. Ring’s Oslo Gold coupé to his clandestine midnight meeting with Lasse Bestikk',
    brief:'Svein Smuge’s tip connects the dock cash straight to City Hall. Wait outside Fjordvask Utvikling AS at Tjuvholmen with headlights OFF (L), tail Kjell T. Ring’s gold sports coupé at 35–170 m past City Hall up to Solli plass, and record who climbs into his car.',
    foeStart:[-1475,-235],foeCol:[.88,.60,.10],foeV:13.6,
    wps:[[-1180,85],[-675,-95],[-980,460],[-1486,878]]},
  {id:'w8',num:'8',seq:7,act:3,n:'Briefcase Swap at Stortinget T',pay:110000,stars:4,kind:'transit',start:[-455,325],
    node:'kari',tap:'[TAP #08] Kari Spaner: Thirty-eight million from east-side kiosks washed straight into Fjordvask concrete. Now we have paper.',
    sub:'Snatch Fjordvask Utvikling’s shell-company ledger at Stortinget, ride the metro or tram 750 m underground, and deliver to Ensjø Body Shop',
    brief:'Kari Spaner cannot subpoena Tjuvholmen without Aslak Henlegg tipping off City Hall — so you snatch Fjordvask Utvikling’s courier briefcase outside Stortinget yourself. Duck into Stortinget station (R), ride Ruter transit at least 750 m out of the cordon, boost a car and drop the ledger for Spaner at Ensjø Body Shop.',
    dropShop:'ensjo'},
  {id:'w9',num:'9',seq:8,act:3,n:'Sindre Snusk Takes Ring 2',pay:125000,stars:4,kind:'intercept',start:[546,1468],car:'sports',
    node:'sindre',tap:'[TAP #09] Sindre Snusk: Børre wears Italian loafers at Tjuvholmen now. The street belongs to whoever holds the asphalt.',
    sub:'Chase down Sindre Snusk’s matte-black coupé after his raid on Børre Brekk at Grünerløkka, ram it off the road and reach Sagene Garage',
    brief:'While Børre Brekk argues percentages with Kjell T. Ring, ruthless newcomer Sindre Snusk hits Børre’s counting room at Olaf Ryes plass and speeds off along Ring 2. Ram Sindre’s matte-black coupé until the boot pops open, grab the ledger and cash, and stash them at Sagene Garage.',
    foe:{ty:0,col:[.06,.07,.09],hp:105,v:18.5,spawn:[490,1220],wps:[[-180,2200],[-1580,2150],[-1944,2235],[-558,1762]]},
    dropShop:'sagene'},

  // ACT IV
  {id:'w10',num:'10',seq:9,act:4,n:'Line 5 Between East and West',pay:120000,stars:3,kind:'stops',lim:215,start:[1282,982],car:'sports',
    npc:{x:1198,y:932,n:'Jonas (16)',pickStep:0},
    node:'borre',tap:'[TAP #10] Jonas (16): Same suits cheering police sweeps at Tøyen clink glasses with Kjell T. Ring on Aker Brygge.',
    sub:'Pick up 16-year-old lookout Jonas at Tøyen, recover his camera phone at St. Hanshaugen and get him clear of the sweep at Majorstuen',
    brief:'Sixteen-year-old scooter runner Jonas filmed Sindre Snusk meeting Kjell T. Ring’s security chief on the pier — and now both Sindre’s crew and Henlegg’s zero-tolerance raid are hunting him. Pick Jonas up at Tøyen, grab his stashed phone at St. Hanshaugen, break police line-of-sight and drop him safely at Majorstuen.',
    pts:[
      {x:1195,y:930,n:'Jonas · Tøyen Station',r:22,stars:2,msg:'Jonas in the car — fetch his stashed phone at St. Hanshaugen!'},
      {x:-558,y:1762,n:'Stashed Phone · St. Hanshaugen',r:22,stars:3,msg:'Video secured! Lose line-of-sight and reach Majorstuen!'},
      {x:-1944,y:2235,n:'Safe Transit · Majorstuen',r:24,needClearLos:true}]},
  {id:'w11',num:'11',seq:10,act:4,n:'Whistling Along Akerselva',pay:140000,stars:4,kind:'intercept',hijack:true,omarCode:true,start:[-145,2835],car:'suv',
    npc:{x:-141,y:2831,n:'KingSkurkOne'},
    node:'omar',tap:'[TAP #11] KingSkurkOne: A man has got to have a code. I never rob working folks — only Kjell T. Ring.',
    sub:'Team up with KingSkurkOne to ram Kjell T. Ring’s armoured weekly haul, hijack the van (E) and park it at Filipstad',
    brief:'Whistling in the rain outside Sagene, KingSkurkOne offers a 50/50 split: Kjell T. Ring and Sindre Snusk are moving a full armoured van down from Ring 2 tonight. Ram the van until the guards bail out, jump in (E) to take the wheel yourself, smash past 4-star roadblocks and park it inside Filipstad Dockyard.',
    foe:{ty:2,col:[.08,.16,.32],hp:110,v:14,spawn:[-220,1850],wps:[[-558,1762],[-880,488],[172,112],[-655,-60]]},
    dropShop:'filipstad'},
  {id:'w12',num:'12',seq:11,act:4,n:'Dismissed for Lack of Evidence',pay:150000,stars:4,kind:'stops',lim:230,start:[938,182],car:'under',trophy:'spaner',
    node:'aslak',tap:'[TAP #12] Aslak Henlegg: Detective Spaner’s unmarked car is unauthorized! Impound those wiretap drives before dawn!',
    sub:'Drive Kari Spaner’s unmarked police car to Sentrum and Majorstuen stations to rescue the wiretap drives before Henlegg shreds them',
    brief:'Aslak Henlegg just shut down Project Cross and ordered every Fjordvask wiretap drive shredded before tomorrow’s City Hall vote. Kari Spaner tosses you the keys to her unmarked police interceptor outside Grønland station. Hit Sentrum and Majorstuen stations to pull the backup drives, survive the 4-star APB Henlegg calls on you, and stash the car at Loenga Autolakk.',
    pts:[
      {x:-315,y:360,n:'Evidence Locker 1 · Sentrum Police',r:22,stars:3,msg:'Aslak Henlegg flagged Spaner’s unmarked sedan — 3-star APB!'},
      {x:-1830,y:1790,n:'Evidence Locker 2 · Majorstuen Police',r:22,stars:4,msg:'Both master drives aboard! Get to Loenga Autolakk!'},
      {x:740,y:-590,n:'Loenga Autolakk',r:16,shopId:'loenga'}]},

  // ACT V
  {id:'w13',num:'13',seq:12,act:5,n:'The Villa in Holmenkollen',pay:175000,stars:4,kind:'intercept',start:[-1944,2235],car:'under',
    node:'lasse',tap:'[TAP #13] Lasse Bestikk: Kjell?! Someone pulled the Fjordvask bank transfers! Where is the chopper you promised me?!',
    sub:'In Spaner’s unmarked police car, intercept Zoning Chair Lasse Bestikk’s black SUV climbing toward Holmenkollen with the signed bribe ledger',
    brief:'Tipped off from inside Police Command, Committee Chair Lasse Bestikk is racing up toward his Holmenkollen villa to burn the signed Fjordvask kickback agreements. Push Kari Spaner’s unmarked interceptor uphill from Majorstuen, ram Bestikk’s black SUV to a standstill, seize the folder and deliver it to Spaner at Frogner Park.',
    foe:{ty:1,col:[.05,.06,.08],hp:115,v:17.2,spawn:[-2350,2750],wps:[[-3100,3700],[-3920,4860],[-4672,6055]]},
    dropPt:{x:-2490,y:1528,n:'Kari Spaner · Frogner Park',r:24}},
  {id:'w14',num:'14',seq:13,act:5,n:'Rooftop at Tjuvholmen',pay:200000,stars:5,kind:'airlift',start:[134,-282],
    node:'ring',tap:'[TAP #14] Kjell T. Ring: What do you mean a blackout chopper took my bond case?! I am a waterfront visionary!',
    sub:'Lift off by helicopter from the Opera House roof, snatch Kjell T. Ring’s bearer-bond briefcase at Tjuvholmen and land in Frogner Park',
    brief:'With Lasse Bestikk flipped, Kjell T. Ring is clearing out his Tjuvholmen penthouse safe before boarding a private boat out of the fjord. Lift off from the Opera House roof in the blackout chopper, drop onto Tjuvholmen quay to snatch Kjell’s bearer-bond briefcase under a 5-star helicopter scramble, and land in Frogner Park.',
    pick:{x:-1590,y:-345,n:'Kjell T. Ring’s Penthouse Quay · Tjuvholmen',r:42},
    land:{x:-2496,y:1532,n:'Kari Spaner · Frogner Park',r:48}},
  {id:'w15',num:'15',seq:14,act:5,n:'Press Deadline 05:00',pay:350000,stars:5,kind:'stops',lim:280,start:[-4675,6060],car:'ringgt',trophy:'ring',epilogue:true,
    npc:{x:-243,y:486,n:'Kjetil Østli',pickStep:0},
    node:'ostli',tap:'[TAP #15] Kjetil Østli: Front page locked in Akersgata 55: "POLITI, RØVER & FJORDVASK". Even Aslak Nore admits the street had the receipts — roll the presses!',
    sub:'Race Kjell T. Ring’s seized Gold GT from Holmenkollen through a 5-star Delta blockade to Kjetil Østli & Aslak Nore in Akersgata 55 before 05:00, then escape at Bygdøynes',
    brief:'04:55 AM. Aslak Henlegg threw every 5-star Delta SUV, roadblock unit and searchlight chopper across Oslo to stop the files reaching the morning papers. Tear down from Holmenkollen in Kjell T. Ring’s seized Gold GT, deliver the full Fjordvask dossier to Kjetil Østli and Aslak Nore at the Akersgata 55 press desk before the 05:00 rotary press deadline, then vanish out the fjord from Bygdøynes Pier.',
    pts:[
      {x:-245,y:485,n:'Kjetil Østli & Aslak Nore · Akersgata 55',r:24,stars:5,msg:'Dossier delivered to Akersgata 55! Presses rolling — escape to Bygdøynes Pier!'},
      {x:-2745,y:-685,n:'Dawn Boat · Bygdøynes Pier',r:24}]},

  // OFF-BOARD LOCATION MYSTERY: MAJA GRANLUND (LITTERATURHUSET) & LARS DEHLI / RICHARD ERIKSEN (OSLO PLAZA) (act -8, offBoard:true — never shown on Tavla!)
  {id:'d1',num:'D1',seq:-1,act:-8,offBoard:true,locOver:'Wergelandsveien 29 · Litteraturhuset',n:'The Key-Novel at Litteraturhuset',pay:165000,stars:3,kind:'stops',lim:215,start:[-1152,1215],car:'stealth',
    npc:{x:-1152,y:1215,n:'Maja Granlund',pickStep:0},
    tap:'[LIT #01] Maja Granlund: Let Oslo argue whether the psychologist is Lars Dehli from Wolfgang Wee or ex-Dagbladet photographer Richard Eriksen — Peder Paragraf only panics over Chapter 4!',
    sub:'Pick up author & jurist Maja Granlund at Litteraturhuset, secure the audiobook master at Sehesteds plass before Paragraf’s couriers, and reach Akersgata 55',
    brief:'After the Brage Prize gala at Litteraturhuset, half of Oslo swears Maja Granlund’s celebrity psychologist is Lars Dehli from Wolfgang Wee Uncut, while old press hands swear it’s former Dagbladet photographer turned psychologist Richard Eriksen. Tjuvholmen is panicking over Chapter 4’s elevator-phobic VIP patient, and since Granlund is a trained jurist whose text is injunction-proof, Peder Paragraf sent couriers to snatch the uncorrected audiobook master instead! Pick Maja up outside Litteraturhuset, grab the master at Sehesteds plass, lose police line-of-sight and deliver it to Akersgata 55.',
    pts:[
      {x:-1152,y:1215,n:'Maja Granlund · Litteraturhuset',r:22,stars:1,msg:'Maja aboard with the sealed proof! Hit Sehesteds plass before Paragraf’s couriers seize the audiobook master!'},
      {x:-705,y:646,n:'Publisher Vault · Sehesteds plass',r:22,stars:3,msg:'Audiobook master secured! Lose police line-of-sight and deliver to Akersgata 55!'},
      {x:-245,y:485,n:'Culture & Crime Desk · Akersgata 55',r:24,needClearLos:true}]},
  {id:'d2',num:'D2',prev:'d1',seq:-1,act:-8,offBoard:true,locOver:'Sonja Henies plass · Oslo Plaza',n:'Wolfgang Uncut · The Three-Hour Cut',pay:210000,stars:3,kind:'intercept',lim:225,start:[274,290],car:'dehli',
    npc:{x:274,y:290,n:'Lars Dehli'},
    tap:'[UNCUT #02] Lars Dehli: Charisma beats competence every single time, as I told Wolfgang — and Ring’s courier took both our three-hour SD card and old 35mm Dagbladet negatives!',
    sub:'With psychologist Lars Dehli riding shotgun from Oslo Plaza, ram the courier who stole the raw 3-hour Wolfgang Wee Uncut SD card and 35mm press negatives in Kvadraturen and reach St. Hanshaugen',
    brief:'Lars Dehli just stepped out of Høyskolen Kristiania after recording a three-hour marathon episode on Wolfgang Wee Uncut covering boardroom psychopaths, sigma brokers and whether Maja Granlund modelled her psychologist on him or ex-Dagbladet photographer Richard Eriksen. Convinced the unedited SD card and an envelope of 1990s Dagbladet 35mm negatives expose Chapter 4’s patient, Kjell T. Ring’s bagman stole both in Kvadraturen! With Dehli riding shotgun in his lowered Zugly Uncut Wagon outside Oslo Plaza, ram the fleeing courier coupé to a standstill and deliver the evidence to St. Hanshaugen!',
    foe:{ty:0,col:[.14,.16,.22],hp:90,v:16.2,spawn:[-319,134],wps:[[-880,488],[-1486,878],[-1938,2228]]},
    dropPt:{x:-548,y:1872,n:'Uncut Podcast Studio · St. Hanshaugen',r:24}},
  {id:'d3',num:'D3',prev:'d2',seq:-1,act:-8,offBoard:true,locOver:'Sonja Henies plass · Oslo Plaza',n:'34 Floors in the Glass Lift',pay:275000,stars:4,kind:'stops',trophy:'dehli',lim:250,start:[274,290],car:'dehli',
    npc:{x:274,y:290,n:'Lars Dehli',pickStep:0},
    tap:'[PLAZA #03] Lars Dehli: Thirty-four floors in Oslo Plaza’s external glass lift — let the panic thought-train roll past, Lasse! Keep the Zugly Uncut Wagon.',
    sub:'Run emergency metacognitive exposure from Oslo Plaza’s glass lift through Operatunnelen under a 4-star pursuit and deliver the confession to Akersgata 55',
    brief:'Lasse Bestikk suffered a full midnight panic attack beside the 34-storey external glass lift at Oslo Plaza, terrified that both Lars Dehli’s Wolfgang Wee Uncut marathon and Richard Eriksen’s old 35mm Dagbladet darkroom archive expose his Chapter 4 Fjordvask confessions. Pick Lars Dehli up at Sonja Henies plass as a 4-star cordon closes in, dive through Operatunnelen using pure metacognitive calm while Bestikk blurts out the Sehesteds plass hush payments, break police line-of-sight and deliver the scoop to Akersgata 55 to unlock the Zugly Uncut Wagon!',
    pts:[
      {x:274,y:290,n:'Lars Dehli · Oslo Plaza Glass Lift',r:22,stars:3,msg:'Dehli aboard at Oslo Plaza! Dive into Operatunnelen and keep your pulse steady!'},
      {x:210,y:-265,n:'Operatunnelen Portal',r:42,needTun:true,stars:4,msg:'Inside Operatunnelen — thought-train passing! Break line-of-sight and hit Akersgata 55!'},
      {x:-245,y:485,n:'Morning Press · Akersgata 55',r:24,needClearLos:true}]},

  // OFF-BOARD LITERARY STREET STORYLINE: OLLI LØVSTAD · DA VI VAR UNGE (act -9, offBoard:true — Tøyen Torg, Brugata, Jordal & Nationaltheatret)
  {id:'y1',num:'Y1',seq:-1,act:-9,offBoard:true,locOver:'Tøyen Torg & Brugata · Da vi var unge',n:'Lowercase Nights on Brugata',pay:160000,stars:2,kind:'stops',lim:215,start:[1325,920],car:'olli',
    npc:{x:1325,y:920,n:'Olli Løvstad',pickStep:0},
    tap:'[UNGE #01] Olli Løvstad: no periods bro only wet tram tracks in brugata and three spiral notebooks marco hid behind the kebab freezer before henlegg swept the block',
    sub:'Pick up 19-year-old author Olli Løvstad at Tøyen Torg, rescue Marco’s spiral notebooks in Brugata, cut through Operatunnelen and deliver the pages to Sehesteds plass',
    brief:'Nineteen-year-old Olli Løvstad wrote "Da vi var unge" in short, lowercase bursts without periods on night buses between Tøyen, Grønland and Brugata — capturing brotherhood, kebab-kiosk warmth and friends lost before twenty. Tonight Deputy Chief Henlegg’s gang unit is raiding Vaterland hoping to use Olli’s raw notebooks as a street informant map against his childhood brother Marco. Pick Olli up at Tøyen Torg, grab the three spiral notebooks in Brugata, dive through Operatunnelen to shake the patrol, and deliver the manuscript clean to Sehesteds plass.',
    pts:[
      {x:1325,y:920,n:'Olli Løvstad · Tøyen Torg',r:22,stars:1,msg:'Olli aboard at Tøyen Torg! Hit Brugata for Marco’s spiral notebooks!'},
      {x:355,y:465,n:'Kebab-Shop Locker · Brugata',r:22,stars:2,msg:'Lowercase notebooks secured! Cut through Operatunnelen to lose Henlegg’s patrol!'},
      {x:210,y:-265,n:'Operatunnelen Portal',r:42,needTun:true,stars:2,msg:'Patrol lost in Operatunnelen — deliver the pages to Sehesteds plass!'},
      {x:-705,y:646,n:'Typesetter Desk · Sehesteds plass',r:24,needClearLos:true}]},
  {id:'y2',num:'Y2',prev:'y1',seq:-1,act:-9,offBoard:true,locOver:'Tøyen Torg & Jordal · Da vi var unge',n:'Before Sixteen · Tøyen to Jordal',pay:205000,stars:3,kind:'tail',lim:225,start:[1325,920],car:'olli',
    npc:{x:1325,y:920,n:'Olli Løvstad'},
    tap:'[UNGE #02] Olli Løvstad: sindre snusk puts burners in sixteen-year-old hands outside tøyen t-bane — keep lights off and get ivor inside jørgen’s boxing gym',
    sub:'With headlights OFF (L) at Tøyen Torg, shadow Sindre Snusk’s night recruiter across Grønland toward Jordal so sixteen-year-old Ivor makes it safely inside the boxing gym',
    brief:'After "Da vi var unge" won the Booksellers’ Prize, every kid at Tøyen T-bane quotes Olli’s pages — and Sindre Snusk hates losing sixteen-year-old runners to books and boxing gloves. Tonight Snusk’s recruiter coupe is circling Tøyen and Grønland trying to pull young Ivor back onto a scooter shift. Switch headlights OFF (L) in the Brugata Fragment Coupé, shadow the recruiter discreetly from Tøyen Torg across Grønland to Jordal without spooking him, and hand the proof to Jørgen «Jordal» so Ivor walks free.',
    foeStart:[1235,845],foeCol:[.10,.11,.15],foeV:13.4,
    wps:[[842,194],[1410,740],[1854,-92]]},
  {id:'y3',num:'Y3',prev:'y2',seq:-1,act:-9,offBoard:true,locOver:'Sehesteds plass & Nationaltheatret · Da vi var unge',n:'Opening Night at Nationaltheatret',pay:270000,stars:4,kind:'stops',trophy:'olli',lim:250,start:[-705,646],car:'olli',
    npc:{x:-705,y:646,n:'Olli Løvstad',pickStep:0},
    tap:'[UNGE #03] Olli Løvstad: full house at nationaltheatret while marco slips out past bygdøynes — we wrote our own ending in oslo tonight. keep the brugata coupé',
    sub:'Pick up Olli Løvstad at Sehesteds plass on premiere night, drop the final script at Nationaltheatret under a 4-star pursuit and get Marco safely to Bygdøynes Pier',
    brief:'Premiere night for the stage adaptation of "Da vi var unge" at Nationaltheatret — every critic, minister and Grønland kid in the same velvet hall. Outside Sehesteds plass, Aslak Henlegg’s squad is waiting with a subpoena to detain Marco before curtain call. Pick Olli Løvstad up at the publisher’s gate, drop the uncut premiere script at Nationaltheatret’s stage door as a 4-star pursuit erupts, break police line-of-sight across the west side, and get Marco safely onto the dawn boat at Bygdøynes Pier to unlock the Brugata Fragment Coupé!',
    pts:[
      {x:-705,y:646,n:'Olli Løvstad · Sehesteds plass',r:22,stars:3,msg:'Olli & Marco aboard! Drop the premiere script at Nationaltheatret!'},
      {x:-880,y:488,n:'Stage Door · Nationaltheatret',r:24,stars:4,msg:'Curtain going up at Nationaltheatret! Shake the 4-star pursuit and get Marco to Bygdøynes Pier!'},
      {x:-2745,y:-685,n:'Marco’s Dawn Boat · Bygdøynes Pier',r:24,needClearLos:true}]}];

CHAPTERS.forEach((c,i)=>c.order=i);

let W=null;

const isVanHijack=ch=>!!(ch?.hijack||ch?.kind==='omar_revenge');
const visibleForPersona=ch=>!(C.isFemalePersona?.()&&isVanHijack(ch));
const boardChapters=()=>CHAPTERS.filter(c=>!c.offBoard&&visibleForPersona(c));
function clearedCount(){return CHAPTERS.filter(c=>visibleForPersona(c)&&mem.wire.done[c.id]).length}
function boardClearedCount(){return boardChapters().filter(c=>mem.wire.done[c.id]).length}
function storyClearedMax(){return Math.max(0,...CHAPTERS.filter(c=>c.seq>=0&&mem.wire.done[c.id]).map(c=>c.seq+1))}
function isUnlocked(ch){
  if(!visibleForPersona(ch))return false;
  if(ch.prev){
    const p=CHAPTERS.find(x=>x.id===ch.prev);
    return!p||!visibleForPersona(p)?(!p?.prev||isUnlocked(p)):!!mem.wire.done[ch.prev];
  }
  if(ch.seq<=0)return true;
  for(let s=ch.seq-1;s>=0;s--){
    const prev=CHAPTERS.find(x=>x.seq===s);
    if(prev&&visibleForPersona(prev))return!!mem.wire.done[prev.id];
  }
  return true;
}
const FEMALE_WIRE_PREF={
  ronja:['h1','h2','h3','p1','p3','w1','w2','w7','w8','w12'],
  monica:['d1','d3','h1','h2','p1','p3','w2','w7','w8'],
  vibeke:['p1','p3','h1','h2','h3','w1','w2','w7','w8','w15'],
  baby:['v1','v3','a2','a3','w4','w7','w8'],
  astrid:['v1','v3','l1','l3','w4','w6','w7','w14'],
  kari:['w1','w2','w3','w4','w6','w7','w8','w10','w12','w14','w15']};
function nextChapter(){
  if(C.isFemalePersona?.()){
    const prefs=FEMALE_WIRE_PREF[mem.persona]||[];
    for(const id of prefs){
      const ch=CHAPTERS.find(c=>c.id===id);
      if(ch&&visibleForPersona(ch)&&!mem.wire.done[ch.id]&&isUnlocked(ch))return ch;
    }
    return boardChapters().find(c=>!mem.wire.done[c.id]&&c.kind!=='intercept'&&c.kind!=='omar_hunt'&&c.kind!=='vice_cross'&&isUnlocked(c))||boardChapters().find(c=>!mem.wire.done[c.id]&&isUnlocked(c))||boardChapters()[0];
  }
  return CHAPTERS.find(c=>c.seq>=0&&!mem.wire.done[c.id])||CHAPTERS.find(c=>!c.offBoard&&!mem.wire.done[c.id])||boardChapters()[boardChapters().length-1];
}
function nextOmarChapter(){const pool=CHAPTERS.filter(c=>c.act===0&&visibleForPersona(c));return pool.find(c=>!mem.wire.done[c.id])||pool[0]||nextChapter()}
function nextSturlaChapter(){return CHAPTERS.find(c=>c.act===-1&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-1)||CHAPTERS[0]}
function nextAriChapter(){return CHAPTERS.find(c=>c.act===-2&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-2)||CHAPTERS[0]}
function nextOstliChapter(){return CHAPTERS.find(c=>c.act===-3&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-3)||CHAPTERS[0]}
function nextPederChapter(){return CHAPTERS.find(c=>c.act===-4&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-4)||CHAPTERS[0]}
function nextJorgenChapter(){return CHAPTERS.find(c=>c.act===-5&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-5)||CHAPTERS[0]}
function nextRonjaChapter(){return CHAPTERS.find(c=>c.act===-6&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-6)||CHAPTERS[0]}
function nextViceChapter(){return CHAPTERS.find(c=>c.act===-7&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-7)||CHAPTERS[0]}
function nextDehliChapter(){return CHAPTERS.find(c=>c.act===-8&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-8)||CHAPTERS[0]}
function nextOlliChapter(){return CHAPTERS.find(c=>c.act===-9&&!mem.wire.done[c.id])||CHAPTERS.find(c=>c.act===-9)||CHAPTERS[0]}
const payOf=ch=>Math.round(ch.pay*(mem.choices?.whip_leak==='frank'?1.15:1)*((mem.choices?.vice_1986==='pastell86'||mem.persona==='preben'||mem.persona==='astrid')&&(ch.act===-7||ch.kind==='fjord'||ch.kind==='fjord_vice'||ch.kind==='vice_cross')?1.2:1)*((mem.choices?.brage_psy==='eriksen'||mem.persona==='monica'||mem.persona==='vibeke'||mem.persona==='ostli')&&(ch.act===-3||ch.act===-6||ch.act===-8)?1.15:1)*(mem.persona==='ronja'&&mem.pActs?.gullCareer==='book'&&(ch.act===-3||ch.act===-6||ch.act===-8)?1.2:1)*(mem.persona==='ronja'&&mem.pActs?.hannahFame&&(ch.act===-3||ch.act===-6||ch.act===-8)?1.2:1)*(mem.persona==='olli'&&(ch.act===-9||ch.act===-5||ch.act===-2)?1.2:1)*(mem.persona==='olli'&&mem.pActs?.olliArc==='stage'&&(ch.act===-9||ch.act===-8||ch.act===-3)?1.2:1));
function reset(){const had=!!W?.ch?.vice86;W=null;if(had)C.setTempVice?.(false)}
const findWireCar=id=>city.idle.find(c=>c.wireId===id);
const isWireCarSunk=id=>!!city.sunk?.some(c=>c.wireId===id);

// ---------- Spawn helper for chapter starting vehicles
function makeChapterCar(kind){
  if(kind==='omar')return{ty:0,c:[.06,.16,.12],br:0,dark:true,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'501 G Wolf Coupé'};
  if(kind==='vice')return{ty:0,c:[.96,.97,.99],br:0,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'’86 Blanco GT',wireId:'vicecar'};
  if(kind==='ronja')return{ty:0,c:[.06,.07,.10],br:0,dark:true,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Salander Night Coupé'};
  if(kind==='olli')return{ty:0,c:[.14,.20,.28],br:0,dark:true,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Brugata Fragment Coupé'};
  if(kind==='dehli')return{ty:1,c:[.14,.11,.18],br:0,dark:true,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Zugly Uncut Wagon'};
  if(kind==='ari')return{ty:0,c:[.34,.12,.48],br:0,dark:true,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Løkka 30. Aug Coupé'};
  if(kind==='aritaxi')return{ty:3,c:[.10,.11,.14],br:0,grip:1.25,turbo:true,q:C.SPORTS_Q,label:'tuned getaway car',noirBody:100};
  if(kind==='ostli')return{ty:0,c:[.05,.06,.08],br:0,dark:true,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Tveita Svart RS'};
  if(kind==='peder')return{ty:0,c:[.12,.22,.38],br:0,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Paragraf Executive GT'};
  if(kind==='jordal')return{ty:0,c:[.14,.36,.22],br:0,grip:1.25,turbo:true,q:C.SPORTS_Q,label:'tuned getaway car',noirBody:100,gName:'Jordal Cutty Classic'};
  if(kind==='sturla')return{ty:1,c:[.42,.16,.12],br:0,grip:1.25,turbo:true,q:C.SPORTS_Q,label:'heavy SUV',noirBody:100,gName:'Blindern Field Wagon'};
  if(kind==='under')return{ty:0,c:[.09,.12,.18],br:0,police:true,under:true,grip:1.25,q:C.UNDER_Q,label:'undercover sedan',noirBody:100,gName:'Spaner Unmarked',wireId:'spanercar'};
  if(kind==='ringgt')return{ty:0,c:[.88,.60,.10],br:0,grip:1.25,turbo:true,q:C.PROTO_Q,label:'prototype GT',noirBody:100,gName:'Ring Gold GT'};
  if(kind==='stealth')return{ty:0,c:[.08,.10,.14],br:0,dark:true,grip:1.25,q:C.SPORTS_Q,label:'night sedan',noirBody:100};
  if(kind==='decoy')return{ty:0,c:[.90,.08,.14],br:0,q:C.SPORTS_Q,label:'getaway car',noirBody:100,wireId:'decoy'};
  if(kind==='sports')return{ty:0,c:[.10,.14,.24],br:0,q:C.SPORTS_Q,label:'tuned getaway car',noirBody:100};
  if(kind==='suv')return{ty:1,c:[.08,.09,.12],br:0,label:'heavy SUV',noirBody:100};
  return{ty:0,c:[.14,.18,.26],br:0,q:C.SPORTS_Q,label:'night sedan',noirBody:100};
}

// ---------- Start menu: Campaign list & Interactive Corkboard ("Tavla")
function renderList(box){
  box.textContent='';
  const bar=el('div','wireIntro');
  const bChs=boardChapters(),doneN=boardClearedCount(),nxt=nextChapter();
  const txt=el('div','');
  txt.append(el('strong','','Line 0 · Ring, Oslo Vice ’86, Løvebakken, Paragraf, 501 G, Jordal, Ari, Sturla & Østli vs. Nore'),el('small','',`${doneN} / ${bChs.length} ${tr('chapters cleared')}`));
  const bBtn=el('button','boardBtn','The Wire Board');bBtn.type='button';
  bBtn.onclick=()=>openBoard();
  bar.append(txt,bBtn);box.append(bar);

  for(const act of ACTS){
    const actChs=CHAPTERS.filter(x=>x.act===act.id&&visibleForPersona(x));
    if(!actChs.length)continue;
    const hdr=el('div','actHdr');
    hdr.append(el('b','',tr(act.n)),el('span','',tr(act.place)));
    box.append(hdr);
    for(const ch of actChs){
      const rec=mem.wire.done[ch.id],open=isUnlocked(ch);
      const b=el('button','heist'+((ch.id===nxt.id||ch.id==='v1'||ch.id==='o1'||ch.id==='h1'||ch.id==='s1'||ch.id==='a1'||ch.id==='p1'||ch.id==='l1'||ch.id==='j1')&&!rec?' next':''));b.type='button';
      b.disabled=!st.ready||!open;
      const info=el('div','');
      info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter on Line 0 to unlock this wiretap.'));
      const meta=el('div','meta');
      meta.append(el('span','pay',kr(payOf(ch))),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
      if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
      else if(!open)meta.append(el('span','lock',tr('Locked')));
      b.append(el('b','',ch.num),info,meta);
      b.onclick=()=>briefChapter(ch);
      box.append(b);
    }
  }
}

const NODE_LOC={
  ring:[-1590,-345,'Tjuvholmen'],peder:[-355,425,'Oslo Courthouse'],lasse:[-675,-95,'Oslo City Hall'],aslak:[-315,360,'Sentrum Police'],nore:[-245,485,'Akersgata 55'],
  svein:[-1760,95,'Filipstad Pier'],borre:[858,246,'Grønland'],kari:[904,156,'Grønland Police'],ostli:[-245,485,'Akersgata 55'],
  preben:[-863,3,'Aker Brygge ’86'],ronja:[-459,313,'Stortinget Station'],frank:[-642,333,'Eidsvolls plass · Løvebakken'],
  sindre:[1282,982,'Tøyen'],omar:[561,354,'Vaterland · Dattera'],jorgen:[1854,-92,'Jordal Boxing Gym'],ari:[409,1547,'Markveien 32 · Løkka'],sturla:[-1310,3220,'Blindern']};
const nodeCoords=id=>NODE_LOC[id]||NODE_LOC.kari;

function openBoard(focusId,onBack){
  const wasPlaying=st.playing,wasHold=st.hold;if(wasPlaying)st.hold=true;
  if(focusId)mem.wire.sel=focusId;
  const maxIdx=storyClearedMax();
  const closeBoard=()=>{
    $('card')?.classList.remove('boardCard');
    if(onBack){onBack();return}
    card(null);if(wasPlaying)st.hold=wasHold&&!st.map;
  };
  const draw=()=>{
    const t0=performance.now();
    card(c=>{
      c.classList.add('boardCard');
      c.append(
        el('p','over','Project Cross · Grønland Basement Wiretap'),
        el('h2','','The Wire Board · Line 0'),
        el('p','dim',`${boardClearedCount()} / ${boardChapters().length} ${tr('chapters cleared')} · ${tr('Click any suspect or official to inspect intercepted wiretaps.')}`));

      const wrap=el('div','cork');
      const svgNS='http://www.w3.org/2000/svg',svg=document.createElementNS(svgNS,'svg');
      svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
      const byId=Object.fromEntries(NODES.map(n=>[n.id,n]));
      for(const[aId,bId]of EDGES){
        const a=byId[aId],b=byId[bId];if(!a||!b)continue;
        const rev=maxIdx>=Math.max(a.at,b.at);
        const ln=document.createElementNS(svgNS,'line');
        ln.setAttribute('x1',a.x);ln.setAttribute('y1',a.y);ln.setAttribute('x2',b.x);ln.setAttribute('y2',b.y);
        const col=aId==='preben'||bId==='preben'?'rgba(0,240,255,.88)':(aId==='ronja'&&bId==='frank')||(aId==='frank'&&bId==='ronja')?'rgba(244,63,94,.95)':(aId==='ostli'&&bId==='nore')||(aId==='nore'&&bId==='ostli')?'rgba(253,224,71,.95)':aId==='ronja'||bId==='ronja'?'rgba(244,63,94,.84)':aId==='frank'||bId==='frank'?'rgba(167,139,250,.82)':aId==='peder'||bId==='peder'?'rgba(56,189,248,.84)':aId==='jorgen'||bId==='jorgen'?'rgba(74,222,128,.82)':aId==='nore'||bId==='nore'?'rgba(163,230,53,.80)':aId==='ostli'||bId==='ostli'?'rgba(253,224,71,.80)':aId==='ari'||bId==='ari'?'rgba(232,121,249,.82)':aId==='omar'||bId==='omar'?'rgba(55,214,122,.78)':aId==='sturla'||bId==='sturla'?'rgba(251,146,60,.82)':'rgba(239,68,68,.72)';
        ln.setAttribute('stroke',rev?col:'rgba(148,163,184,.18)');
        ln.setAttribute('stroke-width',rev?'0.65':'0.35');
        if(!rev)ln.setAttribute('stroke-dasharray','1.4 1.4');
        svg.append(ln);
      }
      wrap.append(svg);

      for(const nd of NODES){
        const open=maxIdx>=nd.at;
        const p=el('button','pinNode'+(mem.wire.sel===nd.id?' on':'')+(!open?' locked':''));p.type='button';
        p.style.left=nd.x+'%';p.style.top=nd.y+'%';
        p.style.setProperty('--nc',open?nd.col:'#475569');
        const dot=el('i',''),nm=el('strong','',open?nd.n:'???'),rl=el('small','',open?tr(nd.role):tr('Classified'));
        if(open)nm.setAttribute('data-notr','1');
        p.append(dot,nm,rl);
        p.onclick=()=>{
          if(!open)return;
          mem.wire.sel=nd.id;keep();
          if(nd.id==='omar'&&typeof Sound!=='undefined')Sound.omar?.(.85);
          if((nd.id==='preben'||nd.id==='sturla'||nd.id==='ari'||nd.id==='ostli'||nd.id==='nore'||nd.id==='peder'||nd.id==='jorgen'||nd.id==='ronja'||nd.id==='frank')&&typeof Sound!=='undefined')Sound.radio?.();
          draw();
        };
        wrap.append(p);
      }
      c.append(wrap);

      const sel=byId[mem.wire.sel]||NODES[0],selOpen=maxIdx>=sel.at,loc=nodeCoords(sel.id);
      const box=el('div','tapDossier');
      const hd=el('div','tapHead');
      const titleEl=el('strong','',selOpen?sel.n:tr('Classified'));
      if(selOpen)titleEl.setAttribute('data-notr','1');
      hd.append(titleEl,el('span','',selOpen?tr(sel.org)+' · '+tr(loc[2]):''));
      box.append(hd,el('p','',selOpen?tr(sel.bio):tr('Clear more chapters on Line 0 to identify this link.')));

      const taps=boardChapters().filter(ch=>ch.node===sel.id&&(mem.wire.done[ch.id]||(ch.seq<=0&&sel.at===0&&(!/^[osapljhv][23]$/.test(ch.id)||ch.id==='p2'||ch.id==='h2'))));
      if(selOpen&&taps.length){
        const ul=el('div','tapLogs');
        for(const t of taps)ul.append(el('div','tapLine',tr(t.tap)));
        box.append(ul);
      }
      c.append(box);

      const B=el('div','btns');
      const nxt=sel.id==='preben'?nextViceChapter():sel.id==='omar'?nextOmarChapter():sel.id==='sturla'?nextSturlaChapter():sel.id==='ari'?nextAriChapter():sel.id==='ostli'||sel.id==='nore'?nextOstliChapter():sel.id==='peder'?nextPederChapter():sel.id==='jorgen'?nextJorgenChapter():sel.id==='ronja'||sel.id==='frank'?nextRonjaChapter():nextChapter();
      if(st.ready&&nxt&&(!wasPlaying||S.mode==='free')){
        const go=el('button','pri');
        go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`));
        go.onclick=()=>{if(st.map)O.act.map(false);card(null);briefChapter(nxt)};
        B.append(go);
      }
      if(selOpen&&wasPlaying&&S.mode==='free'&&C.plotGpsTo){
        const gp=el('button','sec','GPS Route');gp.type='button';
        gp.onclick=()=>{card(null);st.hold=false;C.plotGpsTo(loc[0],loc[1],sel.n)};
        B.append(gp);
      }
      if(selOpen&&C.openTalkWith){
        const tk=el('button','sec','Ask About …');tk.type='button';
        tk.onclick=()=>C.openTalkWith(sel.id,()=>openBoard(sel.id,onBack));
        B.append(tk);
      }
      if(sel.id==='preben'){
        const fm=el('button','sec','FM 7 · Oslo Vice ’86');fm.type='button';
        fm.onclick=()=>C.toggleFm?.(7);
        const vs=el('button','sec',C.viceOn?.()?'1986 Vice Sky: ON':'1986 Vice Sky: OFF');vs.type='button';
        vs.onclick=()=>{C.toggleViceMode?.();draw()};
        B.append(fm,vs);
      }else if(sel.id==='omar'){
        const wh=el('button','sec','Whistle in the dark');wh.type='button';
        wh.onclick=()=>{if(typeof Sound!=='undefined')Sound.omar?.(1)};
        const fm=el('button','sec','501 G Radio');fm.type='button';
        fm.onclick=()=>C.toggleFm?.(5);
        B.append(wh,fm);
      }else if(sel.id==='sturla'){
        const eia=el('button','sec','FM 4: Harald Eia');eia.type='button';
        eia.onclick=()=>C.tuneSkravleMatch?.('Harald Eia',true);
        const wil=el('button','sec','FM 4: Free Willy');wil.type='button';
        wil.onclick=()=>C.tuneSkravleMatch?.('Free Willy',true);
        B.append(eia,wil);
      }else if(sel.id==='ari'){
        const fm=el('button','sec','Løkka FM · Ari');fm.type='button';
        fm.onclick=()=>C.toggleFm?.(6);
        const aug=el('button','sec','Oslo, 30. aug');aug.type='button';
        aug.onclick=()=>C.tuneAri?.('Oslo, 30. aug',true);
        B.append(fm,aug);
      }else if(sel.id==='ostli'||sel.id==='nore'){
        const pr=el('button','sec','FM 4: Politi og røver!');pr.type='button';
        pr.onclick=()=>C.tuneSkravleMatch?.('Politi og røver',true);
        const fp=el('button','sec','Akersgata Press');fp.type='button';
        fp.onclick=()=>{card(null);C.openFrontPage?.({paper:sel.id==='nore'?'vg':'aften'},()=>openBoard(sel.id,onBack))};
        B.append(pr,fp);
      }else if(sel.id==='jorgen'){
        const tm=el('button','sec','FM 6: Thorvald Meyers Sønner');tm.type='button';
        tm.onclick=()=>C.tuneAri?.('Thorvald Meyers Sønner',true);
        B.append(tm);
      }else if(sel.id==='ronja'||sel.id==='frank'){
        const fp=el('button','sec','Akersgata Press');fp.type='button';
        fp.onclick=()=>{card(null);C.openFrontPage?.({paper:sel.id==='frank'?'vg':'aften'},()=>openBoard(sel.id,onBack))};
        B.append(fp);
      }
      const cl=el('button','sec','Close');cl.onclick=closeBoard;B.append(cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeBoard();return true}
        if((k==='Enter'||k==='Space')&&document.activeElement?.tagName==='BUTTON'&&!document.activeElement.classList.contains('pri'))return false;
        if((k==='Enter'||k==='Space')&&(!wasPlaying||S.mode==='free')&&st.ready&&nxt&&performance.now()-t0>220){if(st.map)O.act.map(false);card(null);briefChapter(nxt);return true}
      };
    });
  };
  draw();
  return true;
}

// ---------- Briefing, Launch, Step, 3D NPC Rendering & Finale Epilogue
function briefChapter(ch){
  if(!st.ready)return;
  if(!visibleForPersona(ch))ch=nextChapter();
  G.launchTok=(G.launchTok||0)+1;self.OSLO_NOIR_API?.stopGpsFollow?.(true);G.raid=null;G.gull=null;C.ensurePlaces();
  if(!st.playing)G.unplaced=true;
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  if(st.map)O.act.map(false);
  clearPursuit();G.heist=null;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;G.jump=null;
  pl.wait=pl.ride=null;pl.busy=0;document.body.classList.remove('ride','ptp');
  W={ch};S.mode='wbrief';
  enter();st.hold=true;panel(null);
  if(ch.omarCode&&typeof Sound!=='undefined')Sound.omar?.(.85);
  const rec=mem.wire.done[ch.id],act=ACTS.find(a=>a.id===ch.act),t0=performance.now();
  card(c=>{
    c.classList.remove('boardCard');
    c.append(
      el('p','over',`${tr(ch.offBoard?ch.locOver||'Litteraturhuset & Oslo Plaza':act?.n||'Line 0')} · ${ch.num} · `+'★'.repeat(ch.stars)),
      el('h2','',ch.n),
      el('p','ask',tr('Payout')+': '+kr(payOf(ch))+(rec?' · '+tr('Best time')+': '+fmt(rec.t):'')+(ch.omarCode?' · '+tr('501 Code: Zero civilian hits'):'')+(ch.skrMatch?' · FM 4: '+ch.skrMatch:ch.ariMatch?' · FM 6: '+ch.ariMatch:'')),
      el('p','rules',ch.brief),
      el('div','tapLine',ch.tap));
    const B=el('div','btns'),go=el('button','pri'),bk=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Start chapter'));
    go.onclick=()=>startChapter(ch);bk.onclick=()=>C.backToStreet?C.backToStreet():toMenu();
    if(ch.offBoard){
      const lb=el('button','sec',ch.act===-9?'Tøyen Torg':ch.id==='d1'?'Litteraturhuset':'Oslo Plaza');
      lb.onclick=()=>ch.act===-9?C.openOlliHub?.():ch.id==='d1'?C.openLitteraturhusetHub?.():C.openPlazaHub?.();
      B.append(go,lb,bk);
    }else{
      const bd=el('button','sec','The Wire Board');
      bd.onclick=()=>openBoard(ch.node,()=>briefChapter(ch));
      B.append(go,bd,bk);
    }
    c.append(B);
    return k=>{
      if(k==='Escape'&&performance.now()-t0>200){C.backToStreet?C.backToStreet():toMenu();return true}
      if((k==='Enter'||k==='Space')&&document.activeElement?.tagName==='BUTTON'&&!document.activeElement.classList.contains('pri'))return false;
      if((k==='Enter'||k==='Space')&&performance.now()-t0>250){startChapter(ch);return true}
    };
  });
}

function startChapter(ch){
  if(!visibleForPersona(ch))ch=nextChapter();
  G.launchTok=(G.launchTok||0)+1;G.unplaced=false;self.OSLO_NOIR_API?.stopGpsFollow?.(true);G.raid=null;G.gull=null;
  C.ensurePlaces();
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  if(st.map)O.act.map(false);
  $('card')?.classList.remove('boardCard');
  clearPursuit();card(null);panel(null);
  pl.wait=pl.ride=null;pl.busy=0;document.body.classList.remove('ride','ptp');
  G.heist=null;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.omar=null;G.sturla=null;G.ari=null;G.ostli=null;G.jump=null;G.body=100;
  S.mode='wire';st.hold=false;st.free=null;st.zoom=1;
  enter();
  pl.reset();city.clear();O.restock();city.siren=false;O.noirTeleport=true;
  if(ch.vice86){
    C.setTempVice?.(true);
    if((mem.fm|0)>0&&(mem.fm|0)!==7)C.toggleFm?.(7,true);
  }else{
    C.setTempVice?.(false);
    st.light=2;st.wx=ch.kind==='fjord'?2:(mem.vice?0:1);st.snow=false;O.showLayer?.();
  }
  armPlayerHooks();

  const shops=C.SHOPS();
  const mkNpc=raw=>{
    if(!raw)return null;
    const q={...raw,...snapRoad(raw.x,raw.y,120),n:raw.n,pickStep:raw.pickStep,aboard:false};
    q.x+=Math.sin(q.a)*2.6;q.y-=Math.cos(q.a)*2.6;
    return q;
  };
  const npc=mkNpc(ch.npc),npc2=mkNpc(ch.npc2);
  let rival=null;
  if(ch.rival){
    const rs=snapRoad(ch.rival.spawn[0],ch.rival.spawn[1],160),rwps=ch.rival.wps.map(p=>snapRoad(p[0],p[1],180));
    rival={x:rs.x,y:rs.y,z:0,a:rs.a,vx:0,vy:0,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty:ch.rival.ty,c:ch.rival.col.slice(),hp:120,maxHp:120,topV:ch.rival.v,wps:rwps,wi:0,rt:null,ri:0,rtT:.05,n:ch.rival.n,noWrap:true,done:false};
  }
  W={ch,t:0,lim:ch.lim||0,step:0,spook:0,lostT:0,peil:0,warnT:0,whistleT:1.2,foe:null,foes:[],pts:[],crates:[],rodeTransit:false,origin:null,npc,npc2,rival,rboat:null,pier:null,slip:null};

  if(ch.ariMatch&&(mem.fm|0)>0){
    C.tuneAri?.(ch.ariMatch,false);
    if(ch.omarCode&&typeof Sound!=='undefined')Sound.omar?.(.9);
  }else if(ch.skrMatch&&(mem.fm|0)>0){
    C.tuneSkravleMatch?.(ch.skrMatch,false);
    if(ch.omarCode&&typeof Sound!=='undefined')Sound.omar?.(.9);
  }else if(ch.omarCode){
    if(typeof Sound!=='undefined')Sound.omar?.(1);
    if(ch.act===0&&(mem.fm|0)>0&&(mem.fm|0)!==5)C.tuneKs1?.();
  }

  if(ch.kind==='omar_hunt'){
    const s=snapRoad(ch.start[0],ch.start[1],150);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,puff:1,car:makeChapterCar(ch.car)});
    W.foes=ch.foes.map(f=>{
      const fs=snapRoad(f.spawn[0],f.spawn[1],160),wps=f.wps.map(p=>snapRoad(p[0],p[1],180));
      return{x:fs.x,y:fs.y,z:0,a:fs.a,vx:0,vy:0,v:12,om:0,br:0,roll:0,pitch:0,tun:false,ty:f.ty,c:f.col.slice(),hp:f.hp,maxHp:f.hp,topV:f.v,wps,wi:0,rt:null,ri:0,rtT:.05,n:f.n,done:false};
    });
    setRadio(ch.radioStart||'KINGSKURKONE IS COMING! Three of Sindre Snusk’s stash cars are bolting — ram all three!',true);
  }
  else if(ch.kind==='omar_revenge'){
    const s=snapRoad(ch.start[0],ch.start[1],150),pk=snapRoad(ch.pickup.x,ch.pickup.y,140);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:Math.atan2(pk.y-s.y,pk.x-s.x),vx:0,vy:0,om:0,jump:true,puff:1,car:makeChapterCar(ch.car)});
    W.pickup={...ch.pickup,x:pk.x,y:pk.y};
    const sh=shops.find(w=>w.id===ch.dropShop)||shops[2];
    W.drop={x:sh.x,y:sh.y,n:sh.n,r:16,shopId:sh.id};
    setRadio('KingSkurkOne jumped the 4th-floor balcony at St. Hanshaugen — pick him up in the courtyard!',true);
  }
  else if(ch.kind==='stops'){
    const s=snapRoad(ch.start[0],ch.start[1],160);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:s.a,vx:0,vy:0,om:0,jump:true,puff:1,car:makeChapterCar(ch.car)});
    city.siren=!!(pl.car.police&&!pl.car.dark);
    W.pts=ch.pts.map(p=>{
      if(p.shopId){const sh=shops.find(w=>w.id===p.shopId)||shops[0];return{...p,x:sh.x,y:sh.y,n:sh.n}}
      if(p.needTun)return{...p};
      const q=snapRoad(p.x,p.y,150);return{...p,x:q.x,y:q.y};
    });
    if(ch.id==='w3')addHeat(3,'Decoy coupé speeding from Youngstorget — all units pursue!',3);
    else if(ch.id==='w15'){
      mem.spikes=Math.max(mem.spikes||0,3);mem.smoke=Math.max(mem.smoke||0,3);keep();
      addHeat(5,'Code Red from Deputy Chief Henlegg! Stop that Gold GT before it reaches Akersgata!',5);
    }else setRadio(ch.tap,true);
  }
  else if(ch.kind==='tail'){
    const s=snapRoad(ch.start[0],ch.start[1],150),fs=snapRoad(ch.foeStart[0],ch.foeStart[1],150);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:Math.atan2(fs.y-s.y,fs.x-s.x),vx:0,vy:0,om:0,jump:true,puff:1,car:makeChapterCar(ch.car||'stealth')});
    const wps=ch.wps.map(p=>snapRoad(p[0],p[1],160));
    W.foe={x:fs.x,y:fs.y,z:0,a:fs.a,vx:0,vy:0,v:9,om:0,br:0,roll:0,pitch:0,tun:false,ty:0,c:ch.foeCol.slice(),hp:120,maxHp:120,topV:ch.foeV||13.4,wps,wi:0,rt:null,ri:0,rtT:.05,noWrap:true,done:false};
    setRadio('Keep headlights OFF (L) and stay 35–175 m behind target vehicle',true);
  }
  else if(ch.kind==='fjord'){
    Fn.resetBoats?.();
    if(!Fn.boardBoat?.('tj1')){pl.place(ch.start[0],ch.start[1]);pl.jump=true;G.autoBoat=true}else{pl.jump=true;G.autoBoat=false}
    W.crates=ch.crates.map(c=>({...c,done:false}));
    W.drop={...ch.drop};
    addHeat(3,'Unlit boat off Filipstad in the fog — Harbour Police alerted',3);
  }
  else if(ch.kind==='fjord_vice'){
    Fn.resetBoats?.();C.tuneViceBoats?.(true);
    const bid=ch.boatId||'ab1';
    if(!Fn.boardBoat?.(bid)){pl.place(ch.start[0],ch.start[1]);pl.jump=true;G.autoBoat=true}else{pl.jump=true;G.autoBoat=false}
    if(Fn.boat){Fn.boat.maxV=ch.boatV||19.5;Fn.boat.acc=11.8;Fn.boat.c=[.96,.97,.99]}
    W.crates=ch.crates.map(c=>({...c,done:false}));
    W.drop={...ch.drop};
    if(ch.rboat)W.rboat={x:ch.rboat.x,y:ch.rboat.y,a:-1.5,v:ch.rboat.v||15.5,n:ch.rboat.n,wps:ch.rboat.wps,wi:0,wake:0,caught:false};
    addHeat(ch.stars>=5?4:3,ch.stars>=5?'Midsummer offshore alert! All Harbour Police & chopper units converge on Oslofjorden!':'High-speed offshore Scarab roaring out of Aker Brygge Marina!',ch.stars>=5?5:3);
  }
  else if(ch.kind==='vice_cross'){
    const s=snapRoad(ch.start[0],ch.start[1],160),fs=snapRoad(ch.foe.spawn[0],ch.foe.spawn[1],160);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:Math.atan2(fs.y-s.y,fs.x-s.x),vx:0,vy:0,om:0,jump:true,puff:1,car:makeChapterCar(ch.car||'vice')});
    const wps=ch.foe.wps.map(p=>snapRoad(p[0],p[1],180));
    W.foe={x:fs.x,y:fs.y,z:0,a:fs.a,vx:0,vy:0,v:11.5,om:0,br:0,roll:0,pitch:0,tun:false,ty:ch.foe.ty,c:ch.foe.col.slice(),hp:ch.foe.hp,maxHp:ch.foe.hp,topV:ch.foe.v,wps,wi:0,rt:null,ri:0,rtT:.05,stopped:false};
    const pq=snapRoad(ch.pier.x,ch.pier.y,140);
    W.pier={...ch.pier,x:pq.x,y:pq.y};
    W.slip={...ch.slip};
    setRadio('Flamingo-pink syndicate coupe bolting along Frognerstranda — ram it to recover the 1986 NMT ledger!',true);
  }
  else if(ch.kind==='intercept'){
    const s=snapRoad(ch.start[0],ch.start[1],150),fs=snapRoad(ch.foe.spawn[0],ch.foe.spawn[1],160);
    Object.assign(pl,{x:s.x,y:s.y,z:0,a:Math.atan2(fs.y-s.y,fs.x-s.x),vx:0,vy:0,om:0,jump:true,puff:1,car:makeChapterCar(ch.car)});
    city.siren=!!(pl.car.police&&!pl.car.dark);
    const wps=ch.foe.wps.map(p=>snapRoad(p[0],p[1],180));
    W.foe={x:fs.x,y:fs.y,z:0,a:fs.a,vx:0,vy:0,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty:ch.foe.ty,c:ch.foe.col.slice(),hp:ch.foe.hp,maxHp:ch.foe.hp,topV:ch.foe.v,wps,wi:0,rt:null,ri:0,rtT:.05,stopped:false};
    if(ch.dropShop){const sh=shops.find(w=>w.id===ch.dropShop)||shops[0];W.drop={x:sh.x,y:sh.y,n:sh.n,r:16,shopId:sh.id}}
    else if(ch.dropPt){const q=snapRoad(ch.dropPt.x,ch.dropPt.y,150);W.drop={...ch.dropPt,x:q.x,y:q.y}}
    setRadio('Target vehicle rolling — ram it until it halts!',true);
  }
  else if(ch.kind==='transit'){
    const s=snapRoad(ch.start[0],ch.start[1],110),sh=shops.find(w=>w.id===ch.dropShop)||shops[1];
    pl.place(s.x,s.y);pl.jump=true;
    W.origin={x:s.x,y:s.y};W.rodeTransit=false;
    W.station={x:-459,y:313,n:'Stortinget Station (R)',r:24};
    W.drop={x:sh.x,y:sh.y,n:sh.n,r:16,shopId:sh.id};
    addHeat(4,'Fjordvask courier robbed outside Stortinget! Chopper overhead!',4);
  }
  else if(ch.kind==='airlift'){
    S.heistHeli=true;
    pl.place(ch.start[0],ch.start[1]);pl.jump=true;G.autoHeli=true;
    W.pick={...ch.pick};W.land={...ch.land};
    setRadio('Chopper idling on Opera roof — lift off toward Kjell T. Ring’s penthouse at Tjuvholmen',true);
  }
  say(`${ch.num}: ${tr(ch.n)}`,2800);
}

function failChapter(why){
  if(!W)return;
  const ch=W.ch;
  if(typeof Sound!=='undefined')Sound.busted?.();
  G.wasAirOrWater=!!(He.on||Fn.on()||ch.kind==='airlift'||ch.kind==='fjord'||ch.kind==='fjord_vice'||ch.kind==='vice_cross');
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  clearPursuit();S.mode='wfail';st.hold=true;
  if(st.map)O.act.map(false);
  const t0=performance.now();
  card(c=>{
    c.classList.remove('boardCard');
    c.append(
      el('p','over',ch.offBoard?tr(ch.locOver||'Litteraturhuset & Oslo Plaza'):ch.act===-7?'Oslo Vice ’86 · Harbour Run Blown':ch.omarCode?'501 Street Code Broken':'Line 0 · Lead Compromised'),
      el('h2','',ch.omarCode?'Code violated':ch.offBoard?'Chapter blown':'Wiretap blown'),
      el('p','',tr(why)),
      el('p','dim',tr(ch.n)));
    const B=el('div','btns'),r=el('button','pri','Retry chapter'),bk=el('button','sec','Back to the street'),m=el('button','sec','Menu');
    r.onclick=()=>startChapter(ch);bk.onclick=()=>C.backToStreet?C.backToStreet():toMenu();m.onclick=toMenu;
    B.append(r,bk,m);c.append(B);
    return k=>{
      if((k==='Enter'||k==='Space')&&document.activeElement?.tagName==='BUTTON'&&!document.activeElement.classList.contains('pri'))return false;
      if((k==='Enter'||k==='Space')&&performance.now()-t0>500){startChapter(ch);return true}
    };
  });
}

function onHitPed(){
  if(!W||S.mode!=='wire'||!W.ch.omarCode)return false;
  failChapter('You hit a civilian! KingSkurkOne never harms working people.');
  return true;
}

function finishChapter(){
  if(!W)return;
  const ch=W.ch,pay=payOf(ch);
  if(typeof Sound!=='undefined')(ch.omarCode?Sound.omar:Sound.noirWin)?.(1);
  const endCar=He.on||ch.kind==='airlift'?'Getaway Helicopter':ch.kind==='fjord_vice'||ch.kind==='vice_cross'?'Offshore Scarab ’86':Fn.on()||ch.kind==='fjord'?'Speedboat':pl.car?.wireId==='wirevan'?'Armoured Van':pl.car?.gName||'';
  G.wasAirOrWater=!!(He.on||Fn.on()||ch.kind==='airlift'||ch.kind==='fjord'||ch.kind==='fjord_vice'||ch.kind==='vice_cross');
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  const t=Math.max(1,Math.round(W.t)),prev=mem.wire.done[ch.id];
  const best=!prev||t<prev.t;
  mem.cash=(mem.cash||0)+pay;
  mem.wire.done[ch.id]={t:best?t:prev.t,pay};
  if(ch.node&&!ch.offBoard)mem.wire.sel=ch.node;
  let unlocked='';
  if(ch.trophy==='spaner'&&!(mem.garage||[]).some(x=>x.id===SPANER_TROPHY.id)){stashSpec(SPANER_TROPHY);unlocked=SPANER_TROPHY.n}
  if(ch.trophy==='ring'&&!(mem.garage||[]).some(x=>x.id===RING_TROPHY.id)){stashSpec(RING_TROPHY);unlocked=RING_TROPHY.n}
  if(ch.trophy==='omar'&&!(mem.garage||[]).some(x=>x.id===OMAR_TROPHY.id)){stashSpec(OMAR_TROPHY);unlocked=OMAR_TROPHY.n}
  if(ch.trophy==='sturla'&&!(mem.garage||[]).some(x=>x.id===STURLA_TROPHY.id)){stashSpec(STURLA_TROPHY);unlocked=STURLA_TROPHY.n}
  if(ch.trophy==='ari'&&!(mem.garage||[]).some(x=>x.id===ARI_TROPHY.id)){stashSpec(ARI_TROPHY);unlocked=ARI_TROPHY.n}
  if(ch.trophy==='ostli'&&!(mem.garage||[]).some(x=>x.id===OSTLI_TROPHY.id)){stashSpec(OSTLI_TROPHY);unlocked=OSTLI_TROPHY.n}
  if(ch.trophy==='peder'&&!(mem.garage||[]).some(x=>x.id===PEDER_TROPHY.id)){stashSpec(PEDER_TROPHY);unlocked=PEDER_TROPHY.n}
  if(ch.trophy==='jordal'&&!(mem.garage||[]).some(x=>x.id===JORGEN_TROPHY.id)){stashSpec(JORGEN_TROPHY);unlocked=JORGEN_TROPHY.n}
  if(ch.trophy==='ronja'&&!(mem.garage||[]).some(x=>x.id===RONJA_TROPHY.id)){stashSpec(RONJA_TROPHY);unlocked=RONJA_TROPHY.n}
  if(ch.trophy==='vice'&&!(mem.garage||[]).some(x=>x.id===VICE_TROPHY.id)){stashSpec(VICE_TROPHY);unlocked=VICE_TROPHY.n}
  if(ch.trophy==='dehli'&&!(mem.garage||[]).some(x=>x.id===DEHLI_TROPHY.id)){stashSpec(DEHLI_TROPHY);unlocked=DEHLI_TROPHY.n}
  if(ch.trophy==='olli'&&!(mem.garage||[]).some(x=>x.id===OLLI_TROPHY.id)){stashSpec(OLLI_TROPHY);unlocked=OLLI_TROPHY.n}
  if(ch.act===-8&&mem.talk){
    if(!mem.talk.topics.includes('kapittel4'))mem.talk.topics.push('kapittel4');
    if(ch.id==='d3'){mem.talk.metacog=true;mem.talk.calm=true}
  }
  if(ch.act===-9&&mem.talk&&!mem.talk.topics.includes('daviunge'))mem.talk.topics.push('daviunge');
  const brageHead=ch.id==='d3'?'BRAGE MYSTERY ROCKS OSLO: LARS DEHLI OR EX-PHOTOGRAPHER RICHARD ERIKSEN?':ch.id==='y3'?'19-YEAR-OLD OLLI LØVSTAD SHAKES NATIONALTHEATRET WITH DA VI VAR UNGE':null;
  const brageSub=ch.id==='d3'?'Maja Granlund stays silent while Tjuvholmen panics over Chapter 4 at Oslo Plaza':ch.id==='y3'?'Lowercase fragments from Tøyen and Brugata conquer Nationaltheatret while childhood brother Marco slips safely out Oslofjorden':null;
  const story={paper:ch.id==='d3'||ch.node==='nore'||ch.node==='peder'||ch.node==='ring'||ch.node==='frank'||ch.node==='preben'?'vg':'aften',head:(brageHead?tr(brageHead):`${ch.num}: ${tr(ch.n)}`).toUpperCase(),sub:tr(brageSub||ch.sub),headPre:brageHead?'':ch.num+': ',headKey:brageHead||ch.n,subKey:brageSub||ch.sub,pay,stars:ch.stars,time:fmt(t),area:streetNear(pl.x,pl.y),car:endCar||unlocked||'Night Coupé',mode:ch.act===-9?'Da vi var unge':ch.offBoard?'Brage Mystery':'Line 0'};
  mem.lastStory=story;
  C.gainSkill?.('drive',2.5);C.gainSkill?.('street',ch.act===-9?3.5:2);
  if(ch.act===-8)C.gainSkill?.('stealth',3);
  if(ch.omarCode||ch.jordalMode||ch.ariMode||ch.id==='d3'||ch.id==='y3')C.addHonor?.(6);
  keep();
  clearPursuit();S.mode='wdone';st.hold=true;
  document.body.classList.remove('hotchase');
  if(st.map)O.act.map(false);
  const nxt=ch.act<=0?(CHAPTERS.find(x=>x.act===ch.act&&x.order>ch.order&&!mem.wire.done[x.id])||null):(CHAPTERS.find(x=>x.seq>=0&&x.order>ch.order&&!mem.wire.done[x.id])||null);
  const showWin=()=>{
    const t0=performance.now();
    card(c=>{
      c.classList.remove('boardCard');
      c.append(
        el('p','over',ch.epilogue?'Dawn Over Oslo · Case Closed & Reopened':ch.offBoard?tr(ch.locOver||'Litteraturhuset & Oslo Plaza'):ch.act===-7?'Oslo Vice 1986 · Summer on the Fjord':ch.act===0?'The Street Code · KingSkurkOne':ch.act===-6?'House of Cards on Løvebakken · Hedda Bjerke Tangen':ch.act===-1?'The Gold Informant · Sturla Haugsgjerd':ch.act===-2?'The Choice to Walk Away · Ari Bajgora':ch.act===-3?'Politi og røver vs. Oslo Noir · Østli & Nore':ch.act===-4?'The Briefcase & The Bar · Peder Paragraf':ch.act===-5?'The Corner & The Gym · Jordal & Tøyen':'Line 0 · Chapter Cleared'),
        el('h2','',ch.epilogue?'The Game Is The Game':kr(pay)),
        el('p','',`${tr(ch.n)} — ${fmt(t)}${best&&prev?' ('+tr('new best')+')':''} · +${kr(pay)}`),
        el('div','tapLine',ch.tap));
      if(ch.epilogue){
        c.append(el('p','rules','Morning papers hit every kiosk from Grønland to Frogner: Kjetil Østli’s front-page investigation and Aslak Nore’s Rederhaugen column blow Fjordvask wide open. Kjell T. Ring posts bail before lunch with Peder Paragraf at his side. Lasse Bestikk takes "family leave" from City Hall. Aslak Henlegg is promoted to a national directorate, Kari Spaner pins a fresh photo onto her basement corkboard, Jørgen «Jordal» unlocks the night boxing gym for the kids at Tøyen, Sturla Haugsgjerd records a two-hour podcast episode explaining it all, Ari Bajgora plays an encore on Løkka, KingSkurkOne whistles down by Akerselva — and out in the fjord fog, another unlogged container ship glides past Hovedøya.'));
      }
      if(unlocked)c.append(el('p','ask',tr('Unlocked in Safehouse Garage')+': '+tr(unlocked)));
      if(ch.id==='d3')c.append(el('p','ask',tr('Unlocked')+': '+tr('Metacognitive Calm')+' (−25% '+tr('Spook')+' & +20% '+tr('Stealth')+ ')'));
      if(ch.id==='v3'&&C.buildChoiceBox)c.append(C.buildChoiceBox('vice_1986',showWin));
      const B=el('div','btns');
      if(nxt){
        const nb=el('button','pri');
        nb.append(el('kbd','','Enter'),el('span','',`${tr('Next')}: ${tr(nxt.n)}`));
        nb.onclick=()=>briefChapter(nxt);B.append(nb);
      }
      const bk=el('button',nxt?'sec':'pri','Back to the street'),fp=el('button','sec','Print Akersgata Front Page');
      bk.onclick=()=>C.backToStreet?C.backToStreet():toMenu();fp.onclick=()=>C.openFrontPage?.(story,showWin);
      if(ch.offBoard){
        const lb=el('button','sec',ch.act===-9?'Tøyen Torg':ch.id==='d1'&&!nxt?'Litteraturhuset':'Oslo Plaza');
        lb.onclick=()=>ch.act===-9?C.openOlliHub?.():ch.id==='d1'&&!nxt?C.openLitteraturhusetHub?.():C.openPlazaHub?.();
        B.append(bk,lb,fp);
      }else{
        const bd=el('button','sec','The Wire Board');
        bd.onclick=()=>openBoard(ch.node,showWin);
        B.append(bk,bd,fp);
      }
      c.append(B);
      return k=>{
        if((k==='Enter'||k==='Space')&&document.activeElement?.tagName==='BUTTON'&&!document.activeElement.classList.contains('pri'))return false;
        if((k==='Enter'||k==='Space')&&performance.now()-t0>550){if(nxt)briefChapter(nxt);else if(C.backToStreet)C.backToStreet();else if(ch.offBoard)(ch.act===-9?C.openOlliHub:C.openPlazaHub)?.();else openBoard(ch.node);return true}
      };
    });
  };
  showWin();
}

function onVehicleEntered(wireId){
  if(!W||S.mode!=='wire')return;
  if(wireId==='wirevan'&&((W.ch.hijack&&W.step===0)||(W.ch.kind==='omar_revenge'&&W.step===1))){
    W.step=W.ch.kind==='omar_revenge'?2:1;W.foe=null;
    const stars=W.ch.stars||4;
    addHeat(stars,'Armoured syndicate van hijacked — roadblocks authorized!',stars);
    say(tr('KingSkurkOne: Clean hit! Park that tagged van inside Filipstad Dockyard!'),3400);
  }
}

function atWorkshop(s){
  if(!W||S.mode!=='wire')return false;
  const ch=W.ch;
  if(ch.kind==='stops'){
    const p=W.pts[W.step];
    if(p&&p.shopId===s.id){
      if(ch.id==='w12'&&!pl.car?.under){G.shopCd=2.4;say(tr('Bring Kari Spaner’s unmarked police car to load the drives!'),2400);return true}
      finishChapter();return true;
    }
  }else if(ch.kind==='intercept'&&W.step===1&&W.drop?.shopId===s.id){
    if(ch.hijack&&pl.car?.wireId!=='wirevan'){G.shopCd=2.4;say(tr('You need the hijacked armoured van to finish!'),2400);return true}
    finishChapter();return true;
  }else if(ch.kind==='omar_revenge'&&W.step===2&&W.drop?.shopId===s.id){
    if(pl.car?.wireId!=='wirevan'){G.shopCd=2.4;say(tr('You need the hijacked armoured van to finish!'),2400);return true}
    finishChapter();return true;
  }else if(ch.kind==='transit'&&W.step===1&&W.drop?.shopId===s.id){
    if(G.los&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<55)){G.shopCd=2.4;say(tr('Too hot! Shake the patrol car right behind you first'),2400);return true}
    finishChapter();return true;
  }
  if(ch.id==='w15'){G.shopCd=2.5;say(tr('Too hot! All units have Kjell T. Ring’s Gold GT flagged — push on to Akersgata!'),2400);return true}
  return false;
}

function atBoatSlip(s){
  if(!W||S.mode!=='wire')return false;
  if(W.ch.kind==='vice_cross'&&W.step===2&&W.slip?.slipId===s.id){finishChapter();return true}
  return false;
}

function ramTargetCar(F,chStars){
  if(!pl.car||light(pl.car)||!!pl.tun!==!!F.tun||hyp(pl.x-F.x,pl.y-F.y)>=9.5)return false;
  const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
  const h2=touch2(me,F);
  if(!h2)return false;
  const j=collide(me,F,{...h2},false,.22);
  pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
  pl.shake=Math.max(pl.shake,Math.min(1,j/9));
  F.hp=Math.max(0,F.hp-Math.max(12,j*6.8)*(mem.rpg?.arch==='muscle'?1.2:1));
  C.onCarKnock(j*.32,'the target vehicle');
  for(let k=0;k<5;k++)G.puffs.push({x:F.x+(Math.random()-.5)*1.4,y:F.y+(Math.random()-.5)*1.4,z:F.z+.4,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,vz:1.3,t:0,life:.6,fire:k<2});
  if(G.stars<chStars)addHeat(1,'High-speed interception reported on '+streetNear(F.x,F.y)+'!',Math.min(chStars,G.stars+1));
  return true;
}

function step(dt){
  if(!W||S.mode!=='wire')return;
  const ch=W.ch;W.t+=dt;
  if(W.warnT>0)W.warnT-=dt;
  if(W.lim>0&&W.t>=W.lim){failChapter('Time ran out before the drop was completed.');return}

  // Periodic KingSkurkOne whistle when standing nearby on the street
  if(W.npc&&!W.npc.aboard&&/KingSkurkOne|Omar/.test(W.npc.n)&&(W.whistleT-=dt)<=0){
    const d=hyp(W.npc.x-pl.x,W.npc.y-pl.y);
    W.whistleT=9.5;
    if(d<125&&typeof Sound!=='undefined')Sound.omar?.(clamp(1-d/135,.25,1));
  }

  // Live rival author AI vehicle (Aslak Nore’s olive-green Rederhaugen 4x4 racing to the same sources in P1)
  if(W.rival&&!W.rival.done){
    const R=W.rival,lastWp=R.wps[R.wps.length-1];
    if(R.wi===R.wps.length-1&&lastWp&&hyp(lastWp.x-R.x,lastWp.y-R.y)<28&&W.t>35){
      R.done=true;failChapter('Aslak Nore beat you and Kjetil Østli to the final Fjordvask source!');return;
    }
    const curWp=R.wps[R.wi];
    if(curWp&&hyp(curWp.x-R.x,curWp.y-R.y)<28&&R.wi<R.wps.length-1){
      R.wi++;
      if(W.warnT<=0){W.warnT=2.6;say(tr('Aslak Nore just locked down a source — step on it!'),2400)}
    }
    stepAICar(R,dt);
    if(pl.car&&!light(pl.car)&&!!pl.tun===!!R.tun&&hyp(pl.x-R.x,pl.y-R.y)<9.5){
      const me={x:pl.x,y:pl.y,a:pl.a,vx:pl.vx,vy:pl.vy,om:pl.om,ty:pl.car.ty};
      const h2=touch2(me,R);
      if(h2){
        const j=collide(me,R,{...h2},false,.22);
        pl.x=me.x;pl.y=me.y;pl.vx=me.vx;pl.vy=me.vy;pl.om=me.om;
        pl.shake=Math.max(pl.shake,Math.min(1,j/9));
        R.v=Math.max(2,R.v*.3);
        C.onCarKnock(j*.26,'Aslak Nore’s 4x4');
      }
    }
  }

  if(ch.kind==='omar_hunt'){
    let left=0;
    for(const F of W.foes){
      if(F.done)continue;
      stepAICar(F,dt);
      ramTargetCar(F,ch.stars);
      if(F.hp<=0){
        F.done=true;
        city.idle.push({ty:F.ty,c:[.15,.16,.18],x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.5,tun:F.tun,roll:0,pitch:0,locked:true,wreck:true});
        if(typeof Sound!=='undefined')Sound.safe?.();
        const rem=W.foes.filter(x=>!x.done).length;
        if(rem>0)say(`${tr(ch.sturlaMoral?'Enforcer stopped!':ch.ariMode?'Extortion car stopped!':ch.jordalMode?'Recruiter stopped!':'Stash seized!')} ${rem} ${tr('left')}`,2600);
      }else left++;
    }
    if(left===0)finishChapter();
  }
  else if(ch.kind==='omar_revenge'){
    if(((W.step===1&&W.foe?.stopped)||W.step===2)&&pl.car?.wireId!=='wirevan'&&(!findWireCar('wirevan')||isWireCarSunk('wirevan'))){C.onWrecked('The heist vehicle was lost before delivery');return}
    if(W.step===0){
      if(hyp(W.pickup.x-pl.x,W.pickup.y-pl.y)<W.pickup.r&&pl.car&&!light(pl.car)){
        W.step=1;if(W.npc)W.npc.aboard=true;
        const fs=snapRoad(ch.foe.spawn[0],ch.foe.spawn[1],160),wps=ch.foe.wps.map(p=>snapRoad(p[0],p[1],180));
        W.foe={x:fs.x,y:fs.y,z:0,a:fs.a,vx:0,vy:0,v:11,om:0,br:0,roll:0,pitch:0,tun:false,ty:ch.foe.ty,c:ch.foe.col.slice(),hp:ch.foe.hp,maxHp:ch.foe.hp,topV:ch.foe.v,wps,wi:0,rt:null,ri:0,rtT:.05,stopped:false};
        if(typeof Sound!=='undefined')Sound.omar?.(1);
        setRadio('KingSkurkOne aboard! Kjell T. Ring’s armoured vault van spotted near Palace Square — ram & hijack it!',true);
        say(tr('KingSkurkOne aboard! Ram and hijack Kjell T. Ring’s armoured vault van!'),3400);
      }
    }else if(W.step===1&&W.foe&&!W.foe.stopped){
      const F=W.foe;
      stepAICar(F,dt);
      ramTargetCar(F,4);
      if(F.hp<=0){
        F.stopped=true;F.v=0;F.vx=F.vy=0;
        const vp=world.mat(F.x,F.y)===9?snapRoad(F.x,F.y,140):F;
        city.idle.push({ty:2,c:F.c.slice(),x:vp.x,y:vp.y,z:vp.z||0,a:vp.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:!!vp.tun,roll:0,pitch:0,br:1,q:C.VAN_Q,label:'armoured van',wireId:'wirevan',noirBody:100});
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('Guards bailed out! Get out (E) and hijack the armoured van!'),3400);
      }
    }else if(W.step===2&&W.drop){
      if(hyp(W.drop.x-pl.x,W.drop.y-pl.y)<W.drop.r&&hyp(pl.vx,pl.vy)<5){
        if(pl.car?.wireId!=='wirevan'){if(W.warnT<=0){W.warnT=2.4;say(tr('You need the hijacked armoured van to finish!'),2400)}return}
        finishChapter();
      }
    }
  }
  else if(ch.kind==='stops'){
    if(ch.id==='w12'&&!pl.car?.under&&(!findWireCar('spanercar')||isWireCarSunk('spanercar'))){C.onWrecked('The heist vehicle was lost before delivery');return}
    if(ch.peil){
      const sp=hyp(pl.vx,pl.vy);
      const sigMul=(1-clamp(mem.rpg?.signal||15,0,100)*.0022)*(mem.rpg?.arch==='hacker'?.8:1);
      W.peil=clamp(W.peil+dt*(pl.tun?-18:(sp<4?9:3.2)*(mem.choices?.whip_leak==='ronja'?.8:1)*sigMul),0,100);
      if(W.peil>=100){failChapter('Police IMSI-catcher triangulated your burner signal!');return}
    }
    const p=W.pts[W.step];if(!p)return;
    const hit=!pl.ride&&(p.needTun?(pl.tun||hyp(p.x-pl.x,p.y-pl.y)<p.r):!pl.tun&&hyp(p.x-pl.x,p.y-pl.y)<p.r&&(!p.shopId||hyp(pl.vx,pl.vy)<5.5));
    if(hit){
      if(p.needClearLos&&G.stars>0&&G.los){
        if(W.warnT<=0){W.warnT=2.4;say(tr('Break police line-of-sight before making the drop!'),2200)}
        return;
      }
      if(ch.id==='w12'&&!pl.car?.under){
        if(W.warnT<=0){W.warnT=2.4;say(tr('Bring Kari Spaner’s unmarked police car to load the drives!'),2400)}
        return;
      }
      if(((W.npc&&W.npc.pickStep===W.step)||(W.npc2&&W.npc2.pickStep===W.step))&&(!pl.car||light(pl.car))){
        if(W.warnT<=0){W.warnT=2.4;say(tr('Get a car to pick up your contact!'),2400)}
        return;
      }
      if(p.shopId&&(!pl.car||light(pl.car))){
        if(W.warnT<=0){W.warnT=2.4;say(tr('Boost a car to make the delivery!'),2400)}
        return;
      }
      if(W.npc&&W.npc.pickStep===W.step){
        W.npc.aboard=true;
        if(/KingSkurkOne|Omar/.test(W.npc.n)&&typeof Sound!=='undefined')Sound.omar?.(.9);
      }
      if(W.npc2&&W.npc2.pickStep===W.step)W.npc2.aboard=true;
      W.peil=Math.max(0,W.peil-45);
      if(p.stars)addHeat(1,p.msg||ch.n,p.stars);
      else if(p.msg)say(tr(p.msg),2800);
      if(typeof Sound!=='undefined')Sound.safe?.();
      W.step++;
      if(W.step>=W.pts.length)finishChapter();
    }
  }
  else if(ch.kind==='tail'){
    const F=W.foe;if(!F)return;
    const wp=F.wps[F.wi],last=F.wi>=F.wps.length-1;
    if(wp&&hyp(wp.x-F.x,wp.y-F.y)<26){
      if(last){finishChapter();return}
      F.wi++;
    }
    stepAICar(F,dt);
    const d=hyp(F.x-pl.x,F.y-pl.y),lit=!!(pl.car&&!light(pl.car)&&!pl.car.dark);
    if(d<30||d<62&&lit){
      W.spook=Math.min(100,W.spook+dt*(d<20?38:lit?25:14)*(C.isMetacog?.()?.75:1));
      if(W.warnT<=0){W.warnT=2.2;say(tr(lit?'Kill your headlights (L) — target sees your beams!':'Too close! Ease off the throttle!'),2000)}
    }else W.spook=Math.max(0,W.spook-dt*11);
    if(d>240){
      W.lostT+=dt;
      if(W.warnT<=0){W.warnT=2.4;say(tr('Target pulling away — close the gap!'),2000)}
    }else W.lostT=Math.max(0,W.lostT-dt*2);
    if(W.spook>=100){failChapter('You spooked the target vehicle and blew the surveillance!');return}
    if(W.lostT>=18){failChapter('You lost the target vehicle in Oslo traffic.');return}
  }
  else if(ch.kind==='fjord'){
    if(G.autoBoat&&!Fn.on()){G.autoBoat=false;Fn.use()}
    let left=0;
    for(const c of W.crates){
      if(!c.done&&hyp(c.x-pl.x,c.y-pl.y)<c.r){
        c.done=true;
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('Container manifest tube secured!'),2400);
      }
      if(!c.done)left++;
    }
    if(left===0&&hyp(W.drop.x-pl.x,W.drop.y-pl.y)<W.drop.r){
      finishChapter();
    }
  }
  else if(ch.kind==='fjord_vice'){
    if(G.autoBoat&&!Fn.on()){
      G.autoBoat=false;
      Fn.boardBoat?.(ch.boatId||'ab1');
      if(Fn.boat){Fn.boat.maxV=ch.boatV||19.5;Fn.boat.acc=11.8;Fn.boat.c=[.96,.97,.99]}
    }
    if(W.rboat&&!W.rboat.caught){
      const RB=W.rboat,wp=RB.wps[RB.wi];
      if(wp){
        if(hyp(wp[0]-RB.x,wp[1]-RB.y)<30)RB.wi=(RB.wi+1)%RB.wps.length;
        const da=wrap(Math.atan2(wp[1]-RB.y,wp[0]-RB.x)-RB.a);
        RB.a=wrap(RB.a+clamp(da,-2.2*dt,2.2*dt));
        const nx=RB.x+Math.cos(RB.a)*RB.v*dt,ny=RB.y+Math.sin(RB.a)*RB.v*dt;
        if(!world.tile(nx,ny)||world.mat(nx,ny)===9){RB.x=nx;RB.y=ny}else RB.a=wrap(RB.a+1.4);
        if((RB.wake-=dt)<=0){RB.wake=.24;world.wave(RB.x-Math.cos(RB.a)*2.2,RB.y-Math.sin(RB.a)*2.2,.62)}
      }
      if(hyp(RB.x-pl.x,RB.y-pl.y)<16){
        RB.caught=true;mem.cash=(mem.cash||0)+25000;keep();
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('Rival 1986 Scarab intercepted! +25 000 kr Eurodollar bonus!'),2800);
      }
    }
    let left=0;
    for(const c of W.crates){
      if(!c.done&&hyp(c.x-pl.x,c.y-pl.y)<c.r){
        c.done=true;
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('Eurodollar NMT briefcase secured!'),2400);
      }
      if(!c.done)left++;
    }
    if(left===0&&hyp(W.drop.x-pl.x,W.drop.y-pl.y)<W.drop.r){
      finishChapter();
    }
  }
  else if(ch.kind==='vice_cross'){
    if(W.step===0&&W.foe){
      const F=W.foe;
      stepAICar(F,dt);
      ramTargetCar(F,3);
      if(F.hp<=0){
        F.stopped=true;F.v=0;F.vx=F.vy=0;
        city.idle.push({ty:F.ty,c:[.15,.16,.18],x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.5,tun:F.tun,roll:0,pitch:0,locked:true,wreck:true});
        W.step=1;W.foe=null;
        addHeat(4,'1986 NMT ledger seized! Suspect heading for Rådhusbryggene speedboat!',4);
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('NMT-450 ledger seized! Race to Rådhusbryggene and board the offshore Scarab!'),3200);
      }
    }else if(W.step===1&&W.pier){
      if(Fn.on()||(!pl.tun&&hyp(W.pier.x-pl.x,W.pier.y-pl.y)<W.pier.r)){
        if(!Fn.on()){
          pl.air=false;pl.on=null;pl.z=0;pl.vx=pl.vy=0;pl.down=0;pl.hurt=pl.wet=null;pl.swim=false;
          if(pl.car){pl.toggle();pl.car=null}
          Fn.resetBoats?.();C.tuneViceBoats?.(true);
          Fn.boardBoat?.(W.pier.boatId||'rb1');
        }
        if(Fn.boat){Fn.boat.maxV=19.8;Fn.boat.acc=11.8;Fn.boat.c=[.96,.97,.99]}
        W.step=2;
        if(typeof Sound!=='undefined')Sound.safe?.();
        say(tr('Offshore Scarab boarded! Plane across Oslofjorden to Lindøya Boat Slip!'),3200);
      }
    }else if(W.step===2&&W.slip){
      if(hyp(W.slip.x-pl.x,W.slip.y-pl.y)<W.slip.r){
        finishChapter();
      }
    }
  }
  else if(ch.kind==='intercept'){
    if(ch.hijack&&((W.step===0&&W.foe?.stopped)||W.step===1)&&pl.car?.wireId!=='wirevan'&&(!findWireCar('wirevan')||isWireCarSunk('wirevan'))){C.onWrecked('The heist vehicle was lost before delivery');return}
    if(W.step===0&&W.foe){
      const F=W.foe;
      if(!F.stopped){
        stepAICar(F,dt);
        ramTargetCar(F,ch.stars);
        if(F.hp<=0){
          F.stopped=true;F.v=0;F.vx=F.vy=0;
          if(ch.hijack){
            const vp=world.mat(F.x,F.y)===9?snapRoad(F.x,F.y,140):F;
            city.idle.push({ty:2,c:F.c.slice(),x:vp.x,y:vp.y,z:vp.z||0,a:vp.a,v:0,vx:0,vy:0,om:0,dyn:0,tun:!!vp.tun,roll:0,pitch:0,br:1,q:C.VAN_Q,label:'armoured van',wireId:'wirevan',noirBody:100});
            if(typeof Sound!=='undefined')Sound.safe?.();
            say(tr('Guards bailed out! Get out (E) and hijack the armoured van!'),3400);
          }else{
            city.idle.push({ty:F.ty,c:[.15,.16,.18],x:F.x,y:F.y,z:F.z,a:F.a,v:0,vx:0,vy:0,om:0,dyn:.5,tun:F.tun,roll:0,pitch:0,locked:true,wreck:true});
            W.step=1;W.foe=null;
            addHeat(1,'Evidence snatched from disabled vehicle!',ch.stars);
            if(typeof Sound!=='undefined')Sound.safe?.();
            say(tr('Target halted & documents secured! Head to extraction!'),3200);
          }
        }
      }
    }else if(W.step===1&&W.drop){
      if(hyp(W.drop.x-pl.x,W.drop.y-pl.y)<W.drop.r&&hyp(pl.vx,pl.vy)<5){
        if(ch.hijack&&pl.car?.wireId!=='wirevan'){if(W.warnT<=0){W.warnT=2.4;say(tr('You need the hijacked armoured van to finish!'),2400)}return}
        if(W.drop.shopId&&(!pl.car||light(pl.car))){if(W.warnT<=0){W.warnT=2.4;say(tr('Boost a car to make the delivery!'),2400)}return}
        finishChapter();
      }
    }
  }
  else if(ch.kind==='transit'){
    if(W.step===0){
      if(pl.ride)W.rodeTransit=true;else if(pl.car)W.rodeTransit=false;
      if(W.rodeTransit&&W.origin&&hyp(pl.x-W.origin.x,pl.y-W.origin.y)>=750){
        W.step=1;
        if(typeof Sound!=='undefined')Sound.safe?.();
        setRadio('Suspect slipped underground on Ruter transit!',true);
        say(tr('Out of the ring! Hop off at the next stop, boost a car and reach Ensjø Body Shop!'),3400);
      }
    }else if(W.drop&&!pl.ride&&hyp(W.drop.x-pl.x,W.drop.y-pl.y)<W.drop.r&&hyp(pl.vx,pl.vy)<5){
      if(!pl.car||light(pl.car)){if(W.warnT<=0){W.warnT=2.4;say(tr('Boost a car to make the delivery!'),2400)}return}
      if(G.los&&G.cops.some(c=>hyp(c.x-pl.x,c.y-pl.y)<55)){if(W.warnT<=0){W.warnT=2.4;say(tr('Too hot! Shake the patrol car right behind you first'),2400)}}
      else finishChapter();
    }
  }
  else if(ch.kind==='airlift'){
    if(G.autoHeli&&(world.tile(134,-282)||W.t>2.5)){
      G.autoHeli=false;
      const hg=world.hg(134,-282),top=Math.max(...[[0,0],[2,0],[-2,0],[0,2],[0,-2]].map(([a,b])=>world.top(134+a,-282+b))),z=world.tile(134,-282)&&top>hg+1?top:Math.max(top,hg+14);
      He.board({k:'noir_heli',x:134,y:-282,z,a:2.45});
    }
    if(He.on&&hyp(He.G.x-134,He.G.y+282)<30&&(!world.tile(134,-282)||world.top(134,-282)<=world.hg(134,-282)+1)){
      const minZ=world.hg(134,-282)+14;
      if(He.G.z<minZ)He.G.z=minZ;
    }
    if(He.on&&He.G.end>1.35){C.onWrecked(He.G.why||'The getaway helicopter crashed');return}
    if(W.step===0){
      const g=W.pick;
      if(g&&hyp(g.x-pl.x,g.y-pl.y)<g.r&&(!He.on||He.G.down||He.G.z-world.top(He.G.x,He.G.y)<9&&Math.abs(He.G.v)<7)){
        W.step=1;
        if(typeof Sound!=='undefined')Sound.safe?.();
        addHeat(5,'Blackout helicopter snatched Kjell T. Ring’s bond case at Tjuvholmen!',5);
        say(tr('Bearer bonds aboard! Fly low to Frogner Park and set the chopper down!'),3400);
      }
    }else{
      const g=W.land;
      if(g&&hyp(g.x-pl.x,g.y-pl.y)<g.r&&(He.on&&He.G.down||!He.on&&!G.autoHeli&&hyp(pl.vx,pl.vy)<4)){
        finishChapter();
      }
    }
  }
}

function goals(){
  if(!W||S.mode!=='wire')return[];
  const ch=W.ch,L=[];
  if(ch.kind==='omar_hunt'){
    const col=ch.sturlaMoral?'#fb923c':ch.ariMode?'#e879f9':ch.jordalMode?'#4ade80':'#37d67a';
    for(const F of W.foes)if(!F.done)L.push({x:F.x,y:F.y,col,lbl:`${tr(F.n)} (${Math.max(1,Math.ceil(F.hp/F.maxHp*100))}%)`});
  }else if(ch.kind==='omar_revenge'){
    if(W.step===0&&W.pickup)L.push({x:W.pickup.x,y:W.pickup.y,col:'#37d67a',lbl:W.pickup.n});
    else if(W.step===1&&W.foe){
      if(W.foe.stopped){const vc=findWireCar('wirevan')||W.foe;L.push({x:vc.x,y:vc.y,col:'#ff4438',lbl:'Hijack Armoured Van (E)'})}
      else L.push({x:W.foe.x,y:W.foe.y,col:'#ff4438',lbl:`Intercept Target (${Math.max(1,Math.ceil(W.foe.hp/W.foe.maxHp*100))}%)`});
    }else if(W.step===2){
      const vc=pl.car?.wireId!=='wirevan'&&findWireCar('wirevan');
      if(vc)L.push({x:vc.x,y:vc.y,col:'#ff4438',lbl:'Hijack Armoured Van (E)'});
      else if(W.drop)L.push({x:W.drop.x,y:W.drop.y,col:'#f5b82e',lbl:W.drop.n});
    }
  }else if(ch.kind==='stops'){
    if(ch.id==='w12'&&!pl.car?.under){const sc=findWireCar('spanercar');if(sc)L.push({x:sc.x,y:sc.y,col:'#38b6ff',lbl:sc.gName||'Spaner Unmarked'})}
    const p=W.pts[W.step];
    if(p)L.push({x:p.x,y:p.y,col:W.step===W.pts.length-1?'#f5b82e':'#ff4438',lbl:p.n});
    if(W.rival&&!W.rival.done)L.push({x:W.rival.x,y:W.rival.y,col:'#a3e635',lbl:W.rival.n});
  }else if(ch.kind==='tail'&&W.foe){
    const d=Math.round(hyp(W.foe.x-pl.x,W.foe.y-pl.y));
    L.push({x:W.foe.x,y:W.foe.y,col:'#38b6ff',lbl:`Tail discretely (${d} m)`,noDist:true});
  }else if(ch.kind==='fjord'){
    const rem=W.crates.filter(c=>!c.done);
    if(rem.length)for(const c of rem)L.push({x:c.x,y:c.y,col:'#ff4438',lbl:c.n});
    else if(W.drop)L.push({x:W.drop.x,y:W.drop.y,col:'#f5b82e',lbl:W.drop.n});
  }else if(ch.kind==='fjord_vice'){
    const rem=W.crates.filter(c=>!c.done);
    if(rem.length)for(const c of rem)L.push({x:c.x,y:c.y,col:'#ff2a85',lbl:c.n});
    else if(W.drop)L.push({x:W.drop.x,y:W.drop.y,col:'#00f0ff',lbl:W.drop.n});
    if(W.rboat&&!W.rboat.caught)L.push({x:W.rboat.x,y:W.rboat.y,col:'#00f0ff',lbl:W.rboat.n});
  }else if(ch.kind==='vice_cross'){
    if(W.step===0&&W.foe)L.push({x:W.foe.x,y:W.foe.y,col:'#ff2a85',lbl:`Intercept Target (${Math.max(1,Math.ceil(W.foe.hp/W.foe.maxHp*100))}%)`});
    else if(W.step===1&&W.pier)L.push({x:W.pier.x,y:W.pier.y,col:'#00f0ff',lbl:W.pier.n});
    else if(W.step===2&&W.slip)L.push({x:W.slip.x,y:W.slip.y,col:'#00f0ff',lbl:W.slip.n});
  }else if(ch.kind==='intercept'){
    if(W.step===0&&W.foe){
      if(W.foe.stopped){const vc=ch.hijack&&findWireCar('wirevan')||W.foe;L.push({x:vc.x,y:vc.y,col:'#ff4438',lbl:'Hijack Armoured Van (E)'})}
      else L.push({x:W.foe.x,y:W.foe.y,col:'#ff4438',lbl:`Intercept Target (${Math.max(1,Math.ceil(W.foe.hp/W.foe.maxHp*100))}%)`});
    }else if(W.step===1){
      const vc=ch.hijack&&pl.car?.wireId!=='wirevan'&&findWireCar('wirevan');
      if(vc)L.push({x:vc.x,y:vc.y,col:'#ff4438',lbl:'Hijack Armoured Van (E)'});
      else if(W.drop)L.push({x:W.drop.x,y:W.drop.y,col:'#f5b82e',lbl:W.drop.n});
    }
  }else if(ch.kind==='transit'){
    if(W.step===0){
      const left=W.origin?Math.max(0,750-hyp(pl.x-W.origin.x,pl.y-W.origin.y)):750;
      if(pl.ride&&W.drop)L.push({x:W.drop.x,y:W.drop.y,col:'#ff4438',lbl:`Ride transit (${km(left)})`});
      else if(W.station)L.push({x:W.station.x,y:W.station.y,col:'#ff4438',lbl:W.station.n});
    }else if(W.drop)L.push({x:W.drop.x,y:W.drop.y,col:'#f5b82e',lbl:W.drop.n});
  }else if(ch.kind==='airlift'){
    const g=W.step===0?W.pick:W.land;
    if(g)L.push({x:g.x,y:g.y,col:W.step===1?'#f5b82e':'#ff4438',lbl:g.n});
  }
  return L;
}

function frame({add,who,beams,li,see,cx,cy,nt,tag}){
  if(!W||S.mode!=='wire')return;
  // Render 3D story characters (Preben Pastell, KingSkurkOne, Hedda Bjerke Tangen, Frank Løvebakken, Sturla Haugsgjerd, Ari Bajgora, Kjetil Østli, Aslak Nore, Peder Paragraf, Jørgen Jordal, Svein Smuge, Jonas, Lille-Leo)
  for(const[idx,N]of[[0,W.npc],[1,W.npc2]])if(N&&!N.aboard&&!pl.tun){
    const isOmar=/KingSkurkOne|Omar/.test(N.n),isPreben=/Preben/.test(N.n),isRonja=/Hedda Bjerke Tangen|Ronja Ravn/.test(N.n),isFrank=/Frank Løvebakken/.test(N.n),isSturla=/Sturla/.test(N.n),isAri=/Ari Bajgora/.test(N.n),isOstli=/Kjetil Østli/.test(N.n),isNore=/Aslak Nore/.test(N.n),isPeder=/Peder Paragraf/.test(N.n),isJorgen=/Jørgen/.test(N.n),isMonica=/Maja Granlund/.test(N.n),isDehli=/Lars Dehli/.test(N.n),isOlli=/Olli Løvstad/.test(N.n);
    const special=isOmar||isPreben||isRonja||isFrank||isSturla||isAri||isOstli||isNore||isPeder||isJorgen||isMonica||isDehli||isOlli;
    if(see(N.x,N.y)&&who){
      const coat=isOmar?[.07,.14,.11]:isPreben?[.96,.34,.66]:isRonja?[.07,.07,.10]:isFrank?[.16,.13,.24]:isSturla?[.52,.30,.12]:isAri?[.34,.12,.48]:isOstli?[.20,.24,.30]:isNore?[.14,.26,.16]:isPeder?[.12,.22,.38]:isJorgen?[.14,.36,.22]:isMonica?[.18,.14,.20]:isDehli?[.09,.11,.15]:isOlli?[.14,.20,.26]:[.24,.28,.36];
      who(0,N.x,N.y,0,Math.atan2(pl.y-N.y,pl.x-N.x),coat,isOmar?Math.sin(S.t*1.8)*.25:special?Math.sin(S.t*2.1+idx)*.18:0,null,0,0);
      li.push(N.x-cx,N.y-cy,12,0,(isOmar?.20:isPreben?.14:isRonja?1.22:isFrank?.78:isSturla?1.15:isAri?1.05:isOstli?1.18:isNore?.68:isPeder?.24:isJorgen?.26:isMonica?1.18:isDehli?.22:isOlli?.38:.85)*nt,(isOmar?1.15:isPreben?1.45:isRonja?.26:isFrank?.54:isSturla?.62:isAri?.36:isOstli?1.02:isNore?1.15:isPeder?.76:isJorgen?1.12:isMonica?.86:isDehli?.88:isOlli?.68:.75)*nt,(isOmar?.62:isPreben?1.72:isRonja?.46:isFrank?1.20:isSturla?.18:isAri?1.18:isOstli?.24:isNore?.26:isPeder?1.26:isJorgen?.52:isMonica?.22:isDehli?1.32:isOlli?1.22:.35)*nt,0);
    }
    if(tag&&hyp(N.x-pl.x,N.y-pl.y)<140)tag('wnpc'+idx,N.n,N.x,N.y,2.5,special?'fin':'shop',isOmar?'#37d67a':isPreben?'#00f0ff':isRonja?'#f43f5e':isFrank?'#a78bfa':isSturla?'#fb923c':isAri?'#e879f9':isOstli?'#fde047':isNore?'#a3e635':isPeder?'#38bdf8':isJorgen?'#4ade80':isMonica?'#f59e0b':isDehli?'#38bdf8':isOlli?'#60a5fa':'');
  }
  if(W.rival&&!W.rival.done&&!!W.rival.tun===!!pl.tun){
    const R=W.rival;
    if(see(R.x,R.y)){
      add(R.ty,R.x,R.y,R.z,R.a,R.c,R.br,R.roll,R.pitch);
      beams(R.x,R.y,R.a,R.ty,R.br);
      li.push(R.x-cx,R.y-cy,13,0,.72*nt,1.15*nt,.26*nt,0);
    }
    if(tag&&hyp(R.x-pl.x,R.y-pl.y)<180)tag('wrival',R.n,R.x,R.y,3.2,'fin','#a3e635');
  }
  if(W.rboat&&!W.rboat.caught&&!pl.tun){
    const RB=W.rboat;
    if(see(RB.x,RB.y)){
      add(27,RB.x,RB.y,.58,RB.a,[.98,.20,.58],0,Math.sin(S.t*3.2)*.05,0,0,0);
      li.push(RB.x-cx,RB.y-cy,18,0,1.75*nt,.18*nt,.88*nt,0);
    }
    if(tag&&hyp(RB.x-pl.x,RB.y-pl.y)<240)tag('wrboat',RB.n,RB.x,RB.y,2.8,'hot','#ff2a85');
  }
  const F=W.foe;
  if(F&&!F.stopped&&!!F.tun===!!pl.tun&&see(F.x,F.y)){
    add(F.ty,F.x,F.y,F.z,F.a,F.c,F.br,F.roll,F.pitch);
    beams(F.x,F.y,F.a,F.ty,F.br);
    const tail=W.ch.kind==='tail';
    li.push(F.x-cx,F.y-cy,13,0,(tail?.25:1.2)*nt,(tail?.72:.22)*nt,(tail?1.3:.14)*nt,0);
  }
  const mCol=W.ch.sturlaMoral,aCol=W.ch.ariMode;
  for(const H of W.foes)if(!H.done&&!!H.tun===!!pl.tun&&see(H.x,H.y)){
    add(H.ty,H.x,H.y,H.z,H.a,H.c,H.br,H.roll,H.pitch);
    beams(H.x,H.y,H.a,H.ty,H.br);
    li.push(H.x-cx,H.y-cy,13,0,(mCol?1.18:aCol?1.08:.22)*nt,(mCol?.60:aCol?.36:1.15)*nt,(mCol?.16:aCol?1.18:.62)*nt,0);
  }
  if(W.ch.kind==='fjord'&&!pl.tun){
    for(const c of W.crates)if(!c.done&&see(c.x,c.y)){
      add(12,c.x,c.y,.75+Math.sin(S.t*3)*.14,S.t,[.22,.86,.78],0,0,0,0,0);
      li.push(c.x-cx,c.y-cy,18,0,.25,1.3,1.2,0);
    }
  }
  if(W.ch.kind==='fjord_vice'&&!pl.tun){
    for(const c of W.crates)if(!c.done&&see(c.x,c.y)){
      add(12,c.x,c.y,.78+Math.sin(S.t*3.2)*.14,S.t*1.8,[.98,.18,.58],0,0,0,0,0);
      li.push(c.x-cx,c.y-cy,20,0,1.8,.2,.95,0);
    }
  }
}

function hud(){
  if(!W||S.mode!=='wire')return;
  const ch=W.ch;
  $('rhLeg').textContent=ch.act===-9?`Tøyen · ${ch.num}`:ch.act===-8?(ch.id==='d1'?'Litteratur · D1':`Plaza · ${ch.num}`):ch.act===-7?`Vice ’86 · ${ch.num}`:ch.act===-6?`Løvebakken · ${ch.num}`:ch.act===-5?`Jordal · ${ch.num}`:ch.act===-4?`Law · ${ch.num}`:ch.act===-3?`Press · ${ch.num}`:ch.act===-2?`Løkka · ${ch.num}`:ch.act===-1?`Sturla · ${ch.num}`:ch.act===0?`501 G · ${ch.num}`:`${tr('Line 0')} · ${ch.num}/15`;
  $('rhT').textContent=fmt(W.lim>0?Math.max(0,W.lim-W.t):W.t);
  if(ch.kind==='tail'){
    const stealth=!!(pl.car&&pl.car.dark);
    $('rhS').textContent=(stealth?tr('Stealth OK'):tr('LIGHTS ON (L)!'))+' · '+tr('Spook')+' '+Math.round(W.spook)+'%';
  }else if(ch.peil){
    $('rhS').textContent=tr('IMSI lock')+': '+Math.round(W.peil)+'%';
  }else if(ch.kind==='omar_hunt'){
    $('rhS').textContent=W.foes.filter(x=>x.done).length+' / '+W.foes.length+' · '+tr(ch.sturlaMoral?'Moral Currency':ch.ariMode?'Løkka Night':ch.jordalMode?'Jordal Gym':'501 Code');
  }else if(W.rival&&!W.rival.done){
    $('rhS').textContent=tr('Vs. Aslak Nore')+' ('+(W.rival.wi+1)+'/'+W.rival.wps.length+')';
  }else if(ch.omarCode){
    $('rhS').textContent=tr('501 Code')+' · '+kr(payOf(ch));
  }else{
    $('rhS').textContent=tr('Payout')+': '+kr(payOf(ch));
  }
}

return{
  ACTS,NODES,EDGES,CHAPTERS,payOf,
  activeChapter:()=>W?.ch||null,
  state:()=>W,
  retry:()=>{if(W?.ch)startChapter(W.ch)},
  visibleForPersona,boardChapters,isUnlocked,nodeCoords,clearedCount,boardClearedCount,nextChapter,nextOmarChapter,nextSturlaChapter,nextAriChapter,nextOstliChapter,nextPederChapter,nextJorgenChapter,nextRonjaChapter,nextViceChapter,nextDehliChapter,nextOlliChapter,renderList,openBoard,briefChapter,startChapter,onVehicleEntered,onHitPed,atWorkshop,atBoatSlip,step,goals,frame,hud,reset};
}

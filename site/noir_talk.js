// Oslo Noir — "Nattprat & Nattelauget" (Hero’s Quest II / Quest for Glory II-inspired local "Ask About" interrogation,
// cross-character clue chains, Vaterland Night Guild fence cellar, Learn-by-Doing RPG skills & hidden 501 Paladin Honor).
// Lazy-loaded on demand so initial Oslo Noir page startup adds 0 bytes; 100% local in browser (no external LLM/server).

function NoirTalk(C){
const{st,S,G,mem,keep,el,tr,kr,card,say,plotGpsTo,renderNoirSceneCanvas,gainSkill,addHonor,isPaladin,checkPaladin,ensureWire,quashHalfHeat,openLitteraturhusetHub,openPlazaHub,openOlliHub,PERSONAS,selectPersona,openPersonaMatcher,openGullkronikkCard,openRonjaDjCard,openVibekeTapeCard,openFrontPage,chooseRonjaCareer,buildRonjaCareerBox,triggerHannahMdmaRush,chooseYousefGig,buildYousefGigBox,noteSturlaVisit,openSturlaDoorCard,spawnSturlaDoor,openMeetupCard,spawnMeetup}=C;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

const DEF_TOPICS=['fjordvask','code501','nmt86','toiletbrush','lovebakken','brage','svarthumor','kulturprofilen','bhatti','kollisjon'];
const VALID_PERSONAS=['shadow','ronja','baby','olli','omar','ari','kari','monica','yousef','dehli','drevdal','ostli','sturla','preben','vibeke','astrid'];
const MEETUP_KEYS=['eup86','litfeud','plazalift','vipmelon','svartpress'];
const numOr=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:typeof v==='string'&&v.trim()&&Number.isFinite(+v)?+v:d;
function syncMem(){
  const pIds=Array.isArray(PERSONAS)&&PERSONAS.length?PERSONAS.map(p=>p.id):VALID_PERSONAS;
  if(typeof mem.persona!=='string'||!pIds.includes(mem.persona))mem.persona='shadow';
  if(!mem.pActs||typeof mem.pActs!=='object'||Array.isArray(mem.pActs))mem.pActs={gullkronikk:'',gullPrinted:'',gullCareer:'',bookAdv:false,ronjaDj:'',ronjaDjPay:false,hannahMdma:{drevdal:'',sturla:'',forfatter:''},hannahMdmaPaid:{drevdal:false,sturla:false,forfatter:false},hannahFame:false,hannahFamePaid:false,babyArc:'',babyPaid:false,olliArc:'',olliPaid:false,vibekeAffair:'',vibekePaid:false,krita:[],nattings:0,yousefOpEds:0,yousefVoucher:0,yousefBags:1,yousefGigs:{minister:0,nff:0,nammo:0},yousefLastGig:'',sturlaVisits:0,sturlaDoor:'',sturlaDoorPaid:{lie:false,borgli:false},sturlaDoorRun:{lie:false,borgli:false},meetups:{eup86:'',litfeud:'',plazalift:'',vipmelon:'',svartpress:''},meetupPaid:{eup86:false,litfeud:false,plazalift:false,vipmelon:false,svartpress:false},meetupRun:{eup86:false,litfeud:false,plazalift:false,vipmelon:false,svartpress:false}};
  if(typeof mem.pActs.gullkronikk!=='string')mem.pActs.gullkronikk='';
  if(typeof mem.pActs.gullPrinted!=='string')mem.pActs.gullPrinted='';
  if(typeof mem.pActs.gullCareer!=='string')mem.pActs.gullCareer='';
  mem.pActs.bookAdv=!!mem.pActs.bookAdv;
  if(typeof mem.pActs.ronjaDj!=='string')mem.pActs.ronjaDj='';
  mem.pActs.ronjaDjPay=!!mem.pActs.ronjaDjPay;
  const hm=mem.pActs.hannahMdma&&typeof mem.pActs.hannahMdma==='object'&&!Array.isArray(mem.pActs.hannahMdma)?mem.pActs.hannahMdma:{};
  mem.pActs.hannahMdma={drevdal:hm.drevdal==='take'||hm.drevdal==='refuse'?hm.drevdal:'',sturla:hm.sturla==='take'||hm.sturla==='refuse'?hm.sturla:'',forfatter:hm.forfatter==='take'||hm.forfatter==='refuse'?hm.forfatter:''};
  const hp=mem.pActs.hannahMdmaPaid&&typeof mem.pActs.hannahMdmaPaid==='object'&&!Array.isArray(mem.pActs.hannahMdmaPaid)?mem.pActs.hannahMdmaPaid:{};
  mem.pActs.hannahMdmaPaid={drevdal:!!hp.drevdal,sturla:!!hp.sturla,forfatter:!!hp.forfatter};
  mem.pActs.hannahFame=!!mem.pActs.hannahFame;
  mem.pActs.hannahFamePaid=!!mem.pActs.hannahFamePaid;
  mem.pActs.babyArc=mem.pActs.babyArc==='corner'||mem.pActs.babyArc==='doctor'?mem.pActs.babyArc:'';
  mem.pActs.babyPaid=!!mem.pActs.babyPaid;
  mem.pActs.olliArc=mem.pActs.olliArc==='street'||mem.pActs.olliArc==='stage'?mem.pActs.olliArc:'';
  mem.pActs.olliPaid=!!mem.pActs.olliPaid;
  if(typeof mem.pActs.vibekeAffair!=='string')mem.pActs.vibekeAffair='';
  mem.pActs.vibekePaid=!!mem.pActs.vibekePaid;
  mem.pActs.krita=Array.isArray(mem.pActs.krita)?[...new Set(mem.pActs.krita.filter(x=>typeof x==='string'&&x))].slice(0,30):[];
  mem.pActs.nattings=clamp(numOr(mem.pActs.nattings,0)|0,0,30);
  mem.pActs.yousefOpEds=Math.max(0,numOr(mem.pActs.yousefOpEds,0)|0);
  mem.pActs.yousefVoucher=clamp(numOr(mem.pActs.yousefVoucher,0)|0,0,99);
  mem.pActs.yousefBags=clamp(numOr(mem.pActs.yousefBags,1)|0,1,30);
  const yg=mem.pActs.yousefGigs&&typeof mem.pActs.yousefGigs==='object'&&!Array.isArray(mem.pActs.yousefGigs)?mem.pActs.yousefGigs:{};
  mem.pActs.yousefGigs={minister:Math.max(0,numOr(yg.minister,0)|0),nff:Math.max(0,numOr(yg.nff,0)|0),nammo:Math.max(0,numOr(yg.nammo,0)|0)};
  if(typeof mem.pActs.yousefLastGig!=='string')mem.pActs.yousefLastGig='';
  mem.pActs.sturlaVisits=clamp(numOr(mem.pActs.sturlaVisits,0)|0,0,999);
  mem.pActs.sturlaDoor=mem.pActs.sturlaDoor==='lie'||mem.pActs.sturlaDoor==='borgli'?mem.pActs.sturlaDoor:'';
  const sdp=mem.pActs.sturlaDoorPaid&&typeof mem.pActs.sturlaDoorPaid==='object'&&!Array.isArray(mem.pActs.sturlaDoorPaid)?mem.pActs.sturlaDoorPaid:{};
  mem.pActs.sturlaDoorPaid={lie:!!sdp.lie,borgli:!!sdp.borgli};
  const sdr=mem.pActs.sturlaDoorRun&&typeof mem.pActs.sturlaDoorRun==='object'&&!Array.isArray(mem.pActs.sturlaDoorRun)?mem.pActs.sturlaDoorRun:{};
  mem.pActs.sturlaDoorRun={lie:!!sdr.lie,borgli:!!sdr.borgli};
  const mt0=mem.pActs.meetups&&typeof mem.pActs.meetups==='object'&&!Array.isArray(mem.pActs.meetups)?mem.pActs.meetups:{};
  const mtp0=mem.pActs.meetupPaid&&typeof mem.pActs.meetupPaid==='object'&&!Array.isArray(mem.pActs.meetupPaid)?mem.pActs.meetupPaid:{};
  const mtr0=mem.pActs.meetupRun&&typeof mem.pActs.meetupRun==='object'&&!Array.isArray(mem.pActs.meetupRun)?mem.pActs.meetupRun:{};
  mem.pActs.meetups={};mem.pActs.meetupPaid={};mem.pActs.meetupRun={};
  for(const k of MEETUP_KEYS){mem.pActs.meetups[k]=typeof mt0[k]==='string'?mt0[k].slice(0,20):'';mem.pActs.meetupPaid[k]=!!mtp0[k];mem.pActs.meetupRun[k]=!!mtr0[k]}
  if(!mem.rpg||typeof mem.rpg!=='object'||Array.isArray(mem.rpg))mem.rpg={stealth:15,drive:15,signal:15,street:15,honor:50,hits:0,arch:'',paladin:false};
  for(const[k,d]of[['stealth',15],['drive',15],['signal',15],['street',15],['honor',50]])mem.rpg[k]=clamp(numOr(mem.rpg[k],d),0,100);
  mem.rpg.hits=Math.max(0,numOr(mem.rpg.hits,0)|0);
  if(typeof mem.rpg.arch!=='string')mem.rpg.arch='';
  mem.rpg.paladin=!!mem.rpg.paladin;
  if(!mem.talk||typeof mem.talk!=='object'||Array.isArray(mem.talk))mem.talk={topics:DEF_TOPICS.slice(),asked:{},drops:[],guild:false,tools:[],prep:'',metacog:false,calm:true,fenced:0,charity:0};
  mem.talk.topics=Array.isArray(mem.talk.topics)?mem.talk.topics.filter(x=>typeof x==='string'):DEF_TOPICS.slice();
  for(const t of DEF_TOPICS)if(!mem.talk.topics.includes(t))mem.talk.topics.push(t);
  if(!mem.talk.asked||typeof mem.talk.asked!=='object'||Array.isArray(mem.talk.asked))mem.talk.asked={};
  mem.talk.drops=Array.isArray(mem.talk.drops)?mem.talk.drops.filter(x=>typeof x==='string'):[];
  mem.talk.tools=Array.isArray(mem.talk.tools)?mem.talk.tools.filter(x=>typeof x==='string'):[];
  if(typeof mem.talk.prep!=='string')mem.talk.prep='';
  mem.talk.metacog=!!mem.talk.metacog;
  mem.talk.calm=mem.talk.calm!==false;
  mem.talk.fenced=Math.max(0,numOr(mem.talk.fenced,0)|0);
  mem.talk.charity=Math.max(0,numOr(mem.talk.charity,0)|0);
}
syncMem();

const ARCHETYPES=[
  {id:'muscle',n:'Enforcer · Fighter',sub:'+20% ramming force & −20% crash damage on Oslo streets'},
  {id:'hacker',n:'OSINT Hacker · Magic-User',sub:'−20% IMSI lock speed, radar reveal at Signal 40+ & 49.4 MHz heist spoof'},
  {id:'thief',n:'Night Thief · Stealth',sub:'+25% Night Guild fence payout, faster dark-lights cooldown & Thief Sign entry'}];

const kw=s=>new RegExp('(?:^|[^a-z0-9æøå])(?:'+s+')(?=$|[^a-z0-9æøå])','i');
const TOPICS=[
  {id:'fjordvask',n:'Fjordvask AS',re:kw('fjordvask|shell|hvitvask|utvikling|launder|ebitda')},
  {id:'code501',n:'501 Street Code',re:kw('501|kodeks|code|omar|plystr|whistl|kingskurk|skurk')},
  {id:'nmt86',n:'Aker Brygge ’86 & NMT',re:kw('1986|86|nmt|simonsen|pastell|preben|vice|scarab|eurodollar|japp')},
  {id:'toiletbrush',n:'The Toilet-Brush Myth',re:kw('toilet|brush|dobørst|børst|eia|willy|blindern|sosiolog|myte|myth')},
  {id:'lovebakken',n:'Løvebakken & Whip',re:kw('løvebakken|lovebakken|storting|whip|innpisker|frank|hedda|bjerke|tangen|ronja|zoey|zoe|grubbegata')},
  {id:'brage',n:'The Brage Psychologist',re:kw('brage|bragepris|brageprisen|maja|granlund|dehli|lars dehli|wolfgang|wee|uncut|kjendispsykolog|psykolog|psychologist|illegal praksis|metakognitiv|zugly|litteraturhuset')},
  {id:'svarthumor',n:'Svart Humor · Hidden Mic',re:kw('svart humor|hadaoui|hadoui|yousef|bøler|boler|skjult kamera|hidden camera|satiriks|storbynatt|fleksnes')},
  {id:'kulturprofilen',n:'«Kulturprofilen» · VIP Guestlists',re:kw('kulturprofil|kulturprofilen|drevdal|gaute|vip|gjesteliste|guestlist|bakrom|backroom|etterfest|afterparty|nattklubb|utested')},
  {id:'bhatti',n:'Vibeke Vika & Bhatti Wiretap',re:kw('bhatti|batti|arfan|afran|vibeke|vika|sjefredaktør|sjefredaktor|pst-opptak|pst|habilitet|kildevern')},
  {id:'kollisjon',n:'Midnight Collisions · Oslo Crossovers',re:kw('kollisjon|kollisjoner|møte|møter|skjøteledning|skjoteledning|extension cord|semikolon|semicolon|heisterapi|vannmelon-krasj|ordtak|ulv i fåreklær')},
  {id:'imsi',n:'IMSI & Project Cross',re:kw('imsi|peil|kryss|project cross|scanner|skanner|avlytt|wiretap|burner|kontantkort')},
  {id:'tjuvholmen',n:'Tjuvholmen & Ring',re:kw('tjuvholmen|kjell|ring|penthouse|baron|holmenkollen|bestikk')},
  {id:'guild',n:'The Night Guild',re:kw('guild|nattelaug|laug|heler|fence|vaterland|brugata|bakgård|alley')},
  {id:'akersgata05',n:'Akersgata 05:00 Press',re:kw('akersgata|05:00|presse|press|østli|ostli|nore|vg|aftenposten|rederhaugen|falck')},
  {id:'jordal_kids',n:'Jordal Night Boxing',re:kw('jordal|boksing|boxing|tøyen|toyen|ungdom|kids|leo|jonas|jørgen|jorgen|lille-leo')},
  {id:'kapittel4',n:'Chapter 4 · Glass-Lift Patient',secret:true,re:kw('kapittel 4|chapter 4|glassheis|glass lift|heisfobi|plaza|pasient|patient|divan|sehesteds')},
  {id:'portrettet',n:'The 35mm Portrait · Eriksen or Dehli?',secret:true,re:kw('portrett|portrettet|richard|eriksen|dagblad|dagbladet|fotograf|photographer|mørkerom|darkroom|35mm|35 mm|lukkertid|ullevål|ous')},
  {id:'gullkronikk',n:'The Gold Op-Ed · Sturla’s Gold Pen',secret:true,re:kw('gullkronikk|gullkronikken|kronikk|op-ed|gullpenn|gullpennen|gold pen|spøkelsesskriv|ghostwrit|byttet sex|naturalia')},
  {id:'gullkarriere',n:'Morgenbladet Column vs. Book Deal',secret:true,re:kw('morgenblad|morgenbladet|bokkontrakt|book deal|book contract|forlag|forlaget|forskudd|spaltist|kommentator')},
  {id:'djjobb',n:'Hedda’s VIP DJ Gig · Gaute’s Booth',secret:true,re:kw('dj|dj-jobb|djjobb|spillejobb|platespiller|miksepult|techno|resident|pioneer')},
  {id:'mdma',n:'MDMA Afterparty · Take It or Stay Cold?',secret:true,re:kw('mdma|emma|molly|ecstasy|krystall|kapsel|etterfest-dop|st\\. hanshaugen-forfatter|forfatteren')},
  {id:'anneholt',n:'Anne Holt Revolver Interview',secret:true,re:kw('anne holt|holt|revolver|revolverintervju|revolverintervjuet|krimdronning|krimdronningen|justisminister|berømmelse|kjendisstatus')},
  {id:'dirtydancing',n:'Dirty Dancing · Watermelon & The Lift',secret:true,re:kw('dirty dancing|baby|husmann|hjørne|hjorne|corner|vannmelon|watermelon|johnny|løftet|loftet|the lift|kellerman')},
  {id:'daviunge',n:'Da vi var unge · Street Fragments',secret:true,re:kw('da vi var unge|da vi var yngre|olli|løvstad|lovstad|marco|arjan|ivor|bokhandlerpris|bokhandlerprisen|uten punktum')},
  {id:'nattings',n:'Hash on Tab · Nattings & Krita',secret:true,re:kw('hasj|hash|nattings|krita|krite|kriter|dop|tjall|bønne|blås|joint')},
  {id:'yousefgigs',n:'Minister, NFF TV or Nammo MC',secret:true,re:kw('kulturminister|kulturministeren|minister|fotballforbund|fotballforbundet|nff|ullevaal|nammo|konferansier|konfransier|e-up|eup')},
  {id:'gullmanus',n:'Doorway · Rx Op-Ed & Gold Script',secret:true,re:kw('anders|danielsen|danielsen lie|fastlege|vanedannende|medisin|medisiner|resept|reseptblokk|b-preparat|sobril|valium|borgli|kristoffer|kristoffer borgli|gullmanus|gullmanuset|filmmanus|syk pike|dream scenario')},
  {id:'panama86',n:'Svartskjær Panama ’86',secret:true,re:kw('panama|svartskjær|svartskjaer|cayman|trust|holding 86')},
  {id:'container19',n:'Container 19 · Filipstad',secret:true,re:kw('container 19|kontainer 19|container|filipstad|manifest|smuge|kran')},
  {id:'signet',n:'Signet-Ring Recording',secret:true,re:kw('signet|signetring|ring-opptak|theatercafe|theatercafé|perrong|platform')},
  {id:'krakesolv',n:'Crow Silver (Thief Sign)',secret:true,re:kw('kråkesølv|krakesolv|crow silver|tyvetegn|thief sign|dinarzad|kråka|kraka')},
  {id:'frekvens49',n:'49.4 MHz Alarm Spoof',secret:true,re:kw('49\\.4|49,4|mhz|frekvens|frequency|dazzle|munch-alarm|spoof')},
  {id:'rakeesh',n:'Oath of the Night Watch',secret:true,re:kw('rakeesh|paladin|nattevakt|night watch|ære|honor|honour|shapeir|raseir|hero.?s quest')}];

const SPEAKERS={
  kari:{n:'Kari Spaner',role:'Wiretap Investigator · Grønland Basement',scene:'gronland_hq',
    greet:'Coffee is from midnight and Henlegg cut our overtime, so make it count. What lead did you bring down to the basement?'},
  yousef:{n:'Yousef Hadaoui',role:'Comedian & Svart Humor Creator · Bøler & Grønland Torg',scene:'vaterland',
    greet:'Relax, brother — hidden camera is rolling for Svart Humor! From Bøler football pitches to Grønland Torg, half this city drops its guard the second you smile with a microphone. What are you asking?'},
  borre:{n:'Børre Brekk',role:'Street Logistics Boss · Grønland',scene:'vaterland',
    greet:'Twelve burners in my coat and none of them ring for small talk. Speak fast before a grey sedan rolls past.'},
  ring:{n:'Kjell T. Ring',role:'Chairman · Fjordvask Utvikling AS',scene:'front',
    greet:'You have thirty seconds on my Tjuvholmen terrace. I build Oslo’s skyline — I don’t discuss pier rumours.'},
  peder:{n:'Peder Paragraf',role:'Defence Counsel · Advokatfirmaet Paragraf',scene:'tinghuset',
    greet:'Everything said on these courthouse steps is covered by client privilege — provided my retainer is paid. Ask carefully.'},
  lasse:{n:'Lasse Bestikk',role:'Chair · City Hall Zoning Committee',scene:'tinghuset',
    greet:'Keep your voice down! The zoning vote is tomorrow and journalists are crawling all over Rådhusplassen.'},
  svein:{n:'Svein Smuge',role:'Dock Foreman · Filipstad Crane Union',scene:'heist',
    greet:'Salt fog rusts the cranes and Tjuvholmen suits buy the quay out from under us. What are you digging for?'},
  sturla:{n:'Sturla Haugsgjerd',role:'The Gold Informant · Blindern & St. Hanshaugen',scene:'blindern',
    greet:'Fascinating! Professor Willy asked the exact same thing — though he wanted a darker answer for chapter four. Pull up a chair.'},
  aslak:{n:'Aslak Henlegg',role:'Deputy Chief of Statistics · Police Command',scene:'gronland_hq',
    greet:'Our clearance statistics are spotless this quarter. Unless you have a signed confession, consider the matter dismissed.'},
  nore:{n:'Aslak Nore',role:'Novelist & Commentator · Rederhaugen',scene:'akersgata',
    greet:'Østli chases crowbars on the east side; I follow three generations of shipping trusts from Bygdøy to Akershus. What have you got?'},
  preben:{n:'Preben «Pastell»',role:'1986 Yacht Broker · Aker Brygge Marina',scene:'vice',
    greet:'Hold on — putting Zurich on hold on the Simonsen NMT-450! Summer ’86 never ended on this pier, darling. Talk to me!'},
  ronja:{n:'Hedda Bjerke Tangen',role:'Bygda Zoe Barnes · OSINT & Ambush Reporter · Stortinget T',scene:'lovebakken',
    greet:'Sturla Haugsgjerd pulled me out of a small-town newsroom, and now my ThinkPad bounces through three Tor relays under Stortinget T. Give me a keyword and let’s see whose server bleeds.'},
  frank:{n:'Frank Løvebakken',role:'Parliamentary Whip · Stortinget',scene:'lovebakken',
    greet:'*Taps gold signet ring twice on the railing.* Majorities are built in the dark, my friend. What do you think you know?'},
  sindre:{n:'Sindre Snusk',role:'Ring 2 Coupe Crew · Challenger',scene:'vaterland',
    greet:'Old men drink espresso on Aker Brygge while my coupes own Ring 2. Watch your tone or walk home.'},
  jorgen:{n:'Jørgen «Jordal»',role:'Night Boxing Coach · Jordal & Tøyen',scene:'jordal',
    greet:'Gloves up, burners outside. Every kid hitting the heavy bag tonight is one less runner on Sindre Snusk’s corner.'},
  ari:{n:'Ari Bajgora',role:'Voice of Løkka · Markveien 32 Studio',scene:'lokka',
    greet:'Beat is still bouncing in the booth and rain’s coming down on Thorvald Meyers gate. What’s the word on the street?'},
  omar:{n:'KingSkurkOne',role:'The Whistler · 501 G Street Code',scene:'vaterland',
    greet:'*Whistles low in the alley.* Spray can in one pocket, code in the other. Never touch working people — ask what you came to ask.'},
  ostli:{n:'Kjetil Østli',role:'Author of Politi og røver · Akersgata 55',scene:'akersgata',
    greet:'Paper cup number six and rotary deadline is 05:00. Give me one solid street receipt so we beat Aslak Nore to print.'},
  vibeke:{n:'Vibeke Vika',role:'Chief Editor · Akersgata 55 (5th Floor)',scene:'akersgata',
    greet:'The rotary presses roll at 05:00 and I decide what Oslo wakes up to. If Henlegg or rival desks are whispering about old PST wiretaps and Arfan Bhatti — put your cards on my desk right now.'},
  kraka:{n:'«Kråka» · Vaterland Fence',role:'Mistress of The Night Guild · Brugata Cellar',scene:'guild',
    greet:'Like Dinarzad beneath Shapeir’s alleys: if it fell off a Tjuvholmen yacht or a ministerial desk, it has a price down here.'},
  monica:{n:'Maja Granlund',role:'Prize-Winning Author & Jurist · Litteraturhuset',scene:'litteraturhuset',
    greet:'Cardi B in my headphones before the reading, statutes in my bag after. Half of Litteraturhuset swears my celebrity psychologist is Lars Dehli from Wolfgang Wee — and the other half swears it’s ex-Dagbladet photographer Richard Eriksen. Who is your money on?'},
  dehli:{n:'Lars Dehli',role:'Psychologist, Punk Frontman & Uncut Regular · Oslo Plaza',scene:'plaza',
    greet:'Thirty-four floors straight up in the Oslo Plaza glass lift cures most phobias. Wolfgang’s mic is still warm and half of Oslo waves Maja’s Brage book at me while Akersgata points at Richard Eriksen — what’s on your mind?'},
  drevdal:{n:'Gaute Drevdal',role:'«Kulturprofilen» · Nightclub Contact · Youngstorget & Torggata',scene:'vip_club',
    greet:'Half of Akersgata spent years calling me "Kulturprofilen" in blacked-out headlines while still begging for a spot behind the velvet rope. Every Tjuvholmen broker, Løvebakken advisor and festival regular signed my guestlist after 02:00 — who are you digging into?'},
  forfatter:{n:'St. Hanshaugen Novelist',role:'Acclaimed Literary Author · St. Hanshaugen Loft',scene:'blindern',
    greet:'Come in, close the double doors — Waldemar Thranes gate is freezing tonight. Everyone from Gyldendal and Blindern is in the kitchen, and I saved pure crystal MDMA on a vintage Penguin paperback. Are you in, or just taking notes?'},
  holt:{n:'Anne Holt',role:'Crime Queen, Lawyer & Ex-Justice Minister · Litteraturhuset & Bygdøy',scene:'litteraturhuset',
    greet:'Forty million books sold and a term as Minister of Justice teach you to spot an ambush from across the room. You have ten minutes for your portrait interview — keep your questions civil.'},
  lie:{n:'Anders Danielsen Lie',role:'Actor & Medical Doctor · Sturla’s Doorway',scene:'sturla_door_lie',
    greet:'Keep your voice down in the stairwell — I came straight from clinic hours and traded a discreet prescription of addictive sedatives for two thousand words from Sturla’s gold pen. Nobody in Akersgata needs to know who drafted my morning op-ed.'},
  borgli:{n:'Kristoffer Borgli',role:'Film Director & Satirist · Sturla’s Doorway',scene:'sturla_door_borgli',
    greet:'Careful on the stairs — the ink on this gold screenplay is still wet! Sturla Haugsgjerd just turned half of Oslo’s midnight narcissists into three acts of pure festival gold for me.'},
  olli:{n:'Olli Løvstad',role:'19-Year-Old Author of Da vi var unge · Tøyen Torg & Brugata',scene:'olli_toyentorg',
    greet:'no capital letters and no periods bro — just wet tram tracks from tøyen to brugata and notebooks full of brothers who grew up too fast. half of litteraturhuset wants a piece of da vi var unge tonight. what are you asking about?'}};

// Specific cross-character answers: [reply, {unlock, drop:[id,cash,x,y,lbl], honor, skill:[k,v], heatHalf, guardStreet, metacog}]
const LINES={
  sturla:{
    toiletbrush:['In A4 Oslo, institutions enforce trust. Outside the law, hyper-morality is your only credit score — miss the toilet brush in Tøyen and Sindre assumes you’ll crack under interrogation!',{unlock:'gullkronikk',skill:['street',4]}],
    svarthumor:['Yousef Hadaoui got his start on Storbynatt with Harald Eia and Bård Tufte! His hidden-camera interviews on Grønland Torg expose more real Oslo sociology in two minutes than an entire Blindern seminar!',{skill:['street',4]}],
    brage:['Half the Litteraturhuset bar swears Maja Granlund’s celebrity psychologist is Lars Dehli from Wolfgang Wee — punk vocalist, "Illegal praksis" — while old press hands swear it’s ex-Dagbladet photographer Richard Eriksen! I fanned both rumours myself! Look at "Chapter 4" though: who is the patient?',{unlock:'kapittel4',skill:['street',5]}],
    kapittel4:['Everyone debates Dehli versus Richard Eriksen’s 35mm darkroom "Portrait", while Tjuvholmen panics over the patient in Chapter 4 — a real-estate fixer hyperventilating in Oslo Plaza’s glass lift!',{unlock:'portrettet',skill:['street',3]}],
    portrettet:['Brilliant literary ambiguity! Give the psychologist Lars Dehli’s podcast charisma AND Richard Eriksen’s 35mm Dagbladet photographer eye, and neither Oslo Plaza nor Ullevål can prove a thing!',{skill:['street',4]}],
    gullkronikk:['Pure reciprocity outside A4 morality! I discovered Hedda Bjerke Tangen writing hungry local scoops out in småbyen; when she needed rhetorical dynamite against Løvebakken, she traded a night on St. Hanshaugen for two thousand words from my gold pen!',{skill:['street',5]}],
    mdma:['From Gaute Drevdal’s Torggata loft to my kitchen table and the novelist upstairs on St. Hanshaugen, everyone offers Hedda Bjerke Tangen MDMA after 02:00 — testing whether the girl from bygda loses control or records the whole room!',{unlock:'mdma',skill:['street',4]}],
    anneholt:['When I pulled Hedda Bjerke Tangen out of småbyen, even I didn’t expect her to ambush Anne Holt in a merciless revolver interview at Litteraturhuset! Instant national celebrity in ten minutes!',{unlock:'anneholt',skill:['street',5]}],
    nattings:['Wait — Yousef Hadaoui has half of Oslo from Grønland Torg to Tjuvholmen writing his late-night hash on a tab?! Pure Marcel Mauss gift-economy! Bring me a pocket of that unpaid nattings at 03:30 and my gold pen will write two thousand words lethal enough to humiliate all of Oslo at 05:00!',{unlock:'gullkronikk',skill:['street',5]}],
    nmt86:['In June ’86 I shared champagne on Aker Brygge with Preben «Pastell». He bragged that young Kjell T. Ring hid his first yacht loan inside a shell called "Svartskjær Panama ’86". Ask Preben or Peder about Panama!',{unlock:'panama86',skill:['street',5]}],
    panama86:['Svartskjær Panama ’86! Preben wrote the NMT ledger in pink ink and Peder Paragraf notarized the bearer shares before his bar exam was dry.',{skill:['street',2]}],
    imsi:['When Kari Spaner’s IMSI-catcher sweeps Grønland, Professor Willy thinks it’s state panopticon — I just feed Henlegg a fake narco-submarine at Sognsvann!',{unlock:'akersgata05',skill:['signal',3]}],
    guild:['Every good sociologist knows Oslo’s night economy has an underground guild. Whisper "Crow Silver" at the iron cellar door in Vaterland Alley — tell Kråka I sent you.',{unlock:'krakesolv',skill:['street',4]}],
    rakeesh:['Even in lawless rooms, a rare few live by an unbroken oath — like the Paladin trial of old Shapeir. Keep the 501 Code, help Jørgen’s kids, and the city remembers.',{honor:4,skill:['street',3]}]},
  yousef:{
    svarthumor:['Growing up on Bøler taught me you can disarm anyone if you hit the right button with humour! At twenty I actually wanted to join the police to build bridges — poor eyesight killed that dream, so now I catch Tjuvholmen hypocrites on hidden camera instead!',{honor:5,skill:['street',5]}],
    nattings:['Pay cash for a nattings?! Brother, from Bøler to St. Hanshaugen you smile, say "put it on the Svart Humor account", and score hash on credit from everyone — then trade the whole stash to Sturla Haugsgjerd for a front-page gold op-ed!',{unlock:'gullkronikk',skill:['street',5]}],
    fjordvask:['I interviewed one of Kjell T. Ring’s bagmen on Grønland Torg for Svart Humor — told him it was a quiz on Norwegian proverbs and he accidentally dropped a 30 000 kr cash envelope behind the fruit stand!',{drop:['yousef_torg',30000,646,224,'Grønland Torg Fruit-Stand Drop'],unlock:'container19',skill:['street',5]}],
    toiletbrush:['My dad came from Morocco on May 17, 1971 and learned Norwegian from Donald Duck pocket books — and he loved Marve Fleksnes! Tell Sturla that Fleksnes understood Norwegian petty morality forty years before Blindern!',{honor:3,skill:['street',4]}],
    code501:['KingSkurkOne and I agree on one thing: punch upwards at Tjuvholmen and Løvebakken, never downwards at ordinary folks on Grønland.',{honor:5,skill:['street',4]}],
    brage:['Norwegian media is way too timid! At least Maja Granlund, Lars Dehli and Richard Eriksen got all of Litteraturhuset sweating over who’s on the couch in Chapter 4!',{unlock:'kapittel4',skill:['street',4]}]},
  preben:{
    nmt86:['June ’86, darling! Deregulated credit, white Scarabs doing 70 km/h past Hovedøya and a four-kilo Simonsen NMT-450 on every table at Aker Brygge!',{skill:['drive',3]}],
    nattings:['Hash on credit?! In June ’86 we put whole Riva yachts on credit, darling — though Yousef Hadaoui managing to bum nattings off Aker Brygge brokers is impressive!',{skill:['street',3]}],
    panama86:['Keep your voice down! How do you know Svartskjær Panama ’86?! Take 40 000 kr from my marina locker off Rådhusbryggene and leave my NMT ledger out of Akersgata!',{drop:['panama_cache',40000,-863,3,'Preben’s 1986 Eurodollar Locker'],skill:['street',5]}],
    tjuvholmen:['Kjell T. Ring wore pastel espadrilles on my pontoon in 1986 before he bought his first Tjuvholmen crane. I still know where his offshore trusts sleep.',{unlock:'panama86',skill:['street',3]}],
    fjordvask:['Fjordvask is just 1986 Eurodollar banking with greyer suits and worse synth music, darling.',{skill:['street',2]}]},
  peder:{
    fjordvask:['Fjordvask Utvikling AS is a tax-compliant urban renewal vehicle. Any allegation to the contrary will meet an immediate injunction at Oslo Courthouse.',{skill:['street',3]}],
    brage:['*Dabs forehead with silk handkerchief.* Whether Maja Granlund modelled her Brage psychologist on Lars Dehli from Wolfgang Wee or ex-Dagbladet photographer Richard Eriksen is irrelevant — my Tjuvholmen clients are terrified of "Chapter 4", and jurist Granlund made every line injunction-proof!',{unlock:'kapittel4',skill:['street',4]}],
    kapittel4:['Keep your voice down! If Akersgata connects the elevator-phobic developer in Chapter 4 to Lasse Bestikk or Kjell T. Ring, we’re finished. Take 35 000 kr from our Sehesteds plass hush retainer and leave the audiobook master alone!',{drop:['brage_hush',35000,-705,646,'Sehesteds plass Hush Fund'],unlock:'portrettet',skill:['street',5]}],
    portrettet:['First Wolfgang Wee’s podcast fans, now old Dagbladet darkroom negatives from Richard Eriksen’s press days?! My clients cannot fight two rumours at once!',{skill:['street',3]}],
    gullkronikk:['That morning op-ed tore Frank Løvebakken’s harbour clause apart! Sturla Haugsgjerd’s unmistakable prose, fed by his small-town prodigy Hedda Bjerke Tangen after a midnight tryst on St. Hanshaugen — utterly shameless, legally untouchable!',{skill:['street',4]}],
    nattings:['Did Yousef Hadaoui seriously try to put illicit late-night hash on my law firm’s client tab?! Legally outrageous — and somehow he still left with a joint!',{skill:['street',4]}],
    panama86:['*Adjusts silk cufflinks.* Svartskjær Panama ’86 is forty years past the statute of limitations… mostly. Take this free legal retainer credit (+35 000 kr escrow settlement) and forget that trust name.',{drop:['peder_escrow',35000,-1590,-345,'Paragraf Tjuvholmen Escrow'],skill:['street',5]}],
    code501:['KingSkurkOne wore a silk necktie into Courtroom 228 and made the jury laugh at my cross-examination. Formidable courtroom instincts, infuriating code.',{honor:3,skill:['street',3]}],
    signet:['If Hedda Bjerke Tangen actually recorded Frank Løvebakken’s signet-ring confession, even my procedural motions cannot save his seat on the Finance Committee.',{skill:['street',3]}]},
  kari:{
    fjordvask:['Thirty-eight million washed from Grønland kiosks into Tjuvholmen concrete — and all of it came ashore inside "Container 19" at Filipstad. Ask dock foreman Svein Smuge about Container 19!',{unlock:'container19',skill:['signal',4]}],
    svarthumor:['Yousef Hadaoui filmed a Svart Humor hidden-camera segment right outside our Grønland station — half the patrol laughed so hard they missed Børre’s courier rolling past!',{honor:3,skill:['street',3]}],
    brage:['Half of Grønland basement thinks Maja Granlund’s Brage psychologist is Lars Dehli on Wolfgang Wee; the older detectives swear the 35mm darkroom eye is ex-Dagbladet photographer Richard Eriksen. Either way, Chapter 4 nails a Fjordvask suit!',{unlock:'kapittel4',skill:['street',3]}],
    portrettet:['Richard Eriksen shot gritty 1990s Oslo street portraits for Dagbladet before becoming a psychologist at Ullevål — if he photographed young Kjell T. Ring back then, Tjuvholmen has double reason to sweat.',{skill:['signal',4]}],
    gullkronikk:['Hedda Bjerke Tangen trading a night on St. Hanshaugen for Sturla Haugsgjerd’s gold pen? Dirty politics, sure — but that bygda Zoe Barnes forced Løvebakken off our backs in one morning.',{skill:['street',3]}],
    imsi:['Our basement IMSI-catcher locks onto stationary burners fast, unless someone dives into Operatunnelen or runs a 49.4 MHz dazzler from Hedda Bjerke Tangen.',{unlock:'frekvens49',skill:['signal',4]}],
    lovebakken:['Every time Project Cross gets close to Tjuvholmen, a committee whip on Løvebakken freezes our budget through Deputy Chief Henlegg.',{unlock:'signet',skill:['street',3]}],
    code501:['KingSkurkOne robs syndicates, never working people — and when Sindre Snusk framed an innocent dockworker, SkurkOne testified in open court.',{honor:4,skill:['street',3]}],
    rakeesh:['An honourable operator in Oslo after dark? Keep civilians safe, stand by Jordal’s kids and expose the top floor — you’d be the closest thing Grønland has to a Paladin.',{honor:4}]},
  svein:{
    fjordvask:['They threatened to close our Filipstad crane pension fund unless I waved one feeder container past customs in the night fog.',{unlock:'container19',skill:['street',3]}],
    container19:['You heard about Container 19? Kjell T. Ring promised it was machinery — it was shrink-wrapped cash pallets. Here is the union emergency stash (+35 000 kr) so you expose Ring, not my dock crew!',{drop:['container19_stash',35000,-1715,85,'Filipstad Crane Union Stash'],honor:8,skill:['stealth',4]}],
    tjuvholmen:['Glass penthouses thirty metres from where we welded ship hulls in the eighties. Ask Preben «Pastell» who financed the first quay.',{unlock:'nmt86',skill:['street',2]}]},
  ronja:{
    lovebakken:['Sturla Haugsgjerd found me at a local paper out in småbyen, and Oslo’s elite still thinks I’m harmless. Frank Løvebakken taps his gold signet ring twice before burying a minister — I planted a mic under his limousine and pulled the raw "Signet-Ring Recording"!',{unlock:'signet',skill:['signal',5]}],
    toiletbrush:['Sturla Haugsgjerd talks about street reciprocity — he’s the one who discovered me in småbyen, and when I needed a front-page op-ed lethal enough to gut Løvebakken’s vote, I put his famous gold pen to work.',{unlock:'gullkronikk',skill:['street',4]}],
    gullkronikk:['A girl from bygda doesn’t conquer Oslo with polite press releases. I traded one night on St. Hanshaugen for a front-page gold op-ed from Sturla Haugsgjerd’s gold pen — and Frank Løvebakken’s harbour bill died before breakfast. The unredacted draft is still cached at St. Hanshaugen.',{drop:['gullkronikk_draft',30000,-548,1872,'St. Hanshaugen Gold Op-Ed Draft'],skill:['street',5]}],
    mdma:['Gaute Drevdal on Torggata, Sturla Haugsgjerd on St. Hanshaugen, and that acclaimed novelist up on Waldemar Thranes gate — all three push MDMA across the table at 03:00. Whether I swallow it for the rush or palm it stone-cold sober is my call.',{unlock:'mdma',skill:['street',5]}],
    anneholt:['Want instant fame in Norway? Don’t wait ten years in Akersgata’s copy pool — book ten minutes with crime queen and ex-Justice Minister Anne Holt at Litteraturhuset and turn a polite portrait into a merciless revolver interview!',{unlock:'anneholt',skill:['street',5]}],
    brage:['I scraped both leads in Maja Granlund’s Brage book: the podcast quotes scream Lars Dehli on Wolfgang Wee, while the 35mm Leica metadata points straight at ex-Dagbladet photographer Richard Eriksen! And Chapter 4’s patient rode Oslo Plaza’s lift at 23:40.',{unlock:'kapittel4',skill:['signal',4]}],
    portrettet:['Look at Granlund’s "Portrettet" motif: silver-gelatin darkroom trays AND clinical psychology notes. That’s why nobody can tell where Richard Eriksen ends and Lars Dehli begins.',{skill:['signal',4]}],
    signet:['Confront Frank Løvebakken or Lasse Bestikk with the Signet-Ring Recording — watch how fast they pull undercover patrols off the west side.',{skill:['signal',3]}],
    imsi:['Police Command’s older alarms and IMSI relays share a blind spot on 49.4 MHz. Build or buy a dazzler in the Vaterland Night Guild and you can spoof heist alarms!',{unlock:'frekvens49',skill:['signal',5]}],
    frekvens49:['Pulse 49.4 MHz right before a heist and Sentrum dispatch drops a full wanted star off the initial scramble. Modern magic-user craft.',{skill:['signal',4]}],
    guild:['Behind Brugata in Vaterland Alley there’s an iron door marked with a chalk raven. Use the Thief Sign or whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',4]}]},
  frank:{
    lovebakken:['Legislation is sausage and harbour concrete. My committee keeps Oslo competitive — don’t confuse cynical gossip with statecraft.',{skill:['street',3]}],
    brage:['Literary prizes at Litteraturhuset do not concern Løvebakken… though I did ask Peder Paragraf whether that psychologist is Lars Dehli or Richard Eriksen, and who rode Oslo Plaza’s glass elevator.',{skill:['street',3]}],
    gullkronikk:['*Slams morning paper onto the railing.* That venomous gold op-ed had Sturla Haugsgjerd’s prose and Hedda Bjerke Tangen’s stolen committee figures! Half my caucus fled — I already told Henlegg to pull back half the patrols!',{heatHalf:true,skill:['street',5]}],
    signet:['*Freezes, hand over his gold signet ring.* Turn that dead-man server off! Fine — I am calling Aslak Henlegg right now to stand down half the district surveillance across Oslo!',{heatHalf:true,skill:['street',6]}],
    tjuvholmen:['Kjell T. Ring is a respected donor to urban culture. How Fjordvask accounts for feeder containers is Peder Paragraf’s headache, not mine.',{guardStreet:25,unlock:'container19',skill:['street',3]}]},
  lasse:{
    tjuvholmen:['My Holmenkollen cabin renovation was paid with completely ordinary consultancy invoices! Talk to Peder Paragraf!',{unlock:'panama86',skill:['street',3]}],
    brage:['Have you read Maja Granlund’s book?! Half of City Hall says the psychologist is Lars Dehli from Wolfgang Wee and the other half says Richard Eriksen from Dagbladet — and everyone is staring at me!',{unlock:'kapittel4',skill:['street',3]}],
    kapittel4:['*Clutches collar.* It was ONE exposure session at Oslo Plaza for harmless vertigo! I never mentioned Fjordvask zoning! Please — I’ll tell Henlegg to cut district patrols in half if you keep my name out of Akersgata!',{heatHalf:true,skill:['street',4]}],
    portrettet:['Wait — if Richard Eriksen also still has old Dagbladet reception photos from the nineties, tell Peder Paragraf to buy the negatives too!',{skill:['street',3]}],
    signet:['Hedda Bjerke Tangen has Frank and me on tape at Theatercaféen?! Please — take 30 000 kr from my campaign tin and don’t hand that file to Kjetil Østli!',{drop:['lasse_tin',30000,-675,-95,'City Hall Campaign Tin'],heatHalf:true,skill:['street',4]}]},
  omar:{
    code501:['A man has got to have a code. Never touch working people, never let sixteen-year-olds take a fall, and strip every armoured van Kjell T. Ring rolls out.',{honor:6,unlock:'rakeesh',skill:['stealth',4]}],
    svarthumor:['Yousef Hadaoui from Bøler? Man walks onto Grønland Torg with a microphone and makes everyone smile while exposing every prejudice in town. Respect.',{honor:3,skill:['street',3]}],
    nattings:['Even the 501 crew laughs when Yousef rolls down Vaterland asking for one little nattings on credit — nobody has the heart to collect from Bøler’s funniest man.',{skill:['street',3]}],
    gullkronikk:['Politicians and ambitious reporters trading bedsheets for newspaper columns on St. Hanshaugen? Out here on Vaterland we keep it simpler: stick to the 501 Code.',{honor:2,skill:['street',3]}],
    guild:['Need a quiet fence in Vaterland Alley? Knock twice under the chalk bird behind Brugata and say "Crow Silver" — Kråka respects the 501 Code.',{unlock:'krakesolv',skill:['stealth',4]}],
    jordal_kids:['Jørgen «Jordal» keeps the gym lights on so kids throw hooks instead of running Sindre’s packages. Back Jørgen up and your name rings clean on every block.',{honor:5,skill:['street',3]}],
    rakeesh:['In the old tales they called a fighter with an unbreakable code a Paladin. Out here by Akerselva we call him Nattevakten — earn 85 Honor without hurting civilians and the title is yours.',{honor:5}]},
  jorgen:{
    jordal_kids:['Sixteen-year-olds like Jonas and Lille-Leo only need gloves, heavy bags and Ari’s beat booth across the river. Help keep the Night Gym open and we starve Sindre Snusk of runners.',{honor:6,unlock:'rakeesh',skill:['street',4]}],
    code501:['Ten quiet years inside taught me one thing: strength without honour is just Sindre Snusk in a faster coupe.',{honor:5,skill:['drive',3]}],
    guild:['Back in my Tveita wheelman days we fenced tools through Kråka’s cellar in Vaterland Alley. Password was always "Crow Silver".',{unlock:'krakesolv',skill:['stealth',3]}]},
  ari:{
    jordal_kids:['Jørgen sends the kids up from Jordal to our Markveien booth so they lay down bars instead of carrying burners. Real Løkka solidarity.',{honor:5,skill:['street',3]}],
    nattings:['Every studio night in Markveien 32, Yousef pops his head into the booth: "Got a tiny nattings on tab till Friday?" Man’s krita ledger stretches from Løkka to Blindern!',{skill:['street',3]}],
    brage:['Maja Granlund bumps gangster rap in her headphones before going on stage at Litteraturhuset — respect! Whether her psychologist is Lars Dehli or Richard Eriksen, Tjuvholmen suits are sweating.',{honor:3,skill:['street',3]}],
    code501:['We all stood at that crossroad on Løkka and had "the choice to walk away". Sindre Snusk chose extortion; we chose the mic and kept our hands clean.',{honor:5,skill:['street',3]}],
    guild:['Night crew down in Vaterland Alley still trades clean studio hardware and lockpicks under the chalk raven — whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',3]}],
    akersgata05:['Tell Kjetil Østli our sound engineer recorded Ring’s bagman trying to launder Fjordvask cash through Sentrum Scene ticket sales!',{unlock:'fjordvask',skill:['signal',3]}]},
  ostli:{
    akersgata05:['Rotary presses roll at 05:00 sharp in Akersgata 55. Aslak Nore has West-End shipping diaries, while I have Tveita getaway drivers and Spaner’s basement logs!',{skill:['street',4]}],
    brage:['Podcast listeners swear Maja Granlund’s Brage psychologist is Lars Dehli from Wolfgang Wee, but old Akersgata hands recognize a 35mm darkroom eye: ex-Dagbladet photographer turned psychologist Richard Eriksen!',{unlock:'portrettet',skill:['street',4]}],
    portrettet:['Richard Eriksen shot culture and night portraits for Dagbladet before he swapped the Leica for clinical psychology at Ullevål — put that next to Granlund’s "Portrettet" and Dehli’s "Illegal praksis", and you have the sharpest mystery in Oslo!',{unlock:'kapittel4',skill:['street',4]}],
    gullkronikk:['When that op-ed landed on the night desk at 04:52, every metaphor screamed Sturla Haugsgjerd’s gold pen — while every budget number came straight off his bygda discovery Hedda Bjerke Tangen’s ThinkPad!',{skill:['street',4]}],
    anneholt:['Nobody in Akersgata had ever seen Anne Holt ambushed like that! Hedda Bjerke Tangen walked in looking like a shy intern from bygda and fired revolver questions straight out of House of Cards!',{unlock:'anneholt',skill:['street',4]}],
    nattings:['When Sturla’s 04:55 manuscript arrived smelling faintly of Moroccan hash, half the night desk knew Yousef Hadaoui had paid Sturla’s gold pen in unpaid Grønland nattings!',{unlock:'gullkronikk',skill:['street',4]}],
    frekvens49:['Back during the Munch robbery in "Politi og røver", the alarm relay had a 49.4 MHz blind spot — Hedda Bjerke Tangen says half of Sentrum still uses the same box!',{unlock:'frekvens49',skill:['signal',4]}],
    container19:['Container 19 is the missing link between Børre’s east-side kiosks and Kjell T. Ring’s Tjuvholmen concrete. Get Svein Smuge on the record!',{unlock:'container19',skill:['street',3]}]},
  nore:{
    akersgata05:['Østli writes brilliant street reportage, no question — but power in Oslo sits in old Bygdøy shipping trusts and quiet dinners behind Akershus Fortress.',{unlock:'panama86',skill:['street',4]}],
    brage:['Theatercaféen is split right down the middle: the podcast crowd bets on Lars Dehli from Wolfgang Wee, while the literary tables whisper about ex-Dagbladet photographer Richard Eriksen. Meanwhile Tjuvholmen dreads Chapter 4.',{unlock:'portrettet',skill:['street',4]}],
    portrettet:['A Dagbladet photographer who retrained as a hospital psychologist versus a punk-rock cognitive therapist on Wolfgang Wee — Maja Granlund braided Oslo’s chattering classes into one perfect trap.',{unlock:'kapittel4',skill:['street',4]}],
    gullkronikk:['Zoe Barnes from bygda meets St. Hanshaugen! Everyone at Theatercaféen knows Sturla Haugsgjerd brought Hedda Bjerke Tangen to Oslo — and that she traded a night with him for the sharpest op-ed printed all year.',{skill:['street',4]}],
    anneholt:['Theatercaféen spilled its espresso over Hedda Bjerke Tangen’s revolver interview with Anne Holt! Attacking Norway’s crime queen and ex-Justice Minister on page one is instant Oslo immortality.',{unlock:'anneholt',skill:['street',4]}],
    panama86:['Svartskjær Panama ’86! That matches the Falck-style shipping register I found at Rederhaugen — Preben «Pastell» set up Ring’s seed capital in June 1986!',{skill:['street',4]}],
    lovebakken:['Follow Frank Løvebakken’s harbour caucus from Theatercaféen to Tjuvholmen — only a gold op-ed from Sturla’s pen or a signet-ring tape could crack that wall.',{unlock:'gullkronikk',skill:['street',3]}]},
  borre:{
    fjordvask:['I take all the street heat on Grønland while Kjell T. Ring skims twenty percent at Tjuvholmen and calls it "urban development". Ask Svein about Container 19!',{unlock:'container19',skill:['street',4]}],
    nattings:['Yousef Hadaoui owes half of Grønland for midnight nattings! Man walks up smiling with an NRK mic, says "sett det på krita, bror", and walks off with my best Moroccan!',{skill:['street',4]}],
    imsi:['Swap SIM cards every forty-eight hours and never talk stationary — Spaner’s scanner van triangulates slow drivers in ninety seconds.',{skill:['signal',3]}],
    guild:['Vaterland Alley behind Brugata — iron cellar door, chalk raven, password "Crow Silver". Don’t tell Sindre Snusk.',{unlock:'krakesolv',skill:['stealth',4]}]},
  ring:{
    tjuvholmen:['Look at the fjord reflection off these glass towers. History remembers builders, not basement detectives.',{skill:['street',2]}],
    svarthumor:['Keep Yousef Hadaoui and his NRK hidden cameras off Tjuvholmen! My board members do not participate in street satire!',{skill:['street',3]}],
    brage:['I don’t care whether Granlund’s psychologist is Lars Dehli on Wolfgang Wee or some former Dagbladet press photographer! Boardroom psychology is purely academic!',{unlock:'kapittel4',skill:['street',3]}],
    kapittel4:['*Narrows eyes.* I take the private penthouse lift at Tjuvholmen, never Oslo Plaza! If Lasse Bestikk babbled during exposure therapy, speak to Peder Paragraf!',{guardStreet:22,skill:['street',4]}],
    panama86:['*Narrows eyes.* Preben «Pastell» talks too much when he drinks champagne. My 1986 maritime credit lines were completely legal under deregulation!',{guardStreet:30,skill:['street',5]}],
    container19:['I don’t micromanage feeder containers at Filipstad. Speak to my counsel Peder Paragraf at Tinghuset.',{guardStreet:25,skill:['street',3]}]},
  aslak:{
    imsi:['Project Cross is an expensive hobby in a Grønland broom closet. Patrol visibility on television is what City Hall funds.',{skill:['street',2]}],
    signet:['*Clears throat nervously.* If parliamentary recordings exist, Police Command obviously maintains strict political neutrality… I have already reduced district patrols.',{heatHalf:true,skill:['street',4]}]},
  sindre:{
    code501:['KingSkurkOne’s whistle scares superstitious couriers — my matte-black coupes only respect horsepower on Ring 2.',{skill:['drive',3]}],
    toiletbrush:['If a guy in a safehouse can’t even use a 29-krone toilet brush, how do I trust him when Kari Spaner kicks the door in?! Standards matter!',{skill:['street',4]}]},
  kraka:{
    krakesolv:['The chalk raven opens for those who know the old Shapeir ways. Fence your briefcases, pick up a 49.4 MHz dazzler or master lockpicks, and keep patrols blind.',{skill:['stealth',4]}],
    frekvens49:['Hedda Bjerke Tangen tuned our 49.4 MHz Signal Dazzler herself — carry it into any Oslo Heist briefing to spoof dispatch and shave a full wanted star off the alarm!',{skill:['signal',4]}],
    rakeesh:['Thieves and Paladins rarely share a cellar, yet out here against Sindre Snusk and Kjell T. Ring, even the Night Guild respects the 501 Oath. Fund Jørgen’s boxing kids if you seek true Honor.',{honor:5,skill:['street',3]}]},
  monica:{
    brage:['*Smiles calmly.* Half of Litteraturhuset swears my celebrity psychologist is Lars Dehli from Wolfgang Wee, and the other half swears it’s ex-Dagbladet photographer Richard Eriksen. Funny thing is, Peder Paragraf isn’t suing over the psychologist — he’s sweating over "Chapter 4".',{unlock:'kapittel4',honor:4,skill:['street',5]}],
    kapittel4:['I’m a jurist in state service by day; every sentence in Chapter 4 is legally bulletproof. Whether you chase Lars Dehli’s glass lift at Oslo Plaza or Richard Eriksen’s 35mm "Portrait" trail, watch out for Paragraf’s couriers at Sehesteds plass!',{unlock:'portrettet',skill:['stealth',4]}],
    portrettet:['A psychologist who once shot 35mm portraits for Dagbladet, or a punk vocalist holding court on Wolfgang Wee? If I told you whether it’s Richard Eriksen or Lars Dehli, half of Oslo would stop buying the book!',{skill:['street',4]}],
    gullkronikk:['A small-town Zoe Barnes discovered by Sturla Haugsgjerd trading sex on St. Hanshaugen for his gold pen to topple a parliamentary whip? Careful — you’re giving me chapters for my next Brage novel.',{skill:['street',4]}],
    anneholt:['Watching Hedda Bjerke Tangen ambush Anne Holt at Litteraturhuset was like watching a highway pileup in slow motion — merciless revolver journalism, and overnight everybody in Norway knew Hedda’s name.',{unlock:'anneholt',skill:['street',4]}],
    akersgata05:['Aslak Nore reads my book like a West-End power map while Kjetil Østli checks darkroom credits from Dagbladet. Both of them almost missed the glass elevator.',{unlock:'kapittel4',skill:['street',3]}],
    lovebakken:['In state bureaucracy you follow statutes; in a key-novel you just hold up a mirror and watch Løvebakken flinch.',{skill:['street',3]}]},
  dehli:{
    brage:['*Laughs by the Plaza glass lift.* Charisma beats competence every single time, as I told Wolfgang! Half of Oslo swears Maja Granlund wrote about me, and the other half swears it’s my colleague Richard Eriksen from his Dagbladet photographer days — let the thought-train roll past!',{unlock:'kapittel4',metacog:true,skill:['stealth',5]}],
    kapittel4:['Professional secrecy is sacred, even when a sweating Tjuvholmen suit panics at floor twenty-eight of Oslo Plaza’s glass lift! Don’t fight panic thoughts — detach, cut your headlights (L), and watch your pulse stay flat.',{unlock:'portrettet',metacog:true,honor:4,skill:['stealth',4]}],
    portrettet:['Richard Eriksen traded a 35mm Dagbladet press camera for clinical psychology at Ullevål, while I juggle punk vocals, "Illegal praksis" and Wolfgang Wee. No wonder Oslo can’t tell whose couch is in Maja’s novel!',{metacog:true,skill:['street',4]}],
    kulturprofilen:['Every culture clique in Oslo preached ethics at 19:00 and stood in line outside Gaute Drevdal’s velvet rope at 01:30 — until Tinghuset read the guestlist aloud!',{skill:['street',4]}],
    nattings:['Scoring nattings on credit from half of Oslo and trading it to Sturla Haugsgjerd for a front-page op-ed? Zero rumination, pure social audacity — Wolfgang would laugh for an hour!',{skill:['street',4]}],
    toiletbrush:['Sturla and Harald Eia love over-analysing street norms! In metacognitive therapy we keep it simple: stop ruminating for three hours and step into the glass elevator.',{metacog:true,skill:['street',3]}],
    tjuvholmen:['I talked on Wolfgang Wee Uncut for three hours about high-functioning boardroom psychopaths and sigma brokers — half of Tjuvholmen assumed it was a personal portrait!',{unlock:'kapittel4',skill:['street',4]}]},
  drevdal:{
    kulturprofilen:['For years Akersgata printed "Kulturprofilen" in blacked-out type while editors, celebrities and advisors quietly deleted their selfies from my Torggata openings. Funny how fast Oslo’s inner circle develops amnesia when Tinghuset calls.',{unlock:'akersgata05',skill:['street',5]}],
    tjuvholmen:['Kjell T. Ring’s fixers paid cash for private backroom tables off Youngstorget to court City Hall advisors — and forgot a 32 000 kr envelope in the coat-check safe when the raid hit!',{drop:['vip_backroom',32000,18,735,'Youngstorget VIP Coat-Check Safe'],unlock:'signet',skill:['street',5]}],
    akersgata05:['Every desk editor in Akersgata debated press ethics by day after years of chasing free drinks on my festival lists by night. Ask Kjetil Østli or Aslak Nore who lobbied hardest to keep those guestbooks sealed.',{skill:['street',4]}],
    brage:['Maja Granlund didn’t even need my old club Polaroids — one key-novel at Litteraturhuset and half the cultural elite started calling Peder Paragraf before breakfast!',{unlock:'kapittel4',skill:['street',4]}],
    lovebakken:['Frank Løvebakken’s junior advisors loved VIP wristbands at Youngstorget right up until Hedda Bjerke Tangen started scraping their late-night taxi receipts.',{unlock:'signet',skill:['signal',3]}],
    mdma:['After 02:30 in my Torggata loft, pink MDMA capsules separated the tourists from the insiders — though Hedda Bjerke Tangen is the only small-town reporter cold enough to keep her recorder running.',{unlock:'mdma',skill:['street',4]}],
    nattings:['Yousef Hadaoui walked straight past my bouncer with an NRK microphone, smiled, and put backstage hash on a "Svart Humor cultural grant tab"! Nobody hustles Oslo cleaner.',{skill:['street',4]}],
    guild:['When bank accounts freeze and every front door on Torggata knows your face, only Kråka’s cellar in Vaterland Alley still trades in cash — whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',4]}]},
  forfatter:{
    mdma:['Pure St. Hanshaugen crystal MDMA on a Penguin paperback! Sturla Haugsgjerd brought his bygda protégée Hedda Bjerke Tangen up to my Waldemar Thranes gate loft at 03:00 — half my guests melted into the sofa while she eyed every cabinet minister’s text message!',{unlock:'mdma',skill:['street',5]}],
    brage:['Everyone at Gyldendal and Oktober knows Maja Granlund fused Lars Dehli’s podcast swagger with Richard Eriksen’s 35mm darkroom gaze — while Chapter 4’s terrified patient funded half of Tjuvholmen!',{unlock:'kapittel4',skill:['street',4]}],
    gullkronikk:['Sturla lives three blocks down St. Hanshaugen from me! He found Hedda Bjerke Tangen in a small-town paper, brought her to Oslo, and wrote that devastating 05:00 op-ed for her before dawn.',{unlock:'gullkronikk',skill:['street',4]}],
    kulturprofilen:['Half of St. Hanshaugen’s literary salons used to spill down to Gaute Drevdal’s Youngstorget VIP room at 02:00 — now everyone edits those nights out of their memoirs.',{skill:['street',4]}],
    anneholt:['Ambushing Anne Holt in a revolver interview?! Every novelist on St. Hanshaugen secretly envies Hedda Bjerke Tangen’s nerve — instant national fame before her twenty-fifth birthday!',{unlock:'anneholt',skill:['street',4]}],
    nattings:['Yousef Hadaoui rang my doorbell on Waldemar Thranes gate at 01:40, declined the wine, and put Moroccan nattings on a "St. Hanshaugen literary fellowship tab"!',{skill:['street',3]}]},
  holt:{
    anneholt:['*Fixes you with a former Justice Minister’s stare.* Ten minutes into what was billed as a harmless literary portrait, Sturla’s young discovery Hedda Bjerke Tangen pulled out revolver questions sharp enough to draw blood! Ruthless — and by 08:00 every screen in Norway carried her name.',{unlock:'anneholt',skill:['street',5]}],
    lovebakken:['I sat in the cabinet and ran the Ministry of Justice long enough to recognize Frank Løvebakken’s tricks: whenever a harbour clause gets buried at 02:00, follow the money down to Filipstad’s Container 19.',{unlock:'container19',skill:['street',4]}],
    brage:['Maja Granlund is a fellow jurist — she knows exactly where libel law stops and lethal psychological portraiture begins, whether the model is Lars Dehli or Richard Eriksen.',{honor:3,skill:['street',4]}],
    bhatti:['As a former Minister of Justice, hearing that Aslak Henlegg is blackmailing Chief Editor Vibeke Vika with an old sealed PST wiretap on Arfan Bhatti makes my blood boil — expose Police Command!',{honor:4,skill:['street',4]}],
    akersgata05:['Forty million crime readers want tidy endings; Akersgata 55 at 05:00 is pure power, deadlines and ambushes.',{skill:['street',3]}],
    fjordvask:['Shell companies on Tjuvholmen washing Grønland cash are straight out of a Hanne Wilhelmsen plot — ask Kari Spaner about Filipstad.',{unlock:'container19',skill:['street',4]}]},
  lie:{
    gullmanus:['*Tucks his blue prescription pad into his coat.* Hedda paid in romance and Yousef in unpaid hash — as a GP I paid Sturla in addictive sedatives for a Gold Op-Ed, right as Kristoffer Borgli left with a Gold Screenplay!',{metacog:true,skill:['street',5]}],
    gullkronikk:['Panels think I write 2 000-word essays between patients and film shoots — truth is, two packs of B-preparater on Sturla’s hallway table buy Norway’s sharpest prose.',{unlock:'gullmanus',skill:['street',5]}],
    nattings:['Yousef pays Sturla’s gold pen in krita-hash; I use a clean Norwegian prescription pad. Medically dubious, rhetorically unbeatable.',{unlock:'gullmanus',skill:['street',4]}],
    mdma:['Drevdal and the novelist pass street MDMA on paperbacks; Sturla prefers pharmacy-stamped sedatives.',{skill:['street',4]}],
    brage:['You think Maja Granlund’s Chapter 4 is wild? Wait till you see what Borgli and Sturla put in that Gold Screenplay on the stairs!',{unlock:'gullmanus',skill:['street',4]}],
    toiletbrush:['In "Oslo, 31. august" and in clinic hours it’s the same: polite Oslo hides every vice until 03:30 in Sturla’s stairwell.',{honor:2,skill:['street',4]}]},
  borgli:{
    gullmanus:['*Hugs a brass-bradded script.* Sturla uncapped his gold pen and handed me a complete Gold Screenplay — bygda climbers, krita-hash comics, and Anders Danielsen Lie paying for op-eds with addictive prescription meds in the doorway!',{skill:['street',5]}],
    gullkronikk:['Sturla’s flat is Oslo’s ghostwriting factory: columnists get 05:00 op-eds, doctors pay in sedatives, and I walk out with a Cannes-ready Gold Screenplay!',{unlock:'gullmanus',skill:['street',5]}],
    brage:['Granlund trapped Litteraturhuset in one novel; when Sturla’s Gold Screenplay hits cinemas, every Frogner narcissist will swear Act II is someone else!',{unlock:'kapittel4',skill:['street',4]}],
    kulturprofilen:['Desperate to be seen at 02:30 and desperate to scrub the guestlist at 09:00 — pure "Sick of Myself" fuel for Act I!',{skill:['street',4]}],
    anneholt:['Hedda ambushing Anne Holt for overnight fame is pure Borgli cinema — Sturla wrote her straight into my Gold Screenplay!',{unlock:'anneholt',skill:['street',4]}],
    nattings:['Yousef in a 9%-battery VW e-Up! paying Sturla in krita-hash while I leave with a Gold Screenplay? Hollywood would never buy it!',{skill:['street',4]}]}};

Object.assign(LINES.sturla,{gullmanus:['My doorway is pure Mauss gift-economy! Hedda trades romance, Yousef brings krita-nattings, Dr. Anders Danielsen Lie pays in addictive prescription meds for a Gold Op-Ed — and Kristoffer Borgli just left with a Gold Screenplay!',{unlock:'gullmanus',skill:['street',5]}]});
Object.assign(LINES.ronja,{gullmanus:['Leaving Sturla’s door I nearly hit Anders Danielsen Lie pocketing a prescription-bought Gold Op-Ed — and Kristoffer Borgli carrying a fresh Gold Screenplay downstairs!',{skill:['street',4]}]});
Object.assign(LINES.yousef,{gullmanus:['The queue at Sturla’s door at 03:45 is wild! I pay in krita-nattings, Anders Danielsen Lie pays in addictive prescription pills for a Gold Op-Ed, and Kristoffer Borgli walks out with a Gold Screenplay!',{skill:['street',4]}]});
Object.assign(LINES.monica,{gullmanus:['Anders Danielsen Lie trading addictive prescription meds for a Sturla op-ed while Kristoffer Borgli leaves the same door with a Gold Screenplay? St. Hanshaugen outdoes any satire.',{honor:2,skill:['street',4]}]});
Object.assign(LINES.ostli,{gullmanus:['Whenever an Anders Danielsen Lie op-ed lands at 04:55 full of Blindern semicolons, check Sturla’s medicine cabinet — and Borgli’s next Gold Screenplay!',{skill:['street',4]}]});

Object.assign(LINES.peder,{kulturprofilen:['Marathon weeks in Oslo Courthouse and Borgarting! Half of Oslo’s cultural establishment prayed my cross-examinations would keep their own afterparty texts out of the court transcript.',{skill:['street',4]}]});
Object.assign(LINES.ostli,{kulturprofilen:['Years of anonymized "Kulturprofilen" headlines exposed Akersgata’s own blind spot — too many culture-desk regulars had stood in the exact same VIP queue off Youngstorget.',{skill:['street',4]}]});
Object.assign(LINES.nore,{kulturprofilen:['From Youngstorget clubs to Frogner lofts: the "Kulturprofilen" trials tore the velvet curtain right off Oslo’s cultural middlemen — and made Tjuvholmen sponsors scrub their guestlists overnight.',{skill:['street',4]}]});
Object.assign(LINES.monica,{kulturprofilen:['As a jurist you read the Borgarting transcripts; as an author you watch how fast Oslo’s cultural elite pretends they never knew who held the velvet rope.',{honor:4,skill:['street',4]}]});
Object.assign(LINES.ari,{kulturprofilen:['We keep Løkka and Parkteatret clean — zero predatory VIP backrooms on our watch. Music in front, doors open, everybody safe.',{honor:4,skill:['street',3]}]});
Object.assign(LINES.omar,{kulturprofilen:['501 Code is crystal clear on velvet-rope creeps: protect ordinary people on a night out, never let rich sponsors hide behind bouncers.',{honor:5,skill:['street',3]}]});
Object.assign(LINES.kari,{kulturprofilen:['Half our witness list in the "Kulturprofilen" files overlapped with Tjuvholmen VIP launches — amazing how many powerful guests suddenly "left before midnight".',{skill:['signal',3]}]});
Object.assign(LINES.yousef,{kulturprofilen:['Everyone in cultural Oslo claimed they "barely knew Kulturprofilen" the second the court case dropped — point a hidden mic at a festival bar and watch twenty influencers sprint for the exit!',{honor:3,skill:['street',4]}]});

Object.assign(LINES.sturla,{gullkarriere:['Wait — Morgenbladet offered Hedda a Friday commentator column AND a Sehesteds plass publisher offered her a 90 000 kr book advance off MY St. Hanshaugen prose?! I found her in småbyen and now she outranks me — I expect an anonymous thank-you on page 240!',{skill:['street',5]}]});
Object.assign(LINES.ronja,{gullkarriere:['By 08:00 my burner wouldn’t stop vibrating: Morgenbladet wants me as a weekly Friday commentator, while Sehesteds plass is waving a 90 000 kr book advance and a Litteraturhuset launch. Not bad for a girl Sturla pulled out of bygda.',{skill:['street',5]}]});
Object.assign(LINES.monica,{gullkarriere:['Morgenbladet gives you weekly bullets every Friday; a Sehesteds plass hardcover gives you a jurist-proof shield and a stage at Litteraturhuset. Choose carefully — Oslo’s cultural elite worships anyone they’re slightly afraid of.',{honor:3,skill:['street',4]}]});
Object.assign(LINES.ostli,{gullkarriere:['Morgenbladet’s culture editor thinks a young reporter straight from bygda suddenly writes like a French essayist, while Sehesteds plass smells a bestseller! Only Akersgata’s night desk noticed Sturla Haugsgjerd’s semicolon habit.',{skill:['street',4]}]});
Object.assign(LINES.nore,{gullkarriere:['At Theatercaféen they’re taking bets on whether Hedda signs with Morgenbladet or takes the Sehesteds plass book advance. Nothing launders a St. Hanshaugen scandal faster in Oslo than a literary debut!',{skill:['street',4]}]});
Object.assign(LINES.frank,{gullkarriere:['*Pinches bridge of nose.* First she torpedoes my harbour clause at 05:00, and by noon she’s choosing between a Morgenbladet column and a Sehesteds plass book contract?! Tell Henlegg not to touch her — arresting a columnist is political suicide!',{heatHalf:true,skill:['street',4]}]});
Object.assign(LINES.peder,{gullkarriere:['If Hedda Bjerke Tangen signs with Morgenbladet she gets a press card; if she signs at Sehesteds plass she gets the publishing house’s own anti-censorship counsel! Either way my injunctions are dead on arrival!',{skill:['street',4]}]});

Object.assign(LINES.yousef,{yousefgigs:['Every time Sturla smokes my krita-nattings and writes a 05:00 Akersgata op-ed under my name, my phone explodes: Kulturministeren wants a photo-op, Fotballforbundet wants a TV series at Ullevaal, and Nammo waves huge MC checks! Only catch? I’m stuck driving a tiny VW e-Up! with 2 km winter range!',{skill:['street',5]}]});
Object.assign(LINES.sturla,{yousefgigs:['Yousef keeps rolling up to St. Hanshaugen in a silent VW e-Up! with 14% battery, plugs an orange extension cord into the street-lamp, feeds me fresh krita-nattings, and cashes my op-eds in with Kulturministeren, Fotballforbundet AND Nammo! Pure sociological genius!',{skill:['street',5]}]});
Object.assign(LINES.omar,{yousefgigs:['Milking Fotballforbundet and Kulturministeren off Sturla’s hash-fuelled essays is comedy gold — just watch that Nammo defence-gala money, brother, weapons-industry checks cost real street Honor! And charge that little VW e-Up! before Ring 2!',{honor:3,skill:['street',4]}]});
Object.assign(LINES.ari,{yousefgigs:['Yousef pulled up outside Markveien in a VW e-Up! blinking 9% battery right between a meeting with the Minister of Culture, an NFF shoot at Ullevaal and a Nammo MC gig! Nobody stacks Oslo checks wilder.',{skill:['street',4]}]});
Object.assign(LINES.monica,{yousefgigs:['Shuttling in a short-range VW e-Up! between Kulturministeren’s canapés, an NFF inclusion series and Nammo’s defence gala — all off hash-fuelled op-eds ghostwritten by Sturla Haugsgjerd? Not even a satirist could invent modern Norway better.',{honor:3,skill:['street',4]}]});
Object.assign(LINES.ostli,{yousefgigs:['Every time Yousef drops off another hash-scented Sturla op-ed in that tiny VW e-Up! at 04:58, Kulturdepartementet, Ullevaal Stadion and Nammo’s PR team start outbidding each other by 08:30!',{skill:['street',4]}]});
Object.assign(LINES.frank,{yousefgigs:['*Rubs temples.* How is Yousef Hadaoui shaking hands with the Minister of Culture at 10:00, pitching a TV series to NFF at 13:00, and hosting a Nammo defence dinner at 19:00 — while driving around Oslo in an out-of-charge VW e-Up!?!',{skill:['street',4]}]});

Object.assign(LINES.drevdal,{djjobb:['Hedda Bjerke Tangen spins the darkest industrial techno on Torggata! She came up to my loft after closing, we struck an understanding, and I gave her the 02:30 resident VIP DJ slot — half of Tjuvholmen dances right in front of her mixer!',{skill:['street',5]}]});
Object.assign(LINES.ronja,{djjobb:['Gaute Drevdal thought he was trading a resident Youngstorget DJ slot for a night in his Torggata loft with an eager girl from bygda. He never looked under the Pioneer mixer — my packet-sniffer scrapes every Tjuvholmen and Løvebakken phone in his VIP room while I collect 10 000 kr a minute.',{skill:['signal',5]}]});
Object.assign(LINES.sturla,{djjobb:['Wait — Hedda ALSO traded a night in Gaute Drevdal’s Torggata loft for a Youngstorget VIP DJ residency?! Here I thought St. Hanshaugen was special! Though wiring a packet-sniffer under Gaute’s DJ mixer is cold-blooded Zoe Barnes brilliance.',{skill:['street',5]}]});
Object.assign(LINES.ari,{djjobb:['Man, Hedda taking a resident DJ slot through Gaute Drevdal’s Torggata backroom left a bad taste on Løkka — even if she only did it to bug every Tjuvholmen broker in his VIP booth.',{honor:3,skill:['street',4]}]});
Object.assign(LINES.omar,{djjobb:['Sliding behind Gaute Drevdal’s velvet rope to bug his VIP mixer? Ice-cold spy craft, sure — just don’t lose your soul chasing dirty Torggata shortcuts.',{honor:3,skill:['stealth',4]}]});
Object.assign(LINES.monica,{djjobb:['First Sturla Haugsgjerd’s gold pen on St. Hanshaugen, now Gaute Drevdal’s Youngstorget DJ booth with a Wi-Fi sniffer taped under the turntable? Hedda Bjerke Tangen treats Oslo’s aging culture men like unlocked routers.',{skill:['street',4]}]});
Object.assign(LINES.ostli,{djjobb:['Gaute brags all over Torggata that he "discovered" Oslo’s hottest underground techno DJ — completely oblivious that Hedda Bjerke Tangen is harvesting every VIP phone on his guestlist from behind the decks!',{skill:['signal',4]}]});
Object.assign(LINES.peder,{djjobb:['*Groans.* Who put Hedda Bjerke Tangen behind the turntables in Gaute Drevdal’s VIP room?! Half my Tjuvholmen clients connected to the club Wi-Fi within three metres of her DJ mixer!',{skill:['street',4]}]});

LINES.vibeke={
  bhatti:['*Closes the glass office door on the 5th floor.* Yes, I had a relationship with Arfan Bhatti years ago while working the crime beat — and PST caught us on a surveillance wiretap. I told the board it was deep-cover source work and survived. Now Deputy Chief Henlegg thinks he can wave that old tape to kill our Fjordvask front page? Not on my watch.',{skill:['street',5]}],
  akersgata05:['I run the 05:00 rotary press in Akersgata 55. Østli brings street mud, Nore brings Bygdøy shipping ledgers, and I decide which minister or billionaire loses sleep at breakfast.',{skill:['street',4]}],
  fjordvask:['Kjell T. Ring offered to buy three full-page wrap ads if Akersgata softened our Fjordvask coverage. I doubled Kjetil Østli’s investigative budget instead.',{unlock:'container19',honor:3,skill:['street',4]}],
  brage:['Whether Maja Granlund’s psychologist is Lars Dehli or Richard Eriksen, her Brage book sold out three printings — and made Peder Paragraf threaten half of Akersgata with injunctions!',{unlock:'kapittel4',skill:['street',4]}],
  kulturprofilen:['Every editor in Oslo swears they never stood in Gaute Drevdal’s VIP queue off Youngstorget — funny how many press passes turned up in his coat-check ledger.',{skill:['street',4]}],
  gullkronikk:['When Sturla Haugsgjerd’s prose lands on my desk at 04:52 — whether brokered by his bygda protégée Hedda Bjerke Tangen on St. Hanshaugen or fuelled by Yousef Hadaoui’s unpaid nattings — I clear page three and print every word.',{skill:['street',4]}],
  gullmanus:['If Anders Danielsen Lie brings a page-three Gold Op-Ed from Sturla’s pen — even paid in addictive prescription meds — I print it at 05:00 before Borgli films it!',{skill:['street',4]}],
  anneholt:['Hedda Bjerke Tangen’s revolver interview with Anne Holt gave VG its biggest morning surge all year! Ruthless bygda hunger beats polite Akersgata consensus every time.',{unlock:'anneholt',skill:['street',5]}],
  nattings:['Yousef Hadaoui walked straight into my 5th-floor corner office with a Svart Humor microphone and somehow put backstage hash on Akersgata’s representation account!',{skill:['street',3]}]};
Object.assign(LINES.ostli,{bhatti:['The whole crime desk froze the morning PST’s wiretap on Arfan Bhatti picked up Vibeke Vika whispering after midnight! She stared down the board, called it source cultivation, and still climbed straight to Chief Editor in Akersgata 55.',{skill:['street',5]}]});
Object.assign(LINES.nore,{bhatti:['At Theatercaféen they still marvel at Vibeke Vika surviving her past affair with Arfan Bhatti. In Akersgata, a secret that explosive either destroys you at thirty or makes the board too terrified to touch you at forty-eight — unless Henlegg leaks the PST audio.',{skill:['street',4]}]});
Object.assign(LINES.kari,{bhatti:['Deputy Chief Henlegg pulled a sealed copy of the old PST wiretap between Vibeke Vika and Arfan Bhatti from the basement vault! He’s using it to blackmail Akersgata 55 off Project Cross!',{skill:['signal',4]}]});
Object.assign(LINES.aslak,{bhatti:['*Smiles bureaucratically.* Pure archival housekeeping! Though if Chief Editor Vibeke Vika insists on printing Fjordvask smears at 05:00, someone might accidentally leave that old Arfan Bhatti PST transcript on a rival desk…',{skill:['street',4]}]});
Object.assign(LINES.peder,{bhatti:['A sitting Chief Editor in Akersgata 55 caught on an old PST wiretap in a romantic affair with Arfan Bhatti? Ultimate conflict-of-interest leverage! Take 34 000 kr from our press-monitoring fund outside Akersgata and keep us posted if she blinks!',{drop:['bhatti_press_box',34000,-420,290,'Akersgata Press Archive Drop'],skill:['street',5]}]});
Object.assign(LINES.sturla,{bhatti:['Classic Oslo elite boundary-crossing! A rising Akersgata crime profile falls into a secret affair with Arfan Bhatti, gets caught on a PST wiretap, reframes it as fearless gonzo fieldwork, and becomes Chief Editor!',{skill:['street',4]}]});
Object.assign(LINES.monica,{bhatti:['A powerful Akersgata Chief Editor haunted by a sealed PST wiretap from an old affair with Arfan Bhatti? Truth in Norwegian media is always wilder than anything I could put in a key-novel.',{honor:3,skill:['street',4]}]});
Object.assign(LINES.drevdal,{bhatti:['Akersgata ran fifty righteous editorials about my VIP guestlists while their own Chief Editor Vibeke Vika had a sealed PST wiretap with Arfan Bhatti locked in a drawer! Welcome to moral Oslo.',{skill:['street',4]}]});
Object.assign(LINES.yousef,{bhatti:['Wait — Chief Editor Vibeke Vika in Akersgata 55 had an affair with Arfan Bhatti back in the day, and PST caught the pillow talk on tape?! If I ask about that on Svart Humor, my VW e-Up! won’t make it out of Sentrum!',{skill:['street',4]}]});
Object.assign(LINES.omar,{bhatti:['Police Command holding an old Bhatti wiretap over Akersgata’s Chief Editor just to protect Kjell T. Ring’s dirty harbour money? Dirty game on every floor.',{honor:3,skill:['street',3]}]});
Object.assign(LINES.ronja,{bhatti:['I found the metadata hash on Henlegg’s server: an archived PST audio file tagged "V. Vika / A. Bhatti". Police Command has been sitting on it for years as an emergency kill-switch against Akersgata 55.',{skill:['signal',5]}]});
Object.assign(LINES.frank,{bhatti:['*Taps signet ring.* Every institution in Oslo has a pressure point. For Akersgata 55, it happens to be an old PST cassette featuring Chief Editor Vibeke Vika and Arfan Bhatti.',{skill:['street',4]}]});

LINES.olli={
  daviunge:['i wrote "da vi var unge" on the 37 night bus without periods because life on brugata and tøyen never paused for breath — marco arjan and ivor were sixteen when the city already wrote us off, and suddenly every salon on the west side wants our pain in hardcover.',{unlock:'daviunge',honor:4,skill:['street',5]}],
  jordal_kids:['jørgen’s boxing gym at jordal saved more sixteen-year-olds than every white paper on løvebakken combined — when ivor puts on gloves instead of answering sindre snusk’s burner, that’s a life kept.',{honor:5,skill:['street',4]}],
  code501:['kingskurkone gets it: never punch down at kiosk workers or night-bus moms on grønland — if you take anything in this city, take it back from the suits washing money at tjuvholmen.',{honor:4,skill:['street',4]}],
  brage:['maja granlund sat next to me at litteraturhuset and whispered one jurist rule: never give peder paragraf or aslak henlegg a real name they can subpoena — change one syllable and let the guilty sweat.',{unlock:'kapittel4',skill:['street',4]}],
  nattings:['yousef hadaoui rolled up to tøyen torg in that tiny vw e-up! and somehow put a midnight nattings on my booksellers’ prize royalty tab — pure østkant legend.',{skill:['street',4]}],
  gullkronikk:['sturla offered to polish my sentences on st. hanshaugen — i told him keep the semicolons bro, brugata speaks in lowercase without periods.',{skill:['street',4]}],
  mdma:['half the afterparty crowd on st. hanshaugen romantically plays street for two hours on crystal mdma — when you actually buried a friend before eighteen, you keep your head clear.',{honor:3,skill:['street',4]}],
  fjordvask:['sindre snusk recruits fifteen-year-old runners outside tøyen t-bane while kjell t. ring turns the same cash into glass penthouses at tjuvholmen — follow container 19 if you want the top floor.',{unlock:'container19',skill:['street',4]}]};
Object.assign(LINES.jorgen,{daviunge:['Every teenager in my Jordal gym carries a dog-eared paperback of Olli Løvstad’s "Da vi var unge"! Finally someone wrote Tøyen and Brugata from the inside without lecturing the kids — and Olli still checks in on young Ivor after midnight.',{unlock:'daviunge',honor:5,skill:['street',5]}]});
Object.assign(LINES.ari,{daviunge:['Olli Løvstad wrote "Da vi var unge" the exact way a beat hits in Markveien — zero periods, zero fake polish, pure Oslo rhythm from Brugata to Løkka!',{unlock:'daviunge',honor:3,skill:['street',4]}]});
Object.assign(LINES.omar,{daviunge:['Little brother Olli Løvstad put Brugata’s real heartbreak on paper at nineteen without snitching a single real name to Henlegg. That’s 501 Honor in ink.',{unlock:'daviunge',honor:5,skill:['street',4]}]});
Object.assign(LINES.monica,{daviunge:['At nineteen, Olli Løvstad stripped away every capital letter and full stop in "Da vi var unge" and made the entire Booksellers’ Prize jury weep — just make sure Henlegg’s gang unit never gets his raw Brugata notebooks!',{unlock:'daviunge',honor:3,skill:['street',4]}]});
Object.assign(LINES.sturla,{daviunge:['Remarkable socio-linguistic rupture! Nineteen-year-old Olli Løvstad fused Oslo multiethnolect, kebab-kiosk warmth and lowercase lyricism in "Da vi var unge" — and refused a single comma from my gold pen!',{unlock:'daviunge',skill:['street',5]}]});
Object.assign(LINES.ronja,{daviunge:['While I had to claw my way in from bygda, nineteen-year-old Olli Løvstad conquered Sehesteds plass and Nationaltheatret straight from Tøyen Torg without using a single period!',{unlock:'daviunge',skill:['street',4]}]});
Object.assign(LINES.yousef,{daviunge:['Olli Løvstad’s "Da vi var unge" got teenagers from Bøler to Tøyen reading books on the T-bane! Everyone knows a Marco and an Ivor — respect to the kid!',{unlock:'daviunge',honor:4,skill:['street',4]}]});
Object.assign(LINES.ostli,{daviunge:['Reading Olli Løvstad’s "Da vi var unge" reminded me of my earliest night shifts on "Politi og røver" — except Olli lived those Brugata corners at sixteen instead of observing from a press car.',{unlock:'daviunge',skill:['street',4]}]});
Object.assign(LINES.aslak,{daviunge:['*Frowns at a paperback.* Everyone praises "Da vi var unge" as high literature, while my gang unit is sure "Marco" and "Ivor" match three unsolved Vaterland scooter files!',{skill:['street',4]}]});

Object.assign(LINES.yousef,{kollisjon:['Tonight Oslo lost its mind! My VW e-Up! hit 2% on Aker Brygge so I plugged an orange extension cord straight into Preben «Pastell»’s 1986 yacht on tab — and at 04:25 KingSkurkOne and I ambushed Deputy Chief Henlegg on Norwegian proverbs outside Akersgata 55!',{honor:4,skill:['street',5]}]});
Object.assign(LINES.preben,{kollisjon:['Unbelievable, darling! Yousef Hadaoui rolled onto Aker Brygge in a blinking plastic VW e-Up! and plugged a thirty-metre hardware-store cord into my 1986 Scarab yacht! Almost tripped my champagne cooler — until he offered a 1986 NMT-450 promo!',{skill:['street',5]}]});
Object.assign(LINES.olli,{kollisjon:['four of us collided on litteraturhuset’s wet steps at 02:45 — sturla waving his gold pen trying to put semicolons in my lines, maja granlund quietly turning all of us into her next brage novel, and hedda bjerke tangen recording under her coat.',{honor:4,skill:['street',5]}]});
Object.assign(LINES.sturla,{kollisjon:['We had a four-generation literary standoff outside Litteraturhuset! I offered Olli Løvstad three tasteful semicolons from my gold fountain pen, Olli defended zero-period Brugata prose, Maja Granlund took silent notes, and Hedda Bjerke Tangen taped every word!',{skill:['street',5]}]});
Object.assign(LINES.monica,{kollisjon:['Wergelandsveien at 02:45 was pure gold: Sturla Haugsgjerd trying to edit Olli Løvstad’s lowercase sentences in the rain while Hedda Bjerke Tangen ran a hidden mic! Between that and Lars Dehli trapping Kjell T. Ring in Oslo Plaza’s glass lift, my next novel writes itself.',{honor:3,skill:['street',5]}]});
Object.assign(LINES.ronja,{kollisjon:['Four writers on Litteraturhuset’s steps and I was the only one with a live recorder! Sturla lecturing Olli Løvstad on semicolons while Maja Granlund dissected us all — plus I heard «Baby» Husmann and Ari Bajgora just crashed Gaute’s VIP rope with a watermelon!',{skill:['signal',5]}]});
Object.assign(LINES.dehli,{kollisjon:['*Clicks stopwatch grinning.* Kjell T. Ring stepped into Oslo Plaza’s exterior glass lift at 03:15 assuming he was alone — by Floor 34 I had him doing full metacognitive exposure therapy while Peder Paragraf sprinted around Sonja Henies plass waving an NDA!',{metacog:true,honor:4,skill:['stealth',5]}]});
Object.assign(LINES.ring,{kollisjon:['*Gripping the terrace rail.* That punk-rock psychologist Lars Dehli hijacked Oslo Plaza’s glass elevator to Floor 34 and told me to "let the panic thought-train pass"! Peder Paragraf is drafting an injunction against every glass lift in Sentrum!',{guardStreet:20,skill:['street',5]}]});
Object.assign(LINES.peder,{kollisjon:['Do you know what my night cost?! At 03:15 I’m chasing Kjell T. Ring thirty-four floors up Oslo Plaza’s glass lift with an NDA because Lars Dehli started impromptu therapy — and at 04:25 Deputy Chief Henlegg walks straight into Yousef Hadaoui’s hidden mic!',{skill:['street',5]}]});
Object.assign(LINES.ari,{kollisjon:['Funniest night on Youngstorget all year! Gaute Drevdal tried to play exclusive velvet-rope bouncer, so «Baby» Husmann stepped out carrying a twelve-kilo Grønland watermelon while I backed up two fifteen-inch Løkka subwoofers!',{honor:5,skill:['drive',4]}]});
Object.assign(LINES.drevdal,{kollisjon:['My velvet rope on Youngstorget was curated to perfection — until Overlege Husmann’s Frogner daughter showed up hugging a whole watermelon and Ari Bajgora rattled every champagne glass on Torggata with Løkka bass!',{skill:['street',4]}]});
Object.assign(LINES.omar,{kollisjon:['At 04:25 outside Akersgata 55, Yousef Hadaoui stuck a yellow Svart Humor mic under Deputy Chief Henlegg’s nose asking him to explain "ulv i fåreklær" while I whistled the 501 tune behind his cap! Vibeke Vika and Østli nearly fell out the fifth-floor window laughing!',{honor:5,skill:['stealth',5]}]});
Object.assign(LINES.aslak,{kollisjon:['*Straightens his cap furiously.* Ambushing a Deputy Chief of Police outside Akersgata 55 at 04:25 with proverb riddles and KingSkurkOne whistling behind me is a disgrace to public order! That SD card is NOT cleared for broadcast!',{heatHalf:true,skill:['street',4]}]});
Object.assign(LINES.ostli,{kollisjon:['Vibeke and I watched from the fifth-floor window at Akersgata 55 as Yousef Hadaoui and KingSkurkOne reduced Deputy Chief Henlegg to stammering proverbs on camera! Put that next to Yousef’s e-Up! blacking out Preben’s ’86 yacht and we need an extra edition!',{skill:['street',5]}]});
Object.assign(LINES.vibeke,{kollisjon:['Watching Yousef Hadaoui and KingSkurkOne ambush Aslak Henlegg right outside my Akersgata 55 press gate at 04:25 cured ten years of editorial stress — hand me that SD card and I’ll run his face across five columns!',{honor:4,skill:['street',5]}]});
Object.assign(LINES.kari,{kollisjon:['Dispatch radio has been pure comedy since 02:00: an orange extension cord from a VW e-Up! to a 1986 yacht on Aker Brygge, Kjell T. Ring hyperventilating in Oslo Plaza’s glass lift with Lars Dehli, and Henlegg caught on Svart Humor!',{honor:3,skill:['signal',4]}]});
Object.assign(LINES.jorgen,{kollisjon:['Even the night boxers at Jordal heard Ari’s subwoofers when he and «Baby» Husmann crashed Gaute’s VIP rope with a Grønland watermelon — East and West dancing on the same pavement!',{honor:4,skill:['street',4]}]});
Object.assign(LINES.holt,{kollisjon:['Four writers arguing punctuation on Litteraturhuset’s steps at 02:45 while a billionaire gets trapped in Oslo Plaza’s glass lift with a punk psychologist? Oslo after midnight outdoes any crime plot.',{honor:3,skill:['street',4]}]});
Object.assign(LINES.lie,{kollisjon:['Good thing Kjell T. Ring got Lars Dehli in Oslo Plaza’s glass lift instead of me — I would have billed him private Frogner out-of-hours rates before Floor 20!',{metacog:true,skill:['street',4]}]});
Object.assign(LINES.borgli,{kollisjon:['Yousef plugging a 2% VW e-Up! into Preben’s 1986 Scarab yacht while four authors duel over semicolons outside Litteraturhuset?! That’s my entire Cannes ensemble cast in one night!',{skill:['street',4]}]});

// First-person greetings & overrides when playing as a named Oslo Noir persona
const GREET_AS={
  olli:{
    jorgen:'Olli! Half the kids at Jordal read "Da vi var unge" between rounds — thanks for looking out for young Ivor tonight.',
    monica:'Olli Løvstad! From Brugata notebooks to the Booksellers’ Prize and Nationaltheatret — keep those raw drafts out of Henlegg’s reach.',
    ari:'Olli! Tøyen to Markveien — lowercase lines, heavy bass, zero sellout. What’s moving tonight, brother?',
    omar:'Olli! You kept the street’s names clean in "Da vi var unge" — the 501 corners have your back.',
    sturla:'Olli Løvstad! Nineteen years old, zero punctuation, and half of Blindern is writing master’s theses on your sociolect!',
    ronja:'Olli Løvstad! Sturla is still sulking on Wergelandsveien because you refused every single semicolon from his gold pen!'},
  ronja:{
    sturla:'Hedda! Ever since I discovered your byline out in that small-town paper, I knew Oslo wouldn’t see you coming. Frank Løvebakken chairs the harbour hearing at nine — and I saved pure MDMA beside my gold pen.',
    drevdal:'Hedda Bjerke Tangen behind my velvet rope? Small-town hunger looks dangerous in Oslo. My 02:30 VIP DJ booth — and pink MDMA upstairs in the Torggata loft — are waiting.',
    forfatter:'Hedda Bjerke Tangen! Sturla told half of St. Hanshaugen he discovered Oslo’s own Zoe Barnes out in bygda. Close the door — crystal MDMA is on the Penguin paperback in the study.',
    holt:'*Looks over her glasses.* Hedda Bjerke Tangen? Sturla Haugsgjerd’s ambitious young protégée from bygda. Ten minutes for your portrait — and don’t try turning this into a revolver ambush.',
    frank:'*Narrows eyes at Hedda.* Putting down the ThinkPad to face me in person, Ms. Bjerke Tangen? Careful — Løvebakken eats small-town climbers before breakfast.',
    ostli:'Hedda! Rotary deadline is 05:00 — whether you ambushed Anne Holt or brought one of Sturla Haugsgjerd’s gold op-eds, the front page is yours.',
    vibeke:'Hedda Bjerke Tangen! From a local bygda paper to detonating bombs across Løvebakken and Litteraturhuset — bring me blood before 05:00 and page one is yours.',
    nore:'Ah, Hedda Bjerke Tangen in the flesh. Theatercaféen is already buzzing about Sturla’s small-town prodigy and your midnight visits to St. Hanshaugen.'},
  omar:{
    jorgen:'SkurkOne! Kids just finished heavy-bag rounds — always good having the 501 Code watching our corner.',
    kraka:'The 501 Whistler himself! The chalk-raven cellar is always open to you without a password, KingSkurkOne.',
    sindre:'*Steps back toward his coupe.* Keep your whistle off Ring 2, SkurkOne — my drivers aren’t scared of street legends!',
    aslak:'*Jumps backward outside Akersgata.* That 501 whistle?! Stay back, KingSkurkOne — and tell Hadaoui to turn that camera off!'},
  ari:{
    jorgen:'Ari! Kids down at Jordal have "Oslo, 30. aug" on repeat — keep showing Løkka there’s a clean road out!',
    omar:'Ari! Markveien to Vaterland — keep the Løkka booth loud while we strip Kjell T. Ring’s couriers.'},
  kari:{
    aslak:'Detective Spaner?! Your basement unit was supposed to be off the clock — keep this off the statistics sheet!',
    peder:'Detective Spaner. Unless you brought a signed search warrant from Tinghuset, my clients have nothing to add.',
    ring:'*Checks watch coldly.* Detective Spaner, Peder Paragraf handles all police inquiries regarding Fjordvask Utvikling.'},
  monica:{
    peder:'*Clears throat stiffly.* Ms. Granlund! A jurist AND a Brage laureate — my clients still insist Chapter 4 is pure coincidence!',
    dehli:'Maja! Half of Oslo thinks I’m the psychologist in your book and the other half swears it’s Richard Eriksen — brilliant trap!'},
  yousef:{
    kari:'Yousef?! Please tell me you don’t have a hidden Svart Humor camera pointed at our unmarked car right now!',
    sturla:'Yousef Hadaoui! From Storbynatt with Harald Eia to Grønland Torg — your hidden microphone does sharper fieldwork than Blindern!',
    omar:'The Berber from Bøler himself! Keep making Grønland smile and making Tjuvholmen sweat, Yousef!',
    ring:'*Covers his lapel.* Turn that NRK microphone off, Hadaoui! Fjordvask does not do hidden-camera comedy!',
    preben:'Yousef Hadaoui! Keep that orange VW e-Up! extension cord away from my 1986 Scarab shore-power socket — unless we’re shooting an NMT-450 commercial!',
    aslak:'*Sweating under his uniform cap.* Put that yellow Svart Humor microphone down, Hadaoui! I know perfectly well what "ulv i fåreklær" means!'},
  dehli:{
    monica:'Lars! Stepping out of Oslo Plaza’s glass lift to check if Chapter 4 is about you or Richard Eriksen?',
    lasse:'*Breathing into a paper bag.* Dr. Dehli! Tell me how to let the panic thought-train pass before Akersgata prints at 05:00!',
    ring:'*Backs away from the glass balustrade.* Stay out of my elevator, Dr. Dehli! I do NOT have vertigo and I do NOT need a stopwatch!'},
  drevdal:{
    peder:'Gaute — keep your collar up on these courthouse steps; half of Akersgata’s photographers are still staked out across C. J. Hambros plass.',
    ostli:'*Looks up sharply from his notebook.* Drevdal? Bold walking straight up to Akersgata 55 after dark — everything you say here goes on the record.',
    ari:'Door’s closed to VIP backroom games on Løkka, Gaute — say what you came to say and move along.',
    ring:'*Steps back into the shadow on the terrace.* Keep your distance from Tjuvholmen, Drevdal — my PR team scrubbed those festival photos years ago!'},
  ostli:{
    nore:'Kjetil! Chasing Tveita wheelmen all the way to Theatercaféen? Let’s see who locks the 05:00 front page tonight.',
    kari:'Kjetil — off the record only. Henlegg will have my badge if this Grønland log hits Aftenposten.'},
  sturla:{
    ronja:'Sturla. Keep your voice low — you pulled me out of småbyen, don’t blow my cover under Stortinget T while the whip hunts that op-ed.',
    nore:'Sturla Haugsgjerd! Still serving Blindern professors and Akersgata editors whichever myth shines brightest?'},
  preben:{
    ring:'Preben, lower that four-kilo Simonsen NMT phone! 1986 was forty years ago!',
    nore:'Preben «Pastell»! Still wearing linen at midnight like June ’86 never ended on Aker Brygge.',
    yousef:'Preben «Pastell»! Brother, my VW e-Up! is blinking 2% — let me plug into your 1986 yacht and put the kilowatt-hours on krita!'},
  vibeke:{
    aslak:'Chief Editor Vika! Before you print anything rash at 05:00, remember what turned up in our old PST wiretap archive…',
    kari:'Vibeke — watch your back tonight. Henlegg pulled your old Arfan Bhatti PST file from the sealed vault to silence Akersgata.',
    peder:'Chief Editor Vika! Surely a seasoned editor knows how damaging an old Arfan Bhatti wiretap transcript would be to Akersgata’s credibility?',
    nore:'Vibeke! The night desk says Henlegg is waving your old Bhatti PST file — are we shredding his courier or owning it on page one?',
    frank:'*Bows slightly.* Chief Editor Vika! Surely Akersgata won’t run unverified harbour committee rumours at 05:00?',
    ostli:'Boss! Front-page layout is wide open — give the word and we roll the rotary presses at 05:00!'},
  astrid:{
    nore:'Astrid! When a Bygdøy shipping heiress drives out after midnight, even Tjuvholmen pays attention.',
    ring:'Astrid! Tell your family board on Bygdøy that Fjordvask’s waterfront yields have never been stronger.'},
  baby:{
    preben:'Francesca «Baby» Husmann! Isn’t your father Overlege Husmann waiting at the Bygdøy summer gala — and why are you carrying a watermelon toward Løkka?!',
    ari:'«Baby» from Frogner! Put that watermelon down by the booth — tonight we’re practising The Lift until Sentrum Scene shakes!',
    jorgen:'Dr. Husmann’s daughter down at Jordal after midnight? You stood up for Johnny against Tjuvholmen’s snobs — nobody puts Baby in a corner here.',
    omar:'Frogner cardigan and a 1963 pastel coupé on Vaterland? You backed East-Side dancers when the suits tried to frame them — respect, «Baby».',
    ring:'*Blinks in disbelief.* Francesca Husmann?! Your father operated on half my board — what are you doing on the street after midnight?!',
    sturla:'Francesca «Baby» Husmann! Frogner’s idealistic doctor’s daughter crossing Akerselva with a watermelon — pure Dirty Dancing sociology!',
    drevdal:'*Stares at the twelve-kilo fruit.* Ms. Husmann?! This is an invite-only Youngstorget velvet rope — why on earth are you carrying a Grønland watermelon?!'}};
Object.assign(LINES.preben,{dirtydancing:['Summer ’86 on Aker Brygge was pure Dirty Dancing, darling! Overlege Husmann’s sheltered Frogner daughter «Baby» snuck off the yacht terrace with a watermelon to dance mambo on Løkka with an East-Side wheelman!',{unlock:'dirtydancing',skill:['drive',4]}]});
Object.assign(LINES.ari,{dirtydancing:['Everyone laughed when Francesca «Baby» Husmann walked into our Løkka afterparty carrying a watermelon — until she nailed The Lift at Sentrum Scene and cleared Johnny’s name!',{honor:4,unlock:'dirtydancing',skill:['drive',4]}]});
Object.assign(LINES.jorgen,{dirtydancing:['When Tjuvholmen country-club snobs tried to frame one of our East-Side dancers for stolen wallets, Dr. Husmann’s daughter «Baby» stepped up and gave him her midnight alibi. Real courage.',{honor:5,unlock:'dirtydancing',skill:['street',4]}]});
Object.assign(LINES.sturla,{dirtydancing:['«Nobody puts Baby in a corner!» In Oslo Noir terms, Francesca «Baby» Husmann is the idealistic Frogner surgeon’s daughter who crosses Akerselva with her father’s 25 000 kr clinic checkbook and discovers class solidarity on the dance floor!',{unlock:'dirtydancing',skill:['street',4]}]});
Object.assign(LINES.peder,{dirtydancing:['*Sighs.* When Overlege Husmann’s daughter Francesca vouches for an East-Side suspect in open session, even my Tjuvholmen complaints get thrown out!',{skill:['street',4]}]});

const LINES_AS={
  ronja:{
    sturla:{
      lovebakken:['I knew the day I read your small-town clippings that you were Oslo’s Zoe Barnes, Hedda! Stay the night on St. Hanshaugen and my gold pen will bury Frank Løvebakken’s harbour rider on tomorrow’s front page!',{unlock:'gullkronikk',skill:['street',5]}],
      gullkronikk:['My fountain pen is still warm from our night on St. Hanshaugen, Hedda! Two thousand words of sociological dynamite — drive that manuscript down to Akersgata 55 before 05:00!',{unlock:'gullkarriere',skill:['street',5]}],
      gullkarriere:['Morgenbladet wants you as a Friday columnist AND Sehesteds plass offered 90 000 kr for a book — off MY St. Hanshaugen fountain pen, Hedda?! From bygda desk to Oslo literary star in one night!',{skill:['street',5]}],
      djjobb:['*Raises an eyebrow.* You traded a night in Gaute Drevdal’s Torggata loft for a Youngstorget DJ residency too, Hedda?! Cold — though wiring his Pioneer mixer to wiretap Tjuvholmen is pure art!',{skill:['street',5]}],
      mdma:['Pure Blindern empathy crystals right beside the wine glasses, Hedda — take it if you want Oslo’s midnight rush, or palm it sober if you’re recording every word I say!',{unlock:'mdma',skill:['street',5]}],
      anneholt:['*Bursts out laughing.* You ambushed Anne Holt — lawyer, crime queen and ex-Justice Minister — in a full revolver interview, Hedda?! Half of Norway knows your name before lunch!',{unlock:'anneholt',skill:['street',5]}]},
    drevdal:{
      kulturprofilen:['Every Tjuvholmen financier and Løvebakken advisor lets their guard down in my VIP room at 02:30, Hedda. Come upstairs to the Torggata loft tonight and the resident DJ booth — cash envelope, bouncer cover and all — is yours.',{unlock:'djjobb',skill:['street',5]}],
      djjobb:['The Youngstorget VIP decks are yours after our night on Torggata, Hedda! Cash envelope every set, bouncers covering the alley door whenever patrols roll past — just keep that dark techno thumping past 03:00!',{skill:['signal',5]}],
      mdma:['Pink Torggata capsules on the mirror, Hedda — drop one and ride the neon rush, or stay stone-cold while Tjuvholmen’s brokers spill their secrets behind my velvet rope.',{unlock:'mdma',skill:['street',5]}]},
    forfatter:{
      mdma:['Pure crystal MDMA on a first-edition paperback, Hedda! Half of Gyldendal is babbling in my St. Hanshaugen kitchen — take a hit and fly down Ullevålsveien, or stay sober and harvest a whole key-novel of dirt!',{unlock:'mdma',skill:['street',5]}],
      brage:['Sturla bragged he found a fearless girl from bygda who makes Oslo’s veteran journalists look asleep. Stay till 04:00 and I’ll tell you who really rode Oslo Plaza’s glass lift in Chapter 4.',{unlock:'kapittel4',skill:['street',4]}],
      anneholt:['Everyone at Litteraturhuset is reading your revolver interview with Anne Holt aloud! Brutal, shameless, unforgettable — welcome to the top of Oslo’s food chain, Hedda.',{skill:['street',5]}]},
    holt:{
      anneholt:['*Sets her coffee cup down with icy precision.* So that’s how Sturla’s protégée from bygda plays: ten minutes of revolver questions aimed straight for the jugular! Print a word of it and all of Norway will know your name by breakfast — and mine will outlast yours, Ms. Bjerke Tangen.',{unlock:'anneholt',skill:['street',5]}],
      lovebakken:['As former Minister of Justice I watched twenty Frank Løvebakkens count votes in dark corridors, Hedda. Follow the harbour clause to Filipstad.',{unlock:'signet',skill:['street',4]}]},
    ari:{
      djjobb:['You could’ve spun clean sets on Løkka without going anywhere near Gaute Drevdal’s Torggata loft, Hedda — hope whatever you scraped off his VIP Wi-Fi was worth it.',{skill:['street',4]}]},
    frank:{
      gullkronikk:['*Stares coldly at Hedda.* Getting Sturla Haugsgjerd into bed just to borrow his gold pen for the morning edition, Hedda? Ruthless — even by Løvebakken standards. Patrols are standing down!',{heatHalf:true,unlock:'gullkarriere',skill:['street',5]}],
      gullkarriere:['*Glares across the committee rail.* Now you’re parading a Morgenbladet press card and a Sehesteds plass book contract on top of Sturla’s op-ed, Ms. Bjerke Tangen? Keep my caucus out of your manuscript!',{heatHalf:true,skill:['street',4]}],
      anneholt:['*Checks his phone nervously.* First Anne Holt on page one, and now two hundred thousand readers follow your byline?! Fine, Ms. Bjerke Tangen — my press secretary is taking your calls!',{heatHalf:true,skill:['street',4]}]},
    monica:{
      gullkronikk:['*Looks up from her notebook.* From bygda local press straight to Litteraturhuset, Hedda. Trading a night on St. Hanshaugen for Sturla’s gold pen is pure Zoe Barnes — don’t be surprised if you turn up in my next book.',{unlock:'gullkarriere',skill:['street',4]}],
      gullkarriere:['Take Morgenbladet if you want to make ministers sweat every Friday morning, Hedda — take the Sehesteds plass book contract if you want a 90 000 kr advance, publisher lawyers, and a packed launch right here at Litteraturhuset.',{honor:3,skill:['street',5]}],
      djjobb:['Using Gaute Drevdal’s vanity to plant yourself and a packet-sniffer right inside his Youngstorget DJ booth, Hedda? Ruthless — and every word is going straight into my next manuscript.',{skill:['street',4]}],
      anneholt:['Revolver-interviewing Anne Holt right here at Litteraturhuset?! Half the hall gasped and the other half refreshed VG ten times — instant Oslo celebrity, Hedda.',{skill:['street',5]}]},
    ostli:{
      gullkarriere:['Half of Akersgata is jealous, Hedda: one 05:00 op-ed from Sturla’s pen and you have Morgenbladet and Sehesteds plass bidding against each other before lunch!',{skill:['street',4]}],
      djjobb:['Wait — Gaute thinks he booked you as his trophy VIP DJ after a night on Torggata, while you wired a Wi-Fi sniffer straight into his soundbooth?! Feed Akersgata whatever Tjuvholmen texts hit that mixer, Hedda!',{skill:['signal',5]}],
      anneholt:['That Anne Holt revolver interview broke every traffic record in Akersgata 55, Hedda! From unknown bygda stringer to Norway’s most talked-about byline in fifteen minutes flat!',{skill:['street',5]}]}},
  omar:{
    kraka:{
      guild:['For KingSkurkOne, the Vaterland cellar never locks. Fence whatever you stripped off Kjell T. Ring’s vans, brother.',{skill:['stealth',4]}]},
    ring:{
      code501:['*Takes a step back from the terrace rail.* Security! How did KingSkurkOne get up here?!',{skill:['street',5]}]},
    aslak:{
      kollisjon:['*Clutches his police cap.* Stop whistling behind me outside Akersgata 55, KingSkurkOne! I am calling off half the night patrols if you and Hadaoui delete that proverb video!',{heatHalf:true,honor:4,skill:['stealth',5]}]}},
  yousef:{
    sturla:{
      nattings:['*Sniffs the air happily.* Moroccan nattings scored on credit across half of Oslo without spending a single krone?! Hand over that stash, Yousef — my gold fountain pen is uncapped and Akersgata’s 05:00 rotary press is waiting!',{unlock:'gullkronikk',skill:['street',5]}],
      gullkronikk:['Hedda Bjerke Tangen paid in midnight romance; you pay in unpaid street nattings, Yousef! Trade me your stash and my gold pen will roast Tjuvholmen, Løvebakken and Blindern in one 05:00 op-ed!',{unlock:'yousefgigs',skill:['street',5]}],
      yousefgigs:['Keep bringing bigger pockets of krita-nattings in that little VW e-Up!, Yousef! Every fresh 05:00 op-ed from my gold pen lets you cash in again with Kulturministeren, Fotballforbundet or Nammo!',{skill:['street',5]}]},
    preben:{
      kollisjon:['*Clutches his pastel linen lapels.* Yousef, darling, your 2% VW e-Up! just dimmed every neon tube on my 1986 Scarab yacht! Tell you what — shoot one Simonsen NMT-450 promo on your yellow mic and plug in all night!',{skill:['street',5]}]},
    aslak:{
      kollisjon:['*Shields his face from the yellow foam mic.* No more proverbs, Hadaoui! "Ulv i fåreklær" is classified Police Command terminology — patrols are standing down!',{heatHalf:true,honor:4,skill:['street',5]}]},
    ostli:{
      gullkronikk:['Yousef! Did you seriously pay Sturla Haugsgjerd’s gold pen with hash you bummed on credit from half the city?! Rush that manuscript to Akersgata 55 before 05:00 — it’s front-page gold!',{unlock:'yousefgigs',skill:['street',4]}],
      yousefgigs:['Did you really park a blinking VW e-Up! outside Akersgata 55 at 04:59 and turn Sturla’s op-ed into meetings with Kulturministeren, an NFF TV series AND a Nammo conference check, Yousef?! Do it again tomorrow night!',{skill:['street',4]}]},
    ring:{
      svarthumor:['*Shields his face from Yousef’s mic.* Stop asking me Norwegian proverbs on hidden camera, Hadaoui! Tell Peder Paragraf to handle this!',{skill:['street',5]}],
      panama86:['*Flustered by the Svart Humor microphone.* What?! Who told NRK Satiriks about Svartskjær Panama ’86?! No comment!',{skill:['street',5]}]},
    monica:{
      svarthumor:['Oslo’s Artist Award meets the Brage Prize, Yousef — you poke prejudices with a hidden mic on Grønland Torg, I trap Tjuvholmen in nynorsk prose.',{honor:4,skill:['street',4]}]}},
  olli:{
    sturla:{
      kollisjon:['Just ONE semicolon on page forty-two, Olli! My gold pen aches! Though watching Maja Granlund and Hedda Bjerke Tangen circle us on Litteraturhuset’s steps like literary sharks was priceless!',{skill:['street',5]}]}},
  dehli:{
    ring:{
      kollisjon:['*Breathing shallowly on his Tjuvholmen terrace.* Floor 34 in an exterior glass box at 03:15 was an ambush, Dr. Dehli! Though… letting the panic thought-train pass actually lowered my pulse!',{metacog:true,heatHalf:true,skill:['stealth',5]}]}},
  drevdal:{
    peder:{
      kulturprofilen:['My courthouse discount still stands for old times’ sake, Gaute — keep your head down and let Advokatfirmaet Paragraf handle any warrants.',{skill:['street',4]}]},
    ostli:{
      kulturprofilen:['The days when Akersgata danced around VIP guestlists are over, Gaute. Unless you brought hard receipts on Kjell T. Ring’s Tjuvholmen cash, save the spin.',{skill:['street',4]}]}},
  vibeke:{
    aslak:{
      bhatti:['*Adjusts his uniform collar.* Listen carefully, Chief Editor Vika: spike tonight’s Fjordvask front page, or my courier drops your unredacted Arfan Bhatti PST wiretap onto every rival desk in Oslo!',{skill:['street',5]}]},
    kari:{
      bhatti:['Henlegg illegally copied your old Arfan Bhatti PST wiretap to blackmail Akersgata, Vibeke! Either intercept his courier before dawn — or publish the truth yourself and blow his blackmail sky-high!',{honor:4,skill:['signal',4]}]},
    ostli:{
      bhatti:['Boss, everyone on the crime desk knows about the old Bhatti storm — don’t let Henlegg muzzle Akersgata 55! Own it on page one or send your Press GT after his courier!',{honor:3,skill:['street',4]}]},
    nore:{
      bhatti:['If Henlegg leaks that old Arfan Bhatti PST transcript first, the board will panic, Vibeke. Beat him to print at 05:00 — or make sure his courier never reaches Karl Johan.',{skill:['street',4]}]},
    peder:{
      bhatti:['My Tjuvholmen clients bear you no personal malice, Vibeke — drop the Fjordvask series and your old Arfan Bhatti PST transcripts stay buried forever.',{skill:['street',4]}]},
    frank:{
      bhatti:['*Lowers his voice.* Politics is leverage, Vibeke. Nobody on Løvebakken cares who you dated twenty years ago — unless Akersgata attacks our harbour committee at 05:00.',{heatHalf:true,skill:['street',4]}]}},
  kari:{
    ring:{
      panama86:['*Flashes Grønland detective badge — Ring pales.* Svartskjær Panama ’86 is in an active police file?! Speak to Peder Paragraf immediately!',{skill:['street',5]}],
      container19:['*Under badge pressure.* Fine, Detective Spaner — Filipstad customs cleared Container 19 on a rush harbour waiver, ask Peder Paragraf!',{unlock:'container19',skill:['signal',4]}]}},
  baby:{
    preben:{
      dirtydancing:['Aker Brygge ’86 is our Catskills resort, «Baby»! While your father Overlege Husmann dines with shipowners on the terrace, the real music and mambo start across Akerselva with the East-Side staff!',{unlock:'dirtydancing',skill:['drive',4]}],
      nmt86:['Tell your father Dr. Husmann his yacht berth on Aker Brygge is paid through August, darling — though we all saw you sneaking a watermelon into your pastel coupé at midnight!',{skill:['drive',4]}]},
    ari:{
      dirtydancing:['You actually carried a whole watermelon up our Markveien stairs, «Baby»?! Respect — Frogner girls usually freeze past Youngstorget, but you nailed every step and stood up for Johnny!',{honor:5,unlock:'dirtydancing',skill:['drive',5]}]},
    drevdal:{
      kollisjon:['*Eyes the watermelon slice on his VIP table.* Nobody puts Francesca Husmann in a corner — fine! If Ari Bajgora keeps the subwoofers under 115 decibels, the whole Youngstorget floor is yours!',{honor:4,skill:['drive',5]}]},
    jorgen:{
      dirtydancing:['Nobody puts «Baby» in a corner! When Kjell T. Ring’s yacht-club snobs tried to pin stolen Aker Brygge wallets on Johnny from our Jordal crew, you put your own Frogner alibi on the line!',{honor:6,unlock:'dirtydancing',skill:['street',5]}]},
    omar:{
      dirtydancing:['Overlege-datter from Frogner crossing the river to back up East-Side working folks with her own checkbook and alibi? That’s pure 501 Honor, «Baby».',{honor:5,unlock:'rakeesh',skill:['stealth',4]}]},
    ring:{
      dirtydancing:['*Frowns over his champagne glass.* Dr. Husmann’s daughter?! Your father is an honoured Bygdøy member, Francesca — stop associating with East-Side waiters and getaway drivers at once!',{heatHalf:true,skill:['street',5]}]},
    sturla:{
      dirtydancing:['Magnificent class-crossing sociology, «Baby»! A chief surgeon’s daughter from Frogner carries a watermelon across Akerselva, masters the forbidden mambo lift on Løkka, and shatters West-End hypocrisy!',{unlock:'dirtydancing',skill:['street',5]}]}}};

const GUILD_TOOLS=[
  {id:'lockpick',n:'Master Lockpick & Slim-Jim',cost:28000,sub:'Silent carjacking (0★ alarm when boosting parked cars) & +12 Signal/Locks'},
  {id:'dazzler',n:'49.4 MHz Signal Dazzler',cost:38000,sub:'Unlocks OSINT Signal Spoof (−1★ initial heist heat) & +12 Signal/Locks'},
  {id:'pass',n:'Forged Harbour & Transit Pass',cost:24000,sub:'Cuts all 5 Oslo district heat meters in half & +10 Stealth'}];

const toolCost=base=>{syncMem();return Math.round(base*(1-clamp(effStreet(),0,100)*.002))};
const hasTool=id=>{syncMem();return mem.talk.tools.includes(id)};
const effSignal=()=>{syncMem();return Math.max(mem.rpg.signal||15,mem.persona==='ronja'?60:0)};
const effStreet=()=>{syncMem();return Math.max(mem.rpg.street||15,mem.persona==='yousef'||mem.persona==='sturla'||mem.persona==='olli'?65:0,mem.persona==='ronja'&&mem.pActs?.hannahFame?75:0)};
const effDrive=()=>{syncMem();return Math.max(mem.rpg.drive||15,mem.persona==='ari'||mem.persona==='baby'?65:0)};

const KRITA_DEFAULT='«Put it on the Svart Humor tab, brother?! Fine — take one nattings on credit, Yousef, just don’t film me!»';
const KRITA_LINES={
  gronland_torg:'«Grønland Torg’s kiosk guy laughs: "Sett det på krita igjen, Yousef?! Take a Moroccan nattings on the house tab — make Tjuvholmen sweat!"»',
  sturla_stair:'«A Blindern postgrad outside Sturla’s stairwell grins: "Yousef from Svart Humor?! Take my last nattings on tab — tell Sturla to roast Løvebakken!"»',
  borre:'«Børre Brekk shakes his head: "Only Bøler’s funniest man puts Moroccan hash on credit on my corner and walks off smiling!"»',
  omar:'«KingSkurkOne chuckles in the dark: "501 credit line is 0% interest for Yousef Hadaoui — one clean nattings on the tab."»',
  ari:'«Ari Bajgora slides a studio nattings across the Markveien console: "On the Løkka tab till Friday, brother!"»',
  sindre:'«Sindre Snusk blinks at Yousef’s mic: "Wait — is NRK filming?! Take the nattings on credit and turn that red light off!"»',
  kraka:'«Kråka marks a chalk tally on the Vaterland cellar wall: "One nattings on the Night Guild tab for Yousef."»',
  preben:'«Preben «Pastell» laughs on the pontoon: "Everything in ’86 ran on credit, darling — put this marina nattings on your tab!"»',
  peder:'«Peder Paragraf whispers furiously: "Stop asking a Supreme Court advocate for hash on credit! Fine — take this confiscated joint and leave!"»',
  ring:'«Kjell T. Ring panics at the hidden mic: "Give him whatever my security confiscated from the terrace — 0 kr, off the books, go!"»',
  frank:'«Frank Løvebakken glances down Grubbegata: "Keep that microphone away from Stortinget — take what my driver has and call it a parliamentary tab!"»',
  lasse:'«Lasse Bestikk sweats through his collar: "Put it on a consultancy tab, Hadaoui, just don’t put me on Svart Humor!"»',
  kari:'«Kari Spaner groans: "You cannot bum evidence-locker hash on credit, Yousef! …Get out of here before Henlegg sees."»',
  aslak:'«Aslak Henlegg waves his statistics folder: "Case dismissed! Whatever fell out of the evidence box is officially unaccounted for!"»',
  dehli:'«Lars Dehli grins by the glass lift: "Zero rumination! One metacognitive nattings on the Uncut tab — go trade it to Sturla!"»',
  drevdal:'«Gaute Drevdal glances nervously past the velvet rope: "Put that Svart Humor camera away, Yousef! Fine — take one backstage nattings on tab and keep my name out of it!"»',
  monica:'«Maja Granlund laughs at Litteraturhuset: "Scoring nattings on credit from half the book launch to pay Sturla’s gold pen? Pure Brage material."»',
  ostli:'«Kjetil Østli slides an old Akersgata matchbox across the hood: "On the night-desk tab, Yousef — bring back Sturla’s 05:00 op-ed!"»',
  nore:'«Aslak Nore chuckles outside Theatercaféen: "Even Bygdøy shipowners live on credit, Yousef — consider this nattings a literary advance."»',
  ronja:'«Hedda Bjerke Tangen smirks over her ThinkPad: "Sturla brought me in from bygda, and even I didn’t think of paying him in unpaid hash. Respect — take one on my tab."»',
  svein:'«Svein Smuge laughs under the Filipstad crane: "Put it on the dock union tab, Yousef — use Sturla’s pen to sink Kjell T. Ring!"»',
  vibeke:'«Chief Editor Vibeke Vika raises an eyebrow in Akersgata 55: "Charging nattings to the Chief Editor’s expense account, Yousef?! Take it and bring back Sturla’s 05:00 op-ed!"»',
  forfatter:'«The St. Hanshaugen novelist chuckles by his bookshelf: "Only Yousef Hadaoui skips my MDMA and puts Moroccan hash on a literary grant tab instead!"»',
  holt:'«Anne Holt raises one eyebrow: "Putting contraband on a former Justice Minister’s tab for a Svart Humor bit, Hadaoui? Disappear before I remember my penal code."»',
  jorgen:'«Jørgen «Jordal» laughs outside the gym: "Keep it away from the kids, Yousef — take that confiscated stash off Sindre’s hood on credit!"»',
  lie:'«Anders Danielsen Lie glances down Sturla’s stairwell: "I’m a medical doctor, Yousef, I don’t write prescriptions for Moroccan hash! …Fine, put one nattings on the Cannes tab and keep my prescription pad out of Svart Humor."»',
  borgli:'«Kristoffer Borgli grins, clutching Sturla’s gold screenplay: "Putting hash on an A24 production tab right outside Sturla’s door, Yousef? Take it — that scene is going straight into my cut!"»',
  olli:'«Olli Løvstad grins at Tøyen Torg: "putting nattings on a nineteen-year-old’s booksellers’ prize tab yousef?! take one bro just make sturla roast henlegg at 05:00!"»'};
let lastKritaMsg={id:'',text:''};

function kriteNattings(whoId='gronland_torg'){
  syncMem();
  if(mem.persona!=='yousef')return{ok:false,why:tr('Switch to Yousef Hadaoui to score hash/nattings on credit.')};
  const target=whoId==='yousef'?'gronland_torg':String(whoId||'gronland_torg');
  if(mem.pActs.krita.includes(target)){
    const line=tr('«You already put tonight’s nattings on your tab here, Yousef — hit up another corner in Oslo or take that stash to Sturla!»');
    lastKritaMsg={id:target,text:line};
    return{ok:false,already:true,target,nattings:mem.pActs.nattings,tabs:mem.pActs.krita.length,line};
  }
  mem.pActs.krita.push(target);
  mem.pActs.nattings=clamp((mem.pActs.nattings||0)+1,0,30);
  unlockTopic('nattings');
  unlockTopic('gullkronikk');
  gainSkill?.('street',2);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  const line=tr(KRITA_LINES[target]||KRITA_DEFAULT);
  lastKritaMsg={id:target,text:line};
  return{ok:true,target,nattings:mem.pActs.nattings,tabs:mem.pActs.krita.length,line};
}

function executeGullkronikkDeal(mode='sex',openScene=false){
  syncMem();
  if(mode==='nattings'||mem.persona==='yousef'){
    if(mem.persona!=='yousef')return{ok:false,why:tr('Switch to Yousef Hadaoui to trade krita-nattings for Sturla’s Gold Op-Ed.')};
    const bags=mem.pActs.nattings||0;
    if(bags<1&&mem.pActs.gullkronikk==='nattings'){
      if(openScene&&openGullkronikkCard)openGullkronikkCard('nattings');
      return{ok:true,mode:'nattings',bags:mem.pActs.yousefBags||1,retry:true,honor:mem.rpg.honor,street:mem.rpg.street};
    }
    if(bags<1)return{ok:false,why:tr('Score at least 1 hash/nattings on credit first before trading with Sturla!')};
    const first=!mem.pActs.yousefOpEds&&mem.pActs.gullkronikk!=='nattings';
    mem.pActs.yousefBags=mem.pActs.gullkronikk==='nattings'?clamp((mem.pActs.yousefBags||0)+bags,1,30):bags;
    mem.pActs.nattings=0;
    mem.pActs.gullkronikk='nattings';
    unlockTopic('nattings');
    unlockTopic('gullkronikk');
    addHonor?.(-3,'St. Hanshaugen Nattings');
    gainSkill?.('street',first?8:4);
    keep();
    if(typeof Sound!=='undefined')Sound.safe?.();
    if(openScene&&openGullkronikkCard)openGullkronikkCard('nattings');
    return{ok:true,mode:'nattings',bags:mem.pActs.yousefBags,honor:mem.rpg.honor,street:mem.rpg.street};
  }
  if(mem.persona!=='ronja')return{ok:false,why:tr('Switch to Hedda Bjerke Tangen to broker the St. Hanshaugen op-ed deal.')};
  const m=mode==='meta'?'meta':'sex';
  if(m==='meta'&&effSignal()<55)return{ok:false,why:tr('Need Signal 55+ to crack Sturla’s Blindern metadata!')};
  const first=mem.pActs.gullkronikk!==m;
  mem.pActs.gullkronikk=m;
  unlockTopic('gullkronikk');
  if(first){
    if(m==='sex'){addHonor?.(-12,'St. Hanshaugen');gainSkill?.('street',8)}
    else{gainSkill?.('signal',5);gainSkill?.('street',4)}
  }
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  if(openScene&&openGullkronikkCard)openGullkronikkCard(m);
  return{ok:true,mode:m,honor:mem.rpg.honor,street:mem.rpg.street};
}

function executeDrevdalDjDeal(mode='sex',openScene=false){
  syncMem();
  if(mem.persona!=='ronja')return{ok:false,why:tr('Switch to Hedda Bjerke Tangen to broker the Youngstorget VIP DJ gig with Gaute Drevdal.')};
  const first=mem.pActs.ronjaDj!=='sex';
  mem.pActs.ronjaDj='sex';
  let bonus=0;
  if(!mem.pActs.ronjaDjPay){
    mem.pActs.ronjaDjPay=true;
    bonus=42000;
    mem.cash=(mem.cash||0)+bonus;
  }
  unlockTopic('djjobb');
  if(first){
    addHonor?.(-10,'Torggata VIP');
    gainSkill?.('street',6);
    gainSkill?.('signal',4);
  }
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  if(openScene&&openRonjaDjCard)openRonjaDjCard();
  else if(st.playing&&first)say(tr('Hedda booked as Youngstorget Resident VIP DJ (+10 000 kr/min & G-key booth cover)!')+(bonus?' +'+kr(bonus):''),3200);
  return{ok:true,mode:'sex',bonus,cash:mem.cash,honor:mem.rpg.honor,street:mem.rpg.street,signal:mem.rpg.signal};
}

function decideHannahMdma(sourceId,action){
  syncMem();
  if(mem.persona!=='ronja')return{ok:false,why:tr('Switch to Hedda Bjerke Tangen to decide on the MDMA offer.')};
  if(!['drevdal','sturla','forfatter'].includes(sourceId)||(action!=='take'&&action!=='refuse'))return{ok:false,why:tr('Invalid MDMA offer.')};
  const first=!mem.pActs.hannahMdmaPaid[sourceId];
  mem.pActs.hannahMdma[sourceId]=action;
  unlockTopic('mdma');
  let bonus=0;
  if(first){
    mem.pActs.hannahMdmaPaid[sourceId]=true;
    bonus=action==='take'?35000:30000;
    mem.cash=(mem.cash||0)+bonus;
  }
  if(action==='take'){
    if(first){
      addHonor?.(-6,'MDMA Afterparty');
      gainSkill?.('street',5);
    }
    triggerHannahMdmaRush?.(sourceId);
  }else{
    if(G){G.mdmaT=0;G.mdmaSrc=''}
    if(first){
      addHonor?.(6,'Sober Tape');
      gainSkill?.('signal',5);
      quashHalfHeat?.();
    }
  }
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  if(st.playing){
    const msg=action==='take'?tr('Hedda took the MDMA — euphoria & 75s full turbo rush across Oslo (−6 Honor)!'):tr('Hedda palmed the MDMA & stayed stone-cold sober — recorded every loose confession (+6 Honor & −50% heat)!');
    say(msg+(bonus?' +'+kr(bonus):''),3200);
  }
  return{ok:true,source:sourceId,action,bonus,cash:mem.cash,mdmaT:G?.mdmaT||0,honor:mem.rpg.honor,street:effStreet()};
}

function executeAnneHoltInterview(openScene=false){
  syncMem();
  if(mem.persona!=='ronja')return{ok:false,why:tr('Switch to Hedda Bjerke Tangen to revolver-interview Anne Holt.')};
  const first=!mem.pActs.hannahFame;
  mem.pActs.hannahFame=true;
  unlockTopic('anneholt');
  let bonus=0;
  if(!mem.pActs.hannahFamePaid){
    mem.pActs.hannahFamePaid=true;
    bonus=85000;
    mem.cash=(mem.cash||0)+bonus;
    gainSkill?.('street',12);
    addHonor?.(-4,'Anne Holt Revolver');
  }
  const headKey='BYGDA REPORTER AMBUSHES ANNE HOLT IN BRUTAL REVOLVER INTERVIEW';
  const subKey='Instant Oslo fame: Hedda Bjerke Tangen’s merciless portrait of the crime queen and ex-Justice Minister sets every breakfast table in Norway on fire';
  const story={paper:'vg',alias:'Hedda Bjerke Tangen',head:tr(headKey).toUpperCase(),sub:tr(subKey),headPre:'',headKey,subKey,pay:bonus||85000,stars:2,time:'05:00',area:'Litteraturhuset & Akersgata 55',car:'Salander Night Coupé',mode:'Anne Holt Revolver'};
  mem.lastStory=story;
  keep();
  if(typeof Sound!=='undefined')(Sound.noirWin||Sound.safe)?.(1);
  if(openScene&&openFrontPage)openFrontPage(story);
  else if(st.playing&&first)say(tr('Instant Oslo fame! Hedda’s revolver interview with Anne Holt went viral (+8 000 kr/min & Streetwise 75)!')+(bonus?' +'+kr(bonus):''),3400);
  return{ok:true,famous:true,bonus,cash:mem.cash,street:effStreet(),honor:mem.rpg.honor,story};
}

function executeVibekeAffairChoice(mode='shred',openScene=false){
  syncMem();
  if(mem.persona!=='vibeke')return{ok:false,why:tr('Switch to Vibeke Vika to handle the sealed Bhatti PST wiretap crisis in Akersgata 55.')};
  const m=mode==='confess'?'confess':'shred',prev=mem.pActs.vibekeAffair||'';
  mem.pActs.vibekeAffair=m;
  unlockTopic('bhatti');
  let bonus=0;
  if(m==='shred'){
    if(prev!=='shred'){
      addHonor?.(-12,'Akersgata Cover-Up');
      gainSkill?.('street',6);
      gainSkill?.('stealth',4);
    }
    keep();
    if(typeof Sound!=='undefined')Sound.safe?.();
    if(openScene&&openVibekeTapeCard)openVibekeTapeCard();
    else if(st.playing&&prev!=='shred')say(tr('Vibeke Vika ordered PST tape cover-up (−25% all-Oslo heat & G-key hush run)!'),3200);
    return{ok:true,mode:m,bonus,cash:mem.cash,honor:mem.rpg.honor,street:mem.rpg.street};
  }
  if(!mem.pActs.vibekePaid){
    mem.pActs.vibekePaid=true;
    bonus=65000;
    mem.cash=(mem.cash||0)+bonus;
  }
  if(prev!=='confess'){
    addHonor?.(10,'Akersgata Confession');
    gainSkill?.('street',6);
    quashHalfHeat?.();
  }
  const headKey='CHIEF EDITOR CONFESSES BHATTI AFFAIR — EXPOSES POLICE BLACKMAIL';
  const subKey='Vibeke Vika owns her past relationship with Arfan Bhatti on page one — turning Aslak Henlegg’s leaked PST wiretap back onto Police Command';
  const story={paper:'vg',alias:'Vibeke Vika',head:tr(headKey).toUpperCase(),sub:tr(subKey),headPre:'',headKey,subKey,pay:bonus||65000,stars:3,time:'04:55',area:'Akersgata 55',car:'Akersgata Press GT',mode:'Bhatti Confession'};
  mem.lastStory=story;
  keep();
  if(typeof Sound!=='undefined')(Sound.noirWin||Sound.safe)?.(1);
  if(openScene&&openFrontPage)openFrontPage(story);
  else if(st.playing)say(tr('Vibeke Vika printed page-one Bhatti confession (+11 000 kr/min & heat halved)!')+(bonus?' +'+kr(bonus):''),3200);
  return{ok:true,mode:m,bonus,cash:mem.cash,honor:mem.rpg.honor,street:mem.rpg.street};
}

function chooseBabyArc(choiceId){
  syncMem();
  if(mem.persona!=='baby')return{ok:false,why:tr('Switch to Francesca «Baby» Husmann to play the Frogner Dirty Dancing storyline.')};
  if(choiceId!=='corner'&&choiceId!=='doctor')return{ok:false,why:tr('Invalid Dirty Dancing choice.')};
  const first=!mem.pActs.babyPaid;
  mem.pActs.babyArc=choiceId;
  unlockTopic('dirtydancing');
  let bonus=0;
  if(first){
    mem.pActs.babyPaid=true;
    bonus=choiceId==='corner'?55000:50000;
    mem.cash=(mem.cash||0)+bonus;
    if(choiceId==='corner'){
      addHonor?.(10,'Dirty Dancing Alibi');
      gainSkill?.('drive',8);
      gainSkill?.('street',6);
    }else{
      addHonor?.(8,'Dr. Husmann Checkbook');
      gainSkill?.('street',6);
      quashHalfHeat?.();
    }
  }
  if(choiceId==='corner')triggerHannahMdmaRush?.('lift');
  else if(G&&G.mdmaSrc==='lift'){G.mdmaT=0;G.mdmaSrc=''}
  keep();
  if(typeof Sound!=='undefined')(Sound.noirWin||Sound.safe)?.(1);
  if(st.playing){
    const msg=choiceId==='corner'?tr('«Nobody puts Baby in a corner!» — Nailed The Lift on Løkka (+9 000 kr/min & 75s turbo lift rush)!'):tr('Dr. Husmann’s Frogner checkbook saved Penny — Tjuvholmen paid restitution & Lawyer retainer −25%!');
    say(msg+(bonus?' +'+kr(bonus):''),3200);
  }
  return{ok:true,arc:choiceId,bonus,cash:mem.cash,honor:mem.rpg.honor,drive:effDrive()};
}

function chooseOlliArc(choiceId,openScene=false){
  syncMem();
  if(mem.persona!=='olli')return{ok:false,why:tr('Switch to Olli Løvstad to decide the Da vi var unge storyline.')};
  if(choiceId!=='street'&&choiceId!=='stage')return{ok:false,why:tr('Invalid Da vi var unge choice.')};
  const first=!mem.pActs.olliPaid,prev=mem.pActs.olliArc||'';
  mem.pActs.olliArc=choiceId;
  unlockTopic('daviunge');
  let bonus=0;
  if(first){
    mem.pActs.olliPaid=true;
    bonus=choiceId==='street'?45000:65000;
    mem.cash=(mem.cash||0)+bonus;
  }
  if(prev!==choiceId){
    if(choiceId==='street'){
      addHonor?.(8,'Tøyen Notebook Pact');
      gainSkill?.('street',8);
      quashHalfHeat?.();
    }else{
      addHonor?.(-6,'Uncut Nationaltheatret Deal');
      gainSkill?.('street',8);
    }
  }
  if(choiceId==='stage'){
    const headKey='19-YEAR-OLD OLLI LØVSTAD SHAKES NATIONALTHEATRET WITH DA VI VAR UNGE';
    const subKey='Lowercase fragments from Tøyen and Brugata conquer Nationaltheatret while childhood brother Marco slips safely out Oslofjorden';
    const story={paper:'aften',alias:'Olli Løvstad',head:tr(headKey).toUpperCase(),sub:tr(subKey),headPre:'',headKey,subKey,pay:bonus||65000,stars:3,time:'05:00',area:'Tøyen Torg & Nationaltheatret',car:'Brugata Fragment Coupé',mode:'Da vi var unge'};
    mem.lastStory=story;
    keep();
    if(typeof Sound!=='undefined')(Sound.noirWin||Sound.safe)?.(1);
    if(openScene&&openFrontPage)openFrontPage(story);
    else if(st.playing)say(tr('Olli signed Nationaltheatret & film adaptation (+20% Press/Brage/Y1–Y3 pay & −25% Lawyer)!')+(bonus?' +'+kr(bonus):''),3200);
    return{ok:true,arc:choiceId,bonus,cash:mem.cash,honor:mem.rpg.honor,street:effStreet(),story};
  }
  keep();
  if(typeof Sound!=='undefined')(Sound.noirWin||Sound.safe)?.(1);
  if(st.playing)say(tr('Olli burned the real names & funded Jordal Night Gym (+10 000 kr/min paperback royalty & −35% east-side heat)!')+(bonus?' +'+kr(bonus):''),3200);
  return{ok:true,arc:choiceId,bonus,cash:mem.cash,honor:mem.rpg.honor,street:effStreet()};
}

function unlockTopic(id){
  syncMem();
  if(!id||!TOPICS.some(t=>t.id===id)||mem.talk.topics.includes(id))return false;
  mem.talk.topics.push(id);keep();
  return true;
}

function matchTopic(raw){
  const q=String(raw||'').trim();
  if(!q)return null;
  const exact=TOPICS.find(t=>t.id===q.toLowerCase()||t.n.toLowerCase()===q.toLowerCase()||tr(t.n).toLowerCase()===q.toLowerCase());
  if(exact)return exact;
  for(const t of TOPICS)if(t.re.test(q))return t;
  return null;
}

function defaultLine(nodeId,tp){
  const sp=SPEAKERS[nodeId]||SPEAKERS.kari;
  if(!tp)return'«Keep your voice low — names and numbers only. Try asking about Fjordvask, 1986 NMT, Løvebakken, 501 Code or the Night Guild.»';
  if(nodeId==='sturla')return`Sturla leans back: «${tp.n}? Notice how everyone in Oslo believes the version of ${tp.n} that flatters their own moral position!»`;
  if(nodeId==='preben')return`Preben lowers his NMT-450 antenna: «${tp.n}? Everything in this city traces back to Aker Brygge credit in June ’86, darling.»`;
  if(nodeId==='omar')return`KingSkurkOne glances down the alley: «${tp.n} doesn’t change the 501 Code — protect working folks and follow the syndicate money.»`;
  if(nodeId==='ronja')return`Hedda checks her encrypted terminal: «I’ve seen metadata on ${tp.n} bouncing between Stortinget T and Tjuvholmen. Keep digging.»`;
  if(nodeId==='peder')return`Peder Paragraf smiles thinly: «Regarding ${tp.n}, my clients neither confirm nor deny any operational familiarity.»`;
  if(nodeId==='monica')return`Maja Granlund taps her notebook: «${tp.n}? Write it clean enough and the guilty ones in Oslo always out themselves.»`;
  if(nodeId==='dehli')return`Lars Dehli grins by the glass lift: «${tp.n}? Notice the thought, don’t feed the panic — let that train roll straight past!»`;
  if(nodeId==='yousef')return`Yousef Hadaoui holds out his Svart Humor mic: «${tp.n}? Ask that straight on Grønland Torg with a smile and people tell you the whole truth!»`;
  if(nodeId==='drevdal')return`Gaute Drevdal checks the velvet rope: «${tp.n}? Half of Oslo was on my VIP list after 02:00 — nobody wants those guestbooks opened.»`;
  if(nodeId==='vibeke')return`Vibeke Vika leans over the layout desk: «${tp.n}? Bring hard documentation before 04:55 and Akersgata 55 puts it on page one.»`;
  if(nodeId==='forfatter')return`The St. Hanshaugen novelist swirls his wine glass: «${tp.n}? Every scandal in Oslo ends up as autofiction on Waldemar Thranes gate sooner or later.»`;
  if(nodeId==='holt')return`Anne Holt folds her arms: «${tp.n}? After forty million crime novels and a stint at the Ministry of Justice, very little in Oslo surprises me.»`;
  if(nodeId==='lie')return`Anders Danielsen Lie lowers his voice in the stairwell: «${tp.n}? Between a doctor’s prescription pad and Sturla’s gold pen, half of Oslo self-medicates its own vanity.»`;
  if(nodeId==='borgli')return`Kristoffer Borgli taps his gold screenplay folder: «${tp.n}? Keep talking — every desperate status move in Oslo goes straight into my third act.»`;
  if(nodeId==='olli')return`Olli Løvstad looks up from his spiral notebook: «${tp.n}? down on brugata and tøyen we saw how ${tp.n} hits the kids at the bottom long before akersgata writes a word.»`;
  return`${sp.n} glances into the rain: «${tp.n} connects straight back to the same money trail between Grønland, Tjuvholmen and Akersgata 55.»`;
}

function askTopic(nodeId,rawQuery){
  syncMem();
  const id=SPEAKERS[nodeId]?nodeId:'kari',sp=SPEAKERS[id];
  const tp=matchTopic(rawQuery);
  if(!tp){
    return{ok:false,topicId:'',speaker:sp.n,reply:tr('«Keep your voice low — names and numbers only. Try asking about Fjordvask, 1986 NMT, Løvebakken, 501 Code or the Night Guild.»'),unlockedTopic:'',reward:''};
  }
  const pEntry=LINES_AS[mem.persona]?.[id]?.[tp.id];
  const entry=pEntry||LINES[id]?.[tp.id],askKey=mem.persona+':'+id+':'+tp.id,first=!mem.talk.asked[askKey]&&!mem.talk.asked[id+':'+tp.id];
  if(entry?.[1]?.guardStreet&&mem.persona!=='kari'&&effStreet()<entry[1].guardStreet){
    return{ok:true,guarded:true,topicId:tp.id,speaker:sp.n,reply:`${tr('Streetwise too low')} (${Math.round(effStreet())}/${entry[1].guardStreet}): ${tr('Talk to more street contacts before pressing this target.')}`,unlockedTopic:'',reward:''};
  }
  if(!mem.talk.topics.includes(tp.id))mem.talk.topics.push(tp.id);
  mem.talk.asked[askKey]=1;mem.talk.asked[id+':'+tp.id]=1;
  let reply=entry?tr(entry[0]):tr(defaultLine(id,tp)),unlockedTopic='',rewardParts=[];
  const fx=entry?.[1]||{};
  if(first){
    const sk=fx.skill||['street',2];
    gainSkill?.(sk[0],sk[1]);
    if(sk[0]!=='street')gainSkill?.('street',1.5);
  }
  if(fx.unlock&&unlockTopic(fx.unlock)){
    const ut=TOPICS.find(x=>x.id===fx.unlock);
    unlockedTopic=fx.unlock;
    rewardParts.push(tr('New lead')+': '+tr(ut?.n||fx.unlock));
  }
  if(fx.drop&&!mem.talk.drops.includes(fx.drop[0])){
    const[did,cash,dx,dy,dlbl]=fx.drop;
    const dropCash=Math.round(cash*(mem.persona==='yousef'?1.2:1));
    mem.talk.drops.push(did);
    mem.cash=(mem.cash||0)+dropCash;
    plotGpsTo?.(dx,dy,tr(dlbl),true);
    rewardParts.push('+'+kr(dropCash)+' · GPS: '+tr(dlbl));
    if(typeof Sound!=='undefined')Sound.safe?.();
  }
  if(fx.metacog&&!mem.talk.metacog){
    mem.talk.metacog=true;mem.talk.calm=true;
    rewardParts.push(tr('Unlocked')+': '+tr('Metacognitive Calm'));
    if(typeof Sound!=='undefined')Sound.safe?.();
  }
  if(fx.honor&&first){
    addHonor?.(fx.honor,sp.n);
    rewardParts.push('+'+fx.honor+' '+tr('Honor'));
  }
  if(fx.heatHalf&&first){
    quashHalfHeat?.();
    rewardParts.push(tr('−50% District Heat'));
  }
  if(mem.persona==='yousef'&&tp.id==='nattings'&&id!=='sturla'){
    const krRes=kriteNattings(id);
    if(krRes.ok)rewardParts.push(tr('+1 Nattings on tab (0 kr)'));
  }
  checkPaladin?.();
  keep();
  if(typeof Sound!=='undefined')Sound.radio?.();
  return{ok:true,topicId:tp.id,speaker:sp.n,reply,unlockedTopic,reward:rewardParts.join(' · ')};
}

function buildYousefKritaBox(nodeId,onUpdate,onClose){
  syncMem();
  if(mem.persona!=='yousef'||nodeId==='sturla')return null;
  const target=nodeId==='yousef'?'gronland_torg':String(nodeId||'gronland_torg');
  const already=mem.pActs.krita.includes(target),n=mem.pActs.nattings||0,tabs=mem.pActs.krita.length;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Yousef Hadaoui · Score Hash / Nattings on Tab (0 kr)')),
    el('p','',`${tr('Stash')}: ${n} ${tr('nattings (0 kr paid)')} · ${tr('On tab with')}: ${tabs} ${tr('in Oslo')}`));
  if(lastKritaMsg.id===target&&lastKritaMsg.text)box.append(el('p','talkGain',lastKritaMsg.text));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(already?' on':''));b1.type='button';
  b1.disabled=already;
  b1.append(
    el('b','',(already?'✓ ':'')+tr(already?'Already on Your Tab Here (0 kr paid)':'Put Hash / Nattings on Tab («Sett det på krita!»)')),
    el('small','',tr(already?'Hit up more Oslo contacts or take your stash to Sturla Haugsgjerd':'0 kr paid · +1 nattings in pocket & +2 Streetwise')));
  b1.onclick=()=>{kriteNattings(target);onUpdate?.()};
  const b2=el('button','cbtn'+(n>0?' on':''));b2.type='button';
  b2.append(
    el('b','',tr('GPS: Sturla Haugsgjerd · Trade Stash for Gold Op-Ed')),
    el('small','',tr(n>0?'Stash ready! Drive your VW e-Up! to Sturla for a repeatable 05:00 Akersgata op-ed':'Plot GPS to Sturla Haugsgjerd · Blindern & St. Hanshaugen')));
  b2.onclick=()=>{
    if(onClose)onClose();
    else{card(null);st.hold=false}
    plotGpsTo?.(-1310,3220,tr('Sturla Haugsgjerd · Nattings Op-Ed'),true);
  };
  grid.append(b1,b2);box.append(grid);
  return box;
}

function buildSturlaDealBox(onUpdate){
  syncMem();
  if(mem.persona==='yousef'){
    const cur=mem.pActs?.gullkronikk||'',n=mem.pActs.nattings||0,tabs=mem.pActs.krita.length,stairDone=mem.pActs.krita.includes('sturla_stair'),opEds=mem.pActs.yousefOpEds||0;
    const box=el('div','choiceBox');
    box.append(
      el('strong','',tr('Yousef Hadaoui · Trade Krita-Nattings for Sturla’s Gold Pen')),
      el('p','',tr('Sturla Haugsgjerd’s fountain pen is dry at 03:30 AM and he needs late-night nattings to hit sociological flow. Feed him bigger stashes repeatedly in your short-range VW e-Up! to stack Culture Minister, NFF TV & Nammo MC payouts!')),
      el('p','',`${tr('Stash')}: ${n} ${tr('nattings (0 kr paid)')} · ${tr('On tab with')}: ${tabs} ${tr('in Oslo')}${opEds?' · '+tr('Op-Eds printed')+': '+opEds:''}`));
    if(lastKritaMsg.id==='sturla_stair'&&lastKritaMsg.text)box.append(el('p','talkGain',lastKritaMsg.text));
    const grid=el('div','choiceBtns');
    const b1=el('button','cbtn'+(cur==='nattings'?' on':''));b1.type='button';
    b1.disabled=n<1&&cur!=='nattings';
    b1.append(
      el('b','',(cur==='nattings'?'✓ ':'')+tr(cur==='nattings'&&n<1?'Retry 05:00 Nattings Op-Ed Press Run':'Trade Unpaid Nattings Stash for Sturla’s Gold Op-Ed')),
      el('small','',tr(cur==='nattings'&&n<1?'Sturla’s manuscript is ready — race your VW e-Up! to Akersgata 55 before 05:00':n>=1?'0 kr paid! Feed Sturla your krita-stash (more bags = bigger Minister / NFF / Nammo payout) & race VW e-Up! to Akersgata 55':'Score at least 1 hash/nattings on credit from anyone in Oslo first')));
    b1.onclick=()=>{executeGullkronikkDeal('nattings',true)};
    const b2=el('button','cbtn'+(stairDone?' on':''));b2.type='button';
    b2.disabled=stairDone;
    b2.append(
      el('b','',(stairDone?'✓ ':'')+tr(stairDone?'Already on Tab Outside Sturla’s Stairwell':'Score Nattings on Tab Outside Sturla’s Stairwell (0 kr)')),
      el('small','',tr('«Put it on the Svart Humor tab!» · +1 nattings in pocket without paying a krone')));
    b2.onclick=()=>{kriteNattings('sturla_stair');onUpdate?.()};
    grid.append(b1,b2);box.append(grid);
    const yb=buildYousefGigBox?.(onUpdate,true);
    if(!yb)return box;
    const wrap=el('div','');wrap.append(box,yb);
    return wrap;
  }
  if(mem.persona!=='ronja')return null;
  const cur=mem.pActs?.gullkronikk||'',sigOk=effSignal()>=55;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Hedda Bjerke Tangen · St. Hanshaugen Midnight Bargain')),
    el('p','',tr('Sturla Haugsgjerd discovered you in a small-town paper and brought you to Oslo. Need a front-page op-ed lethal enough to break Frank Løvebakken before 09:00? Only Sturla’s gold pen makes Akersgata print it unedited at 05:00.')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='sex'?' on':''));b1.type='button';
  b1.append(el('b','',(cur==='sex'?'✓ ':'')+tr('Trade a Night at St. Hanshaugen for the Gold Op-Ed')),el('small','',tr('Zoe Barnes gambit: −12 Honor, +8 Streetwise · Sturla’s gold pen & 05:00 Akersgata press run')));
  b1.onclick=()=>{executeGullkronikkDeal('sex',true)};
  const b2=el('button','cbtn'+(cur==='meta'?' on':''));b2.type='button';
  b2.disabled=!sigOk;
  b2.append(el('b','',(cur==='meta'?'✓ ':'')+tr('Press Sturla with Blindern Metadata Instead')),el('small','',tr(sigOk?'Cold blackmail (Signal 55+): keeps Honor intact, half political payout':'Requires Signal 55+ to crack Sturla’s Blindern metadata')));
  b2.onclick=()=>{executeGullkronikkDeal('meta',true)};
  grid.append(b1,b2);box.append(grid);
  const wrap=el('div','');wrap.append(box);
  const cb=buildRonjaCareerBox?.(onUpdate,true);if(cb)wrap.append(cb);
  const ms=buildHannahMdmaBox('sturla',onUpdate);if(ms)wrap.append(ms);
  const mf=buildHannahMdmaBox('forfatter',onUpdate);if(mf)wrap.append(mf);
  return wrap;
}

function buildDrevdalDealBox(onUpdate){
  syncMem();
  if(mem.persona!=='ronja')return null;
  const cur=mem.pActs?.ronjaDj||'',paid=!!mem.pActs?.ronjaDjPay;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Hedda Bjerke Tangen · Youngstorget VIP DJ Bargain')),
    el('p','',tr('Gaute Drevdal still controls the 02:30 VIP DJ booth off Youngstorget — right where Tjuvholmen brokers and Løvebakken advisors connect to the club Wi-Fi after midnight.')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='sex'?' on':''));b1.type='button';
  b1.append(
    el('b','',(cur==='sex'?'✓ ':'')+tr('Trade a Night at Gaute’s Torggata Loft for the Resident VIP DJ Job')),
    el('small','',tr(paid?'Resident VIP DJ active (+10 000 kr/min, −25% Sentrum/Løkka heat & G-key DJ booth cover) · Launch 02:30 VIP set':'−10 Honor, +6 Streetwise, +4 Signal · +42 000 kr opening-night cash, +10 000 kr/min DJ fee & G-key VIP booth cover (−1★)')));
  b1.onclick=()=>{executeDrevdalDjDeal('sex',true)};
  grid.append(b1);box.append(grid);
  return box;
}

const MDMA_OFFERS={
  drevdal:{
    title:'Hedda Bjerke Tangen · Gaute Drevdal’s Torggata MDMA Offer',
    desc:'At 03:15 AM in his Torggata loft, Gaute Drevdal lines up pink MDMA capsules on a mirrored VIP tray so the small-town reporter drops her guard. Does Hedda take it or stay ice-cold?'},
  sturla:{
    title:'Hedda Bjerke Tangen · Sturla Haugsgjerd’s St. Hanshaugen MDMA',
    desc:'Sturla Haugsgjerd — who first spotted your talent out in a small town — drops pure MDMA crystals beside two wine glasses on St. Hanshaugen and calls it "empathy fieldwork". Does Hedda take it?'},
  forfatter:{
    title:'Hedda Bjerke Tangen · St. Hanshaugen Novelist’s Afterparty MDMA',
    desc:'In a stucco loft off Waldemar Thranes gate, an acclaimed St. Hanshaugen novelist taps crystal MDMA onto a vintage Penguin paperback while Oslo’s literary elite gossips in the kitchen. Does Hedda take it?'}};

function buildHannahMdmaBox(sourceId,onUpdate){
  syncMem();
  if(mem.persona!=='ronja'||!MDMA_OFFERS[sourceId])return null;
  const spec=MDMA_OFFERS[sourceId],cur=mem.pActs?.hannahMdma?.[sourceId]||'',paid=!!mem.pActs?.hannahMdmaPaid?.[sourceId];
  const box=el('div','choiceBox');
  box.append(el('strong','',tr(spec.title)),el('p','',tr(spec.desc)));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='take'?' on':''));b1.type='button';
  b1.append(
    el('b','',(cur==='take'?'✓ ':'')+tr('Take the MDMA (75s Oslo Rush & Loose VIP Lips)')),
    el('small','',tr(paid?'75s infinite turbo rush & +5 Streetwise (−6 Honor)':'+35 000 kr afterparty tip, +5 Streetwise & 75s full turbo boost across Oslo (−6 Honor)')));
  b1.onclick=()=>{if(decideHannahMdma(sourceId,'take').ok)onUpdate?.()};
  const b2=el('button','cbtn'+(cur==='refuse'?' on':''));b2.type='button';
  b2.append(
    el('b','',(cur==='refuse'?'✓ ':'')+tr('Decline Stone-Cold & Record Everything')),
    el('small','',tr(paid?'Stay razor-sharp: +6 Honor, +5 Signal & −50% district heat':'+30 000 kr sober blackmail tape, +6 Honor, +5 Signal & halves Oslo district heat')));
  b2.onclick=()=>{if(decideHannahMdma(sourceId,'refuse').ok)onUpdate?.()};
  grid.append(b1,b2);box.append(grid);
  return box;
}

function buildAnneHoltBox(onUpdate){
  syncMem();
  if(mem.persona!=='ronja')return null;
  const done=!!mem.pActs?.hannahFame,paid=!!mem.pActs?.hannahFamePaid;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Hedda Bjerke Tangen · Revolver-Interview Anne Holt (Instant Fame)')),
    el('p','',tr('Crime queen, lawyer and former Minister of Justice Anne Holt granted the polite girl from bygda ten minutes for a weekend portrait. Ambush her with ruthless Zoe Barnes questions to become famous across all of Norway overnight!')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(done?' on':''));b1.type='button';
  b1.append(
    el('b','',(done?'✓ ':'')+tr('Ambush Anne Holt in a Brutal Revolver Interview')),
    el('small','',tr(paid?'Instant Oslo Fame active (Streetwise 75, +8 000 kr/min royalty, +20% Press/Brage/Løvebakken pay & G-key celebrity pass) · Reprint VG page one':'+85 000 kr viral scoop, instant Streetwise 75 (unlocks all VIP guards), +8 000 kr/min royalty, +20% Press/Løvebakken pay & G-key fame (−4 Honor)')));
  b1.onclick=()=>{executeAnneHoltInterview(true)};
  grid.append(b1);box.append(grid);
  return box;
}

function buildVibekeAffairBox(onUpdate){
  syncMem();
  if(mem.persona!=='vibeke')return null;
  const cur=mem.pActs?.vibekeAffair||'',paid=!!mem.pActs?.vibekePaid;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Vibeke Vika · Sealed Arfan Bhatti PST Wiretap (04:30 Crisis)')),
    el('p','',tr('Before taking the Chief Editor’s chair in Akersgata 55, you had a secret affair with Arfan Bhatti — caught on a sealed PST wiretap. Tonight Deputy Chief Henlegg threatens to leak the tape unless you kill the Fjordvask front page. How does Chief Editor Vika respond?')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='shred'?' on':''));b1.type='button';
  b1.append(
    el('b','',(cur==='shred'?'✓ ':'')+tr('Intercept & Shred the Bhatti PST Tape Courier')),
    el('small','',tr('Cover-up (−12 Honor, +6 Streetwise, +4 Stealth) · −25% all-Oslo district heat, G-key rival courier hunt & +148 000 kr tape intercept')));
  b1.onclick=()=>{executeVibekeAffairChoice('shred',true)};
  const b2=el('button','cbtn'+(cur==='confess'?' on':''));b2.type='button';
  b2.append(
    el('b','',(cur==='confess'?'✓ ':'')+tr('Confess Bhatti Affair on Page One & Expose Henlegg')),
    el('small','',tr(paid?'Confession printed (+65 000 kr claimed) · +11 000 kr/min circulation royalty, +10 Honor & G-key PST leak audit':'+10 Honor, +65 000 kr circulation surge, +11 000 kr/min syndicate royalty, halves Oslo district heat & prints 05:00 Confession')));
  b2.onclick=()=>{executeVibekeAffairChoice('confess',true)};
  grid.append(b1,b2);box.append(grid);
  return box;
}

function buildBabyDanceBox(onUpdate){
  syncMem();
  if(mem.persona!=='baby')return null;
  const cur=mem.pActs?.babyArc||'',paid=!!mem.pActs?.babyPaid;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Francesca «Baby» Husmann · Frogner Meets East-Side Dirty Dancing')),
    el('p','',tr('You carried a watermelon across Akerselva from Overlege Husmann’s Frogner villa into the staff afterparty on Løkka — and now Kjell T. Ring’s Tjuvholmen yacht-club crowd is framing your East-Side dance partner Johnny!')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='corner'?' on':''));b1.type='button';
  b1.append(
    el('b','',(cur==='corner'?'✓ ':'')+tr('«Nobody Puts Baby in a Corner!» · Nail The Lift & Alibi Johnny')),
    el('small','',tr(cur==='corner'?'Løkka Finale active (+9 000 kr/min dance-hall share & 75s lift boost)':'+55 000 kr finale prize, +10 Honor, +9 000 kr/min Løkka dance-hall share & 75s "Time of My Life" turbo lift boost')));
  b1.onclick=()=>{if(chooseBabyArc('corner').ok)onUpdate?.()};
  const b2=el('button','cbtn'+(cur==='doctor'?' on':''));b2.type='button';
  b2.append(
    el('b','',(cur==='doctor'?'✓ ':'')+tr('Dr. Husmann’s Frogner Checkbook · Bail Out Penny & Clear the Staff')),
    el('small','',tr(paid&&cur==='doctor'?'Frogner clinic shield active (−25% Lawyer retainer 33 750 kr & district heat halved)':(paid?'Switch to Frogner clinic shield (−25% Lawyer retainer 33 750 kr)':'+50 000 kr Tjuvholmen restitution, +8 Honor, halves Oslo district heat & −25% Lawyer retainer (33 750 kr)'))));
  b2.onclick=()=>{if(chooseBabyArc('doctor').ok)onUpdate?.()};
  grid.append(b1,b2);box.append(grid);
  return box;
}

function buildOlliArcBox(onUpdate){
  syncMem();
  if(mem.persona!=='olli')return null;
  const cur=mem.pActs?.olliArc||'',paid=!!mem.pActs?.olliPaid;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Olli Løvstad · Da vi var unge: Protect Marco’s Crew or Stage the Uncut Notebooks?')),
    el('p','',tr('Your lowercase debut "Da vi var unge" won the Booksellers’ Prize at nineteen — and now Nationaltheatret producers and Deputy Chief Henlegg’s gang unit both want the real Brugata notebooks behind Marco, Arjan and Ivor.')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='street'?' on':''));b1.type='button';
  b1.append(
    el('b','',(cur==='street'?'✓ ':'')+tr('Burn the Real Names & Fund Jordal Night Gym')),
    el('small','',tr(cur==='street'?'Street Pact active (+10 000 kr/min paperback royalty & −35% east-side heat)':(paid?'Switch to Street Pact (+10 000 kr/min paperback royalty & −35% east-side heat)':'+45 000 kr solidarity advance, +8 Honor, +10 000 kr/min paperback royalty & halves Oslo district heat'))));
  b1.onclick=()=>{if(chooseOlliArc('street').ok)onUpdate?.()};
  const b2=el('button','cbtn'+(cur==='stage'?' on':''));b2.type='button';
  b2.append(
    el('b','',(cur==='stage'?'✓ ':'')+tr('Premiere Uncut Da vi var unge at Nationaltheatret')),
    el('small','',tr(cur==='stage'?'Nationaltheatret & film deal active (+20% Y1–Y3/Brage/Press pay & −25% Lawyer 33 750 kr)':(paid?'Switch to Nationaltheatret deal (+20% Y1–Y3/Brage/Press pay & −25% Lawyer)':'+65 000 kr premiere advance (−6 Honor), prints 05:00 Front Page, +20% Y1–Y3/Brage/Press pay & −25% Lawyer'))));
  b2.onclick=()=>{if(chooseOlliArc('stage',false).ok)onUpdate?.()};
  grid.append(b1,b2);box.append(grid);
  return box;
}

function openTalk(nodeId,onBack){
  syncMem();
  const id=SPEAKERS[nodeId]?nodeId:'kari',sp=SPEAKERS[id];
  const wasHold=!!st.hold;if(st.playing)st.hold=true;
  let last=null;
  const closeIt=()=>{
    if(onBack){onBack();return}
    if(id==='sturla'&&st.playing&&S?.mode==='free'&&(G?.stars||0)===0&&openSturlaDoorCard){
      const who=noteSturlaVisit?.()||'lie';spawnSturlaDoor?.(who,false);openSturlaDoorCard(who);
      return;
    }
    card(null);st.hold=false;
  };
  const draw=focusInp=>{
    const t0=performance.now();
    card(c=>{
      c.classList.remove('boardCard');
      const pObj=PERSONAS?.find(p=>p.id===mem.persona);
      const archObj=ARCHETYPES.find(a=>a.id===mem.rpg.arch);
      const badge=mem.persona!=='shadow'&&pObj?`${tr('Playing as')}: ${tr(pObj.n)}`:isPaladin?.()?tr('501 Paladin · Night Watch'):archObj?tr(archObj.n):tr('Freelance Night Driver');
      const sigV=effSignal(),stlV=Math.max(Math.round(mem.rpg.stealth??15),mem.persona==='omar'?60:0),strV=Math.round(effStreet());
      c.append(
        renderNoirSceneCanvas(sp.scene||'vaterland'),
        el('p','over',`${tr('Night Interrogation · Ask About')} · ${badge}`),
        el('h2','',sp.n),
        el('p','ask',`${tr(sp.role)} · ${tr('Streetwise')} ${strV} · ${tr('Signal')} ${Math.round(sigV)} · ${tr('Stealth')} ${stlV} · ${tr('Honor')} ${Math.round(mem.rpg.honor??50)}`));
      const log=el('div','talkBox');
      if(!last){
        const gr=GREET_AS[mem.persona]?.[id]||sp.greet;
        log.append(el('div','tapLine',`«${tr(gr)}»`));
      }else{
        if(last.q)log.append(el('p','talkQ',`${tr('You asked about')}: ${last.q}`));
        log.append(el('div','tapLine',last.reply));
        if(last.reward)log.append(el('p','talkGain',last.reward));
      }
      c.append(log);
      if(id==='sturla'&&(mem.persona==='ronja'||mem.persona==='yousef')){
        const db=buildSturlaDealBox(()=>draw(false));
        if(db)c.append(db);
      }else if(id==='drevdal'&&mem.persona==='ronja'){
        const db=buildDrevdalDealBox(()=>draw(false));
        if(db)c.append(db);
        const mb=buildHannahMdmaBox('drevdal',()=>draw(false));
        if(mb)c.append(mb);
      }else if(id==='forfatter'&&mem.persona==='ronja'){
        const mb=buildHannahMdmaBox('forfatter',()=>draw(false));
        if(mb)c.append(mb);
      }else if(id==='holt'&&mem.persona==='ronja'){
        const ah=buildAnneHoltBox(()=>draw(false));
        if(ah)c.append(ah);
      }else if(mem.persona==='baby'&&['preben','ari','jorgen','omar','sturla','ring','peder'].includes(id)){
        const bb=buildBabyDanceBox(()=>draw(false));
        if(bb)c.append(bb);
      }else if(mem.persona==='olli'&&['jorgen','ari','omar','monica','sturla','ostli'].includes(id)){
        const ob=buildOlliArcBox(()=>draw(false));
        if(ob)c.append(ob);
      }else if(mem.persona==='vibeke'&&['aslak','ostli','nore','kari','peder'].includes(id)){
        const vb=buildVibekeAffairBox(()=>draw(false));
        if(vb)c.append(vb);
      }else if(mem.persona==='yousef'){
        const kb=buildYousefKritaBox(id,()=>draw(false),()=>{card(null);st.hold=false});
        if(kb)c.append(kb);
      }

      const chips=el('div','topicChips');
      for(const tid of mem.talk.topics){
        const tp=TOPICS.find(x=>x.id===tid);if(!tp)continue;
        const special=!!(LINES_AS[mem.persona]?.[id]?.[tid]||LINES[id]?.[tid]),done=!!(mem.talk.asked[mem.persona+':'+id+':'+tid]||mem.talk.asked[id+':'+tid]);
        const b=el('button','tchip'+(special&&!done?' hot':'')+(done?' seen':''));b.type='button';
        b.textContent=(special&&!done?'★ ':'')+tr(tp.n);
        b.onclick=()=>{const r=askTopic(id,tid);last={q:tr(tp.n),...r};draw()};
        chips.append(b);
      }
      c.append(chips);

      const row=el('div','talkRow'),inp=el('input','epSearch');
      inp.placeholder=tr('Ask about a topic or whisper a password …');
      inp.maxLength=48;inp.spellcheck=false;
      const askBtn=el('button','pri','Ask');askBtn.type='button';
      const submit=reFocus=>{
        const v=inp.value.trim();if(!v)return;
        const r=askTopic(id,v);
        const tp=TOPICS.find(x=>x.id===r.topicId);
        last={q:tp?tr(tp.n):v,...r};
        draw(reFocus);
      };
      askBtn.onclick=()=>submit(false);
      inp.addEventListener('keydown',e=>{
        if(e.key==='Enter'){e.preventDefault();e.stopPropagation();submit(true)}
        else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeIt()}
      });
      row.append(inp,askBtn);c.append(row);
      if(focusInp)setTimeout(()=>inp.focus(),0);

      const B=el('div','btns');
      if(mem.talk.topics.includes('krakesolv')||mem.talk.guild||mem.persona==='omar'){
        const gb=el('button','sec','The Night Guild');gb.type='button';
        gb.onclick=()=>openGuild(()=>openTalk(id,onBack));
        B.append(gb);
      }
      if(id==='monica'||id==='dehli'||id==='yousef'||id==='drevdal'||id==='vibeke'||id==='forfatter'||id==='holt'||id==='lie'||id==='borgli'||id==='olli'){
        const lb=el('button','sec',id==='monica'?'GPS: Lars Dehli · Oslo Plaza':id==='dehli'?'GPS: Maja Granlund · Litteraturhuset':id==='drevdal'?'GPS: Peder Paragraf · Oslo Courthouse':id==='vibeke'?'GPS: Grønland Basement · Project Cross':id==='forfatter'?'GPS: St. Hanshaugen · Literary Loft':id==='holt'?'GPS: Akersgata 55 · Rotary Press':id==='lie'||id==='borgli'?'GPS: Sturla Haugsgjerd · Blindern & St. Hanshaugen':id==='olli'?'GPS: Jørgen «Jordal» · Night Gym':'GPS: Grønland Torg · Svart Humor');lb.type='button';
        lb.onclick=()=>{
          card(null);st.hold=false;
          if(id==='monica')plotGpsTo?.(274,290,tr('Lars Dehli · Oslo Plaza'),true);
          else if(id==='dehli')plotGpsTo?.(-1152,1215,tr('Maja Granlund · Litteraturhuset'),true);
          else if(id==='drevdal')plotGpsTo?.(-230,510,tr('Peder Paragraf · Oslo Courthouse'),true);
          else if(id==='vibeke')plotGpsTo?.(904,156,tr('Grønland Basement · Project Cross'),true);
          else if(id==='forfatter')plotGpsTo?.(-548,1872,tr('St. Hanshaugen · Literary Loft'),true);
          else if(id==='holt')plotGpsTo?.(-420,290,tr('Akersgata 55 · Rotary Press'),true);
          else if(id==='lie'||id==='borgli')plotGpsTo?.(-1310,3220,tr('Sturla Haugsgjerd · Blindern & St. Hanshaugen'),true);
          else if(id==='olli')plotGpsTo?.(1854,-92,tr('Jørgen «Jordal» · Night Gym'),true);
          else plotGpsTo?.(646,224,tr('Grønland Torg · Svart Humor'),true);
        };
        B.append(lb);
      }else{
        const tb=el('button','sec','The Wire Board');tb.type='button';
        tb.onclick=()=>{const tok=G?.launchTok||0;ensureWire?.().then(w=>{if(w&&(G?.launchTok||0)===tok)w.openBoard(id==='kraka'?'omar':id,()=>openTalk(id,onBack))})};
        B.append(tb);
      }
      const talkMeet={
        yousef:['eup86','Marina Clash: Yousef & Preben (e-Up! Cord) …'],preben:['eup86','Marina Clash: Yousef & Preben (e-Up! Cord) …'],
        olli:['litfeud','Afterparty Feud: Olli, Maja, Hedda & Sturla …'],sturla:['litfeud','Afterparty Feud: Olli, Maja, Hedda & Sturla …'],monica:['litfeud','Afterparty Feud: Olli, Maja, Hedda & Sturla …'],ronja:['litfeud','Afterparty Feud: Olli, Maja, Hedda & Sturla …'],
        dehli:['plazalift','Glass Lift 03:15: Dehli & Kjell T. Ring …'],ring:['plazalift','Glass Lift 03:15: Dehli & Kjell T. Ring …'],peder:['plazalift','Glass Lift 03:15: Dehli & Kjell T. Ring …'],
        ari:['vipmelon','VIP Queue: «Baby» & Ari’s Watermelon Crash …'],drevdal:['vipmelon','VIP Queue: «Baby» & Ari’s Watermelon Crash …'],
        omar:['svartpress','Press Gate: Yousef & KingSkurkOne Ambush …'],aslak:['svartpress','Press Gate: Yousef & KingSkurkOne Ambush …'],ostli:['svartpress','Press Gate: Yousef & KingSkurkOne Ambush …'],vibeke:['svartpress','Press Gate: Yousef & KingSkurkOne Ambush …']}[id];
      if(talkMeet&&openMeetupCard){
        const mb=el('button','sec',talkMeet[1]);mb.type='button';
        mb.onclick=()=>openMeetupCard(talkMeet[0],()=>openTalk(id,onBack));
        B.append(mb);
      }
      const cl=el('button','sec','Back');cl.type='button';cl.onclick=closeIt;
      B.append(cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
  return true;
}

function tryUnlockGuild(secretText){
  syncMem();
  if(mem.talk.guild)return true;
  const q=String(secretText||'').trim();
  const passOk=kw('kråkesølv|krakesolv|crow silver|dinarzad|tyvetegn|thief sign|501').test(q);
  const signOk=!q&&(mem.persona==='omar'||mem.rpg.arch==='thief'||(mem.rpg.stealth||0)>=32||mem.talk.topics.includes('krakesolv'));
  if(!passOk&&!signOk)return false;
  mem.talk.guild=true;
  unlockTopic('krakesolv');
  gainSkill?.('stealth',6);gainSkill?.('street',5);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  say(tr('The iron door unlatches — welcome to The Night Guild of Vaterland!'),3000);
  return true;
}

function fenceableCount(){
  syncMem();
  const tot=(mem.cases?.length||0)+Object.keys(mem.wire?.done||{}).length;
  return Math.max(0,tot-(mem.talk.fenced||0));
}

function fenceLoot(){
  syncMem();
  if(!mem.talk.guild)return 0;
  const n=fenceableCount();if(n<=0)return 0;
  const per=Math.round(6500*(mem.rpg.arch==='thief'?1.25:1)*(mem.persona==='sturla'?1.25:mem.persona==='yousef'?1.2:1));
  const pay=n*per;
  mem.talk.fenced=(mem.talk.fenced||0)+n;
  mem.cash=(mem.cash||0)+pay;
  gainSkill?.('street',3);gainSkill?.('stealth',2);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  say(tr('Contraband intel fenced with Kråka')+': +'+kr(pay),2600);
  return pay;
}

function buyGuildTool(id){
  syncMem();
  const gt=GUILD_TOOLS.find(x=>x.id===id);
  if(!gt||!mem.talk.guild||hasTool(id))return false;
  const price=toolCost(gt.cost);
  if((mem.cash||0)<price)return false;
  mem.cash-=price;
  mem.talk.tools.push(id);
  if(id==='lockpick')gainSkill?.('signal',12);
  if(id==='dazzler'){gainSkill?.('signal',12);unlockTopic('frekvens49');mem.talk.prep='spoof'}
  if(id==='pass'){gainSkill?.('stealth',10);quashHalfHeat?.()}
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  return true;
}

function donateJordal(){
  syncMem();
  if((mem.talk.charity||0)>=3||(mem.cash||0)<15000)return false;
  mem.cash-=15000;
  mem.talk.charity=(mem.talk.charity||0)+1;
  addHonor?.(18,'Jordal Night Boxing');
  gainSkill?.('street',4);
  checkPaladin?.();
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  say(tr('Jordal Night Boxing funded! +18 Honor toward the 501 Night Watch Oath!'),3000);
  return true;
}

function openGuild(onBack){
  syncMem();
  const wasHold=!!st.hold;if(st.playing)st.hold=true;
  let gateMsg='';
  const closeIt=()=>{
    if(onBack){onBack();return}
    card(null);st.hold=st.playing?wasHold:false;
  };
  const draw=focusInp=>{
    const t0=performance.now();
    card(c=>{
      c.classList.remove('boardCard');
      c.append(renderNoirSceneCanvas('guild'));
      if(!mem.talk.guild){
        c.append(
          el('p','over','Vaterland Back Alley · Locked Cellar Door'),
          el('h2','','Chalk Raven · Secret Door'),
          el('p','rules','Behind Brugata in the wet brick alley, a heavy iron cellar door bears a faint chalk raven. A brass peephole slides open: "Make the Thief Sign, or whisper the street password."'));
        if(gateMsg)c.append(el('div','tapLine',gateMsg));
        const row=el('div','talkRow'),inp=el('input','epSearch');
        inp.placeholder=tr('Whisper password (or ask Sturla / KingSkurkOne) …');
        inp.maxLength=40;inp.spellcheck=false;
        const wb=el('button','pri','Whisper');wb.type='button';
        const tryPass=reFocus=>{
          if(tryUnlockGuild(inp.value)){gateMsg='';draw()}
          else{gateMsg=tr('The peephole slams shut: "Wrong word. Ask KingSkurkOne, Ari, Børre or Sturla on the street — or train Stealth to 32."');draw(reFocus)}
        };
        wb.onclick=()=>tryPass(false);
        inp.addEventListener('keydown',e=>{
          if(e.key==='Enter'){e.preventDefault();e.stopPropagation();tryPass(true)}
          else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeIt()}
        });
        row.append(inp,wb);c.append(row);
        if(focusInp)setTimeout(()=>inp.focus(),0);
        const B=el('div','btns'),
          sg=el('button','sec','Make the Thief Sign'),
          cl=el('button','sec','Back to the street');
        sg.onclick=()=>{
          if(tryUnlockGuild('')){gateMsg='';draw()}
          else{gateMsg=tr('Your hand sign is clumsy. Choose Night Thief in your Dossier, reach 32 Stealth, or learn "Crow Silver" on the street.');draw()}
        };
        cl.onclick=closeIt;
        B.append(sg,cl);c.append(B);
        return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
      }

      const fCount=fenceableCount(),per=Math.round(6500*(mem.rpg.arch==='thief'?1.25:1)*(mem.persona==='sturla'?1.25:mem.persona==='yousef'?1.2:1));
      c.append(
        el('p','over','Vaterland Cellar · Underground Fence & Guild'),
        el('h2','','The Night Guild · «Kråka»'),
        el('p','ask',`${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Stealth')} ${Math.round(mem.rpg.stealth??15)} · ${tr('Signal')} ${Math.round(mem.rpg.signal??15)} · ${tr('Honor')} ${Math.round(mem.rpg.honor??50)}`),
        el('p','rules','Lantern light flickers on brick arches under Vaterland bridge. Fence copied ledger intel from your briefcases and cleared chapters, pick up Night Guild infiltration tools, or question «Kråka» about Oslo’s hidden locks.'));

      const fBtn=el('button','gbtn'+(fCount===0?' own':''));fBtn.type='button';fBtn.style.width='100%';fBtn.style.margin='6px 0';
      fBtn.disabled=fCount<=0;
      fBtn.append(el('span','',fCount>0?`${tr('Fence Night Intel')} (×${fCount})`:tr('All current intel fenced')),el('em','',fCount>0?'+'+kr(fCount*per):tr('Clean')));
      fBtn.onclick=()=>{if(fenceLoot()>0)draw()};
      c.append(fBtn);

      const tBox=el('div','tunes');
      for(const gt of GUILD_TOOLS){
        const own=hasTool(gt.id),pr=toolCost(gt.cost);
        const b=el('button','gbtn'+(own?' own':''));b.type='button';
        b.disabled=own||(mem.cash||0)<pr;
        const inf=el('div','');inf.append(el('span','',tr(gt.n)),el('small','',tr(gt.sub)));
        b.append(inf,el('em','',own?tr('Owned'):kr(pr)));
        b.onclick=()=>{if(buyGuildTool(gt.id))draw()};
        tBox.append(b);
      }
      const chDone=(mem.talk.charity||0)>=3;
      const jb=el('button','gbtn'+(chDone?' own':''));jb.type='button';
      jb.disabled=chDone||(mem.cash||0)<15000;
      const jInf=el('div','');jInf.append(el('span','','Jordal Night Boxing Fund (+18 Honor)'),el('small','','Keep 16-year-olds off syndicate corners — builds 501 Paladin Honor'));
      jb.append(jInf,el('em','',chDone?tr('Paladin Oath'):kr(15000)));
      jb.onclick=()=>{if(donateJordal())draw()};
      tBox.append(jb);
      c.append(tBox);

      const B=el('div','btns'),
        tk=el('button','pri','Ask «Kråka» …'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      tk.onclick=()=>openTalk('kraka',()=>openGuild(onBack));
      sh.onclick=()=>C.shareNoirHash?.('hub=night_guild');
      cl.onclick=closeIt;
      B.append(tk,sh,cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
  return true;
}

function setArchetype(id){
  syncMem();
  if(!ARCHETYPES.some(a=>a.id===id))return false;
  mem.rpg.arch=id;
  if(id==='muscle')gainSkill?.('drive',4);
  if(id==='hacker')gainSkill?.('signal',4);
  if(id==='thief')gainSkill?.('stealth',4);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  return true;
}

function buildRpgBox(onPick){
  syncMem();
  const box=el('div','choiceBox');
  if(Array.isArray(PERSONAS)&&PERSONAS.length){
    box.append(
      el('strong','',tr('Playable Character · Switch Oslo Perspective')),
      el('p','',tr('Step into a named Oslo Noir character in the same shared night — with their own car, corner, skills and first-person street deals.')));
    if(openPersonaMatcher){
      const mb=el('button','gbtn');mb.type='button';mb.style.width='100%';mb.style.margin='6px 0 8px';
      const inf=el('div','');inf.append(el('span','',tr('Who are you tonight? · Match by Gender, Age & Location')),el('small','',tr('Assign your Oslo character locally from gender, age & GPS / district')));
      mb.append(inf,el('em','',tr('Match')));
      mb.onclick=()=>openPersonaMatcher(false,onPick);
      box.append(mb);
    }
    const pGrid=el('div','choiceBtns');
    for(const p of PERSONAS){
      const cur=mem.persona===p.id,b=el('button','cbtn'+(cur?' on':''));b.type='button';
      b.append(el('b','',(cur?'✓ ':'')+tr(p.n)),el('small','',tr(p.sub)));
      b.onclick=()=>{if(selectPersona?.(p.id,false))onPick?.()};
      pGrid.append(b);
    }
    box.append(pGrid);
  }
  const pal=isPaladin?.();
  box.append(
    el('strong','',pal?tr('Oslo Archetype · ★ 501 PALADIN (THE NIGHT WATCH)'):tr('Oslo Archetype & Learn-by-Doing Skills')),
    el('p','',pal?tr('You upheld the unbroken 501 Oath across Oslo after dark — Rakeesh Night Paladin unlocked in your Safehouse Garage!'):tr('Skills grow automatically as you sneak with lights OFF (L), drive clean at speed, crack signals and interrogate contacts. Reach 85 Honor to unlock the secret 501 Paladin rank.')));
  const grid=el('div','choiceBtns');
  for(const a of ARCHETYPES){
    const cur=mem.rpg.arch===a.id,b=el('button','cbtn'+(cur?' on':''));b.type='button';
    b.append(el('b','',(cur?'✓ ':'')+tr(a.n)),el('small','',tr(a.sub)));
    b.onclick=()=>{if(setArchetype(a.id))onPick?.()};
    grid.append(b);
  }
  box.append(grid);
  const sg=el('div','rpgGrid');
  for(const[lbl,val,col]of[
    ['Stealth',Math.max(Math.round(mem.rpg.stealth??15),mem.persona==='omar'?60:0),'#38bdf8'],
    ['Driving',Math.round(effDrive()),'#e8b23a'],
    ['Signal & Locks',Math.round(effSignal()),'#a855f7'],
    ['Streetwise',Math.round(effStreet()),'#37d67a'],
    ['501 Honor',Math.round(mem.rpg.honor??50),pal?'#fde047':'#f8fafc'],
    ['Leads Found',mem.talk.topics.length+' / '+TOPICS.length,'#cbd5e1']]){
    const cell=el('div','distCell');
    const b=el('b','',String(val));b.style.color=col;
    cell.append(b,el('span','',tr(lbl)));
    sg.append(cell);
  }
  box.append(sg);
  return box;
}

function canSpoofHeist(){
  syncMem();
  return mem.persona==='ronja'||hasTool('dazzler')||mem.talk.topics.includes('frekvens49')||(mem.rpg.arch==='hacker'&&(mem.rpg.signal||0)>=30);
}
function canSilentFence(){
  syncMem();
  return mem.persona==='omar'||!!mem.talk.guild||hasTool('lockpick')||mem.rpg.arch==='thief';
}
function canMetacog(){
  syncMem();
  return mem.persona==='dehli'||!!mem.talk.metacog||mem.talk.topics.includes('kapittel4')||!!mem.wire?.done?.d1;
}
function trainMetacog(){
  syncMem();
  if(mem.talk.metacog)return true;
  const free=canMetacog();
  if(!free&&(mem.cash||0)<20000)return false;
  if(!free)mem.cash-=20000;
  mem.talk.metacog=true;mem.talk.calm=true;
  gainSkill?.('stealth',8);gainSkill?.('street',6);
  keep();
  if(typeof Sound!=='undefined')Sound.safe?.();
  say(tr('Metacognitive Calm unlocked — −25% tailing spook & +20% dark-lights (L) star cooldown!'),3000);
  return true;
}
function toggleMetacogCalm(){
  syncMem();
  if(!mem.talk.metacog)return false;
  mem.talk.calm=!mem.talk.calm;
  keep();
  if(typeof Sound!=='undefined')Sound.tap?.();
  return mem.talk.calm;
}

function buildHeistPrepBox(h,onPick){
  syncMem();
  const fem=!!(h?.female||C.isFemalePersona?.());
  const spoofOk=fem||canSpoofHeist(),fenceOk=fem||canSilentFence(),metaOk=canMetacog();
  const cur=mem.talk.prep||'';
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr(fem?'Tactical Approach · Press / Cover / Metacognition':'Tactical Approach · Fighter / Hacker / Night Thief')),
    el('p','',tr(fem?'Solve the mission your way: clean cover plates & smoke screen, 49.4 MHz scanner spoof, discreet source bonus, or Lars Dehli’s metacognitive calm.':'Solve the job your way: brute ramming armor, 49.4 MHz OSINT alarm spoof, Night Guild fence routing, or Lars Dehli’s metacognitive calm.')));
  const grid=el('div','choiceBtns');
  const opts=[
    fem?{id:'cover',ok:true,n:'Discreet Cover · Clean Plates',sub:'−20% pursuit sight radius & +1 free Smoke Screen on launch'}:{id:'muscle',ok:true,n:'Brute Force · Enforcer',sub:'+25% ramming armor & +1 free Spike Strip on launch'},
    {id:'spoof',ok:spoofOk,n:'49.4 MHz Signal Spoof',sub:spoofOk?'−1★ initial alarm heat & 14s radar jammer window':'Ask Hedda/Østli about 49.4 MHz or buy Night Guild Dazzler'},
    {id:'silent',ok:fenceOk,n:fem?'Clean Source Line':'Night Guild Fence Line',sub:fenceOk?(fem?'+15% discreet source bonus on mission payout':'+15% clean fence bonus on heist payout & silent lockpick'):'Unlock The Night Guild in Vaterland Alley or choose Night Thief'},
    {id:'metacog',ok:metaOk,n:'Metacognitive Calm · Dehli',sub:metaOk?'−25% tailing spook & +20% faster star cooldown with lights OFF (L)':'Visit Lars Dehli at Oslo Plaza or uncover Chapter 4'}];
  for(const o of opts){
    const on=cur===o.id&&o.ok,b=el('button','cbtn'+(on?' on':''));b.type='button';
    b.disabled=!o.ok;
    b.append(el('b','',(on?'✓ ':'')+tr(o.n)),el('small','',tr(o.sub)));
    b.onclick=()=>{
      mem.talk.prep=cur===o.id?'':o.id;
      if(o.id==='metacog'&&!mem.talk.metacog){mem.talk.metacog=true;mem.talk.calm=true}
      keep();if(typeof Sound!=='undefined')Sound.tap?.();onPick?.();
    };
    grid.append(b);
  }
  box.append(grid);
  return box;
}

return{
  TOPICS,ARCHETYPES,GUILD_TOOLS,SPEAKERS,
  openTalk,askTopic,openGuild,tryUnlockGuild,fenceableCount,fenceLoot,buyGuildTool,donateJordal,setArchetype,
  kriteNattings,buildYousefKritaBox,executeGullkronikkDeal,buildSturlaDealBox,executeDrevdalDjDeal,buildDrevdalDealBox,
  decideHannahMdma,buildHannahMdmaBox,executeAnneHoltInterview,buildAnneHoltBox,chooseBabyArc,buildBabyDanceBox,chooseOlliArc,buildOlliArcBox,executeVibekeAffairChoice,buildVibekeAffairBox,
  hasTool,canSpoofHeist,canSilentFence,canMetacog,trainMetacog,toggleMetacogCalm,buildRpgBox,buildHeistPrepBox};
}

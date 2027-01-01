// Oslo Noir — "Nattprat & Nattelauget" (Hero’s Quest II / Quest for Glory II-inspired local "Ask About" interrogation,
// cross-character clue chains, Vaterland Night Guild fence cellar, Learn-by-Doing RPG skills & hidden 501 Paladin Honor).
// Lazy-loaded on demand so initial Oslo Noir page startup adds 0 bytes; 100% local in browser (no external LLM/server).

function NoirTalk(C){
const{st,G,mem,keep,el,tr,kr,card,say,plotGpsTo,renderNoirSceneCanvas,gainSkill,addHonor,isPaladin,checkPaladin,ensureWire,quashHalfHeat,openLitteraturhusetHub,openPlazaHub,PERSONAS,selectPersona,openPersonaMatcher,openGullkronikkCard}=C;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

const DEF_TOPICS=['fjordvask','code501','nmt86','toiletbrush','lovebakken','brage','svarthumor'];
const VALID_PERSONAS=['shadow','ronja','omar','ari','kari','monica','yousef','dehli','ostli','sturla','preben','vibeke','astrid'];
const numOr=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:typeof v==='string'&&v.trim()&&Number.isFinite(+v)?+v:d;
function syncMem(){
  const pIds=Array.isArray(PERSONAS)&&PERSONAS.length?PERSONAS.map(p=>p.id):VALID_PERSONAS;
  if(typeof mem.persona!=='string'||!pIds.includes(mem.persona))mem.persona='shadow';
  if(!mem.pActs||typeof mem.pActs!=='object'||Array.isArray(mem.pActs))mem.pActs={gullkronikk:'',gullPrinted:''};
  if(typeof mem.pActs.gullkronikk!=='string')mem.pActs.gullkronikk='';
  if(typeof mem.pActs.gullPrinted!=='string')mem.pActs.gullPrinted='';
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
  {id:'lovebakken',n:'Løvebakken & Whip',re:kw('løvebakken|lovebakken|storting|whip|innpisker|frank|ronja|grubbegata')},
  {id:'brage',n:'The Brage Psychologist',re:kw('brage|bragepris|brageprisen|goksøyr|goksoyr|monica|dehli|lars dehli|wolfgang|wee|uncut|kjendispsykolog|psykolog|psychologist|illegal praksis|metakognitiv|zugly|litteraturhuset')},
  {id:'svarthumor',n:'Svart Humor · Hidden Mic',re:kw('svart humor|hadaoui|hadoui|yousef|bøler|boler|skjult kamera|hidden camera|satiriks|storbynatt|fleksnes')},
  {id:'imsi',n:'IMSI & Project Cross',re:kw('imsi|peil|kryss|project cross|scanner|skanner|avlytt|wiretap|burner|kontantkort')},
  {id:'tjuvholmen',n:'Tjuvholmen & Ring',re:kw('tjuvholmen|kjell|ring|penthouse|baron|holmenkollen|bestikk')},
  {id:'guild',n:'The Night Guild',re:kw('guild|nattelaug|laug|heler|fence|vaterland|brugata|bakgård|alley')},
  {id:'akersgata05',n:'Akersgata 05:00 Press',re:kw('akersgata|05:00|presse|press|østli|ostli|nore|vg|aftenposten|rederhaugen|falck')},
  {id:'jordal_kids',n:'Jordal Night Boxing',re:kw('jordal|boksing|boxing|tøyen|toyen|ungdom|kids|leo|jonas|jørgen|jorgen|lille-leo')},
  {id:'kapittel4',n:'Chapter 4 · Glass-Lift Patient',secret:true,re:kw('kapittel 4|chapter 4|glassheis|glass lift|heisfobi|plaza|pasient|patient|divan|sehesteds')},
  {id:'portrettet',n:'The 35mm Portrait · Eriksen or Dehli?',secret:true,re:kw('portrett|portrettet|richard|eriksen|dagblad|dagbladet|fotograf|photographer|mørkerom|darkroom|35mm|35 mm|lukkertid|ullevål|ous')},
  {id:'gullkronikk',n:'The Gold Op-Ed · Sturla’s Gold Pen',secret:true,re:kw('gullkronikk|gullkronikken|kronikk|op-ed|gullpenn|gullpennen|gold pen|spøkelsesskriv|ghostwrit|byttet sex|naturalia')},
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
  ronja:{n:'Ronja Ravn',role:'Shadow OSINT Hacker · Stortinget T',scene:'lovebakken',
    greet:'My ThinkPad is bouncing through three Tor relays under Stortinget T. Give me a keyword and let’s see whose server bleeds.'},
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
  kraka:{n:'«Kråka» · Vaterland Fence',role:'Mistress of The Night Guild · Brugata Cellar',scene:'guild',
    greet:'Like Dinarzad beneath Shapeir’s alleys: if it fell off a Tjuvholmen yacht or a ministerial desk, it has a price down here.'},
  monica:{n:'Monica Goksøyr',role:'Prize-Winning Author & Jurist · Litteraturhuset',scene:'litteraturhuset',
    greet:'Cardi B in my headphones before the reading, statutes in my bag after. Half of Litteraturhuset swears my celebrity psychologist is Lars Dehli from Wolfgang Wee — and the other half swears it’s ex-Dagbladet photographer Richard Eriksen. Who is your money on?'},
  dehli:{n:'Lars Dehli',role:'Psychologist, Punk Frontman & Uncut Regular · Oslo Plaza',scene:'plaza',
    greet:'Thirty-four floors straight up in the Oslo Plaza glass lift cures most phobias. Wolfgang’s mic is still warm and half of Oslo waves Monica’s Brage book at me while Akersgata points at Richard Eriksen — what’s on your mind?'}};

// Specific cross-character answers: [reply, {unlock, drop:[id,cash,x,y,lbl], honor, skill:[k,v], heatHalf, guardStreet, metacog}]
const LINES={
  sturla:{
    toiletbrush:['In A4 Oslo, institutions enforce trust. Outside the law, hyper-morality is your only credit score — miss the toilet brush in Tøyen and Sindre assumes you’ll crack under interrogation!',{unlock:'gullkronikk',skill:['street',4]}],
    svarthumor:['Yousef Hadaoui got his start on Storbynatt with Harald Eia and Bård Tufte! His hidden-camera interviews on Grønland Torg expose more real Oslo sociology in two minutes than an entire Blindern seminar!',{skill:['street',4]}],
    brage:['Half the Litteraturhuset bar swears Monica Goksøyr’s celebrity psychologist is Lars Dehli from Wolfgang Wee — punk vocalist, "Illegal praksis" — while old press hands swear it’s ex-Dagbladet photographer Richard Eriksen! I fanned both rumours myself! Look at "Chapter 4" though: who is the patient?',{unlock:'kapittel4',skill:['street',5]}],
    kapittel4:['Everyone debates Dehli versus Richard Eriksen’s 35mm darkroom "Portrait", while Tjuvholmen panics over the patient in Chapter 4 — a real-estate fixer hyperventilating in Oslo Plaza’s glass lift!',{unlock:'portrettet',skill:['street',3]}],
    portrettet:['Brilliant literary ambiguity! Give the psychologist Lars Dehli’s podcast charisma AND Richard Eriksen’s 35mm Dagbladet photographer eye, and neither Oslo Plaza nor Ullevål can prove a thing!',{skill:['street',4]}],
    gullkronikk:['Pure reciprocity outside A4 morality! Ronja Ravn needed rhetorical dynamite against Løvebakken; she traded a night on St. Hanshaugen for two thousand words from my gold pen. Even Harald Eia would call that empirical fieldwork!',{skill:['street',5]}],
    nmt86:['In June ’86 I shared champagne on Aker Brygge with Preben «Pastell». He bragged that young Kjell T. Ring hid his first yacht loan inside a shell called "Svartskjær Panama ’86". Ask Preben or Peder about Panama!',{unlock:'panama86',skill:['street',5]}],
    panama86:['Svartskjær Panama ’86! Preben wrote the NMT ledger in pink ink and Peder Paragraf notarized the bearer shares before his bar exam was dry.',{skill:['street',2]}],
    imsi:['When Kari Spaner’s IMSI-catcher sweeps Grønland, Professor Willy thinks it’s state panopticon — I just feed Henlegg a fake narco-submarine at Sognsvann!',{unlock:'akersgata05',skill:['signal',3]}],
    guild:['Every good sociologist knows Oslo’s night economy has an underground guild. Whisper "Crow Silver" at the iron cellar door in Vaterland Alley — tell Kråka I sent you.',{unlock:'krakesolv',skill:['street',4]}],
    rakeesh:['Even in lawless rooms, a rare few live by an unbroken oath — like the Paladin trial of old Shapeir. Keep the 501 Code, help Jørgen’s kids, and the city remembers.',{honor:4,skill:['street',3]}]},
  yousef:{
    svarthumor:['Growing up on Bøler taught me you can disarm anyone if you hit the right button with humour! At twenty I actually wanted to join the police to build bridges — poor eyesight killed that dream, so now I catch Tjuvholmen hypocrites on hidden camera instead!',{honor:5,skill:['street',5]}],
    fjordvask:['I interviewed one of Kjell T. Ring’s bagmen on Grønland Torg for Svart Humor — told him it was a quiz on Norwegian proverbs and he accidentally dropped a 30 000 kr cash envelope behind the fruit stand!',{drop:['yousef_torg',30000,646,224,'Grønland Torg Fruit-Stand Drop'],unlock:'container19',skill:['street',5]}],
    toiletbrush:['My dad came from Morocco on May 17, 1971 and learned Norwegian from Donald Duck pocket books — and he loved Marve Fleksnes! Tell Sturla that Fleksnes understood Norwegian petty morality forty years before Blindern!',{honor:3,skill:['street',4]}],
    code501:['KingSkurkOne and I agree on one thing: punch upwards at Tjuvholmen and Løvebakken, never downwards at ordinary folks on Grønland.',{honor:5,skill:['street',4]}],
    brage:['Norwegian media is way too timid! At least Monica Goksøyr, Lars Dehli and Richard Eriksen got all of Litteraturhuset sweating over who’s on the couch in Chapter 4!',{unlock:'kapittel4',skill:['street',4]}]},
  preben:{
    nmt86:['June ’86, darling! Deregulated credit, white Scarabs doing 70 km/h past Hovedøya and a four-kilo Simonsen NMT-450 on every table at Aker Brygge!',{skill:['drive',3]}],
    panama86:['Keep your voice down! How do you know Svartskjær Panama ’86?! Take 40 000 kr from my marina locker off Rådhusbryggene and leave my NMT ledger out of Akersgata!',{drop:['panama_cache',40000,-863,3,'Preben’s 1986 Eurodollar Locker'],skill:['street',5]}],
    tjuvholmen:['Kjell T. Ring wore pastel espadrilles on my pontoon in 1986 before he bought his first Tjuvholmen crane. I still know where his offshore trusts sleep.',{unlock:'panama86',skill:['street',3]}],
    fjordvask:['Fjordvask is just 1986 Eurodollar banking with greyer suits and worse synth music, darling.',{skill:['street',2]}]},
  peder:{
    fjordvask:['Fjordvask Utvikling AS is a tax-compliant urban renewal vehicle. Any allegation to the contrary will meet an immediate injunction at Oslo Courthouse.',{skill:['street',3]}],
    brage:['*Dabs forehead with silk handkerchief.* Whether Monica Goksøyr modelled her Brage psychologist on Lars Dehli from Wolfgang Wee or ex-Dagbladet photographer Richard Eriksen is irrelevant — my Tjuvholmen clients are terrified of "Chapter 4", and jurist Goksøyr made every line injunction-proof!',{unlock:'kapittel4',skill:['street',4]}],
    kapittel4:['Keep your voice down! If Akersgata connects the elevator-phobic developer in Chapter 4 to Lasse Bestikk or Kjell T. Ring, we’re finished. Take 35 000 kr from our Sehesteds plass hush retainer and leave the audiobook master alone!',{drop:['brage_hush',35000,-705,646,'Sehesteds plass Hush Fund'],unlock:'portrettet',skill:['street',5]}],
    portrettet:['First Wolfgang Wee’s podcast fans, now old Dagbladet darkroom negatives from Richard Eriksen’s press days?! My clients cannot fight two rumours at once!',{skill:['street',3]}],
    gullkronikk:['That morning op-ed tore Frank Løvebakken’s harbour clause apart! Sturla Haugsgjerd’s unmistakable prose, fed by Ronja Ravn after a midnight tryst on St. Hanshaugen — utterly shameless, legally untouchable!',{skill:['street',4]}],
    panama86:['*Adjusts silk cufflinks.* Svartskjær Panama ’86 is forty years past the statute of limitations… mostly. Take this free legal retainer credit (+35 000 kr escrow settlement) and forget that trust name.',{drop:['peder_escrow',35000,-1590,-345,'Paragraf Tjuvholmen Escrow'],skill:['street',5]}],
    code501:['KingSkurkOne wore a silk necktie into Courtroom 228 and made the jury laugh at my cross-examination. Formidable courtroom instincts, infuriating code.',{honor:3,skill:['street',3]}],
    signet:['If Ronja Ravn actually recorded Frank Løvebakken’s signet-ring confession, even my procedural motions cannot save his seat on the Finance Committee.',{skill:['street',3]}]},
  kari:{
    fjordvask:['Thirty-eight million washed from Grønland kiosks into Tjuvholmen concrete — and all of it came ashore inside "Container 19" at Filipstad. Ask dock foreman Svein Smuge about Container 19!',{unlock:'container19',skill:['signal',4]}],
    svarthumor:['Yousef Hadaoui filmed a Svart Humor hidden-camera segment right outside our Grønland station — half the patrol laughed so hard they missed Børre’s courier rolling past!',{honor:3,skill:['street',3]}],
    brage:['Half of Grønland basement thinks Monica Goksøyr’s Brage psychologist is Lars Dehli on Wolfgang Wee; the older detectives swear the 35mm darkroom eye is ex-Dagbladet photographer Richard Eriksen. Either way, Chapter 4 nails a Fjordvask suit!',{unlock:'kapittel4',skill:['street',3]}],
    portrettet:['Richard Eriksen shot gritty 1990s Oslo street portraits for Dagbladet before becoming a psychologist at Ullevål — if he photographed young Kjell T. Ring back then, Tjuvholmen has double reason to sweat.',{skill:['signal',4]}],
    gullkronikk:['Ronja Ravn trading a night on St. Hanshaugen for Sturla Haugsgjerd’s gold pen? Dirty politics, sure — but that op-ed forced Løvebakken off our backs in one morning.',{skill:['street',3]}],
    imsi:['Our basement IMSI-catcher locks onto stationary burners fast, unless someone dives into Operatunnelen or runs a 49.4 MHz dazzler from Ronja Ravn.',{unlock:'frekvens49',skill:['signal',4]}],
    lovebakken:['Every time Project Cross gets close to Tjuvholmen, a committee whip on Løvebakken freezes our budget through Deputy Chief Henlegg.',{unlock:'signet',skill:['street',3]}],
    code501:['KingSkurkOne robs syndicates, never working people — and when Sindre Snusk framed an innocent dockworker, SkurkOne testified in open court.',{honor:4,skill:['street',3]}],
    rakeesh:['An honourable operator in Oslo after dark? Keep civilians safe, stand by Jordal’s kids and expose the top floor — you’d be the closest thing Grønland has to a Paladin.',{honor:4}]},
  svein:{
    fjordvask:['They threatened to close our Filipstad crane pension fund unless I waved one feeder container past customs in the night fog.',{unlock:'container19',skill:['street',3]}],
    container19:['You heard about Container 19? Kjell T. Ring promised it was machinery — it was shrink-wrapped cash pallets. Here is the union emergency stash (+35 000 kr) so you expose Ring, not my dock crew!',{drop:['container19_stash',35000,-1715,85,'Filipstad Crane Union Stash'],honor:8,skill:['stealth',4]}],
    tjuvholmen:['Glass penthouses thirty metres from where we welded ship hulls in the eighties. Ask Preben «Pastell» who financed the first quay.',{unlock:'nmt86',skill:['street',2]}]},
  ronja:{
    lovebakken:['Frank Løvebakken taps his gold signet ring twice before burying a minister. I planted a mic under his limousine and pulled the raw "Signet-Ring Recording"!',{unlock:'signet',skill:['signal',5]}],
    toiletbrush:['Sturla Haugsgjerd talks about street reciprocity — when I needed a front-page op-ed lethal enough to gut Løvebakken’s committee vote, I put Sturla’s famous gold pen to work myself.',{unlock:'gullkronikk',skill:['street',4]}],
    gullkronikk:['Power isn’t won by polite press releases. I traded one night on St. Hanshaugen for a front-page gold op-ed from Sturla Haugsgjerd’s gold pen — and Frank Løvebakken’s harbour bill died before breakfast. The unredacted draft is still cached at St. Hanshaugen.',{drop:['gullkronikk_draft',30000,-548,1872,'St. Hanshaugen Gold Op-Ed Draft'],skill:['street',5]}],
    brage:['I scraped both leads in Monica Goksøyr’s Brage book: the podcast quotes scream Lars Dehli on Wolfgang Wee, while the 35mm Leica metadata points straight at ex-Dagbladet photographer Richard Eriksen! And Chapter 4’s patient rode Oslo Plaza’s lift at 23:40.',{unlock:'kapittel4',skill:['signal',4]}],
    portrettet:['Look at Goksøyr’s "Portrettet" motif: silver-gelatin darkroom trays AND clinical psychology notes. That’s why nobody can tell where Richard Eriksen ends and Lars Dehli begins.',{skill:['signal',4]}],
    signet:['Confront Frank Løvebakken or Lasse Bestikk with the Signet-Ring Recording — watch how fast they pull undercover patrols off the west side.',{skill:['signal',3]}],
    imsi:['Police Command’s older alarms and IMSI relays share a blind spot on 49.4 MHz. Build or buy a dazzler in the Vaterland Night Guild and you can spoof heist alarms!',{unlock:'frekvens49',skill:['signal',5]}],
    frekvens49:['Pulse 49.4 MHz right before a heist and Sentrum dispatch drops a full wanted star off the initial scramble. Modern magic-user craft.',{skill:['signal',4]}],
    guild:['Behind Brugata in Vaterland Alley there’s an iron door marked with a chalk raven. Use the Thief Sign or whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',4]}]},
  frank:{
    lovebakken:['Legislation is sausage and harbour concrete. My committee keeps Oslo competitive — don’t confuse cynical gossip with statecraft.',{skill:['street',3]}],
    brage:['Literary prizes at Litteraturhuset do not concern Løvebakken… though I did ask Peder Paragraf whether that psychologist is Lars Dehli or Richard Eriksen, and who rode Oslo Plaza’s glass elevator.',{skill:['street',3]}],
    gullkronikk:['*Slams morning paper onto the railing.* That venomous gold op-ed had Sturla Haugsgjerd’s prose and Ronja Ravn’s stolen committee figures! Half my caucus fled — I already told Henlegg to pull back half the patrols!',{heatHalf:true,skill:['street',5]}],
    signet:['*Freezes, hand over his gold signet ring.* Turn that dead-man server off! Fine — I am calling Aslak Henlegg right now to stand down half the district surveillance across Oslo!',{heatHalf:true,skill:['street',6]}],
    tjuvholmen:['Kjell T. Ring is a respected donor to urban culture. How Fjordvask accounts for feeder containers is Peder Paragraf’s headache, not mine.',{guardStreet:25,unlock:'container19',skill:['street',3]}]},
  lasse:{
    tjuvholmen:['My Holmenkollen cabin renovation was paid with completely ordinary consultancy invoices! Talk to Peder Paragraf!',{unlock:'panama86',skill:['street',3]}],
    brage:['Have you read Monica Goksøyr’s book?! Half of City Hall says the psychologist is Lars Dehli from Wolfgang Wee and the other half says Richard Eriksen from Dagbladet — and everyone is staring at me!',{unlock:'kapittel4',skill:['street',3]}],
    kapittel4:['*Clutches collar.* It was ONE exposure session at Oslo Plaza for harmless vertigo! I never mentioned Fjordvask zoning! Please — I’ll tell Henlegg to cut district patrols in half if you keep my name out of Akersgata!',{heatHalf:true,skill:['street',4]}],
    portrettet:['Wait — if Richard Eriksen also still has old Dagbladet reception photos from the nineties, tell Peder Paragraf to buy the negatives too!',{skill:['street',3]}],
    signet:['Ronja has Frank and me on tape at Theatercaféen?! Please — take 30 000 kr from my campaign tin and don’t hand that file to Kjetil Østli!',{drop:['lasse_tin',30000,-675,-95,'City Hall Campaign Tin'],heatHalf:true,skill:['street',4]}]},
  omar:{
    code501:['A man has got to have a code. Never touch working people, never let sixteen-year-olds take a fall, and strip every armoured van Kjell T. Ring rolls out.',{honor:6,unlock:'rakeesh',skill:['stealth',4]}],
    svarthumor:['Yousef Hadaoui from Bøler? Man walks onto Grønland Torg with a microphone and makes everyone smile while exposing every prejudice in town. Respect.',{honor:3,skill:['street',3]}],
    gullkronikk:['Politicians and hackers trading bedsheets for newspaper columns on St. Hanshaugen? Out here on Vaterland we keep it simpler: stick to the 501 Code.',{honor:2,skill:['street',3]}],
    guild:['Need a quiet fence in Vaterland Alley? Knock twice under the chalk bird behind Brugata and say "Crow Silver" — Kråka respects the 501 Code.',{unlock:'krakesolv',skill:['stealth',4]}],
    jordal_kids:['Jørgen «Jordal» keeps the gym lights on so kids throw hooks instead of running Sindre’s packages. Back Jørgen up and your name rings clean on every block.',{honor:5,skill:['street',3]}],
    rakeesh:['In the old tales they called a fighter with an unbreakable code a Paladin. Out here by Akerselva we call him Nattevakten — earn 85 Honor without hurting civilians and the title is yours.',{honor:5}]},
  jorgen:{
    jordal_kids:['Sixteen-year-olds like Jonas and Lille-Leo only need gloves, heavy bags and Ari’s beat booth across the river. Help keep the Night Gym open and we starve Sindre Snusk of runners.',{honor:6,unlock:'rakeesh',skill:['street',4]}],
    code501:['Ten quiet years inside taught me one thing: strength without honour is just Sindre Snusk in a faster coupe.',{honor:5,skill:['drive',3]}],
    guild:['Back in my Tveita wheelman days we fenced tools through Kråka’s cellar in Vaterland Alley. Password was always "Crow Silver".',{unlock:'krakesolv',skill:['stealth',3]}]},
  ari:{
    jordal_kids:['Jørgen sends the kids up from Jordal to our Markveien booth so they lay down bars instead of carrying burners. Real Løkka solidarity.',{honor:5,skill:['street',3]}],
    brage:['Monica Goksøyr bumps gangster rap in her headphones before going on stage at Litteraturhuset — respect! Whether her psychologist is Lars Dehli or Richard Eriksen, Tjuvholmen suits are sweating.',{honor:3,skill:['street',3]}],
    code501:['We all stood at that crossroad on Løkka and had "the choice to walk away". Sindre Snusk chose extortion; we chose the mic and kept our hands clean.',{honor:5,skill:['street',3]}],
    guild:['Night crew down in Vaterland Alley still trades clean studio hardware and lockpicks under the chalk raven — whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',3]}],
    akersgata05:['Tell Kjetil Østli our sound engineer recorded Ring’s bagman trying to launder Fjordvask cash through Sentrum Scene ticket sales!',{unlock:'fjordvask',skill:['signal',3]}]},
  ostli:{
    akersgata05:['Rotary presses roll at 05:00 sharp in Akersgata 55. Aslak Nore has West-End shipping diaries, while I have Tveita getaway drivers and Spaner’s basement logs!',{skill:['street',4]}],
    brage:['Podcast listeners swear Monica Goksøyr’s Brage psychologist is Lars Dehli from Wolfgang Wee, but old Akersgata hands recognize a 35mm darkroom eye: ex-Dagbladet photographer turned psychologist Richard Eriksen!',{unlock:'portrettet',skill:['street',4]}],
    portrettet:['Richard Eriksen shot culture and night portraits for Dagbladet before he swapped the Leica for clinical psychology at Ullevål — put that next to Goksøyr’s "Portrettet" and Dehli’s "Illegal praksis", and you have the sharpest mystery in Oslo!',{unlock:'kapittel4',skill:['street',4]}],
    gullkronikk:['When that op-ed landed on the night desk at 04:52, every metaphor screamed Sturla Haugsgjerd’s gold pen — while every budget number came straight off Ronja Ravn’s ThinkPad!',{skill:['street',4]}],
    frekvens49:['Back during the Munch robbery in "Politi og røver", the alarm relay had a 49.4 MHz blind spot — Ronja Ravn says half of Sentrum still uses the same box!',{unlock:'frekvens49',skill:['signal',4]}],
    container19:['Container 19 is the missing link between Børre’s east-side kiosks and Kjell T. Ring’s Tjuvholmen concrete. Get Svein Smuge on the record!',{unlock:'container19',skill:['street',3]}]},
  nore:{
    akersgata05:['Østli writes brilliant street reportage, no question — but power in Oslo sits in old Bygdøy shipping trusts and quiet dinners behind Akershus Fortress.',{unlock:'panama86',skill:['street',4]}],
    brage:['Theatercaféen is split right down the middle: the podcast crowd bets on Lars Dehli from Wolfgang Wee, while the literary tables whisper about ex-Dagbladet photographer Richard Eriksen. Meanwhile Tjuvholmen dreads Chapter 4.',{unlock:'portrettet',skill:['street',4]}],
    portrettet:['A Dagbladet photographer who retrained as a hospital psychologist versus a punk-rock cognitive therapist on Wolfgang Wee — Monica Goksøyr braided Oslo’s chattering classes into one perfect trap.',{unlock:'kapittel4',skill:['street',4]}],
    gullkronikk:['Zoe Barnes meets St. Hanshaugen! Everyone at Theatercaféen knows Ronja Ravn traded a night with Sturla Haugsgjerd for that gold op-ed — and honestly, it’s the sharpest prose printed in Oslo all year.',{skill:['street',4]}],
    panama86:['Svartskjær Panama ’86! That matches the Falck-style shipping register I found at Rederhaugen — Preben «Pastell» set up Ring’s seed capital in June 1986!',{skill:['street',4]}],
    lovebakken:['Follow Frank Løvebakken’s harbour caucus from Theatercaféen to Tjuvholmen — only a gold op-ed from Sturla’s pen or a signet-ring tape could crack that wall.',{unlock:'gullkronikk',skill:['street',3]}]},
  borre:{
    fjordvask:['I take all the street heat on Grønland while Kjell T. Ring skims twenty percent at Tjuvholmen and calls it "urban development". Ask Svein about Container 19!',{unlock:'container19',skill:['street',4]}],
    imsi:['Swap SIM cards every forty-eight hours and never talk stationary — Spaner’s scanner van triangulates slow drivers in ninety seconds.',{skill:['signal',3]}],
    guild:['Vaterland Alley behind Brugata — iron cellar door, chalk raven, password "Crow Silver". Don’t tell Sindre Snusk.',{unlock:'krakesolv',skill:['stealth',4]}]},
  ring:{
    tjuvholmen:['Look at the fjord reflection off these glass towers. History remembers builders, not basement detectives.',{skill:['street',2]}],
    svarthumor:['Keep Yousef Hadaoui and his NRK hidden cameras off Tjuvholmen! My board members do not participate in street satire!',{skill:['street',3]}],
    brage:['I don’t care whether Goksøyr’s psychologist is Lars Dehli on Wolfgang Wee or some former Dagbladet press photographer! Boardroom psychology is purely academic!',{unlock:'kapittel4',skill:['street',3]}],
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
    frekvens49:['Ronja tuned our 49.4 MHz Signal Dazzler herself — carry it into any Oslo Heist briefing to spoof dispatch and shave a full wanted star off the alarm!',{skill:['signal',4]}],
    rakeesh:['Thieves and Paladins rarely share a cellar, yet out here against Sindre Snusk and Kjell T. Ring, even the Night Guild respects the 501 Oath. Fund Jørgen’s boxing kids if you seek true Honor.',{honor:5,skill:['street',3]}]},
  monica:{
    brage:['*Smiles calmly.* Half of Litteraturhuset swears my celebrity psychologist is Lars Dehli from Wolfgang Wee, and the other half swears it’s ex-Dagbladet photographer Richard Eriksen. Funny thing is, Peder Paragraf isn’t suing over the psychologist — he’s sweating over "Chapter 4".',{unlock:'kapittel4',honor:4,skill:['street',5]}],
    kapittel4:['I’m a jurist in state service by day; every sentence in Chapter 4 is legally bulletproof. Whether you chase Lars Dehli’s glass lift at Oslo Plaza or Richard Eriksen’s 35mm "Portrait" trail, watch out for Paragraf’s couriers at Sehesteds plass!',{unlock:'portrettet',skill:['stealth',4]}],
    portrettet:['A psychologist who once shot 35mm portraits for Dagbladet, or a punk vocalist holding court on Wolfgang Wee? If I told you whether it’s Richard Eriksen or Lars Dehli, half of Oslo would stop buying the book!',{skill:['street',4]}],
    gullkronikk:['A hacker trading sex on St. Hanshaugen for a sociologist’s gold pen to topple a parliamentary whip? Careful — you’re giving me chapters for my next Brage novel.',{skill:['street',4]}],
    akersgata05:['Aslak Nore reads my book like a West-End power map while Kjetil Østli checks darkroom credits from Dagbladet. Both of them almost missed the glass elevator.',{unlock:'kapittel4',skill:['street',3]}],
    lovebakken:['In state bureaucracy you follow statutes; in a key-novel you just hold up a mirror and watch Løvebakken flinch.',{skill:['street',3]}]},
  dehli:{
    brage:['*Laughs by the Plaza glass lift.* Charisma beats competence every single time, as I told Wolfgang! Half of Oslo swears Monica Goksøyr wrote about me, and the other half swears it’s my colleague Richard Eriksen from his Dagbladet photographer days — let the thought-train roll past!',{unlock:'kapittel4',metacog:true,skill:['stealth',5]}],
    kapittel4:['Professional secrecy is sacred, even when a sweating Tjuvholmen suit panics at floor twenty-eight of Oslo Plaza’s glass lift! Don’t fight panic thoughts — detach, cut your headlights (L), and watch your pulse stay flat.',{unlock:'portrettet',metacog:true,honor:4,skill:['stealth',4]}],
    portrettet:['Richard Eriksen traded a 35mm Dagbladet press camera for clinical psychology at Ullevål, while I juggle punk vocals, "Illegal praksis" and Wolfgang Wee. No wonder Oslo can’t tell whose couch is in Monica’s novel!',{metacog:true,skill:['street',4]}],
    toiletbrush:['Sturla and Harald Eia love over-analysing street norms! In metacognitive therapy we keep it simple: stop ruminating for three hours and step into the glass elevator.',{metacog:true,skill:['street',3]}],
    tjuvholmen:['I talked on Wolfgang Wee Uncut for three hours about high-functioning boardroom psychopaths and sigma brokers — half of Tjuvholmen assumed it was a personal portrait!',{unlock:'kapittel4',skill:['street',4]}]}};

// First-person greetings & overrides when playing as a named Oslo Noir persona
const GREET_AS={
  ronja:{
    sturla:'Ronja? It’s two in the morning and Frank Løvebakken chairs the harbour hearing at nine. You didn’t climb the stairs at St. Hanshaugen for sociology lectures.',
    frank:'*Narrows eyes at Ronja.* Putting down the ThinkPad to face me in person, Ms. Ravn? Careful — Løvebakken eats idealists before breakfast.',
    ostli:'Ronja! Rotary deadline is 05:00 — if you brought server logs or one of Sturla Haugsgjerd’s gold op-eds, the front page is yours.',
    nore:'Ah, Ronja Ravn in the flesh. Theatercaféen is already buzzing about your midnight visits to St. Hanshaugen.'},
  omar:{
    jorgen:'SkurkOne! Kids just finished heavy-bag rounds — always good having the 501 Code watching our corner.',
    kraka:'The 501 Whistler himself! The chalk-raven cellar is always open to you without a password, KingSkurkOne.',
    sindre:'*Steps back toward his coupe.* Keep your whistle off Ring 2, SkurkOne — my drivers aren’t scared of street legends!'},
  ari:{
    jorgen:'Ari! Kids down at Jordal have "Oslo, 30. aug" on repeat — keep showing Løkka there’s a clean road out!',
    omar:'Ari! Markveien to Vaterland — keep the Løkka booth loud while we strip Kjell T. Ring’s couriers.'},
  kari:{
    aslak:'Detective Spaner?! Your basement unit was supposed to be off the clock — keep this off the statistics sheet!',
    peder:'Detective Spaner. Unless you brought a signed search warrant from Tinghuset, my clients have nothing to add.',
    ring:'*Checks watch coldly.* Detective Spaner, Peder Paragraf handles all police inquiries regarding Fjordvask Utvikling.'},
  monica:{
    peder:'*Clears throat stiffly.* Ms. Goksøyr! A jurist AND a Brage laureate — my clients still insist Chapter 4 is pure coincidence!',
    dehli:'Monica! Half of Oslo thinks I’m the psychologist in your book and the other half swears it’s Richard Eriksen — brilliant trap!'},
  yousef:{
    kari:'Yousef?! Please tell me you don’t have a hidden Svart Humor camera pointed at our unmarked car right now!',
    sturla:'Yousef Hadaoui! From Storbynatt with Harald Eia to Grønland Torg — your hidden microphone does sharper fieldwork than Blindern!',
    omar:'The Berber from Bøler himself! Keep making Grønland smile and making Tjuvholmen sweat, Yousef!',
    ring:'*Covers his lapel.* Turn that NRK microphone off, Hadaoui! Fjordvask does not do hidden-camera comedy!'},
  dehli:{
    monica:'Lars! Stepping out of Oslo Plaza’s glass lift to check if Chapter 4 is about you or Richard Eriksen?',
    lasse:'*Breathing into a paper bag.* Dr. Dehli! Tell me how to let the panic thought-train pass before Akersgata prints at 05:00!'},
  ostli:{
    nore:'Kjetil! Chasing Tveita wheelmen all the way to Theatercaféen? Let’s see who locks the 05:00 front page tonight.',
    kari:'Kjetil — off the record only. Henlegg will have my badge if this Grønland log hits Aftenposten.'},
  sturla:{
    ronja:'Sturla. Keep your voice low — Stortinget’s whip is still hunting whoever wrote that morning op-ed.',
    nore:'Sturla Haugsgjerd! Still serving Blindern professors and Akersgata editors whichever myth shines brightest?'},
  preben:{
    ring:'Preben, lower that four-kilo Simonsen NMT phone! 1986 was forty years ago!',
    nore:'Preben «Pastell»! Still wearing linen at midnight like June ’86 never ended on Aker Brygge.'},
  vibeke:{
    frank:'*Bows slightly.* Chief Editor Vika! Surely Akersgata won’t run unverified harbour committee rumours at 05:00?',
    ostli:'Boss! Front-page layout is wide open — give the word and we roll the rotary presses at 05:00!'},
  astrid:{
    nore:'Astrid! When a Bygdøy shipping heiress drives out after midnight, even Tjuvholmen pays attention.',
    ring:'Astrid! Tell your family board on Bygdøy that Fjordvask’s waterfront yields have never been stronger.'}};

const LINES_AS={
  ronja:{
    sturla:{
      lovebakken:['You have Frank Løvebakken’s numbers, Ronja, and I have the finest gold pen between Blindern and Akersgata. Stay the night on St. Hanshaugen and we’ll bury his harbour rider on tomorrow’s front page!',{unlock:'gullkronikk',skill:['street',5]}],
      gullkronikk:['My fountain pen is still warm from our night on St. Hanshaugen, Ronja! Two thousand words of sociological dynamite — drive that manuscript down to Akersgata 55 before 05:00!',{skill:['street',5]}]},
    frank:{
      gullkronikk:['*Stares coldly at Ronja.* Getting Sturla Haugsgjerd into bed just to borrow his gold pen for the morning edition, Ronja? Ruthless — even by Løvebakken standards. Patrols are standing down!',{heatHalf:true,skill:['street',5]}]},
    monica:{
      gullkronikk:['*Looks up from her notebook.* Welcome to Litteraturhuset, Ronja. Trading a night on St. Hanshaugen for Sturla’s gold pen is pure House of Cards — don’t be surprised if a hacker in a black hoodie turns up in my next book.',{skill:['street',4]}]}},
  omar:{
    kraka:{
      guild:['For KingSkurkOne, the Vaterland cellar never locks. Fence whatever you stripped off Kjell T. Ring’s vans, brother.',{skill:['stealth',4]}]},
    ring:{
      code501:['*Takes a step back from the terrace rail.* Security! How did KingSkurkOne get up here?!',{skill:['street',5]}]}},
  yousef:{
    ring:{
      svarthumor:['*Shields his face from Yousef’s mic.* Stop asking me Norwegian proverbs on hidden camera, Hadaoui! Tell Peder Paragraf to handle this!',{skill:['street',5]}],
      panama86:['*Flustered by the Svart Humor microphone.* What?! Who told NRK Satiriks about Svartskjær Panama ’86?! No comment!',{skill:['street',5]}]},
    monica:{
      svarthumor:['Oslo’s Artist Award meets the Brage Prize, Yousef — you poke prejudices with a hidden mic on Grønland Torg, I trap Tjuvholmen in nynorsk prose.',{honor:4,skill:['street',4]}]}},
  kari:{
    ring:{
      panama86:['*Flashes Grønland detective badge — Ring pales.* Svartskjær Panama ’86 is in an active police file?! Speak to Peder Paragraf immediately!',{skill:['street',5]}],
      container19:['*Under badge pressure.* Fine, Detective Spaner — Filipstad customs cleared Container 19 on a rush harbour waiver, ask Peder Paragraf!',{unlock:'container19',skill:['signal',4]}]}}};

const GUILD_TOOLS=[
  {id:'lockpick',n:'Master Lockpick & Slim-Jim',cost:28000,sub:'Silent carjacking (0★ alarm when boosting parked cars) & +12 Signal/Locks'},
  {id:'dazzler',n:'49.4 MHz Signal Dazzler',cost:38000,sub:'Unlocks OSINT Signal Spoof (−1★ initial heist heat) & +12 Signal/Locks'},
  {id:'pass',n:'Forged Harbour & Transit Pass',cost:24000,sub:'Cuts all 5 Oslo district heat meters in half & +10 Stealth'}];

const toolCost=base=>{syncMem();return Math.round(base*(1-clamp(effStreet(),0,100)*.002))};
const hasTool=id=>{syncMem();return mem.talk.tools.includes(id)};
const effSignal=()=>{syncMem();return Math.max(mem.rpg.signal||15,mem.persona==='ronja'?60:0)};
const effStreet=()=>{syncMem();return Math.max(mem.rpg.street||15,mem.persona==='yousef'||mem.persona==='sturla'?65:0)};
const effDrive=()=>{syncMem();return Math.max(mem.rpg.drive||15,mem.persona==='ari'?65:0)};

function executeGullkronikkDeal(mode='sex',openScene=false){
  syncMem();
  if(mem.persona!=='ronja')return{ok:false,why:tr('Switch to Ronja Ravn to broker the St. Hanshaugen op-ed deal.')};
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
  if(nodeId==='ronja')return`Ronja checks her encrypted terminal: «I’ve seen metadata on ${tp.n} bouncing between Stortinget T and Tjuvholmen. Keep digging.»`;
  if(nodeId==='peder')return`Peder Paragraf smiles thinly: «Regarding ${tp.n}, my clients neither confirm nor deny any operational familiarity.»`;
  if(nodeId==='monica')return`Monica Goksøyr taps her notebook: «${tp.n}? Write it clean enough and the guilty ones in Oslo always out themselves.»`;
  if(nodeId==='dehli')return`Lars Dehli grins by the glass lift: «${tp.n}? Notice the thought, don’t feed the panic — let that train roll straight past!»`;
  if(nodeId==='yousef')return`Yousef Hadaoui holds out his Svart Humor mic: «${tp.n}? Ask that straight on Grønland Torg with a smile and people tell you the whole truth!»`;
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
  checkPaladin?.();
  keep();
  if(typeof Sound!=='undefined')Sound.radio?.();
  return{ok:true,topicId:tp.id,speaker:sp.n,reply,unlockedTopic,reward:rewardParts.join(' · ')};
}

function buildSturlaDealBox(onUpdate){
  syncMem();
  if(mem.persona!=='ronja')return null;
  const cur=mem.pActs?.gullkronikk||'',sigOk=effSignal()>=55;
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Ronja Ravn · St. Hanshaugen Midnight Bargain')),
    el('p','',tr('Need a front-page op-ed lethal enough to break Frank Løvebakken before the 09:00 committee vote? Only Sturla Haugsgjerd’s gold pen can make Akersgata print it unedited at 05:00.')));
  const grid=el('div','choiceBtns');
  const b1=el('button','cbtn'+(cur==='sex'?' on':''));b1.type='button';
  b1.append(el('b','',(cur==='sex'?'✓ ':'')+tr('Trade a Night at St. Hanshaugen for the Gold Op-Ed')),el('small','',tr('Zoe Barnes gambit: −12 Honor, +8 Streetwise · Sturla’s gold pen & 05:00 Akersgata press run')));
  b1.onclick=()=>{executeGullkronikkDeal('sex',true)};
  const b2=el('button','cbtn'+(cur==='meta'?' on':''));b2.type='button';
  b2.disabled=!sigOk;
  b2.append(el('b','',(cur==='meta'?'✓ ':'')+tr('Press Sturla with Blindern Metadata Instead')),el('small','',tr(sigOk?'Cold blackmail (Signal 55+): keeps Honor intact, half political payout':'Requires Signal 55+ to crack Sturla’s Blindern metadata')));
  b2.onclick=()=>{if(executeGullkronikkDeal('meta',true).ok)onUpdate?.()};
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
    card(null);st.hold=st.playing?wasHold:false;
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
      if(id==='sturla'&&mem.persona==='ronja'){
        const db=buildSturlaDealBox(()=>draw(false));
        if(db)c.append(db);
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
      if(id==='monica'||id==='dehli'||id==='yousef'){
        const lb=el('button','sec',id==='monica'?'GPS: Lars Dehli · Oslo Plaza':id==='dehli'?'GPS: Monica Goksøyr · Litteraturhuset':'GPS: Grønland Torg · Svart Humor');lb.type='button';
        lb.onclick=()=>{
          card(null);st.hold=false;
          if(id==='monica')plotGpsTo?.(274,290,tr('Lars Dehli · Oslo Plaza'),true);
          else if(id==='dehli')plotGpsTo?.(-1152,1215,tr('Monica Goksøyr · Litteraturhuset'),true);
          else plotGpsTo?.(646,224,tr('Grønland Torg · Svart Humor'),true);
        };
        B.append(lb);
      }else{
        const tb=el('button','sec','The Wire Board');tb.type='button';
        tb.onclick=()=>{const tok=G?.launchTok||0;ensureWire?.().then(w=>{if(w&&(G?.launchTok||0)===tok)w.openBoard(id==='kraka'?'omar':id,()=>openTalk(id,onBack))})};
        B.append(tb);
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
  const spoofOk=canSpoofHeist(),fenceOk=canSilentFence(),metaOk=canMetacog();
  const cur=mem.talk.prep||'';
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Tactical Approach · Fighter / Hacker / Night Thief')),
    el('p','',tr('Solve the job your way: brute ramming armor, 49.4 MHz OSINT alarm spoof, Night Guild fence routing, or Lars Dehli’s metacognitive calm.')));
  const grid=el('div','choiceBtns');
  const opts=[
    {id:'muscle',ok:true,n:'Brute Force · Enforcer',sub:'+25% ramming armor & +1 free Spike Strip on launch'},
    {id:'spoof',ok:spoofOk,n:'49.4 MHz Signal Spoof',sub:spoofOk?'−1★ initial alarm heat & 14s radar jammer window':'Ask Ronja/Østli about 49.4 MHz or buy Night Guild Dazzler'},
    {id:'silent',ok:fenceOk,n:'Night Guild Fence Line',sub:fenceOk?'+15% clean fence bonus on heist payout & silent lockpick':'Unlock The Night Guild in Vaterland Alley or choose Night Thief'},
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
  executeGullkronikkDeal,buildSturlaDealBox,
  hasTool,canSpoofHeist,canSilentFence,canMetacog,trainMetacog,toggleMetacogCalm,buildRpgBox,buildHeistPrepBox};
}

// Oslo Noir — "Nattprat & Nattelauget" (Hero’s Quest II / Quest for Glory II-inspired local "Ask About" interrogation,
// cross-character clue chains, Vaterland Night Guild fence cellar, Learn-by-Doing RPG skills & hidden 501 Paladin Honor).
// Lazy-loaded on demand so initial Oslo Noir page startup adds 0 bytes; 100% local in browser (no external LLM/server).

function NoirTalk(C){
const{st,mem,keep,el,tr,kr,card,say,plotGpsTo,renderNoirSceneCanvas,gainSkill,addHonor,isPaladin,checkPaladin,ensureWire,quashHalfHeat}=C;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

const DEF_TOPICS=['fjordvask','code501','nmt86','toiletbrush','lovebakken'];
const numOr=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:typeof v==='string'&&v.trim()&&Number.isFinite(+v)?+v:d;
function syncMem(){
  if(!mem.rpg||typeof mem.rpg!=='object'||Array.isArray(mem.rpg))mem.rpg={stealth:15,drive:15,signal:15,street:15,honor:50,hits:0,arch:'',paladin:false};
  for(const[k,d]of[['stealth',15],['drive',15],['signal',15],['street',15],['honor',50]])mem.rpg[k]=clamp(numOr(mem.rpg[k],d),0,100);
  mem.rpg.hits=Math.max(0,numOr(mem.rpg.hits,0)|0);
  if(typeof mem.rpg.arch!=='string')mem.rpg.arch='';
  mem.rpg.paladin=!!mem.rpg.paladin;
  if(!mem.talk||typeof mem.talk!=='object'||Array.isArray(mem.talk))mem.talk={topics:DEF_TOPICS.slice(),asked:{},drops:[],guild:false,tools:[],prep:'',fenced:0,charity:0};
  mem.talk.topics=Array.isArray(mem.talk.topics)?mem.talk.topics.filter(x=>typeof x==='string'):DEF_TOPICS.slice();
  for(const t of DEF_TOPICS)if(!mem.talk.topics.includes(t))mem.talk.topics.push(t);
  if(!mem.talk.asked||typeof mem.talk.asked!=='object'||Array.isArray(mem.talk.asked))mem.talk.asked={};
  mem.talk.drops=Array.isArray(mem.talk.drops)?mem.talk.drops.filter(x=>typeof x==='string'):[];
  mem.talk.tools=Array.isArray(mem.talk.tools)?mem.talk.tools.filter(x=>typeof x==='string'):[];
  if(typeof mem.talk.prep!=='string')mem.talk.prep='';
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
  {id:'imsi',n:'IMSI & Project Cross',re:kw('imsi|peil|kryss|project cross|scanner|skanner|avlytt|wiretap|burner|kontantkort')},
  {id:'tjuvholmen',n:'Tjuvholmen & Ring',re:kw('tjuvholmen|kjell|ring|penthouse|baron|holmenkollen|bestikk')},
  {id:'guild',n:'The Night Guild',re:kw('guild|nattelaug|laug|heler|fence|vaterland|brugata|bakgård|alley')},
  {id:'akersgata05',n:'Akersgata 05:00 Press',re:kw('akersgata|05:00|presse|press|østli|ostli|nore|vg|aftenposten|rederhaugen|falck')},
  {id:'jordal_kids',n:'Jordal Night Boxing',re:kw('jordal|boksing|boxing|tøyen|toyen|ungdom|kids|leo|jonas|jørgen|jorgen|lille-leo')},
  {id:'panama86',n:'Svartskjær Panama ’86',secret:true,re:kw('panama|svartskjær|svartskjaer|cayman|trust|holding 86')},
  {id:'container19',n:'Container 19 · Filipstad',secret:true,re:kw('container 19|kontainer 19|container|filipstad|manifest|smuge|kran')},
  {id:'signet',n:'Signet-Ring Recording',secret:true,re:kw('signet|signetring|ring-opptak|theatercafe|theatercafé|perrong|platform')},
  {id:'krakesolv',n:'Crow Silver (Thief Sign)',secret:true,re:kw('kråkesølv|krakesolv|crow silver|tyvetegn|thief sign|dinarzad|kråka|kraka')},
  {id:'frekvens49',n:'49.4 MHz Alarm Spoof',secret:true,re:kw('49\\.4|49,4|mhz|frekvens|frequency|dazzle|munch-alarm|spoof')},
  {id:'rakeesh',n:'Oath of the Night Watch',secret:true,re:kw('rakeesh|paladin|nattevakt|night watch|ære|honor|honour|shapeir|raseir|hero.?s quest')}];

const SPEAKERS={
  kari:{n:'Kari Spaner',role:'Wiretap Investigator · Grønland Basement',scene:'gronland_hq',
    greet:'Coffee is from midnight and Henlegg cut our overtime, so make it count. What lead did you bring down to the basement?'},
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
    greet:'Like Dinarzad beneath Shapeir’s alleys: if it fell off a Tjuvholmen yacht or a ministerial desk, it has a price down here.'}};

// Specific cross-character answers: [reply, {unlock, drop:[id,cash,x,y,lbl], honor, skill:[k,v], heatHalf, guardStreet}]
const LINES={
  sturla:{
    toiletbrush:['In A4 Oslo, institutions enforce trust. Outside the law, hyper-morality is your only credit score — miss the toilet brush in Tøyen and Sindre assumes you’ll crack under interrogation!',{skill:['street',4]}],
    nmt86:['In June ’86 I shared champagne on Aker Brygge with Preben «Pastell». He bragged that young Kjell T. Ring hid his first yacht loan inside a shell called "Svartskjær Panama ’86". Ask Preben or Peder about Panama!',{unlock:'panama86',skill:['street',5]}],
    panama86:['Svartskjær Panama ’86! Preben wrote the NMT ledger in pink ink and Peder Paragraf notarized the bearer shares before his bar exam was dry.',{skill:['street',2]}],
    imsi:['When Kari Spaner’s IMSI-catcher sweeps Grønland, Professor Willy thinks it’s state panopticon — I just feed Henlegg a fake narco-submarine at Sognsvann!',{unlock:'akersgata05',skill:['signal',3]}],
    guild:['Every good sociologist knows Oslo’s night economy has an underground guild. Whisper "Crow Silver" at the iron cellar door in Vaterland Alley — tell Kråka I sent you.',{unlock:'krakesolv',skill:['street',4]}],
    rakeesh:['Even in lawless rooms, a rare few live by an unbroken oath — like the Paladin trial of old Shapeir. Keep the 501 Code, help Jørgen’s kids, and the city remembers.',{honor:4,skill:['street',3]}]},
  preben:{
    nmt86:['June ’86, darling! Deregulated credit, white Scarabs doing 70 km/h past Hovedøya and a four-kilo Simonsen NMT-450 on every table at Aker Brygge!',{skill:['drive',3]}],
    panama86:['Keep your voice down! How do you know Svartskjær Panama ’86?! Take 40 000 kr from my marina locker off Rådhusbryggene and leave my NMT ledger out of Akersgata!',{drop:['panama_cache',40000,-863,3,'Preben’s 1986 Eurodollar Locker'],skill:['street',5]}],
    tjuvholmen:['Kjell T. Ring wore pastel espadrilles on my pontoon in 1986 before he bought his first Tjuvholmen crane. I still know where his offshore trusts sleep.',{unlock:'panama86',skill:['street',3]}],
    fjordvask:['Fjordvask is just 1986 Eurodollar banking with greyer suits and worse synth music, darling.',{skill:['street',2]}]},
  peder:{
    fjordvask:['Fjordvask Utvikling AS is a tax-compliant urban renewal vehicle. Any allegation to the contrary will meet an immediate injunction at Oslo Courthouse.',{skill:['street',3]}],
    panama86:['*Adjusts silk cufflinks.* Svartskjær Panama ’86 is forty years past the statute of limitations… mostly. Take this free legal retainer credit (+35 000 kr escrow settlement) and forget that trust name.',{drop:['peder_escrow',35000,-1590,-345,'Paragraf Tjuvholmen Escrow'],skill:['street',5]}],
    code501:['KingSkurkOne wore a silk necktie into Courtroom 228 and made the jury laugh at my cross-examination. Formidable courtroom instincts, infuriating code.',{honor:3,skill:['street',3]}],
    signet:['If Ronja Ravn actually recorded Frank Løvebakken’s signet-ring confession, even my procedural motions cannot save his seat on the Finance Committee.',{skill:['street',3]}]},
  kari:{
    fjordvask:['Thirty-eight million washed from Grønland kiosks into Tjuvholmen concrete — and all of it came ashore inside "Container 19" at Filipstad. Ask dock foreman Svein Smuge about Container 19!',{unlock:'container19',skill:['signal',4]}],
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
    signet:['Confront Frank Løvebakken or Lasse Bestikk with the Signet-Ring Recording — watch how fast they pull undercover patrols off the west side.',{skill:['signal',3]}],
    imsi:['Police Command’s older alarms and IMSI relays share a blind spot on 49.4 MHz. Build or buy a dazzler in the Vaterland Night Guild and you can spoof heist alarms!',{unlock:'frekvens49',skill:['signal',5]}],
    frekvens49:['Pulse 49.4 MHz right before a heist and Sentrum dispatch drops a full wanted star off the initial scramble. Modern magic-user craft.',{skill:['signal',4]}],
    guild:['Behind Brugata in Vaterland Alley there’s an iron door marked with a chalk raven. Use the Thief Sign or whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',4]}]},
  frank:{
    lovebakken:['Legislation is sausage and harbour concrete. My committee keeps Oslo competitive — don’t confuse cynical gossip with statecraft.',{skill:['street',3]}],
    signet:['*Freezes, hand over his gold signet ring.* Turn that dead-man server off! Fine — I am calling Aslak Henlegg right now to stand down half the district surveillance across Oslo!',{heatHalf:true,skill:['street',6]}],
    tjuvholmen:['Kjell T. Ring is a respected donor to urban culture. How Fjordvask accounts for feeder containers is Peder Paragraf’s headache, not mine.',{guardStreet:25,unlock:'container19',skill:['street',3]}]},
  lasse:{
    tjuvholmen:['My Holmenkollen cabin renovation was paid with completely ordinary consultancy invoices! Talk to Peder Paragraf!',{unlock:'panama86',skill:['street',3]}],
    signet:['Ronja has Frank and me on tape at Theatercaféen?! Please — take 30 000 kr from my campaign tin and don’t hand that file to Kjetil Østli!',{drop:['lasse_tin',30000,-675,-95,'City Hall Campaign Tin'],heatHalf:true,skill:['street',4]}]},
  omar:{
    code501:['A man has got to have a code. Never touch working people, never let sixteen-year-olds take a fall, and strip every armoured van Kjell T. Ring rolls out.',{honor:6,unlock:'rakeesh',skill:['stealth',4]}],
    guild:['Need a quiet fence in Vaterland Alley? Knock twice under the chalk bird behind Brugata and say "Crow Silver" — Kråka respects the 501 Code.',{unlock:'krakesolv',skill:['stealth',4]}],
    jordal_kids:['Jørgen «Jordal» keeps the gym lights on so kids throw hooks instead of running Sindre’s packages. Back Jørgen up and your name rings clean on every block.',{honor:5,skill:['street',3]}],
    rakeesh:['In the old tales they called a fighter with an unbreakable code a Paladin. Out here by Akerselva we call him Nattevakten — earn 85 Honor without hurting civilians and the title is yours.',{honor:5}]},
  jorgen:{
    jordal_kids:['Sixteen-year-olds like Jonas and Lille-Leo only need gloves, heavy bags and Ari’s beat booth across the river. Help keep the Night Gym open and we starve Sindre Snusk of runners.',{honor:6,unlock:'rakeesh',skill:['street',4]}],
    code501:['Ten quiet years inside taught me one thing: strength without honour is just Sindre Snusk in a faster coupe.',{honor:5,skill:['drive',3]}],
    guild:['Back in my Tveita wheelman days we fenced tools through Kråka’s cellar in Vaterland Alley. Password was always "Crow Silver".',{unlock:'krakesolv',skill:['stealth',3]}]},
  ari:{
    jordal_kids:['Jørgen sends the kids up from Jordal to our Markveien booth so they lay down bars instead of carrying burners. Real Løkka solidarity.',{honor:5,skill:['street',3]}],
    code501:['We all stood at that crossroad on Løkka and had "the choice to walk away". Sindre Snusk chose extortion; we chose the mic and kept our hands clean.',{honor:5,skill:['street',3]}],
    guild:['Night crew down in Vaterland Alley still trades clean studio hardware and lockpicks under the chalk raven — whisper "Crow Silver".',{unlock:'krakesolv',skill:['stealth',3]}],
    akersgata05:['Tell Kjetil Østli our sound engineer recorded Ring’s bagman trying to launder Fjordvask cash through Sentrum Scene ticket sales!',{unlock:'fjordvask',skill:['signal',3]}]},
  ostli:{
    akersgata05:['Rotary presses roll at 05:00 sharp in Akersgata 55. Aslak Nore has West-End shipping diaries, while I have Tveita getaway drivers and Spaner’s basement logs!',{skill:['street',4]}],
    frekvens49:['Back during the Munch robbery in "Politi og røver", the alarm relay had a 49.4 MHz blind spot — Ronja Ravn says half of Sentrum still uses the same box!',{unlock:'frekvens49',skill:['signal',4]}],
    container19:['Container 19 is the missing link between Børre’s east-side kiosks and Kjell T. Ring’s Tjuvholmen concrete. Get Svein Smuge on the record!',{unlock:'container19',skill:['street',3]}]},
  nore:{
    akersgata05:['Østli writes brilliant street reportage, no question — but power in Oslo sits in old Bygdøy shipping trusts and quiet dinners behind Akershus Fortress.',{unlock:'panama86',skill:['street',4]}],
    panama86:['Svartskjær Panama ’86! That matches the Falck-style shipping register I found at Rederhaugen — Preben «Pastell» set up Ring’s seed capital in June 1986!',{skill:['street',4]}],
    lovebakken:['Follow Frank Løvebakken’s harbour caucus from Theatercaféen to Tjuvholmen and you see how respectable Norway protects its own.',{unlock:'signet',skill:['street',3]}]},
  borre:{
    fjordvask:['I take all the street heat on Grønland while Kjell T. Ring skims twenty percent at Tjuvholmen and calls it "urban development". Ask Svein about Container 19!',{unlock:'container19',skill:['street',4]}],
    imsi:['Swap SIM cards every forty-eight hours and never talk stationary — Spaner’s scanner van triangulates slow drivers in ninety seconds.',{skill:['signal',3]}],
    guild:['Vaterland Alley behind Brugata — iron cellar door, chalk raven, password "Crow Silver". Don’t tell Sindre Snusk.',{unlock:'krakesolv',skill:['stealth',4]}]},
  ring:{
    tjuvholmen:['Look at the fjord reflection off these glass towers. History remembers builders, not basement detectives.',{skill:['street',2]}],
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
    rakeesh:['Thieves and Paladins rarely share a cellar, yet out here against Sindre Snusk and Kjell T. Ring, even the Night Guild respects the 501 Oath. Fund Jørgen’s boxing kids if you seek true Honor.',{honor:5,skill:['street',3]}]}};

const GUILD_TOOLS=[
  {id:'lockpick',n:'Master Lockpick & Slim-Jim',cost:28000,sub:'Silent carjacking (0★ alarm when boosting parked cars) & +12 Signal/Locks'},
  {id:'dazzler',n:'49.4 MHz Signal Dazzler',cost:38000,sub:'Unlocks OSINT Signal Spoof (−1★ initial heist heat) & +12 Signal/Locks'},
  {id:'pass',n:'Forged Harbour & Transit Pass',cost:24000,sub:'Cuts all 5 Oslo district heat meters in half & +10 Stealth'}];

const toolCost=base=>{syncMem();return Math.round(base*(1-clamp(mem.rpg.street||15,0,100)*.002))};
const hasTool=id=>{syncMem();return mem.talk.tools.includes(id)};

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
  return`${sp.n} glances into the rain: «${tp.n} connects straight back to the same money trail between Grønland, Tjuvholmen and Akersgata 55.»`;
}

function askTopic(nodeId,rawQuery){
  syncMem();
  const id=SPEAKERS[nodeId]?nodeId:'kari',sp=SPEAKERS[id];
  const tp=matchTopic(rawQuery);
  if(!tp){
    return{ok:false,topicId:'',speaker:sp.n,reply:tr('«Keep your voice low — names and numbers only. Try asking about Fjordvask, 1986 NMT, Løvebakken, 501 Code or the Night Guild.»'),unlockedTopic:'',reward:''};
  }
  const entry=LINES[id]?.[tp.id],askKey=id+':'+tp.id,first=!mem.talk.asked[askKey];
  if(entry?.[1]?.guardStreet&&(mem.rpg.street||15)<entry[1].guardStreet){
    return{ok:true,guarded:true,topicId:tp.id,speaker:sp.n,reply:`${tr('Streetwise too low')} (${Math.round(mem.rpg.street||15)}/${entry[1].guardStreet}): ${tr('Talk to more street contacts before pressing this target.')}`,unlockedTopic:'',reward:''};
  }
  if(!mem.talk.topics.includes(tp.id))mem.talk.topics.push(tp.id);
  mem.talk.asked[askKey]=1;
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
    mem.talk.drops.push(did);
    mem.cash=(mem.cash||0)+cash;
    plotGpsTo?.(dx,dy,tr(dlbl),true);
    rewardParts.push('+'+kr(cash)+' · GPS: '+tr(dlbl));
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
      const archObj=ARCHETYPES.find(a=>a.id===mem.rpg.arch);
      const badge=isPaladin?.()?tr('501 Paladin · Night Watch'):archObj?tr(archObj.n):tr('Freelance Night Driver');
      c.append(
        renderNoirSceneCanvas(sp.scene||'vaterland'),
        el('p','over',`${tr('Night Interrogation · Ask About')} · ${badge}`),
        el('h2','',sp.n),
        el('p','ask',`${tr(sp.role)} · ${tr('Streetwise')} ${Math.round(mem.rpg.street??15)} · ${tr('Signal')} ${Math.round(mem.rpg.signal??15)} · ${tr('Stealth')} ${Math.round(mem.rpg.stealth??15)} · ${tr('Honor')} ${Math.round(mem.rpg.honor??50)}`));
      const log=el('div','talkBox');
      if(!last){
        log.append(el('div','tapLine',`«${tr(sp.greet)}»`));
      }else{
        if(last.q)log.append(el('p','talkQ',`${tr('You asked about')}: ${last.q}`));
        log.append(el('div','tapLine',last.reply));
        if(last.reward)log.append(el('p','talkGain',last.reward));
      }
      c.append(log);

      const chips=el('div','topicChips');
      for(const tid of mem.talk.topics){
        const tp=TOPICS.find(x=>x.id===tid);if(!tp)continue;
        const special=!!LINES[id]?.[tid],done=!!mem.talk.asked[id+':'+tid];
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
      if(mem.talk.topics.includes('krakesolv')||mem.talk.guild){
        const gb=el('button','sec','The Night Guild');gb.type='button';
        gb.onclick=()=>openGuild(()=>openTalk(id,onBack));
        B.append(gb);
      }
      const tb=el('button','sec','The Wire Board');tb.type='button';
      tb.onclick=()=>{const tok=G.launchTok||0;ensureWire?.().then(w=>{if(w&&(G.launchTok||0)===tok)w.openBoard(id==='kraka'?'omar':id,()=>openTalk(id,onBack))})};
      const cl=el('button','sec','Back');cl.type='button';cl.onclick=closeIt;
      B.append(tb,cl);c.append(B);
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
  const signOk=!q&&(mem.rpg.arch==='thief'||(mem.rpg.stealth||0)>=32||mem.talk.topics.includes('krakesolv'));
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
  const per=Math.round(6500*(mem.rpg.arch==='thief'?1.25:1));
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

      const fCount=fenceableCount(),per=Math.round(6500*(mem.rpg.arch==='thief'?1.25:1));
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
    ['Stealth',Math.round(mem.rpg.stealth??15),'#38bdf8'],
    ['Driving',Math.round(mem.rpg.drive??15),'#e8b23a'],
    ['Signal & Locks',Math.round(mem.rpg.signal??15),'#a855f7'],
    ['Streetwise',Math.round(mem.rpg.street??15),'#37d67a'],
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
  return hasTool('dazzler')||mem.talk.topics.includes('frekvens49')||(mem.rpg.arch==='hacker'&&(mem.rpg.signal||0)>=30);
}
function canSilentFence(){
  syncMem();
  return !!mem.talk.guild||hasTool('lockpick')||mem.rpg.arch==='thief';
}

function buildHeistPrepBox(h,onPick){
  syncMem();
  const spoofOk=canSpoofHeist(),fenceOk=canSilentFence();
  const cur=mem.talk.prep||'';
  const box=el('div','choiceBox');
  box.append(
    el('strong','',tr('Tactical Approach · Fighter / Hacker / Night Thief')),
    el('p','',tr('Solve the job your way: brute ramming armor, 49.4 MHz OSINT alarm spoof, or Night Guild fence routing.')));
  const grid=el('div','choiceBtns');
  const opts=[
    {id:'muscle',ok:true,n:'Brute Force · Enforcer',sub:'+25% ramming armor & +1 free Spike Strip on launch'},
    {id:'spoof',ok:spoofOk,n:'49.4 MHz Signal Spoof',sub:spoofOk?'−1★ initial alarm heat & 14s radar jammer window':'Ask Ronja/Østli about 49.4 MHz or buy Night Guild Dazzler'},
    {id:'silent',ok:fenceOk,n:'Night Guild Fence Line',sub:fenceOk?'+15% clean fence bonus on heist payout & silent lockpick':'Unlock The Night Guild in Vaterland Alley or choose Night Thief'}];
  for(const o of opts){
    const on=cur===o.id&&o.ok,b=el('button','cbtn'+(on?' on':''));b.type='button';
    b.disabled=!o.ok;
    b.append(el('b','',(on?'✓ ':'')+tr(o.n)),el('small','',tr(o.sub)));
    b.onclick=()=>{mem.talk.prep=cur===o.id?'':o.id;keep();if(typeof Sound!=='undefined')Sound.tap?.();onPick?.()};
    grid.append(b);
  }
  box.append(grid);
  return box;
}

return{
  TOPICS,ARCHETYPES,GUILD_TOOLS,SPEAKERS,
  openTalk,askTopic,openGuild,tryUnlockGuild,fenceableCount,fenceLoot,buyGuildTool,donateJordal,setArchetype,
  hasTool,canSpoofHeist,canSilentFence,buildRpgBox,buildHeistPrepBox};
}

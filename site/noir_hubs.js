// Oslo Noir — Lazy-loaded Oslo location hubs, character intake, procedural 2D noir canvas vignettes,
// Night FM episode/track pickers, underground workshops, heist briefings & Akersgata 05:00 newspaper press.
// Loaded on demand so initial Oslo Noir startup parses ~100 KB less JavaScript on mobile.

function NoirHubs(C){
const{O,st,city,pl,world,say,He,Fn,S,G,mem,PERSONAS,OSLO_ZONES,DISTRICTS,HEISTS,FEMALE_HEISTS,NOIR_MEETUPS,isFemalePersona,femaleHeistsFor,activeHeists,PAINTS,SKR,SPAWN_RAW,STARTER_CAR,CASES_RAW,RAMPS_RAW,keep,el,$,tr,fmt,km,kr,card,panel,enter,btnFocus,isObj,numOr,resolveOsloZone,matchPersona,selectPersona,curPersona,gpsToMetres,insideOsloGrid,streetNear,snapRoad,startFreeNight,backToStreet,plotGpsTo,nightTaxiTo,shareNoirHash,stopGpsFollow,clearPursuit,dropHeat,setRadio,openTalkWith,ensurePlaces,ensureTalk,ensureWire,hasVisitedSturla,ensureSturlaDoorState,noteSturlaVisit,claimSturlaDoorDeal,buildSturlaDoorStory,startSturlaDoorRun,spawnSturlaDoor,ensureMeetupState,claimMeetupChoice,buildMeetupStory,startMeetupRun,spawnMeetup,startGullkronikkRun,startRonjaDjRun,startVibekeTapeRun,startNightShift,startSpanerShift,startHeist,ronjaOpEdPrinted,ronjaColumnYield,ronjaDjYield,hannahFameYield,babyDanceYield,olliRoyaltyYield,vibekePressYield,yousefNffYield,chargeYousefEup,isEupCar,spawnYousefEup,buildYousefGigBox,buildRonjaCareerBox,buildChoiceBox,buildDistrictGrid,isMetacog,viceOn,toggleViceMode,distHeatOf,isHotDistrict,quashDistrictHeat,hasFront,frontPrice,frontIncOf,frontYield,buyFront,shopFreeByFront,lawyerPrice,heistPayOf,isPoliceRide,carSpec,pickedGarageCar,stashCar,syncGarageCar,spawnFromSpec,syncSkravle,updateFmUi,loadSkravle,loadKs1,loadAri,ensureSkrAudio,ensureKs1Audio,ensureAriAudio,playSkravle,playKs1,playAri}=C;
const hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,light=c=>c.ty>=8;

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
      const cr=C.CORNERS?.[p.corner];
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
    const scKey=p.id==='ronja'?'lovebakken':p.id==='ari'?'lokka':p.id==='kari'?'gronland_hq':p.id==='monica'?'litteraturhuset':p.id==='olli'?'olli_toyentorg':p.id==='dehli'?'plaza':p.id==='drevdal'?'vip_club':p.id==='ostli'||p.id==='vibeke'?'akersgata':p.id==='sturla'?'blindern':p.id==='preben'||p.id==='astrid'||p.id==='baby'?'vice':'vaterland';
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
    olli_toyentorg:['#070d16','#132234','#60a5fa','#f59e0b'],
    meet_eup86:['#0b0820','#1c1438','#00f0ff','#fb923c'],
    meet_litfeud:['#0e0a12','#241920','#f59e0b','#60a5fa'],
    meet_plazalift:['#050b16','#0e233a','#38bdf8','#f59e0b'],
    meet_vipmelon:['#120718','#280f30','#f472b6','#4ade80'],
    meet_svartpress:['#070e13','#11241d','#eab308','#37d67a'],
    shift:['#070b14','#131e32','#e8b23a','#3d9bff'],
    front:['#080f14','#14261e','#22c55e','#e8b23a'],
    guild:['#090712','#1c112c','#a855f7','#e8b23a'],
    heist:['#070a14','#161e34','#3d9bff','#ef4444'],
    workshop:['#070d17','#10243a','#38bdf8','#e8b23a']}[kind]||['#070b14','#121d2e','#e8b23a','#3d9bff'];
  bg.addColorStop(0,pal[0]);bg.addColorStop(.62,pal[1]);bg.addColorStop(1,'#05070c');
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  // Volumetric lamp cone
  const lx=kind==='akersgata'||kind==='meet_svartpress'?185:kind==='jordal'?340:510,lg=g.createRadialGradient(lx,18,6,lx,62,230);
  lg.addColorStop(0,pal[2]+'55');lg.addColorStop(.55,pal[3]+'18');lg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=lg;g.fillRect(0,0,W,H);
  // Oslo skyline / window frame & diagonal midnight rain streaks (clear summer night in 1986 Vice!)
  g.fillStyle='rgba(5,8,15,.72)';
  for(let i=0;i<11;i++){const bw=38+(i*19)%34,bh=34+(i*29)%62;g.fillRect(i*64-8,H-bh-22,bw,bh+22)}
  if(kind!=='vice'&&kind!=='meet_eup86'){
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
  }else if(kind==='olli_toyentorg'){
    // Tøyen Torg & Brugata midnight: orange T-bane sign, wet plaza bench & open spiral notebook of lowercase fragments
    g.fillStyle='#ec700c';g.beginPath();g.roundRect(216,28,44,44,8);g.fill();
    g.fillStyle='#fff';g.font='900 26px Overpass,sans-serif';g.fillText('T',230,60);
    g.fillStyle='#e2e8f0';g.font='800 14px Overpass,sans-serif';g.fillText('TØYEN · BRUGATA',270,55);
    g.fillStyle='#f8fafc';g.beginPath();g.roundRect(418,44,170,84,5);g.fill();
    g.strokeStyle='#60a5fa';g.lineWidth=1.8;g.strokeRect(418,44,170,84);
    g.fillStyle='#334155';for(let k=0;k<6;k++)g.fillRect(414,52+k*12,8,3);
    g.fillStyle='#0f172a';g.font='700 11px Overpass,sans-serif';
    g.fillText('da vi var unge',434,66);
    g.fillStyle='#475569';for(let k=0;k<4;k++)g.fillRect(434,76+k*11,132-(k%2)*28,2.5);
  }else if(kind==='meet_eup86'){
    // Aker Brygge marina: compact sky-blue VW e-Up! (2%) connected by glowing 30m orange extension cord to Preben's 1986 Scarab yacht
    g.fillStyle='#38bdf8';g.beginPath();g.roundRect(148,74,108,42,10);g.fill();
    g.fillStyle='#0f172a';g.fillRect(166,80,68,16);beginPathArc(g,172,118,10);beginPathArc(g,234,118,10);
    g.fillStyle='#ef4444';g.font='900 12px Overpass,sans-serif';g.fillText('2% e-Up!',162,67);
    g.fillStyle='#f8fafc';g.beginPath();g.moveTo(418,108);g.lineTo(626,86);g.lineTo(598,122);g.lineTo(436,122);g.closePath();g.fill();
    g.strokeStyle='#ff2a85';g.lineWidth=3;g.beginPath();g.moveTo(432,108);g.lineTo(612,92);g.stroke();
    g.fillStyle='#00f0ff';g.font='900 12px Overpass,sans-serif';g.fillText('SCARAB ’86',488,80);
    g.strokeStyle='#fb923c';g.lineWidth=3.4;g.beginPath();g.moveTo(254,98);g.bezierCurveTo(318,136,368,62,434,104);g.stroke();
    g.fillStyle='#fde047';beginPathArc(g,434,104,4.5);
  }else if(kind==='meet_litfeud'){
    // Litteraturhuset steps: lowercase spiral notebook vs. Brage hardcover, red-LED recorder & crossed-out gold semicolon
    g.fillStyle='#f8fafc';g.beginPath();g.roundRect(164,52,134,74,4);g.fill();
    g.fillStyle='#0f172a';g.font='700 11px Overpass,sans-serif';g.fillText('da vi var unge',178,74);
    g.fillStyle='#64748b';for(let k=0;k<3;k++)g.fillRect(178,86+k*10,96-(k%2)*22,2.5);
    g.fillStyle='#78350f';g.beginPath();g.roundRect(322,46,84,82,4);g.fill();
    g.strokeStyle='#fbbf24';g.lineWidth=1.8;g.strokeRect(322,46,84,82);
    g.fillStyle='#fde68a';g.font='900 11px Overpass,sans-serif';g.fillText('BRAGE',343,72);
    g.fillStyle='#1e293b';g.beginPath();g.roundRect(428,74,46,52,5);g.fill();
    g.fillStyle='#ef4444';beginPathArc(g,451,86,4);
    g.strokeStyle='#f59e0b';g.lineWidth=4;g.beginPath();g.moveTo(504,116);g.lineTo(582,48);g.stroke();
    g.fillStyle='#fde68a';g.font='900 28px Georgia,serif';g.fillText(';',596,94);
    g.strokeStyle='#ef4444';g.lineWidth=2.6;g.beginPath();g.moveTo(588,70);g.lineTo(618,100);g.stroke();
  }else if(kind==='meet_plazalift'){
    // Oslo Plaza 34-floor glass tower, suspended exterior glass lift cab, Dehli's stopwatch & Paragraf's NDA
    g.fillStyle='#0b192c';g.fillRect(452,10,108,122);g.strokeStyle='#38bdf8';g.lineWidth=1.6;g.strokeRect(452,10,108,122);
    g.strokeStyle='rgba(56,189,248,.35)';for(let y=24;y<126;y+=14){g.beginPath();g.moveTo(454,y);g.lineTo(558,y);g.stroke()}
    g.strokeStyle='#94a3b8';g.lineWidth=2;g.beginPath();g.moveTo(436,12);g.lineTo(436,130);g.stroke();
    g.fillStyle='#fef08a';g.fillRect(422,28,24,30);g.strokeStyle='#38bdf8';g.strokeRect(422,28,24,30);
    g.fillStyle='#0f172a';g.fillRect(426,38,5,16);g.fillRect(436,41,6,13);
    g.strokeStyle='#f59e0b';g.lineWidth=2.5;g.beginPath();g.arc(218,78,26,0,7);g.stroke();
    g.beginPath();g.moveTo(218,78);g.lineTo(218,60);g.moveTo(218,78);g.lineTo(232,84);g.stroke();
    g.fillStyle='#f8fafc';g.fillRect(286,62,82,58);g.fillStyle='#0f172a';g.font='900 13px Overpass,sans-serif';g.fillText('NDA 34F',298,88);
  }else if(kind==='meet_vipmelon'){
    // Youngstorget velvet rope, sliced 12 kg watermelon & twin 15-inch Løkka subwoofer cones
    g.fillStyle='#1e1b2e';g.beginPath();g.roundRect(164,38,136,88,8);g.fill();
    g.strokeStyle='#c084fc';g.lineWidth=2;g.strokeRect(164,38,136,88);
    for(const cx of[202,262]){g.strokeStyle='#e879f9';g.lineWidth=2.4;g.beginPath();g.arc(cx,82,22,0,7);g.stroke();g.fillStyle='#a855f7';beginPathArc(g,cx,82,8)}
    g.fillStyle='#16a34a';g.beginPath();g.arc(386,88,36,0,Math.PI,false);g.closePath();g.fill();
    g.fillStyle='#fb7185';g.beginPath();g.arc(386,88,29,0,Math.PI,false);g.closePath();g.fill();
    g.fillStyle='#0f172a';for(const[sx,sy]of[[372,98],[386,104],[400,98],[379,110],[394,109]])beginPathArc(g,sx,sy,2);
    g.fillStyle='#e8b23a';for(const sx of[456,536,616]){g.fillRect(sx-2,80,4,48);beginPathArc(g,sx,78,4.5)}
    g.strokeStyle='#e11d48';g.lineWidth=3.2;g.beginPath();g.moveTo(456,86);g.quadraticCurveTo(496,110,536,86);g.quadraticCurveTo(576,110,616,86);g.stroke();
  }else if(kind==='meet_svartpress'){
    // Akersgata 55 press gate: yellow Svart Humor foam mic, green 501 whistle waves & flustered Deputy Chief cap
    g.fillStyle='#14261f';g.fillRect(458,24,154,62);g.strokeStyle='#34d399';g.lineWidth=1.8;g.strokeRect(458,24,154,62);
    g.fillStyle='#fde68a';g.font='800 11px Overpass,sans-serif';g.fillText('AKERSGATA 55 · 04:25',472,44);
    g.fillStyle='#060a0e';beginPathArc(g,508,64,9);g.fillRect(498,73,20,13);beginPathArc(g,556,64,9);g.fillRect(546,73,20,13);
    g.strokeStyle='#cbd5e1';g.lineWidth=4;g.beginPath();g.moveTo(188,124);g.lineTo(232,82);g.stroke();
    g.fillStyle='#eab308';beginPathArc(g,244,70,18);
    g.fillStyle='#0f172a';g.font='900 8px Overpass,sans-serif';g.fillText('SVART',230,73);
    g.strokeStyle='#37d67a';g.lineWidth=2;for(let r=16;r<=36;r+=10){g.beginPath();g.arc(290,72,r,-.6,.6);g.stroke()}
    g.fillStyle='#1e3a8a';g.beginPath();g.roundRect(352,62,64,22,5);g.fill();
    g.fillStyle='#0f172a';g.fillRect(344,82,72,6);g.fillStyle='#fbbf24';beginPathArc(g,384,72,5);
  }else{
    // Headlights & blue/amber strobe reflection through rainy windshield
    g.fillStyle='rgba(56,189,248,.24)';g.beginPath();g.arc(465,78,34,0,7);g.fill();
    g.fillStyle='rgba(232,178,58,.28)';g.beginPath();g.arc(535,84,28,0,7);g.fill();
    g.strokeStyle='rgba(241,245,249,.22)';g.lineWidth=2;g.beginPath();g.arc(340,148,118,Math.PI*1.12,Math.PI*1.88);g.stroke();
  }
  return cv;
}
function beginPathArc(g,x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fill()}

function openSturlaDoorCard(forceWho,onBack){
  ensureSturlaDoorState();
  const who=forceWho==='lie'||forceWho==='borgli'?forceWho:mem.pActs.sturlaDoor==='borgli'?'borgli':'lie';
  if(mem.persona==='yousef'&&!C.Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(!st.playing||S.mode==='free'))openSturlaDoorCard(who,onBack)});return true}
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
        el('p','rules',isLie?'Stepping out of Sturla Haugsgjerd’s flat, you nearly collide in the doorway with actor and medical doctor Anders Danielsen Lie. A folded, ink-wet Gold Op-Ed protrudes from his coat while blister packs of addictive prescription sedatives and a blue-stamped doctor’s pad sit on Sturla’s hallway table — Hedda paid in midnight romance and Yousef in unpaid hash, while Dr. Lie paid Sturla’s gold pen straight off his prescription pad.':'Right in Sturla Haugsgjerd’s doorway you bump shoulders with film director Kristoffer Borgli, tucking a thick brass-bradded Gold Screenplay («et gullmanus») under his arm. Fresh from Sturla’s gold fountain pen, it turns Oslo’s vainest midnight climbers, prescription-pad columnists and Tjuvholmen narcissists into three acts of lacerating festival satire.'));
      const box=el('div','choiceBox'),grid=el('div','choiceBtns'),db=el('button','cbtn'+(paid?' on':''));db.type='button';
      box.append(
        el('strong','',tr(isLie?'Doorway Understanding · Keep the Prescription-Pad Op-Ed Quiet':'Doorway Script Consultant · Feed Oslo Dirt into the Gold Screenplay')),
        el('p','',tr(isLie?'Promise not to tell Akersgata or the Board of Health how Dr. Lie paid Sturla for tomorrow’s razor-sharp culture op-ed.':'Trade anonymous midnight street observations for a consultant cut on Borgli & Sturla’s new gold screenplay.')));
      db.append(
        el('b','',(paid?'✓ ':'')+tr(isLie?'Keep Quiet About the Addictive Meds & Gold Op-Ed':'Sell Oslo Street Notes for Borgli’s Gold Screenplay')),
        el('small','',tr(isLie?(paid?'Hush bonus claimed (+38 000 kr) · Clinical Calm unlocked & Oslo district heat halved':'+38 000 kr discreet doctor-actor hush fee, +5 Streetwise, unlocks Clinical Calm & halves Oslo district heat'):(paid?'Script fee claimed (+40 000 kr) · +6 Streetwise, +3 Signal & Oslo district heat halved':'+40 000 kr A24/NFI script consultant cut, +6 Streetwise, +3 Signal & halves Oslo district heat'))));
      db.onclick=()=>{claimSturlaDoorDeal(who);draw()};
      grid.append(db);box.append(grid);c.append(box);
      if(mem.persona==='yousef'&&C.Talk){
        const kb=C.Talk.buildYousefKritaBox(who,draw,closeIt);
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

const MEETUP_TALK_LBL={
  yousef:'Ask Yousef Hadaoui …',preben:'Ask Preben «Pastell» …',olli:'Ask Olli Løvstad …',sturla:'Ask Sturla Haugsgjerd …',
  monica:'Ask Maja Granlund …',ronja:'Ask Hedda Bjerke Tangen …',dehli:'Ask Lars Dehli …',ring:'Ask Kjell T. Ring …',
  peder:'Ask Peder Paragraf …',ari:'Ask Ari Bajgora …',drevdal:'Ask Gaute Drevdal …',omar:'Ask KingSkurkOne …',
  ostli:'Ask Kjetil Østli …',vibeke:'Ask Vibeke Vika …'};

function openMeetupCard(id,onBack){
  ensureMeetupState();
  const m=NOIR_MEETUPS.find(x=>x.id===id)||NOIR_MEETUPS[0];
  if(mem.persona==='yousef'&&!C.Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(!st.playing||S.mode==='free'))openMeetupCard(m.id,onBack)});return true}
  if(mem.talk&&Array.isArray(mem.talk.topics)&&!mem.talk.topics.includes('kollisjon'))mem.talk.topics.push('kollisjon');
  if(G.meetup?.id===m.id)G.meetup.talked=true;
  keep();
  if(st.playing){st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}}
  const closeIt=()=>{if(onBack){onBack();return}card(null);if(st.playing){st.hold=false;G.hubCd=4.5}};
  const draw=()=>{
    const picked=mem.pActs.meetups?.[m.id]||'',paid=!!mem.pActs.meetupPaid?.[m.id],ran=!!mem.pActs.meetupRun?.[m.id],t0=performance.now();
    const idx=Math.max(0,NOIR_MEETUPS.findIndex(x=>x.id===m.id)),nxt=NOIR_MEETUPS[(idx+1)%NOIR_MEETUPS.length];
    card(c=>{
      c.classList.remove('boardCard');
      c.append(
        renderNoirSceneCanvas('meet_'+m.id),
        el('p','over',m.over),
        el('h2','',m.title),
        el('p','ask',m.ask),
        el('p','rules',m.rules));
      const box=el('div','choiceBox'),grid=el('div','choiceBtns');
      box.append(el('strong','',tr(m.boxTitle)),el('p','',tr(m.boxSub)));
      for(const opt of[m.optA,m.optB]){
        const on=picked===opt.id,b=el('button','cbtn'+(on?' on':''));b.type='button';
        b.append(el('b','',(on?'✓ ':'')+tr(opt.n)),el('small','',tr(on&&paid?opt.doneSub:opt.sub)));
        b.onclick=()=>{claimMeetupChoice(m.id,opt.id);draw()};
        grid.append(b);
      }
      box.append(grid);c.append(box);
      if(mem.persona==='yousef'&&C.Talk){
        const kTarget=m.talk1==='yousef'?m.talk2:m.talk1;
        const kb=C.Talk.buildYousefKritaBox(kTarget,draw,closeIt);
        if(kb)c.append(kb);
      }
      const B=el('div','btns'),
        go=el('button','pri'),
        sw=el('button','sec',`${tr('Next Oslo Collision')}: ${tr(nxt.tag)}`),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec',onBack?'Back':'Back to the street');
      go.append(el('kbd','','Enter'),el('span','',m.runBtn));
      go.onclick=()=>startMeetupRun(m.id);
      sw.onclick=()=>{if(st.playing&&S.mode==='free')spawnMeetup(nxt.id,true);openMeetupCard(nxt.id,onBack)};
      sh.onclick=()=>shareNoirHash('hub=meet_'+m.id);
      cl.onclick=closeIt;
      B.append(go);
      if(ran){
        const fp=el('button','sec','Print Akersgata Front Page');
        fp.onclick=()=>openFrontPage(buildMeetupStory(m.id),()=>openMeetupCard(m.id,onBack));
        B.append(fp);
      }
      const seen=new Set();
      for(const tid of[m.talk1,m.talk2,...(m.extraTalk||[])]){
        if(!tid||seen.has(tid)||tid===mem.persona||!MEETUP_TALK_LBL[tid])continue;
        seen.add(tid);
        const tk=el('button','sec',MEETUP_TALK_LBL[tid]);
        tk.onclick=()=>openTalkWith(tid,()=>openMeetupCard(m.id,onBack));
        B.append(tk);
      }
      B.append(sw,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){startMeetupRun(m.id);return true}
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
      el('p','over',m==='nattings'?'St. Hanshaugen · 03:42 AM · Yousef Hadaoui':m==='sex'?'St. Hanshaugen · 04:38 AM · Hedda Bjerke Tangen':'Blindern Metadata · 04:38 AM · Hedda Bjerke Tangen'),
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

function openRonjaDjCard(){
  if(st.playing)st.hold=true;
  const closeIt=()=>{card(null);if(st.playing)st.hold=false};
  const t0=performance.now();
  card(c=>{
    c.classList.remove('boardCard');
    c.append(
      renderNoirSceneCanvas('vip_club'),
      el('p','over','Torggata Loft & Youngstorget VIP Booth · 02:35 AM · Hedda Bjerke Tangen'),
      el('h2','','Resident VIP DJ · Gaute’s Velvet Booth'),
      el('p','ask','−10 Honor · +6 Streetwise · +4 Signal · +42 000 kr Cash + 10 000 kr/min DJ Fee'),
      el('p','rules','Crimson neon bleeds through the blinds of Gaute Drevdal’s Torggata loft before you step behind the Youngstorget VIP decks at 02:35 AM. Gaute thinks he just booked Oslo’s coolest dark-techno resident; he never notices the tiny packet-sniffer tucked under the Pioneer mixer scraping every Tjuvholmen financier and Løvebakken advisor behind his velvet rope.'));
    const B=el('div','btns'),
      go=el('button','pri'),
      cl=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Spin 02:30 VIP Set (Retrieve Guestlist USB)'));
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
      el('p','ask','−12 Honor · +6 Streetwise · +4 Stealth · −25% All-Oslo District Heat & +148 000 kr Cassette Drop'),
      el('p','rules','Years before you took the Chief Editor’s chair in Akersgata 55, a PST wiretap on Arfan Bhatti recorded your voice after midnight. You told the board it was deep-cover source work — and tonight Deputy Chief Aslak Henlegg pulled the unredacted cassette to blackmail Akersgata off Fjordvask. Take the Akersgata Press GT to the Bankplassen dead-drop before rival reporters reach the tape and lock it in your safe!'));
    const B=el('div','btns'),
      go=el('button','pri'),
      cl=el('button','sec','Back to the street');
    go.append(el('kbd','','Enter'),el('span','','Secure the Bhatti PST Cassette Drop'));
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

// ---------- In-world Oslo Location Hubs (Grønland Basement, Akersgata 55, Tinghuset, Løvebakken, Aker Brygge ’86, Vaterland Night Guild, Oslo S, Line 0 corners, 10 Heists, 4 Fronts & 4 Workshops)
function openDossierCard(onBack){
  if(st.playing)st.hold=true;
  const closeIt=()=>{if(onBack){onBack();return}card(null);st.hold=false;G.hubCd=4};
  const hList=isFemalePersona?.()?femaleHeistsFor():HEISTS;
  let clearedH=0;for(const h of hList)if(mem.heists[h.id])clearedH++;
  const clearedW=C.Wire?C.Wire.clearedCount():Object.keys(mem.wire?.done||{}).length,totW=C.Wire?C.Wire.boardChapters?.().length||C.Wire.CHAPTERS.length:39;
  const pCur=curPersona();
  const t0=performance.now();
  card(c=>{
    c.append(
      renderNoirSceneCanvas('gronland_hq'),
      el('p','over','Grønland Basement · Case File'),
      el('h2','','Oslo Noir Dossier'),
      el('p','ask',`${tr('Playing as')}: ${tr(pCur.short)} · ${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Fronts')}: +${kr(frontYield()+ronjaColumnYield()+ronjaDjYield()+hannahFameYield()+babyDanceYield()+(olliRoyaltyYield?.()||0)+vibekePressYield()+yousefNffYield())}/min`));
    if(mem.persona==='yousef'){
      const yb=buildYousefGigBox(()=>openDossierCard(onBack),false,closeIt);
      if(yb)c.append(yb);
    }else if(mem.persona==='vibeke'||mem.persona==='ronja'||mem.persona==='baby'||mem.persona==='olli'){
      const pSlot=el('div','');
      const fillP=t=>{
        if(!t||!pSlot.isConnected||pSlot.childElementCount)return;
        const b=mem.persona==='vibeke'?t.buildVibekeAffairBox(()=>openDossierCard(onBack)):mem.persona==='ronja'?t.buildAnneHoltBox?.(()=>openDossierCard(onBack)):mem.persona==='olli'?t.buildOlliArcBox?.(()=>openDossierCard(onBack)):t.buildBabyDanceBox?.(()=>openDossierCard(onBack));
        if(b)pSlot.append(b);
      };
      if(C.Talk)fillP(C.Talk);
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
    if(C.Talk)rpgSlot.append(C.Talk.buildRpgBox(()=>openDossierCard(onBack)));
    else ensureTalk().then(t=>{if(t&&rpgSlot.isConnected&&!rpgSlot.childElementCount)rpgSlot.append(t.buildRpgBox(()=>openDossierCard(onBack)))});
    c.append(rpgSlot);
    const sg=el('div','statGrid');
    for(const[v,l]of[
      [clearedW+' / '+totW,'Line 0 chapters'],
      [clearedH+' / '+hList.length,isFemalePersona?.()?'Character missions':'Heists cleared'],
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
  if(!C.Wire){ensureWire().then(w=>{if(w&&G.launchTok===tok&&S.mode==='free')openGronlandHub()});return}
  if(mem.persona==='yousef'&&!C.Talk){ensureTalk().then(t=>{if(t&&G.launchTok===tok&&S.mode==='free')openGronlandHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  let open=true;
  const closeIt=()=>{open=false;card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const clearedW=C.Wire?C.Wire.clearedCount():0,totW=C.Wire?C.Wire.CHAPTERS.length:39,isKari=mem.persona==='kari',isYousef=mem.persona==='yousef';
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
      if(isYousef&&C.Talk){
        const kb=C.Talk.buildYousefKritaBox('gronland_torg',draw,closeIt);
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
      bd.onclick=()=>C.Wire?.openBoard('kari',openGronlandHub);
      pb.onclick=()=>{selectPersona(isKari?'shadow':'kari',false);draw()};
      yb.onclick=()=>{selectPersona(isYousef?'shadow':'yousef',false);draw();if(mem.persona==='yousef'&&!C.Talk)ensureTalk().then(t=>{if(t&&open&&G.launchTok===tok&&S.mode==='free'&&document.body.classList.contains('carded'))draw()})};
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
        sg.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.sturla.x,C.CORNERS.sturla.y,tr('Sturla Haugsgjerd · Nattings Op-Ed'),true)};
        B.append(sg);
      }
      B.append(sp,ds,sh,cl);
      c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){C.Wire?.openBoard('kari',openGronlandHub);return true}
      };
    });
  };
  draw();
}

function openWireArcHub(actId,title,nodeId){
  if(!st.ready)return;
  const tok=G.launchTok;
  if(!C.Wire){ensureWire().then(w=>{if(w&&G.launchTok===tok&&S.mode==='free')openWireArcHub(actId,title,nodeId)});return}
  const needTalk=()=>(nodeId==='sturla'&&(mem.persona==='ronja'||mem.persona==='yousef'))||(nodeId==='ronja'&&mem.persona==='ronja')||(mem.persona==='baby'&&(nodeId==='preben'||nodeId==='ari'||nodeId==='jorgen'||nodeId==='omar'));
  if(needTalk()&&!C.Talk){ensureTalk().then(t=>{if(t&&G.launchTok===tok&&S.mode==='free')openWireArcHub(actId,title,nodeId)});return}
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
  const playMap={ronja:'Play as Hedda Bjerke Tangen',omar:'Play as KingSkurkOne',ari:'Play as Ari Bajgora',sturla:'Play as Sturla Haugsgjerd',preben:'Play as Preben «Pastell»'};
  const draw=()=>{
    const chs=C.Wire.CHAPTERS.filter(x=>x.act===actId&&(!C.Wire.visibleForPersona||C.Wire.visibleForPersona(x)));
    const nxt=chs.find(x=>!mem.wire?.done?.[x.id])||chs[0];
    const isMe=!!playMap[nodeId]&&mem.persona===nodeId;
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas(sceneKey),
        el('p','over',nodeId==='preben'?'Summer 1986 · Aker Brygge & Oslofjorden':isMe?(nodeId==='ronja'?'Bygda → Stortinget T · Playing as Hedda Bjerke Tangen':nodeId==='omar'?'Vaterland · 501 Street Code · Playing as KingSkurkOne':`${tr('Playing as')}: ${tr(curPersona().short)}`):'Line 0 · Oslo Street Contact'),
        el('h2','',title),
        el('p','dim',nodeId==='preben'?'June 1986: pastel linen jackets, Simonsen NMT-450 phones and 70 km/h offshore speedboats across neon-lit Oslofjorden.':isMe&&nodeId==='ronja'?'Discovered in a small town by Sturla Haugsgjerd, your encrypted ThinkPad is live under Stortinget T. Run H1–H3 as Oslo’s Zoe Barnes, revolver-interview Anne Holt for instant fame, or visit Sturla & Gaute after midnight.':'Choose a chapter from this storyline, or inspect the wiretap thread on Kari Spaner’s board.'));
      if(nodeId==='omar'||nodeId==='jorgen')c.append(buildChoiceBox('street_code',draw));
      if(nodeId==='ronja'){
        c.append(buildChoiceBox('whip_leak',draw));
        if(mem.persona==='ronja'&&C.Talk){const ah=C.Talk.buildAnneHoltBox?.(draw);if(ah)c.append(ah)}
        if(ronjaOpEdPrinted()){const rcb=buildRonjaCareerBox(draw,true);if(rcb)c.append(rcb)}
      }
      if(nodeId==='preben')c.append(buildChoiceBox('vice_1986',draw));
      if(mem.persona==='baby'&&(nodeId==='preben'||nodeId==='ari'||nodeId==='jorgen'||nodeId==='omar')&&C.Talk){
        const bb=C.Talk.buildBabyDanceBox?.(draw);
        if(bb)c.append(bb);
      }
      if(nodeId==='sturla'&&(mem.persona==='ronja'||mem.persona==='yousef')&&C.Talk){
        const db=C.Talk.buildSturlaDealBox(draw);
        if(db)c.append(db);
      }
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=C.Wire.isUnlocked(ch),cPay=C.Wire.payOf?C.Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');
        info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
        const meta=el('div','meta');
        meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>C.Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),go=el('button','pri'),bd=el('button','sec','The Wire Board'),sh=el('button','sec','Share corner'),cl=el('button','sec','Back to the street');
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`));
      go.onclick=()=>C.Wire.briefChapter(nxt);
      bd.onclick=()=>C.Wire.openBoard(nodeId,()=>openWireArcHub(actId,title,nodeId));
      sh.onclick=()=>shareNoirHash('hub=wire_'+(nodeId==='preben'?'vice':nodeId));
      cl.onclick=closeIt;
      B.append(go);
      if(playMap[nodeId]){
        const pb=el('button','sec',isMe?'Switch to The Shadow':playMap[nodeId]);
        pb.onclick=()=>{selectPersona(isMe?'shadow':nodeId,false);draw();if(needTalk()&&!C.Talk)ensureTalk().then(t=>{if(t&&open&&G.launchTok===tok&&S.mode==='free'&&document.body.classList.contains('carded'))draw()})};
        B.append(pb);
      }
      if(!isMe){
        const tk=el('button','sec','Ask About …');
        tk.onclick=()=>openTalkWith(nodeId,()=>openWireArcHub(actId,title,nodeId));
        B.append(tk);
      }else if(nodeId==='ronja'){
        const ah=el('button','sec','Ask Anne Holt …'),sg=el('button','sec','GPS: Sturla Haugsgjerd · Gold Op-Ed'),dg=el('button','sec','GPS: Gaute Drevdal · VIP DJ Gig');
        ah.onclick=()=>openTalkWith('holt',()=>openWireArcHub(actId,title,nodeId));
        sg.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.sturla.x,C.CORNERS.sturla.y,tr('Sturla Haugsgjerd · Gold Op-Ed'),true)};
        dg.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.drevdal.x,C.CORNERS.drevdal.y,tr('Gaute Drevdal · VIP DJ Gig'),true)};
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
      const arcMeet={preben:['eup86','Marina Clash: Yousef & Preben (e-Up! Cord) …'],sturla:['litfeud','Afterparty Feud: Olli, Maja, Hedda & Sturla …'],ronja:['litfeud','Afterparty Feud: Olli, Maja, Hedda & Sturla …'],ari:['vipmelon','VIP Queue: «Baby» & Ari’s Watermelon Crash …'],omar:['svartpress','Press Gate: Yousef & KingSkurkOne Ambush …']}[nodeId];
      if(arcMeet){
        const mb=el('button','sec',arcMeet[1]);
        mb.onclick=()=>openMeetupCard(arcMeet[0],()=>openWireArcHub(actId,title,nodeId));
        B.append(mb);
      }
      B.append(bd,sh,cl);
      c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){C.Wire.briefChapter(nxt);return true}
      };
    });
  };
  draw();
}

function openAkersgataHub(){
  if(!st.ready)return;
  const tok=G.launchTok||0;
  if(!C.Wire){ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&S.mode==='free')openAkersgataHub()});return}
  if((mem.persona==='vibeke'||mem.persona==='ronja')&&!C.Talk){ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openAkersgataHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  let open=true;
  const closeIt=()=>{open=false;card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=C.Wire?C.Wire.CHAPTERS.filter(x=>x.act===-3):[],nxt=C.Wire?.nextOstliChapter(),isOstli=mem.persona==='ostli',isVibeke=mem.persona==='vibeke';
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('akersgata'),
        el('p','over',isVibeke?'Akersgata 55 · 5th Floor Chief Editor’s Office · Playing as Vibeke Vika':'Akersgata 55 · Chief Editor’s Floor & Night Newsroom'),
        el('h2','',isVibeke?'Vibeke Vika · Chief Editor of Akersgata 55':'Vibeke Vika · Kjetil Østli vs. Aslak Nore'),
        el('p','rules','Five floors above the rotary presses in Akersgata 55, Chief Editor Vibeke Vika rules dawn’s front page while crime reporter Kjetil Østli and west-side author Aslak Nore clash over sources — and Police Command threatens to leak sealed PST wiretaps of Vika’s secret past affair with Arfan Bhatti.'),
        buildChoiceBox('press_leak',draw));
      if(isVibeke&&C.Talk){
        const vb=C.Talk.buildVibekeAffairBox(draw);
        if(vb)c.append(vb);
      }
      if(mem.persona==='ronja'&&C.Talk){
        const ah=C.Talk.buildAnneHoltBox?.(draw);
        if(ah)c.append(ah);
      }
      if(mem.persona==='yousef'){
        const yb=buildYousefGigBox(draw,false,closeIt);
        if(yb)c.append(yb);
      }
      if(chs.length){
        const list=el('div','heistList');
        for(const ch of chs){
          const rec=mem.wire?.done?.[ch.id],open=C.Wire.isUnlocked(ch),cPay=C.Wire.payOf?C.Wire.payOf(ch):ch.pay;
          const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
          const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
          const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)));if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));else if(!open)meta.append(el('span','lock',tr('Locked')));
          b.append(el('b','',ch.num),info,meta);
          b.onclick=()=>C.Wire.briefChapter(ch);
          list.append(b);
        }
        c.append(list);
      }
      const B=el('div','btns'),
        fp=el('button','pri','Print Akersgata Front Page'),
        vb=el('button','sec',isVibeke?'Switch to The Shadow':'Play as Vibeke Vika'),
        pb=el('button','sec',isOstli?'Switch to The Shadow':'Play as Kjetil Østli'),
        tk=el('button','sec','Ask Østli / Nore …'),
        mb=el('button','sec','Press Gate: Yousef & KingSkurkOne Ambush …'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      fp.onclick=()=>openFrontPage(null,openAkersgataHub);
      vb.onclick=()=>{selectPersona(isVibeke?'shadow':'vibeke',false);draw();if(mem.persona==='vibeke'&&!C.Talk)ensureTalk().then(t=>{if(t&&open&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing)&&document.body.classList.contains('carded'))draw()})};
      pb.onclick=()=>{selectPersona(isOstli?'shadow':'ostli',false);draw()};
      tk.onclick=()=>openTalkWith(mem.choices?.press_leak==='nore'||isOstli?'nore':'ostli',openAkersgataHub);
      mb.onclick=()=>openMeetupCard('svartpress',openAkersgataHub);
      sh.onclick=()=>shareNoirHash('hub=akersgata');
      B.append(fp);
      if(nxt){
        const plBtn=el('button','sec',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`);
        plBtn.onclick=()=>C.Wire.briefChapter(nxt);
        B.append(plBtn);
      }
      B.append(vb,pb);
      if(!isVibeke){
        const vt=el('button','sec','Ask Vibeke Vika …');
        vt.onclick=()=>openTalkWith('vibeke',openAkersgataHub);
        B.append(vt);
      }
      B.append(tk,mb,sh,cl);
      cl.onclick=closeIt;
      c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
}

function openTinghusetHub(){
  if(!st.ready)return;
  if(!C.Wire){const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&S.mode==='free')openTinghusetHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=C.Wire?C.Wire.CHAPTERS.filter(x=>x.act===-4):[],nxt=C.Wire?.nextPederChapter();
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
          const rec=mem.wire?.done?.[ch.id],open=C.Wire.isUnlocked(ch),cPay=C.Wire.payOf?C.Wire.payOf(ch):ch.pay;
          const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
          const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
          const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),...(rec?[el('span','done',tr('Cleared')+' · '+fmt(rec.t))]:[]));
          b.append(el('b','',ch.num),info,meta);
          b.onclick=()=>C.Wire.briefChapter(ch);
          list.append(b);
        }
        c.append(list);
      }
      const B=el('div','btns');
      if(nxt){
        const go=el('button','pri',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`);
        go.onclick=()=>C.Wire.briefChapter(nxt);B.append(go);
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
  if(!C.Wire){const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openLitteraturhusetHub()});return}
  if(mem.persona==='ronja'&&!C.Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openLitteraturhusetHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=C.Wire.CHAPTERS.filter(x=>x.act===-8),d1=chs[0],nxt=C.Wire.nextDehliChapter(),isMonica=mem.persona==='monica';
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('litteraturhuset'),
        el('p','over',isMonica?'Wergelandsveien 29 · Litteraturhuset · Playing as Maja Granlund':'Wergelandsveien 29 · Litteraturhuset'),
        el('h2','','Maja Granlund · The Key-Novel'),
        el('p','rules','Half of Litteraturhuset swears the celebrity psychologist in Maja Granlund’s Brage Prize novel is Lars Dehli from Wolfgang Wee Uncut, while old press hands swear it’s ex-Dagbladet photographer turned psychologist Richard Eriksen. Tjuvholmen is panicking over Chapter 4 — and since Granlund is a trained jurist, Peder Paragraf’s injunction failed cold.'),
        buildChoiceBox('brage_psy',draw));
      if(mem.persona==='ronja'&&C.Talk){
        const ah=C.Talk.buildAnneHoltBox?.(draw);
        if(ah)c.append(ah);
      }
      if(mem.persona==='ronja'&&ronjaOpEdPrinted()){
        const rcb=buildRonjaCareerBox(draw,true);
        if(rcb)c.append(rcb);
      }
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=C.Wire.isUnlocked(ch),cPay=C.Wire.payOf?C.Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
        const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>C.Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),
        go=el('button','pri'),
        pb=el('button','sec',isMonica?'Switch to The Shadow':'Play as Maja Granlund'),
        gp=el('button','sec','GPS: Lars Dehli · Oslo Plaza'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      const runCh=!mem.wire?.done?.d1?d1:nxt||d1;
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${runCh.num}: ${tr(runCh.n)}`));
      go.onclick=()=>C.Wire.briefChapter(runCh);
      pb.onclick=()=>{selectPersona(isMonica?'shadow':'monica',false);draw()};
      gp.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.plaza.x,C.CORNERS.plaza.y,tr('Lars Dehli · Oslo Plaza'),true)};
      sh.onclick=()=>shareNoirHash('hub=litteraturhuset');
      cl.onclick=closeIt;
      B.append(go,pb);
      if(!isMonica){
        const tk=el('button','sec','Ask Maja Granlund …');
        tk.onclick=()=>openTalkWith('monica',openLitteraturhusetHub);
        B.append(tk);
      }
      const ahBtn=el('button','sec','Ask Anne Holt …');
      ahBtn.onclick=()=>openTalkWith('holt',openLitteraturhusetHub);
      const ffBtn=el('button','sec','Ask St. Hanshaugen Novelist …');
      ffBtn.onclick=()=>openTalkWith('forfatter',openLitteraturhusetHub);
      const mb=el('button','sec','Afterparty Feud: Olli, Maja, Hedda & Sturla …');
      mb.onclick=()=>openMeetupCard('litfeud',openLitteraturhusetHub);
      B.append(ahBtn,ffBtn,mb,gp,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){C.Wire.briefChapter(runCh);return true}
      };
    });
  };
  draw();
}

function openPlazaHub(){
  if(!st.ready)return;
  if(!C.Wire||!C.Talk){const tok=G.launchTok||0;Promise.all([ensureWire(),ensureTalk()]).then(([w,t])=>{if(w&&t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openPlazaHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=C.Wire.CHAPTERS.filter(x=>x.act===-8),nxt=C.Wire.nextDehliChapter(),isDehli=mem.persona==='dehli';
    const hasMeta=isDehli||!!mem.talk?.metacog,calmOn=isMetacog(),freeMeta=C.Talk.canMetacog();
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('plaza'),
        el('p','over',isDehli?'Sonja Henies plass · Oslo Plaza · Playing as Lars Dehli':'Sonja Henies plass · Oslo Plaza Glass Lift'),
        el('h2','','Lars Dehli · Uncut & Metacognition'),
        el('p','ask',`${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Metacognitive Calm')}: ${hasMeta?(calmOn?tr('ON'):tr('OFF')):tr('Locked')}`),
        el('p','rules','Between Høyskolen Kristiania, three-hour Wolfgang Wee Uncut episodes, punk gigs and "Illegal praksis", psychologist Lars Dehli cures elevator phobia in Oslo Plaza’s 34-storey external glass lift — while Oslo debates whether Maja Granlund wrote about him or ex-Dagbladet photographer Richard Eriksen.'));
      const mb=el('button','gbtn'+(hasMeta&&calmOn?' own':''));mb.type='button';mb.style.width='100%';mb.style.margin='6px 0';
      mb.disabled=isDehli||(!hasMeta&&!freeMeta&&(mem.cash||0)<20000);
      const mInf=el('div','');
      mInf.append(
        el('span','',hasMeta?(calmOn?'Metacognitive Calm: ON':'Metacognitive Calm: OFF'):'Glass-Lift Exposure · Metacognitive Calm'),
        el('small','','Let the panic thought-train pass: −25% tailing spook & +20% faster star cooldown with lights OFF (L)'));
      mb.append(mInf,el('em','',hasMeta?(calmOn?tr('Active'):tr('Paused')):freeMeta?tr('Free'):kr(20000)));
      mb.onclick=()=>{if(hasMeta)C.Talk.toggleMetacogCalm();else C.Talk.trainMetacog();draw()};
      c.append(mb);
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=C.Wire.isUnlocked(ch),cPay=C.Wire.payOf?C.Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear D1 with Maja Granlund at Litteraturhuset first.'));
        const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>C.Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),
        go=el('button','pri'),
        pb=el('button','sec',isDehli?'Switch to The Shadow':'Play as Lars Dehli'),
        mt=el('button','sec','Glass Lift 03:15: Dehli & Kjell T. Ring …'),
        gp=el('button','sec','GPS: Maja Granlund · Litteraturhuset'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${nxt.num}: ${tr(nxt.n)}`));
      go.onclick=()=>C.Wire.briefChapter(nxt);
      pb.onclick=()=>{selectPersona(isDehli?'shadow':'dehli',false);draw()};
      mt.onclick=()=>openMeetupCard('plazalift',openPlazaHub);
      gp.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.litteratur.x,C.CORNERS.litteratur.y,tr('Maja Granlund · Litteraturhuset'),true)};
      sh.onclick=()=>shareNoirHash('hub=plaza');
      cl.onclick=closeIt;
      B.append(go,pb);
      if(!isDehli){
        const tk=el('button','sec','Ask Lars Dehli …');
        tk.onclick=()=>openTalkWith('dehli',openPlazaHub);
        B.append(tk);
      }
      B.append(mt,gp,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){C.Wire.briefChapter(nxt);return true}
      };
    });
  };
  draw();
}

function openKulturprofilHub(){
  if(!st.ready)return;
  if(!C.Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openKulturprofilHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const isDrevdal=mem.persona==='drevdal',isRonja=mem.persona==='ronja',isYousef=mem.persona==='yousef',lCost=lawyerPrice(),t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('vip_club'),
        el('p','over',isDrevdal?'Youngstorget & Torggata · VIP Backdoor · Playing as Gaute Drevdal':isRonja?'Youngstorget & Torggata · VIP DJ Booth · Playing as Hedda Bjerke Tangen':'Youngstorget & Torggata · Nightclub VIP Backdoor'),
        el('h2','','Gaute Drevdal · «Kulturprofilen»'),
        el('p','ask',`${tr('Total stash')}: ${kr(mem.cash||0)} · ${tr('Lawyer Retainer')}: ×${mem.lawyer||0} (${kr(lCost)})`),
        el('p','rules','Behind a velvet rope off Youngstorget and Torggata stands former culture editor and club kingpin Gaute Drevdal — anonymised for years across Akersgata’s crime pages simply as "Kulturprofilen". Every Tjuvholmen financier, Løvebakken advisor and cultural celebrity who partied past 03:00 is terrified of who still appears in his old VIP guestlists — while Peder Paragraf’s courthouse defence bills never stop ticking.'));
      if(isRonja&&C.Talk){
        const db=C.Talk.buildDrevdalDealBox(draw);
        if(db)c.append(db);
        const mb=C.Talk.buildHannahMdmaBox?.('drevdal',draw);
        if(mb)c.append(mb);
      }else if(isYousef&&C.Talk){
        const kb=C.Talk.buildYousefKritaBox('drevdal',draw,closeIt);
        if(kb)c.append(kb);
      }
      const B=el('div','btns'),
        pb=el('button','pri',isDrevdal?'Switch to The Shadow':'Play as Gaute Drevdal'),
        rb=el('button','sec',isRonja?'Switch to The Shadow':'Play as Hedda Bjerke Tangen'),
        mt=el('button','sec','VIP Queue: «Baby» & Ari’s Watermelon Crash …'),
        gp=el('button','sec','GPS: Peder Paragraf · Oslo Courthouse'),
        gl=el('button','sec','GPS: Maja Granlund · Litteraturhuset'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      pb.onclick=()=>{selectPersona(isDrevdal?'shadow':'drevdal',false);draw()};
      rb.onclick=()=>{selectPersona(isRonja?'shadow':'ronja',false);draw()};
      mt.onclick=()=>openMeetupCard('vipmelon',openKulturprofilHub);
      gp.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.tinghuset.x,C.CORNERS.tinghuset.y,tr('Peder Paragraf · Oslo Courthouse'),true)};
      gl.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.litteratur.x,C.CORNERS.litteratur.y,tr('Maja Granlund · Litteraturhuset'),true)};
      sh.onclick=()=>shareNoirHash('hub=vip_club');
      cl.onclick=closeIt;
      B.append(pb,rb);
      if(!isDrevdal){
        const tk=el('button','sec','Ask Gaute Drevdal …');
        tk.onclick=()=>openTalkWith('drevdal',openKulturprofilHub);
        B.append(tk);
      }
      B.append(mt,gp,gl,sh,cl);c.append(B);
      return k=>{if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}};
    });
  };
  draw();
}

function openOlliHub(){
  if(!st.ready)return;
  if(!C.Wire){const tok=G.launchTok||0;ensureWire().then(w=>{if(w&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openOlliHub()});return}
  if((mem.persona==='olli'||mem.persona==='yousef')&&!C.Talk){const tok=G.launchTok||0;ensureTalk().then(t=>{if(t&&(G.launchTok||0)===tok&&(S.mode==='free'||!st.playing))openOlliHub()});return}
  ensurePlaces();
  st.hold=true;if(pl.car){pl.vx=pl.vy=pl.om=0}
  const closeIt=()=>{card(null);st.hold=false;G.hubCd=4.5};
  const draw=()=>{
    const chs=C.Wire.CHAPTERS.filter(x=>x.act===-9),y1=chs[0],nxt=C.Wire.nextOlliChapter?.()||y1,isOlli=mem.persona==='olli',isYousef=mem.persona==='yousef';
    const t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas('olli_toyentorg'),
        el('p','over',isOlli?'Tøyen Torg & Brugata · Playing as Olli Løvstad':'Tøyen Torg & Brugata · Literary Street Storyline'),
        el('h2','','Olli Løvstad · Da vi var unge'),
        el('p','rules','At nineteen, Olli Løvstad shook all of Norway with "Da vi var unge" — raw, lowercase fragments without periods about brotherhood, kebab-kiosk nights, loss and growing up too fast between Tøyen, Grønland and Brugata. Now Booksellers’ Prize fame, Nationaltheatret producers and Deputy Chief Henlegg’s gang unit are all pulling at his notebooks — while his childhood brothers Marco and Ivor are still out in the rain.'));
      if(isOlli&&C.Talk){
        const ob=C.Talk.buildOlliArcBox?.(draw);
        if(ob)c.append(ob);
      }else if(isYousef&&C.Talk){
        const kb=C.Talk.buildYousefKritaBox('olli',draw,closeIt);
        if(kb)c.append(kb);
      }
      const list=el('div','heistList');
      for(const ch of chs){
        const rec=mem.wire?.done?.[ch.id],open=C.Wire.isUnlocked(ch),cPay=C.Wire.payOf?C.Wire.payOf(ch):ch.pay;
        const b=el('button','heist'+(ch.id===nxt?.id?' next':''));b.type='button';b.disabled=!open;
        const info=el('div','');info.append(el('strong','',open?ch.n:'Classified Lead'),el('small','',open?ch.sub:'Clear the previous chapter first.'));
        const meta=el('div','meta');meta.append(el('span','pay',kr(cPay)),el('span','heat','★'.repeat(ch.stars)+'☆'.repeat(5-ch.stars)));
        if(rec)meta.append(el('span','done',tr('Cleared')+' · '+fmt(rec.t)));
        b.append(el('b','',ch.num),info,meta);
        b.onclick=()=>C.Wire.briefChapter(ch);
        list.append(b);
      }
      c.append(list);
      const B=el('div','btns'),
        go=el('button','pri'),
        pb=el('button','sec',isOlli?'Switch to The Shadow':'Play as Olli Løvstad'),
        mt=el('button','sec','Afterparty Feud: Olli, Maja, Hedda & Sturla …'),
        gj=el('button','sec','GPS: Jørgen «Jordal» · Night Gym'),
        gl=el('button','sec','GPS: Maja Granlund · Litteraturhuset'),
        sh=el('button','sec','Share corner'),
        cl=el('button','sec','Back to the street');
      const runCh=!mem.wire?.done?.y1?y1:nxt||y1;
      go.append(el('kbd','','Enter'),el('span','',`${tr('Play')} ${runCh.num}: ${tr(runCh.n)}`));
      go.onclick=()=>C.Wire.briefChapter(runCh);
      pb.onclick=()=>{selectPersona(isOlli?'shadow':'olli',false);if(mem.persona==='olli'&&!C.Talk){ensureTalk().then(t=>{if(t&&document.body.classList.contains('carded'))draw()});return}draw()};
      mt.onclick=()=>openMeetupCard('litfeud',openOlliHub);
      gj.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.jorgen.x,C.CORNERS.jorgen.y,tr('Jørgen «Jordal» · Night Gym'),true)};
      gl.onclick=()=>{closeIt();plotGpsTo(C.CORNERS.litteratur.x,C.CORNERS.litteratur.y,tr('Maja Granlund · Litteraturhuset'),true)};
      sh.onclick=()=>shareNoirHash('hub=olli_hub');
      cl.onclick=closeIt;
      B.append(go,pb);
      if(!isOlli){
        const tk=el('button','sec','Ask Olli Løvstad …');
        tk.onclick=()=>openTalkWith('olli',openOlliHub);
        B.append(tk);
      }
      B.append(mt,gj,gl,sh,cl);c.append(B);
      return k=>{
        if(k==='Escape'&&performance.now()-t0>180){closeIt();return true}
        if(!btnFocus()&&(k==='Enter'||k==='Space')&&performance.now()-t0>240){C.Wire.briefChapter(runCh);return true}
      };
    });
  };
  draw();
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
      inf.onclick=()=>{if(st.map)O.act.map(false);const f=(C.FRONTS||[]).find(x=>'front_'+x.id===hub.id);if(f)openFrontCard(f)};
      B.append(gp,tx,inf,sh,cl);
    }else B.append(gp,tx,sh,cl);
    c.append(B);
    return k=>{if(k==='Escape'&&performance.now()-t0>180){card(null);return true}};
  });
}

function openArtistList(ch){
  const isAri=ch===6,loader=isAri?loadAri:loadKs1,idxKey=isAri?'ariIdx':'ks1Idx',playFn=isAri?playAri:playKs1;
  const over=isAri?'FM 6 · Løkka · Ari Bajgora':'FM 5 · 501 G · KingSkurkOne',whoName=isAri?'Ari Bajgora':'KingSkurkOne',toastPre=isAri?'Ari Bajgora':'501 G';
  if(C.fmListHold===null)C.fmListHold=st.hold;
  if(st.playing)st.hold=true;
  syncSkravle();
  const lTok=G.launchTok||0,fTok=C.fmTok;
  loader().then(list=>{
    if((G.launchTok||0)!==lTok||C.fmTok!==fTok){const wasHold=C.fmListHold;C.fmListHold=null;if((G.launchTok||0)===lTok&&!C.cardKeys){st.hold=st.playing?!!wasHold:false;syncSkravle()}return}
    let q='';
    const closeList=()=>{const wasHold=C.fmListHold;C.fmListHold=null;SKR.onRefresh=null;card(null);st.hold=st.playing?!!wasHold:false;syncSkravle()};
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
          const tok=++C.fmTok;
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
              const tok=++C.fmTok;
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
  if(C.fmListHold===null)C.fmListHold=st.hold;
  if(st.playing)st.hold=true;
  syncSkravle();
  const lTok=G.launchTok||0,fTok=C.fmTok;
  loadSkravle().then(eps=>{
    if((G.launchTok||0)!==lTok||C.fmTok!==fTok){const wasHold=C.fmListHold;C.fmListHold=null;if((G.launchTok||0)===lTok&&!C.cardKeys){st.hold=st.playing?!!wasHold:false;syncSkravle()}return}
    let q='';
    const closeList=()=>{const wasHold=C.fmListHold;C.fmListHold=null;SKR.onRefresh=null;card(null);st.hold=st.playing?!!wasHold:false;syncSkravle()};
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
          const tok=++C.fmTok;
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
              const tok=++C.fmTok,ci=SKR.eps.indexOf(ep),idx=ci>=0?ci:i,nNow=SKR.eps.length-idx;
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

// ---------- workshops (tuning, custom paint, full black-market gear shop, Safehouse Garage & clear stars)
function openWorkshop(s){
  ensurePlaces();s=s||C.SHOPS[0];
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

function briefHeist(h){
  if(!st.ready)return;ensurePlaces();
  if(isFemalePersona?.()&&h&&!h.female)h=femaleHeistsFor()[0]||h;
  if(!st.playing)G.unplaced=true;
  G.launchTok=(G.launchTok||0)+1;stopGpsFollow(true);
  if(He.on)He.stop();if(Fn.on())Fn.stop();
  pl.wait=pl.ride=null;pl.busy=0;document.body.classList.remove('ride','ptp');
  if(st.map)O.act.map(false);
  clearPursuit();C.Wire?.reset();G.heist=h;G.shift=null;G.spaner=null;G.vig=null;G.event=null;G.raid=null;G.gull=null;G.omar=null;G.jump=null;S.mode='hbrief';
  enter();st.hold=true;panel(null);
  if(!C.Talk)ensureTalk().then(t=>{if(t&&S.mode==='hbrief'&&G.heist===h)draw()});
  const draw=()=>{
    const rec=mem.heists[h.id],t0=performance.now();
    card(c=>{
      c.append(
        renderNoirSceneCanvas(h.female?h.scene||'lovebakken':'heist'),
        el('p','over',`${tr(h.female?h.over||'Oslo Mission':'Oslo Heist')} · ${tr(h.loc[2])} · `+'★'.repeat(h.stars)),
        el('h2','',h.n),
        el('p','ask',tr('Payout')+': '+kr(heistPayOf(h))+(rec?' · '+tr('Best time')+': '+fmt(rec.t):'')),
        el('p','rules',h.brief));
      if(C.Talk)c.append(C.Talk.buildHeistPrepBox(h,draw));
      const B=el('div','btns'),go=el('button','pri'),sh=el('button','sec','Share corner'),bk=el('button','sec','Back to the street');
      go.append(el('kbd','','Enter'),el('span','',h.female?'Start mission':'Start heist'));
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
        if(C.Talk)fillP(C.Talk);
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

return{openPersonaMatcher,renderNoirSceneCanvas,openSturlaDoorCard,openMeetupCard,openGullkronikkCard,openRonjaDjCard,openVibekeTapeCard,openDossierCard,openGronlandHub,openWireArcHub,openAkersgataHub,openTinghusetHub,openNightShiftHub,openFrontCard,openLitteraturhusetHub,openPlazaHub,openKulturprofilHub,openOlliHub,openMapPinCard,openArtistList,openKs1List,openAriList,openSkravleList,openWorkshop,briefHeist,renderFrontPageCanvas,openFrontPage};
}

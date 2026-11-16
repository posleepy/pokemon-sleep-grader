import test from "node:test";
import assert from "node:assert/strict";
await import("../data.js");
await import("../engine.js");
const D=globalThis.PSG_DATA,E=globalThis.SleepGraderEngine;

test("253 Pokémon records are complete and unique",()=>{
  assert.equal(D.pokemon.length,253);
  assert.equal(new Set(D.pokemon.map(p=>p.id)).size,253);
  for(const p of D.pokemon){assert.ok(p.frequency>0,p.id);assert.ok(p.ingredients["0"].length,p.id);assert.ok(p.skill,p.id)}
});
test("Foongus and Amoonguss match the 2026-10-05 RaenonX snapshot",()=>{
  const foongus=E.getPokemon("FOONGUS"),amoonguss=E.getPokemon("AMOONGUSS");
  assert.deepEqual({specialty:foongus.specialty,frequency:foongus.frequency,carry:foongus.carrySize,ingredient:foongus.ingredientPercentage,skill:foongus.skillPercentage},
    {specialty:"ingredient",frequency:5700,carry:12,ingredient:17.4,skill:3.5});
  assert.deepEqual({specialty:amoonguss.specialty,frequency:amoonguss.frequency,carry:amoonguss.carrySize,ingredient:amoonguss.ingredientPercentage,skill:amoonguss.skillPercentage},
    {specialty:"ingredient",frequency:3500,carry:14,ingredient:20.4,skill:4.7});
  assert.equal(foongus.skill,"ChargeStrengthSRange");
  assert.equal(E.getMaxMainSkillLevel(foongus),7);
  assert.deepEqual(amoonguss.ingredients["60"].map(x=>[x.id,x.amount]),[["TASTY_MUSHROOM",7],["FANCY_EGG",10],["SNOOZY_TOMATO",11]]);
  assert.equal(D.ingredients.TASTY_MUSHROOM.ko,"풍미버섯");
  assert.equal(D.ingredients.ROUSING_COFFEE.ko,"각성원두");
});
test("version 3.9.0 Gengar adjustment and Halloween Eevee label are current",()=>{
  const gengar=E.getPokemon("GENGAR"),halloweenEevee=E.getPokemon("EEVEE_HALLOWEEN");
  assert.equal(D.version,"2026-11-16");
  assert.equal(gengar.ingredientPercentage,16.6);
  assert.equal(halloweenEevee.ko,"이브이(핼러윈)");
  assert.equal(halloweenEevee.remainingEvolutions,0);
});
test("Cottonee and Whimsicott match the 2026-11-16 release data",()=>{
  const cottonee=E.getPokemon("COTTONEE"),whimsicott=E.getPokemon("WHIMSICOTT");
  assert.deepEqual({specialty:cottonee.specialty,frequency:cottonee.frequency,carry:cottonee.carrySize,ingredient:cottonee.ingredientPercentage,skill:cottonee.skillPercentage},
    {specialty:"ingredient",frequency:4600,carry:10,ingredient:20,skill:3.5});
  assert.deepEqual({specialty:whimsicott.specialty,frequency:whimsicott.frequency,carry:whimsicott.carrySize,ingredient:whimsicott.ingredientPercentage,skill:whimsicott.skillPercentage},
    {specialty:"ingredient",frequency:2400,carry:17,ingredient:19.9,skill:3.8});
  assert.equal(cottonee.skill,"ChargeEnergyS");
  assert.equal(D.ingredients.SNACKABLE_NUTS.ko,"한 입 너츠");
  assert.equal(D.ingredients.SNACKABLE_NUTS.value,112);
  assert.deepEqual(whimsicott.ingredients["30"].map(x=>[x.id,x.amount]),[["SNACKABLE_NUTS",5],["GLOSSY_AVOCADO",3]]);
  assert.deepEqual(whimsicott.ingredients["60"].map(x=>[x.id,x.amount]),[["SNACKABLE_NUTS",7],["GLOSSY_AVOCADO",5],["SNOOZY_TOMATO",7]]);
  assert.equal(E.analyze(E.defaultConfig("COTTONEE")).species.basisPokemon.id,"WHIMSICOTT");
  assert.equal(E.getPokemon("PIKACHU_HOLIDAY").carrySize,20);
});
test("Misdreavus and Mismagius match the 2026-10-26 release data",()=>{
  const misdreavus=E.getPokemon("MISDREAVUS"),mismagius=E.getPokemon("MISMAGIUS");
  assert.deepEqual({specialty:misdreavus.specialty,frequency:misdreavus.frequency,carry:misdreavus.carrySize,ingredient:misdreavus.ingredientPercentage,skill:misdreavus.skillPercentage},
    {specialty:"skill",frequency:2800,carry:13,ingredient:15,skill:4.7});
  assert.deepEqual({specialty:mismagius.specialty,frequency:mismagius.frequency,carry:mismagius.carrySize,ingredient:mismagius.ingredientPercentage,skill:mismagius.skillPercentage},
    {specialty:"skill",frequency:2400,carry:17,ingredient:14.2,skill:3.6});
  assert.equal(misdreavus.skill,"CookingPowerUpS");
  assert.equal(mismagius.skill,"CookingAdvanceSMysticalFire");
  assert.equal(E.getRole(misdreavus).skillName,"요리 파워 업S");
  assert.deepEqual(E.getRole(mismagius),{category:"cooking",label:"복합 요리 지원형",skillName:"매지컬플레임(요리 어드밴스S)",specialtyLabel:"스킬 타입",selectedSkill:"CookingAdvanceSMysticalFire",isVersatile:false});
  assert.equal(E.getMaxMainSkillLevel(mismagius),7);
  assert.deepEqual(mismagius.ingredients["30"].map(x=>[x.id,x.amount]),[["SOFT_POTATO",2],["ROUSING_COFFEE",2]]);
  assert.deepEqual(mismagius.ingredients["60"].map(x=>[x.id,x.amount]),[["SOFT_POTATO",4],["ROUSING_COFFEE",3],["SNOOZY_TOMATO",4]]);
  const lv1=E.metrics({...E.defaultConfig("MISMAGIUS"),mainSkillLevel:1}),lv7=E.metrics({...E.defaultConfig("MISMAGIUS"),mainSkillLevel:7});
  assert.deepEqual(lv1.mainSkillEffect,{pot:7,extraTasty:1});
  assert.deepEqual(lv7.mainSkillEffect,{pot:31,extraTasty:5});
  assert.equal(E.analyze(E.defaultConfig("MISDREAVUS")).species.basisPokemon.id,"MISMAGIUS");
});
test("helping speed and Berry Finding S affect output",()=>{
  const r=E.defaultConfig("RALTS");r.level=50;r.subskills=["REB","DSB","SEB","ERB","INVS"];const slow=E.metrics(r);r.subskills=["HSM","DSB","SEB","ERB","INVS"];assert.ok(E.metrics(r).helpsPerDay>slow.helpsPerDay);
  const s=E.defaultConfig("SCEPTILE");s.level=10;s.subskills=["REB","DSB","SEB","ERB","INVS"];const plain=E.metrics(s);s.subskills=["BFS","DSB","SEB","ERB","INVS"];const bfs=E.metrics(s);assert.equal(bfs.berryCount,plain.berryCount+1);assert.ok(bfs.berryStrengthDay>plain.berryStrengthDay);
});
test("a role-correct Ralts outranks a bad healer",()=>{
  const good={...E.defaultConfig("RALTS"),level:70,mainSkillLevel:6,natureId:"HARDY",subskills:["HB","STM","HSM","INVL","REB"]};
  const bad={...E.defaultConfig("RALTS"),level:70,mainSkillLevel:6,natureId:"NAIVE",subskills:["REB","DSB","SEB","ERB","INVS"]};
  const a=E.analyze(good),b=E.analyze(bad);assert.ok(a.current.topPct<b.current.topPct);assert.ok(a.current.topPct<15);assert.ok(b.current.topPct>85);assert.equal(a.species.basisPokemon.id,"GARDEVOIR");
});
test("representative outputs are finite",()=>{
  for(const id of["GARDEVOIR","TORTERRA","SCEPTILE","MEW","MEWTWO","FOONGUS","AMOONGUSS","MISDREAVUS","MISMAGIUS","COTTONEE","WHIMSICOTT"]){const r=E.analyze(E.defaultConfig(id));assert.ok(Number.isFinite(r.current.topPct),id)}
});
test("Mew supports every Almighty main-skill choice from RaenonX",()=>{
  assert.equal(E.versatileOptions.length,12);
  assert.equal(new Set(E.versatileOptions.map(x=>x.id)).size,12);
  const base=E.defaultConfig("MEW");
  assert.equal(base.versatileSkill,"Metronome");
  const metronome=E.metrics(base);
  const healer=E.metrics({...base,versatileSkill:"EnergyForEveryoneS"});
  const berry=E.metrics({...base,versatileSkill:"BerryBurst"});
  assert.equal(metronome.role.category,"random");
  assert.equal(healer.role.category,"healerAll");
  assert.equal(healer.role.skillName,"기력 올S");
  assert.equal(berry.role.category,"berrySkill");
  assert.equal(E.getSkillRate(metronome.pokemon,"Metronome"),4);
  assert.equal(E.getSkillRate(metronome.pokemon,"EnergyForEveryoneS"),3.37);
  assert.equal(E.getSkillRate(metronome.pokemon,"BerryBurst"),2.84);
  assert.ok(metronome.skillProcsDay>healer.skillProcsDay);
  assert.ok(healer.skillProcsDay>berry.skillProcsDay);
});
test("main-skill levels use the real Lv.6, Lv.7, and Lv.8 caps",()=>{
  const examples={RALTS:6,SCEPTILE:6,AMPHAROS:7,DARKRAI:7,MISMAGIUS:7,SABLEYE:8,LUCARIO:8,MEW:8};
  for(const [id,max] of Object.entries(examples))assert.equal(E.getMaxMainSkillLevel(id),max,id);
  for(const p of D.pokemon){
    const max=E.getMaxMainSkillLevel(p);
    assert.ok([6,7,8].includes(max),p.id+": "+max);
    const m=E.metrics({...E.defaultConfig(p.id),level:80,mainSkillLevel:99});
    assert.equal(m.maxSkillLevel,max,p.id);
    assert.equal(m.effectiveSkillLevel,max,p.id);
  }
  const gardevoir={...E.defaultConfig("GARDEVOIR"),level:70,mainSkillLevel:6,subskills:["SLUM","HB","HSM","STM","INVL"]};
  assert.equal(E.metrics(gardevoir).effectiveSkillLevel,6);
  const mew=E.defaultConfig("MEW");
  assert.ok(E.metrics({...mew,mainSkillLevel:8}).skillOutput>E.metrics({...mew,mainSkillLevel:7}).skillOutput);
  const maxed={...gardevoir,subskills:["SLUM","REB","DSB","SEB","ERB"]};
  assert.ok(E.getInsights(maxed,E.analyze(maxed)).good.some(x=>x.includes("최대 Lv.6")));
  const lower={...gardevoir,mainSkillLevel:3,subskills:["HB","HSM","STM","INVL","REB"]};
  assert.ok(E.getInsights(lower,E.analyze(lower)).bad.some(x=>x.includes("최대 Lv.6 대비")));
});
test("shortcomings react to nature, subskills, ingredients, and main-skill level",()=>{
  const base={...E.defaultConfig("RALTS"),level:70,mainSkillLevel:6,natureId:"HARDY",subskills:["HB","STM","HSM","INVL","REB"]};
  const good=E.analyze(base),goodNotes=E.getInsights(base,good).bad;
  const badNature={...base,natureId:"NAIVE"},natureNotes=E.getInsights(badNature,E.analyze(badNature)).bad;
  const badSubs={...base,subskills:["REB","DSB","SEB","ERB","INVS"]},subNotes=E.getInsights(badSubs,E.analyze(badSubs)).bad;
  const lowSkill={...base,mainSkillLevel:1},skillNotes=E.getInsights(lowSkill,E.analyze(lowSkill)).bad;
  assert.notDeepEqual(goodNotes,natureNotes);
  assert.notDeepEqual(goodNotes,subNotes);
  assert.notDeepEqual(goodNotes,skillNotes);
  assert.ok(natureNotes.some(x=>x.includes("스킬 확률 하락")));
  assert.ok(subNotes.some(x=>x.includes("스킬 확률 업")));
  assert.ok(skillNotes.some(x=>x.includes("실효 메인 스킬")));

  const torterra=E.defaultConfig("TORTERRA"),p=E.getPokemon("TORTERRA"),slot=(p.ingredients["60"]||[]);
  if(slot.length>1){
    const a={...torterra,level:80,ingredients:{...torterra.ingredients,"60":slot[0].id}},b={...torterra,level:80,ingredients:{...torterra.ingredients,"60":slot[1].id}};
    assert.notDeepEqual(E.getInsights(a,E.analyze(a)).bad,E.getInsights(b,E.analyze(b)).bad);
  }
});
test("Berry Finding S is credited on non-berry specialists without a blanket swap recommendation",()=>{
  const healer={...E.defaultConfig("GARDEVOIR"),level:70,mainSkillLevel:7,collectionHours:4,subskills:["HB","HSM","STM","BFS","STS"]};
  const impact=E.getBerryFindingImpact(healer),notes=E.getInsights(healer,E.analyze(healer));
  assert.equal(impact.berryGainPct,100);
  assert.ok(impact.berryEnergyGain>0);
  assert.ok(notes.good.some(x=>x.includes("나무열매 수 S")&&x.includes("열매 기초에너지")));
  assert.ok(notes.bad.every(x=>!x.includes("나무열매 수 S 대신")));
  const favorite=E.getBerryFindingImpact({...healer,favoriteBerry:true});
  assert.ok(Math.abs(favorite.berryEnergyGain-impact.berryEnergyGain*2)<1e-6);

  const mew={...healer,pokemonId:"MEW",versatileSkill:"BerryBurst",collectionHours:1};
  const mewImpact=E.getBerryFindingImpact(mew),plain=E.metrics({...mew,subskills:mew.subskills.map(id=>id==="BFS"?"":id)}),withBerry=E.metrics(mew);
  assert.ok(Math.abs(mewImpact.berryGainPct-50)<1e-6);
  assert.equal(withBerry.skillProcsDay,plain.skillProcsDay);
  assert.ok(E.getInsights(mew,E.analyze(mew)).good.some(x=>x.includes("메인 스킬의 발동 효과가 아닌")));

  const future={...healer,level:25};
  assert.equal(E.getBerryFindingImpact(future),null);
});
test("Berry Finding S inventory warning depends on measured impact, not species or hours alone",()=>{
  const base={...E.defaultConfig("DRAGONITE"),level:70,mainSkillLevel:6,subskills:["HB","HSM","BFS","INVL","REB"]};
  const frequent={...base,collectionHours:4},overnight={...base,collectionHours:8};
  const frequentNotes=E.getInsights(frequent,E.analyze(frequent)),overnightNotes=E.getInsights(overnight,E.analyze(overnight));
  assert.equal(E.getBerryFindingImpact(frequent).ingredientLossPct,0);
  assert.ok(E.getBerryFindingImpact(overnight).ingredientLossPct>2);
  assert.ok(frequentNotes.bad.every(x=>!x.includes("나무열매 수 S로 소지품이")));
  assert.ok(overnightNotes.bad.some(x=>x.includes("나무열매 수 S로 소지품이")&&x.includes("식재료 생산")));
  assert.ok(overnightNotes.good.some(x=>x.includes("나무열매 수 S")&&x.includes("열매 기초에너지")));
});
test("placing a subskill exchanges its slot with a duplicate even if that slot is locked",()=>{
  const original=["HB","STM","HSM","INVL","BFS"];
  const swapped=E.placeSubskill(original,0,"BFS");
  assert.deepEqual(swapped,["BFS","STM","HSM","INVL","HB"]);
  assert.deepEqual(original,["HB","STM","HSM","INVL","BFS"]);
  assert.equal(new Set(swapped).size,5);
  const c={...E.defaultConfig("RALTS"),level:25,subskills:original};
  const baseline=E.metrics(c),now=E.metrics({...c,subskills:swapped});
  assert.equal(now.berryCount,baseline.berryCount+1);
  assert.ok(now.berryStrengthDay>baseline.berryStrengthDay);
  const editLocked=E.placeSubskill(original,4,"STS");
  assert.equal(E.metrics({...c,subskills:editLocked}).berryStrengthDay,baseline.berryStrengthDay);
  assert.throws(()=>E.placeSubskill(original,5,"BFS"));
  assert.throws(()=>E.placeSubskill(original,0,"UNKNOWN"));
});
test("Helping Bonus credits four teammates rather than only personal role output",()=>{
  const base={...E.defaultConfig("GARDEVOIR"),level:25,mainSkillLevel:6,subskills:["HB","STM","INVL","HSM","REB"]};
  const without={...base,subskills:["STS",...base.subskills.slice(1)]};
  const personalOnly={...base,subskills:["HSS",...base.subskills.slice(1)]};
  assert.ok(Math.abs(E.metrics(base).teamSharedGain-4*(1/.95-1))<1e-10);
  assert.equal(E.metrics(without).teamSharedGain,0);
  assert.ok(E.rankCandidate(base).score>E.rankCandidate(without).score);
  assert.ok(E.rankCandidate(base).score>E.rankCandidate(personalOnly).score);
  assert.ok(E.rankCandidate(base).indices.team>E.rankCandidate(without).indices.team);
  const teammates={...base,teamHelpingBonus:4};
  assert.ok(Math.abs(E.metrics(teammates).teamSharedGain-4*(.8/.75-1))<1e-10);
});
test("Helping Bonus is never called a shortcoming or recommended away",()=>{
  for(const id of["GARDEVOIR","RALTS","MEW","SCEPTILE","TORTERRA"]){
    const c={...E.defaultConfig(id),level:70,mainSkillLevel:7,subskills:["HB","STM","HSM","INVL","REB"]};
    const notes=E.getInsights(c,E.analyze(c));
    assert.ok(notes.good.some(x=>x.includes("도우미 보너스")),id);
    assert.ok(notes.bad.every(x=>!x.includes("도우미 보너스 대신")),id+": "+notes.bad.join(" / "));
  }
  const locked={...E.defaultConfig("GARDEVOIR"),level:25,subskills:["STM","HSM","INVL","REB","HB"]};
  assert.ok(E.getInsights(locked,E.analyze(locked)).bad.every(x=>!x.includes("도우미 보너스 대신")));
});
test("Mew and Darkrai have no nature modifiers or nature advice",()=>{
  for(const id of["MEW","DARKRAI"]){
    const p=E.getPokemon(id),plain={...E.defaultConfig(id),level:70,natureId:"HARDY"},modified={...plain,natureId:"CALM"};
    assert.equal(E.hasNature(p),false,id);
    assert.equal(E.metrics(modified).helpsPerDay,E.metrics(plain).helpsPerDay,id);
    assert.equal(E.metrics(modified).skillProcsDay,E.metrics(plain).skillProcsDay,id);
    const a=E.analyze(plain),b=E.analyze(modified);
    assert.equal(a.current.score,b.current.score,id);
    assert.equal(a.current.topPct,b.current.topPct,id);
    const advice=E.getInsights(modified,b);
    assert.ok([...advice.good,...advice.bad].every(x=>!x.includes("성격")&&!x.includes("무보정")),id+": "+JSON.stringify(advice));
  }
  assert.equal(E.hasNature(E.getPokemon("RALTS")),true);
  const r=E.defaultConfig("RALTS");
  assert.notEqual(E.metrics({...r,natureId:"CALM"}).helpsPerDay,E.metrics(r).helpsPerDay);
});




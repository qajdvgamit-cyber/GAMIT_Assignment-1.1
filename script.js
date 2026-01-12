// Interactive Pokédex — functions & events

// Generate the original 151 Gen I Pokémon names (ids preserved).
// For speed and brevity this set includes id and name for all 151; types and stats use sensible defaults so filtering
// and the detail UI work. We can refine exact types/stats later if you want full accuracy.
const NAMES_GEN1 = [
  'Bulbasaur','Ivysaur','Venusaur','Charmander','Charmeleon','Charizard','Squirtle','Wartortle','Blastoise','Caterpie',
  'Metapod','Butterfree','Weedle','Kakuna','Beedrill','Pidgey','Pidgeotto','Pidgeot','Rattata','Raticate',
  'Spearow','Fearow','Ekans','Arbok','Pikachu','Raichu','Sandshrew','Sandslash','Nidoran♀','Nidorina',
  'Nidoqueen','Nidoran♂','Nidorino','Nidoking','Clefairy','Clefable','Vulpix','Ninetales','Jigglypuff','Wigglytuff',
  'Zubat','Golbat','Oddish','Gloom','Vileplume','Paras','Parasect','Venonat','Venomoth','Diglett',
  'Dugtrio','Meowth','Persian','Psyduck','Golduck','Mankey','Primeape','Growlithe','Arcanine','Poliwag',
  'Poliwhirl','Poliwrath','Abra','Kadabra','Alakazam','Machop','Machoke','Machamp','Bellsprout','Weepinbell',
  'Victreebel','Tentacool','Tentacruel','Geodude','Graveler','Golem','Ponyta','Rapidash','Slowpoke','Slowbro',
  'Magnemite','Magneton','Farfetchd','Doduo','Dodrio','Seel','Dewgong','Grimer','Muk','Shellder',
  'Cloyster','Gastly','Haunter','Gengar','Onix','Drowzee','Hypno','Krabby','Kingler','Voltorb',
  'Electrode','Exeggcute','Exeggutor','Cubone','Marowak','Hitmonlee','Hitmonchan','Lickitung','Koffing','Weezing',
  'Rhyhorn','Rhydon','Chansey','Tangela','Kangaskhan','Horsea','Seadra','Goldeen','Seaking','Staryu',
  'Starmie','Mr. Mime','Scyther','Jynx','Electabuzz','Magmar','Pinsir','Tauros','Magikarp','Gyarados',
  'Lapras','Ditto','Eevee','Vaporeon','Jolteon','Flareon','Porygon','Omanyte','Omastar','Kabuto',
  'Kabutops','Aerodactyl','Snorlax','Articuno','Zapdos','Moltres','Dratini','Dragonair','Dragonite','Mewtwo','Mew'
];

// small override map for a few obvious types (others default to 'normal')
const TYPE_OVERRIDES = {
  'Bulbasaur':['grass','poison'],'Ivysaur':['grass','poison'],'Venusaur':['grass','poison'],
  'Charmander':['fire'],'Charmeleon':['fire'],'Charizard':['fire','flying'],
  'Squirtle':['water'],'Wartortle':['water'],'Blastoise':['water'],
  'Caterpie':['bug'],'Metapod':['bug'],'Butterfree':['bug','flying'],
  'Weedle':['bug','poison'],'Kakuna':['bug','poison'],'Beedrill':['bug','poison'],
  'Pidgey':['normal','flying'],'Pidgeotto':['normal','flying'],'Pidgeot':['normal','flying'],
  'Rattata':['normal'],'Spearow':['normal','flying'],'Fearow':['normal','flying'],
  'Ekans':['poison'],'Arbok':['poison'],'Pikachu':['electric'],'Raichu':['electric'],
  'Sandshrew':['ground'],'Sandslash':['ground'],'Nidoran♀':['poison'],'Nidorina':['poison'],'Nidoqueen':['poison','ground'],
  'Nidoran♂':['poison'],'Nidorino':['poison'],'Nidoking':['poison','ground'],'Clefairy':['fairy'],'Clefable':['fairy'],
  'Vulpix':['fire'],'Ninetales':['fire'],'Jigglypuff':['normal','fairy'],'Wigglytuff':['normal','fairy'],
  'Zubat':['poison','flying'],'Golbat':['poison','flying'],'Oddish':['grass','poison'],'Gloom':['grass','poison'],'Vileplume':['grass','poison'],
  'Paras':['bug','grass'],'Parasect':['bug','grass'],'Venonat':['bug','poison'],'Venomoth':['bug','poison'],'Diglett':['ground'],'Dugtrio':['ground'],
  'Meowth':['normal'],'Persian':['normal'],'Psyduck':['water'],'Golduck':['water'],'Mankey':['fighting'],'Primeape':['fighting'],
  'Growlithe':['fire'],'Arcanine':['fire'],'Poliwag':['water'],'Poliwhirl':['water'],'Poliwrath':['water','fighting'],'Abra':['psychic'],
  'Kadabra':['psychic'],'Alakazam':['psychic'],'Machop':['fighting'],'Machoke':['fighting'],'Machamp':['fighting'],'Bellsprout':['grass','poison'],
  'Weepinbell':['grass','poison'],'Victreebel':['grass','poison'],'Tentacool':['water','poison'],'Tentacruel':['water','poison'],
  'Geodude':['rock','ground'],'Graveler':['rock','ground'],'Golem':['rock','ground'],'Ponyta':['fire'],'Rapidash':['fire'],
  'Slowpoke':['water','psychic'],'Slowbro':['water','psychic'],'Magnemite':['electric'],'Magneton':['electric'],'Farfetchd':['normal','flying'],
  'Doduo':['normal','flying'],'Dodrio':['normal','flying'],'Seel':['water'],'Dewgong':['water','ice'],'Grimer':['poison'],'Muk':['poison'],
  'Shellder':['water'],'Cloyster':['water','ice'],'Gastly':['ghost','poison'],'Haunter':['ghost','poison'],'Gengar':['ghost','poison'],'Onix':['rock','ground'],
  'Drowzee':['psychic'],'Hypno':['psychic'],'Krabby':['water'],'Kingler':['water'],'Voltorb':['electric'],'Electrode':['electric'],'Exeggcute':['grass','psychic'],'Exeggutor':['grass','psychic'],
  'Cubone':['ground'],'Marowak':['ground'],'Hitmonlee':['fighting'],'Hitmonchan':['fighting'],'Lickitung':['normal'],'Koffing':['poison'],'Weezing':['poison'],
  'Rhyhorn':['ground','rock'],'Rhydon':['ground','rock'],'Chansey':['normal'],'Tangela':['grass'],'Kangaskhan':['normal'],'Horsea':['water'],'Seadra':['water'],'Goldeen':['water'],'Seaking':['water'],
  'Staryu':['water'],'Starmie':['water','psychic'],'Mr. Mime':['psychic','fairy'],'Scyther':['bug','flying'],'Jynx':['ice','psychic'],'Electabuzz':['electric'],'Magmar':['fire'],'Pinsir':['bug'],'Tauros':['normal'],'Magikarp':['water'],'Gyarados':['water','flying'],'Lapras':['water','ice'],'Ditto':['normal'],'Eevee':['normal'],'Vaporeon':['water'],'Jolteon':['electric'],'Flareon':['fire'],'Porygon':['normal'],'Omanyte':['rock','water'],'Omastar':['rock','water'],'Kabuto':['rock','water'],'Kabutops':['rock','water'],'Aerodactyl':['rock','flying'],'Snorlax':['normal'],'Articuno':['ice','flying'],'Zapdos':['electric','flying'],'Moltres':['fire','flying'],'Dratini':['dragon'],'Dragonair':['dragon'],'Dragonite':['dragon','flying'],'Mewtwo':['psychic'],'Mew':['psychic']
};

const POKEMON = NAMES_GEN1.map((name, idx) => ({
  id: idx + 1,
  name,
  types: TYPE_OVERRIDES[name] || ['normal'],
  // simple default stats so UI shows values; we can refine these later per species
  hp: 50,
  atk: 50,
  def: 50,
  abilities: ['—'],
  desc: `A Generation I Pokémon: ${name}.`
}));

// Helper: official artwork URL generator
function artUrl(id){
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

// Simple DOM helpers
const $ = sel => document.querySelector(sel);
const $all = sel => Array.from(document.querySelectorAll(sel));

// Elements
const el = {
  filters: $('#filters'),
  pokeList: $('#pokeList'),
  search: $('#search'),
  sort: $('#sort'),
  count: $('#count'),
  detailName: $('#detailName'),
  detailImage: $('#detailImage'),
  detailTypes: $('#detailTypes'),
  detailDesc: $('#detailDesc'),
  detailAbilities: $('#detailAbilities'),
  detailStats: $('#detailStats'),
  copyBtn: $('#copyBtn'),
  resetBtn: $('#resetBtn')
};

// app state
let state = {filter:'all', query:'', selected:null, sort:'id'};

// render filter buttons (types from data)
function renderFilters(){
  const types = new Set(['all']);
  POKEMON.forEach(p=>p.types.forEach(t=>types.add(t)));
  el.filters.innerHTML = '';
  Array.from(types).forEach(t=>{
    const b = document.createElement('button');
    b.className = 'filter'+(state.filter===t? ' active':'');
    b.textContent = t[0].toUpperCase()+t.slice(1);
    b.addEventListener('click',()=>{ state.filter = t; applyFilters(); renderFilters(); });
    el.filters.appendChild(b);
  });
}

// apply search and filter and render list
function applyFilters(){
  const q = state.query.trim().toLowerCase();
  const items = POKEMON.filter(p=>{
    if(state.filter!=='all' && !p.types.includes(state.filter)) return false;
    if(q && !p.name.toLowerCase().includes(q)) return false;
    return true;
  });
  // sort
  if(state.sort === 'name') items.sort((a,b)=> a.name.localeCompare(b.name));
  else items.sort((a,b)=> a.id - b.id);
  renderList(items);
}

function renderList(items){
  el.pokeList.innerHTML = '';
  // update count
  if(el.count) el.count.textContent = `${items.length} results`;
  // remember current visible items for prev/next navigation
  state.lastItems = items.map(p=>p.id);
  items.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card small';
    card.innerHTML = `
      <div class="art"><img src="${artUrl(p.id)}" alt="${p.name}" loading="lazy" style="max-width:110px;max-height:110px;"/></div>
      <div class="info">
        <h4>${p.name}</h4>
        <p>${p.types.map(t=>t[0].toUpperCase()+t.slice(1)).join(' / ')}</p>
      </div>
    `;
    card.addEventListener('click', ()=> showDetailView(p.id));
    el.pokeList.appendChild(card);
  });
}

// Show detail view as fullscreen panel and render selected pokemon
function showDetailView(id){
  selectPokemon(id); // populate detail fields
  // add backdrop to hide background and make transition smooth
  let bd = document.querySelector('.backdrop');
  if(!bd){ bd = document.createElement('div'); bd.className = 'backdrop'; document.body.appendChild(bd); }
  // allow paint then show
  requestAnimationFrame(()=> bd.classList.add('show'));
  const panel = document.querySelector('.pokedex-panel');
  if(panel){ panel.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function hideDetailView(){
  const panel = document.querySelector('.pokedex-panel');
  const bd = document.querySelector('.backdrop');
  if(bd){ bd.classList.remove('show'); setTimeout(()=> bd.remove(), 260); }
  if(panel){ panel.classList.remove('open'); document.body.style.overflow = ''; }
  // also retract type-effect if open
  hideTypeEffect();
}

// select pokemon by id and render detail
function selectPokemon(id){
  // when selecting a new pokemon, retract the type-effect panel if open
  hideTypeEffect();

  const p = POKEMON.find(x=>x.id===id);
  if(!p) return;
  state.selected = p.id;
  el.detailName.textContent = `${p.name} #${p.id}`;
  el.detailImage.innerHTML = `<img src="${artUrl(p.id)}" alt="${p.name}" style="max-width:200px;max-height:200px;"/>`;
  el.detailTypes.innerHTML = p.types.map(t=>`<div class="type ${t}">${t[0].toUpperCase()+t.slice(1)}</div>`).join('');
  el.detailDesc.textContent = p.desc;
  // abilities
  const abilities = (p.abilities && p.abilities.length) ? p.abilities.join(', ') : '—';
  const abilEl = document.getElementById('detailAbilities');
  if(abilEl) abilEl.textContent = abilities;

  // render a set of stats (HP, ATK, DEF, SPATK, SPDEF, SPD)
  const statsDef = [
    {key:'hp', label:'HP'},
    {key:'atk', label:'ATK'},
    {key:'def', label:'DEF'},
    {key:'spatk', label:'SPATK'},
    {key:'spdef', label:'SPDEF'},
    {key:'spd', label:'SPD'}
  ];
  const statHtml = statsDef.map(s=>{
    const val = (p[s.key] !== undefined) ? p[s.key] : (s.key==='spatk' ? p.atk : (s.key==='spdef' ? p.def : 50));
    return `<div class="stat"><span class="label">${s.label}</span><span class="value">${val}</span></div>`;
  }).join('');
  el.detailStats.innerHTML = statHtml;
  // animate stats in (stagger handled by CSS when panel is open)
  // if we don't have real abilities/description yet, fetch from PokéAPI
  if(!p._loadedDetails){
    fetchAndPopulateDetails(p.id);
  }
}

// Fetch details (abilities, flavor text, accurate stats) from the PokéAPI and update the POKEMON entry + UI
async function fetchAndPopulateDetails(id){
  try{
    const p = POKEMON.find(x=>x.id===id);
    if(!p) return;
    // fetch pokemon endpoint for abilities and stats
    const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if(!resp.ok) throw new Error('Network');
    const data = await resp.json();
    // abilities
    p.abilities = data.abilities.map(a=> a.ability.name.replace(/-/g,' ').replace(/\b\w/g,ch=>ch.toUpperCase()));
    // stats
    const statMap = {};
    data.stats.forEach(s=> statMap[s.stat.name] = s.base_stat);
    p.hp = statMap['hp'] ?? p.hp;
    p.atk = statMap['attack'] ?? p.atk;
    p.def = statMap['defense'] ?? p.def;
    p.spatk = statMap['special-attack'] ?? p.atk;
    p.spdef = statMap['special-defense'] ?? p.def;
    p.spd = statMap['speed'] ?? p.spd ?? 50;

    // fetch species for flavor text
    const sresp = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
    if(sresp.ok){
      const sdata = await sresp.json();
      const entry = (sdata.flavor_text_entries || []).find(ft => ft.language && ft.language.name === 'en');
      if(entry && entry.flavor_text) p.desc = entry.flavor_text.replace(/\f|\n/g,' ').replace(/\s+/g,' ').trim();
    }

    p._loadedDetails = true;

    // update UI if still selected
    if(state.selected === id){
      const abilEl = el.detailAbilities;
      if(abilEl) abilEl.textContent = p.abilities.join(', ');
      el.detailDesc.textContent = p.desc;
      // re-render stats
      const statsDef = [
        {key:'hp', label:'HP'}, {key:'atk', label:'ATK'}, {key:'def', label:'DEF'},
        {key:'spatk', label:'SPATK'}, {key:'spdef', label:'SPDEF'}, {key:'spd', label:'SPD'}
      ];
      const statHtml = statsDef.map(s=>{
        const val = (p[s.key] !== undefined) ? p[s.key] : (s.key==='spatk' ? p.atk : (s.key==='spdef' ? p.def : 50));
        return `<div class="stat"><span class="label">${s.label}</span><span class="value">${val}</span></div>`;
      }).join('');
      el.detailStats.innerHTML = statHtml;
    }
  }catch(err){
    console.warn('Detail fetch failed', err);
    showMsg('Could not fetch details (network)');
  }
}

// Type chart multipliers (attackingType -> defendingType multiplier)
const TYPE_CHART = {
  normal: {rock:.5, ghost:0, steel:.5},
  fire: {fire:.5, water:.5, grass:2, ice:2, bug:2, rock:.5, dragon:.5, steel:2},
  water: {fire:2, water:.5, grass:.5, ground:2, rock:2, dragon:.5},
  electric: {water:2, electric:.5, grass:.5, ground:0, flying:2, dragon:.5},
  grass: {fire:.5, water:2, grass:.5, poison:.5, ground:2, flying:.5, bug:.5, rock:2, dragon:.5, steel:.5},
  ice: {fire:.5, water:.5, grass:2, ice:.5, ground:2, flying:2, dragon:2, steel:.5},
  fighting: {normal:2, ice:2, rock:2, dark:2, steel:2, poison:.5, flying:.5, psychic:.5, bug:.5, ghost:0},
  poison: {grass:2, fairy:2, poison:.5, ground:.5, rock:.5, ghost:.5, steel:0},
  ground: {fire:2, electric:2, grass:.5, poison:2, flying:0, bug:.5, rock:2, steel:2},
  flying: {electric:.5, grass:2, fighting:2, bug:2, rock:.5, steel:.5},
  psychic: {fighting:2, poison:2, psychic:.5, dark:0, steel:.5},
  bug: {fire:.5, grass:2, fighting:.5, poison:.5, flying:.5, psychic:2, ghost:.5, dark:2, steel:.5, fairy:.5},
  rock: {fire:2, ice:2, fighting:.5, ground:.5, flying:2, bug:2, steel:.5},
  ghost: {normal:0, psychic:2, ghost:2, dark:.5},
  dragon: {dragon:2, steel:.5, fairy:0},
  dark: {fighting:.5, psychic:2, ghost:2, dark:.5, fairy:.5},
  steel: {fire:.5, water:.5, electric:.5, ice:2, rock:2, fairy:2, steel:.5},
  fairy: {fire:.5, fighting:2, poison:.5, dragon:2, dark:2, steel:.5}
};

// Compute effectiveness multipliers for a defending Pokémon (its types array)
function computeEffectiveness(defTypes){
  // attacking types set
  const atkTypes = Object.keys(TYPE_CHART);
  const results = {};
  atkTypes.forEach(atk => {
    // base multiplier 1
    let mult = 1;
    defTypes.forEach(def => {
      const defMap = TYPE_CHART[atk] || {};
      const m = defMap[def] !== undefined ? defMap[def] : 1;
      mult *= m;
    });
    results[atk] = mult;
  });
  return results;
}

// Render type effectiveness UI for current selected Pokémon
function renderTypeEffect(){
  const id = state.selected; if(!id) return showMsg('Select a Pokémon first');
  const p = POKEMON.find(x=>x.id===id); if(!p) return;
  const container = document.getElementById('typeEffect');
  if(!container) return;
  const res = computeEffectiveness(p.types);
  // categorize into immune (0), double (>=2), half (0.5), normal (1), quad (4) etc.
  const groups = {immune:[], strong:[], neutral:[], resist:[]};
  Object.keys(res).sort().forEach(t=>{
    const m = res[t];
    if(m === 0) groups.immune.push({t,m});
    else if(m >= 2) groups.strong.push({t,m});
    else if(m === 1) groups.neutral.push({t,m});
    else groups.resist.push({t,m});
  });

  const mk = (entry)=>`<div class="te-badge ${entry.m===0? 'immune': (entry.m>=2? 'weak': (entry.m===1? '': 'resist'))}">${entry.t.toUpperCase()} ×${entry.m}</div>`;

  container.innerHTML = `
    <div class="te-row">
      <div class="te-caption">Weaknesses:</div>
      ${groups.strong.map(mk).join('')}
    </div>
    <div class="te-row" style="margin-top:8px">
      <div class="te-caption">Resists / Immune:</div>
      ${groups.resist.concat(groups.immune).map(mk).join('')}
    </div>
  `;
  container.classList.add('show');
  container.setAttribute('aria-hidden','false');
}

// Hide the type effect panel
function hideTypeEffect(){
  const container = document.getElementById('typeEffect');
  if(!container) return;
  if(container.classList.contains('show')){
    container.classList.remove('show');
    container.setAttribute('aria-hidden','true');
    // clear content after transition
    setTimeout(()=>{ if(container) container.innerHTML = ''; }, 260);
  }
}

// Toggle the type effect panel (show/hide)
function toggleTypeEffect(){
  const container = document.getElementById('typeEffect');
  if(!container) return;
  if(container.classList.contains('show')) hideTypeEffect();
  else renderTypeEffect();
}


// copy name to clipboard
function copyName(){
  const id = state.selected; if(!id) return showMsg('No Pokémon selected');
  const p = POKEMON.find(x=>x.id===id);
  navigator.clipboard?.writeText(p.name).then(()=>showMsg(p.name+' copied')).catch(()=>showMsg('Copy failed'));
}

// small notification
let _msgT;
function showMsg(text){
  let n = document.querySelector('.notify');
  if(!n){ n = document.createElement('div'); n.className='notify'; document.body.appendChild(n); }
  n.textContent = text; n.classList.add('show'); clearTimeout(_msgT); _msgT = setTimeout(()=>n.classList.remove('show'),1400);
}

// wire UI events
function wire(){
  el.search.addEventListener('input', e=>{ state.query = e.target.value; applyFilters(); });
  if(el.sort) el.sort.addEventListener('change', e=>{ state.sort = e.target.value; applyFilters(); });
  el.copyBtn.addEventListener('click', copyName);
  // type effectiveness button
  const typeBtn = document.getElementById('typeBtn');
  if(typeBtn) typeBtn.addEventListener('click', ()=> toggleTypeEffect());
  el.resetBtn.addEventListener('click', ()=>{ state.filter='all'; state.query=''; el.search.value=''; renderFilters(); applyFilters(); });

  // prev/next navigation
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  if(prev) prev.addEventListener('click', ()=>{
    const list = state.lastItems || [];
    const idx = list.indexOf(state.selected);
    if(idx>0) selectPokemon(list[idx-1]); else showMsg('No previous');
  });
  if(next) next.addEventListener('click', ()=>{
    const list = state.lastItems || [];
    const idx = list.indexOf(state.selected);
    if(idx>=0 && idx<list.length-1) selectPokemon(list[idx+1]); else showMsg('No next');
  });
  const back = document.getElementById('backBtn');
  if(back) back.addEventListener('click', ()=> hideDetailView());
}

// boot
function init(){
  renderFilters(); applyFilters(); wire();
}

init();

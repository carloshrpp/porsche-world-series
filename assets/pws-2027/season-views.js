(() => {
  const calendar2028 = [
    ['Bahrein', 'Bahrain International Circuit', '18–20 fev.', '21h'],
    ['Bathurst', 'Mount Panorama Circuit', '10–12 mar.', '14h'],
    ['Algarve', 'Autódromo Internacional do Algarve', '7–9 abr.', '14h'],
    ['Spa-Francorchamps', 'Circuit de Spa-Francorchamps', '28–30 abr.', '14h'],
    ['Hockenheim', 'Hockenheimring', '19–21 mai.', '14h'],
    ['Red Bull Ring', 'Red Bull Ring', '16–18 jun.', '14h'],
    ['Monza', 'Autodromo Nazionale Monza', '4–6 ago.', '14h'],
    ['Azerbaijão', 'Baku City Circuit', '25–27 ago.', 'A definir'],
    ['Daytona', 'Daytona International Speedway', '15–17 set.', '14h'],
    ['Sebring', 'Sebring International Raceway', '6–8 out.', '14h'],
    ['Interlagos', 'Autódromo José Carlos Pace', '27–29 out.', '14h'],
    ['Lusail', 'Lusail International Circuit', '17–19 nov.', '21h'],
  ];

  const portraits2028 = {
    9:'prestes', 38:'ye', 77:'heinrich', 98:'boccolacci', 32:'quaresmini',
    54:'sven-muller', 11:'marcal-muller', 17:'bernier',
  };
  const grid2028 = {
    'Porsche Penske Motorsport': [14, 5],
    'Manthey Racing': [25, 2],
    'AO Racing': [9, 19],
    'RS1 (Rennsport One)': [38, 11],
    'Absolute Racing': [12, 17],
    'Origine Motorsport': [77, 33],
    'Falken Motorsports': [44, 98],
    'Schumacher CLRT': [74, 32],
    'Dinamic GT': [66, 88],
    'Wright Motorsports': [20, 54],
  };

  const rookies2028 = {
    11: {no: '11', name: 'Marçal Müller', nationality: 'BRA'},
    17: {no: '17', name: 'Victor Bernier', nationality: 'FRA'},
  };

  function seasonDuos() {
    return Object.entries(grid2028).map(([team, numbers]) => [team, numbers.map(number => ({
      ...(rookies2028[number] ?? roster.find(driver => Number(driver.no) === number)),
      team,
      portrait: portraits2028[number] ? `assets/pws-2028/pilotos/${portraits2028[number]}.webp` : undefined,
    }))]);
  }

  function driverLink2028(driver) {
    return '#/2028/pilotos/' + encodeURIComponent(driver.name);
  }

  function resetSeasonStats(root, id, href) {
    const block = root.querySelector('#' + id);
    const current = block.querySelector('.driver-stats-grid>div');
    current.querySelector('h3').textContent = 'Temporada 2028';
    current.querySelectorAll('.driver-stat-cells>div').forEach(cell => {
      cell.querySelector('strong').textContent = cell.querySelector('small').textContent === 'Posição no campeonato' ? '—' : '0';
    });
    current.querySelector('a').href = href;
    current.insertAdjacentHTML('beforeend', '<p class="notice">Pré-temporada · Aguardando resultados de 2028.</p>');
  }

  function driverDirectory2028(profileLink) {
    const drivers = seasonDuos().flatMap(([, duo]) => duo);
    const driver = drivers.find(candidate => driverLink2028(candidate) === profileLink);
    if (driver) {
      const previous = roster.find(candidate => candidate.name === driver.name);
      if (!previous && !driverBios[driver.name]) driverBios[driver.name] = {text: `${driver.name} estreia na Porsche World Series em 2028 pela ${driver.team}, com o número ${driver.no}. Biografia da trajetória anterior pendente de confirmação.`};
      driverProfile(driver);
      const root = ev.querySelector('.driver-profile');
      root.querySelector('.driver-subnav>a').href = '#/2028/pilotos';
      root.querySelector('.driver-subnav').insertAdjacentHTML('beforeend', (previous ? `<a href="${driverLink(previous)}">Perfil de 2027 ›</a>` : '') + yearSelect(2028));
      root.querySelector('.driver-hero .eyebrow').textContent = 'PILOTO · TEMPORADA 2028';
      root.querySelector('.driver-hero-text p a').href = teamLink2028(driver.team);
      resetSeasonStats(root, 'driver-stats', '#/2028/classificacao/pilotos');
      const history = root.querySelector('#driver-bio h3:last-of-type');
      if (history?.nextElementSibling) history.nextElementSibling.textContent = previous ? `2027 · ${previous.team}` : `2028 · Estreia na PWS`;
      if (previous) history?.nextElementSibling?.insertAdjacentHTML('afterend', `<p>2028 · ${resEsc(driver.team)}</p>`);
      else if (history?.nextElementSibling) history.nextElementSibling.textContent = `2028 · ${driver.team} · Estreia na PWS`;
      const titles = [...root.querySelectorAll('.driver-career>div')].find(el => el.querySelector('span')?.textContent === 'Títulos mundiais');
      if (titles && driver.name === 'Fernando Alonso') titles.querySelector('strong').textContent = '1';
      return root.outerHTML;
    }

    return `<section class="section driver-list"><div class="wrap">
      <div class="section-head"><h1>Pilotos PWS 2028</h1>${yearSelect(2028)}</div>
      <div class="driver-grid">${drivers.map(driver => teamDriverCard(driver, driverLink2028(driver))).join('')}</div>
      <a class="hall-banner" href="#/pilotos/hall-da-fama"><h2>Hall da Fama PWS</h2><span class="outline">Explorar ›</span></a>
    </div></section>`;
  }

  const yearSelect = season => `<select class="season-select" aria-label="Temporada">
      <option value="2027" ${season === 2027 ? 'selected' : ''}>2027</option>
      <option value="2028" ${season === 2028 ? 'selected' : ''}>2028</option>
    </select>`;

  const sections = [
    ['calendario', 'Calendário'], ['resultados', 'Corridas'],
    ['classificacao/pilotos', 'Pilotos'], ['classificacao/equipes', 'Equipes'],
    ['classificacao/premiacoes', 'Prêmios'],
  ];

  const gpLink2028 = number => '#/2028/gp/' + number;
  const teamLink2028 = team => '#/2028/equipes/' + encodeURIComponent(team);
  const eventPhoto2028 = number => ({4:'spa',5:'hockenheim',7:'monza',8:'baku',9:'daytona',10:'sebring',11:'interlagos',12:'lusail'}[number] ? 'assets/pws-2028/gps/'+({4:'spa',5:'hockenheim',7:'monza',8:'baku',9:'daytona',10:'sebring',11:'interlagos',12:'lusail'}[number])+'.webp' : events[number-1]?.[6]);
  const eventLabel2028 = number => `GP ${resEsc(calendar2028[number-1][0])}`;

  function gpPage2028(number) {
    if(number!==8){home.hidden=true;ev.hidden=false;with28(()=>{gpPage(number);adapt28();}); const sel=ev.querySelector('#sessionSelect');if(sel)sel.onchange=()=>with28(()=>paintGPSession(number)); return;}
    const [name, circuit, weekend, time] = calendar2028[number-1];
    const banner = eventPhoto2028(number);
    showSeason2028('calendario', `<section class="gp-cover">
      ${banner ? `<img src="${resEsc(banner)}" alt="${resEsc(circuit)}">` : ''}
      <div class="wrap"><a href="#/2028/calendario">‹ Calendário 2028</a>
        <div class="eyebrow">ETAPA ${pad(number)} · ${resEsc(weekend)} DE 2028</div>
        <h1>GP ${resEsc(name)}</h1><span>${resEsc(circuit)}</span></div></section>
      <section class="section"><div class="wrap">
        <div class="section-head"><h2>Programação</h2>${yearSelect(2028)}</div>
        ${standingsTable(['Fim de semana','Corrida · horário local'], [[resEsc(weekend),time === 'A definir' ? time : 'Domingo · ' + resEsc(time)]])}
        <p class="notice">Datas propostas. Aguardando resultados da etapa.</p>
        <a class="outline" href="#/2028/resultados">Resultados da temporada ›</a>
      </div></section>`);
  }

  const duoNames = drivers => drivers.map(d =>
    `<span class="team-duo-driver">${miniPortrait(d)}<span class="team-duo-name"><i>${resEsc(d.no)}</i>${resEsc(d.name)}</span></span>`
  ).join('');

  function teamDirectory2028(link) {
    const duos = seasonDuos();
    const selected = duos.find(([team]) => teamLink2028(team) === link);
    if (selected) {
      const [team, drivers] = selected;
      teamProfile(team);
      const root = ev.querySelector('.team-profile');
      root.querySelector('.driver-subnav>a').href = '#/2028/equipes';
      root.querySelector('.driver-subnav').insertAdjacentHTML('beforeend', `<a href="${teamLink(team)}">Perfil de 2027 ›</a>` + yearSelect(2028));
      root.querySelector('.team-hero-duo').innerHTML = drivers.map(d => `<a href="${driverLink2028(d)}">${resEsc(d.name)}</a>`).join(' <span>·</span> ');
      root.querySelector('#team-drivers .team-driver-grid').innerHTML = drivers.map(d => teamDriverCard(d,driverLink2028(d))).join('');
      resetSeasonStats(root, 'team-stats', '#/2028/classificacao/equipes');
      const history = root.querySelector('#team-info h3:last-of-type');
      history?.nextElementSibling?.insertAdjacentHTML('afterend', `<p>2028 · ${drivers.map(d=>resEsc(d.name)).join(' · ')}</p>`);
      const titles = [...root.querySelectorAll('.driver-career>div')].find(el => el.querySelector('span')?.textContent === 'Títulos mundiais');
      if (titles && totals('teams')[0]?.name === team) titles.querySelector('strong').textContent = '1';
      return root.outerHTML;
    }
    return `<section class="section team-list"><div class="wrap">
      <div class="section-head"><h1>Equipes PWS 2028</h1>${yearSelect(2028)}</div>
      <div class="team-grid">${duos.map(([team,drivers]) =>
        `<a class="team-card" style="${teamStyle(team)}" href="${teamLink2028(team)}">
          <div class="team-card-head"><h2>${resEsc(team)}</h2>${mark(team)}
          <div class="team-duo">${duoNames(drivers)}</div></div>${teamCar(team)}
        </a>`).join('')}</div>
    </div></section>`;
  }

  const dates28=['20/02','12/03','09/04','30/04','21/05','18/06','06/08','27/08','17/09','08/10','29/10','19/11'];
  const eventRows28=()=>calendar2028.map((r,i)=>[r[0],r[1],i===7?'AZ':events[i][2],dates28[i],r[3]==='A definir'?'14:00':r[3].replace('h',':00'),i===7?'Asia/Baku':events[i][5],eventPhoto2028(i+1)]);
  function with28(fn){
    const e=events.slice(), d=roster.slice(), rr=rounds.slice(), results={...officialResults}, cancel=roundCancelled, pics={...portraitAssets};
    const next=eventRows28(), drivers=seasonDuos().flatMap(([,duo])=>duo);
    try {events.splice(0,events.length,...next); roster.splice(0,roster.length,...drivers); rounds.splice(0,rounds.length,...next.map(range)); Object.keys(officialResults).forEach(k=>delete officialResults[k]); roundCancelled=()=>false; drivers.forEach(d=>{if(d.portrait)portraitAssets[d.name]=d.portrait}); return fn();}
    finally {events.splice(0,events.length,...e); roster.splice(0,roster.length,...d); rounds.splice(0,rounds.length,...rr); Object.assign(officialResults,results); roundCancelled=cancel; Object.keys(portraitAssets).forEach(k=>delete portraitAssets[k]); Object.assign(portraitAssets,pics);}
  }
  function adapt28(){
    ev.querySelectorAll('a[href^="#/"]').forEach(a=>{const h=a.getAttribute('href');if(!h.startsWith('#/2028/')&&!h.includes('hall-da-fama'))a.href=h.replace('#/','#/2028/')});
    ev.querySelectorAll('.season-select').forEach(el=>{el.innerHTML='<option>2027</option><option selected>2028</option>'});
    const walker=document.createTreeWalker(ev,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;n.nodeValue=n.nodeValue.replace(/2027/g,'2028').replace(/TEMPORADA INAUGURAL/gi,'SEGUNDA TEMPORADA').replace(/Temporada inaugural/g,'Segunda temporada').replace('11 corridas disputadas.','Nenhuma corrida disputada.').replace('20/06','18/06').replace('08/08','06/08');}
    ev.querySelector('a[href*="PWS_004_Calendario_Oficial_2027"]')?.closest('p')?.remove(); const baku=ev.querySelectorAll('.event-card')[7]; if(baku)baku.querySelector('.bottom span').textContent='Domingo · 27/08 · Horário a definir ›';
    for(const id of ['standingFilter','awardFilter','resultRound','resultSession']){const el=ev.querySelector('#'+id);if(el)el.onchange=()=>{const v=encodeURIComponent(el.value);const path=location.hash.split('/');if(id==='standingFilter')location.hash='/2028/classificacao/'+path[3]+'/'+v;else if(id==='awardFilter')location.hash='/2028/classificacao/premiacoes/'+v;else if(id==='resultRound')location.hash='/2028/resultados'+(v==='0'?'':'/'+v+'/corrida');else location.hash='/2028/resultados/'+path[3]+'/'+v;};}
  }
  function seasonPage(path){
    const parts=location.hash.split('/');
    home.hidden=true;ev.hidden=false;
    with28(()=>{if(path==='calendario')calendarPage();else if(path==='resultados')resultsPage(Number(parts[3]||0),parts[4]||'corrida');else if(path==='classificacao/premiacoes')awardsPage(parts[4]||'fastest');else standingPage(path.endsWith('equipes')?'teams':'drivers',decodeURIComponent(parts[4]||'all'));adapt28();});
    window.scrollTo(0,0);
  }
  function showSeason2028(section, content) {
    home.hidden = true;
    ev.hidden = false;
    const nav = document.querySelector('nav');
    nav.classList.remove('open');
    nav.querySelectorAll('a.active').forEach(link => link.classList.remove('active'));
    nav.querySelector(`a[data-archive="#/${section}"]`)?.classList.add('active');
    ev.innerHTML = content;
    ev.querySelectorAll('[data-driver-scroll],[data-team-scroll]').forEach(b => b.onclick = () => document.getElementById(b.dataset.driverScroll || b.dataset.teamScroll)?.scrollIntoView({behavior:'smooth'}));
    window.scrollTo(0,0);
  }

  function sectionPath(hash) {
    const parts = hash.replace(/^#\/(?:2028\/)?/, '').split('/');
    if (['calendario','resultados','pilotos','equipes'].includes(parts[0])) return parts[0];
    if (parts[0] === 'classificacao' && ['equipes','premiacoes'].includes(parts[1])) return parts.slice(0,2).join('/');
    return 'classificacao/pilotos';
  }

  function showHeader(isArchive) {
    const bar = document.querySelector('.racebar .wrap>a');
    document.querySelector('header .utility span:last-child').textContent = `TEMPORADA ${isArchive ? 2027 : 2028} / PORTUGUÊS`;
    bar.href = isArchive ? '#/resultados/12/corrida' : gpLink2028(1);
    bar.innerHTML = isArchive
      ? '<div class="eyebrow">TEMPORADA 2027 ENCERRADA</div><strong>Último GP · Lusail ›</strong>'
      : '<div class="eyebrow">ETAPA 01 · TEMPORADA 2028</div><strong>GP Bahrein ›</strong>';
    window.pwsTrackZone = isArchive ? 'Asia/Qatar' : 'Asia/Bahrain';
    document.getElementById('trackName').textContent = isArchive ? 'LUSAIL' : 'BAHREIN';
    clocks();
  }

  function showHome2028() {
    home.hidden = false;
    ev.hidden = true;
    document.querySelector('nav').classList.remove('open');
    document.querySelectorAll('nav a.active').forEach(link => link.classList.remove('active'));
    document.querySelector('#inicio .preview').textContent = 'SEGUNDA TEMPORADA · 2028';
    const lead = document.getElementById('homeLead');
    lead.href = gpLink2028(1);
    lead.innerHTML = `<img src="${resEsc(eventPhoto2028(1))}" alt=""><div class="copy">
      <span class="tag">ABERTURA · 18–20 FEV. 2028</span><h1>GP Bahrein</h1><p>Bahrain International Circuit</p></div>`;
    document.getElementById('secondary').innerHTML = [
      ['#/2028/pilotos','Pilotos de 2028'], ['#/2028/equipes','Equipes de 2028'],
      ['#/2028/calendario','Calendário de 2028'], ['#/resultados','Arquivo de 2027'],
    ].map(([href,label],i) => `<a class="card" href="${href}"><img src="${[portraitAssets['Fernando Alonso'], 'assets/gt3-hero.webp',eventPhoto2028(7),eventPhoto2028(12)][i]}" alt=""><h3>${label}</h3></a>`).join('');
    document.getElementById('latest').innerHTML = '<h3>GP de abertura</h3><a href="#/2028/gp/1">Bahrein · 18–20 de fevereiro ›</a><a href="#/resultados/12/corrida">Último resultado de 2027 · Lusail ›</a>';
    document.getElementById('classificacao').hidden = false; with28(()=>render()); document.querySelectorAll('#classificacao a[href^="#/"]').forEach(a=>{if(!a.hash.startsWith('#/2028/'))a.href=a.hash.replace('#/','#/2028/')});
    document.querySelector('#calendario h2').textContent = 'Calendário 2028';
    document.getElementById('rounds').innerHTML = calendar2028.slice(0,3).map(([name,circuit,weekend],i) =>
      `<a class="round" href="${gpLink2028(i+1)}"><div><span class="eyebrow">ETAPA ${pad(i+1)} · ${resEsc(weekend)}</span>
      <h3>${flag(events[i][2])} ${resEsc(name)}</h3><span>${resEsc(circuit)} ›</span></div></a>`).join('');
    window.scrollTo(0,0);
  }

  const scheduleBase=renderSchedule; renderSchedule=function(){return location.hash.startsWith('#/2028/gp/') && events[0][3]!=='20/02' ? with28(()=>scheduleBase()) : scheduleBase();};
  calendarFlagShapes.AZ='<path fill="#00b5e2" d="M0 0h30v7H0z"/><path fill="#ef3340" d="M0 7h30v6H0z"/><path fill="#509e2f" d="M0 13h30v7H0z"/><circle cx="14" cy="10" r="2.6" fill="white"/><circle cx="15" cy="9.6" r="2.2" fill="#ef3340"/>';
  const renderArchive = route;
  route = function () {
    const hash = location.hash;
    if (!hash || hash === '#inicio' || /^#\/(fia|galeria|noticias|redacao)(?:\/|$)/.test(hash)) {
      showHeader(false);
      showHome2028();
      return;
    }
    if (hash.startsWith('#/2028/')) {
      showHeader(false);
      const gp = hash.match(/^#\/2028\/gp\/(\d+)$/);
      const round = Number(gp?.[1]);
      const path = sectionPath(hash);
      if (round >= 1 && round <= calendar2028.length) gpPage2028(round);
      else if (path === 'pilotos') showSeason2028(path, driverDirectory2028(hash));
      else if (path === 'equipes') showSeason2028(path, teamDirectory2028(hash));
      else seasonPage(gp ? 'calendario' : path);
      return;
    }
    showHeader(true);
    if (/^#\/gp\/8\/?$/.test(hash)) {
      location.replace('#/resultados/8/corrida');
      return;
    }
    renderArchive();
    if (ev.hidden) return;
    if (!ev.querySelector('.season-select')) {
      const anchor = ev.querySelector('.driver-subnav, .section-head, .gp-cover .wrap');
      anchor?.insertAdjacentHTML('beforeend', yearSelect(2027));
    }
    ev.querySelectorAll('.season-select').forEach(select => {
      if (select.options.length === 1) select.add(new Option('2028', '2028'));
    });
  };

  document.addEventListener('change', event => {
    const select = event.target;
    if (!select.matches('.season-select') || !ev.contains(select)) return;
    const gp = location.hash.match(/^#\/(?:2028\/)?gp\/(\d+)$/);
    const otherSeason = select.value === '2028';
    const path = gp ? 'calendario' : sectionPath(location.hash);
    const profile = location.hash.match(/^#\/(?:2028\/)?(pilotos|equipes)\/(.+)$/);
    if (profile && profile[2] !== 'hall-da-fama') {
      const name = decodeURIComponent(profile[2]);
      const exists = profile[1] === 'equipes' || (otherSeason ? seasonDuos().flatMap(([,d])=>d) : roster).some(d=>d.name===name);
      if (exists) { location.hash = (otherSeason ? '/2028/' : '/') + profile[1] + '/' + profile[2]; return; }
    }
    location.hash = (otherSeason ? '/2028/' : '/') + path;
  });
})();

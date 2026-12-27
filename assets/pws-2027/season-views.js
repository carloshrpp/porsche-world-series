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

  function driverDirectory2028(profileLink) {
    const drivers = seasonDuos().flatMap(([, duo]) => duo);
    const driver = drivers.find(candidate => driverLink2028(candidate) === profileLink);
    if (driver) {
      const archive = roster.some(candidate => candidate.name === driver.name)
        ? `<a href="${driverLink(driver)}">Perfil de 2027 ›</a>`
        : '';
      return `<section class="section driver-profile"><div class="wrap">
        <div class="driver-subnav"><a href="#/2028/pilotos">‹ Pilotos de 2028</a>${archive}${yearSelect(2028)}</div>
        <div class="driver-hero" style="${teamStyle(driver.team)}">
          <div class="driver-hero-text">
            <span class="eyebrow">PILOTO · TEMPORADA 2028</span>
            <h1>${resEsc(driver.name)}</h1>
            <p>${driverNation(driver)} &nbsp; | &nbsp; <a href="${teamLink2028(driver.team)}">${resEsc(driver.team)}</a> &nbsp; | &nbsp; ${resEsc(driver.no)}</p>
            ${mark(driver.team)}
          </div>
          <div class="driver-hero-number">${resEsc(driver.no)}</div>
          ${driverPortrait(driver)}
        </div>
      </div></section>`;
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
  const eventPhoto2028 = number => number === 8 ? 'assets/pws-2028/gps/baku.webp' : events[number - 1]?.[6];
  const eventLabel2028 = number => `GP ${resEsc(calendar2028[number-1][0])}`;

  function gpPage2028(number) {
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
      return `<section class="section team-profile"><div class="wrap">
        <div class="driver-subnav"><a href="#/2028/equipes">‹ Equipes de 2028</a><a href="${teamLink(team)}">Perfil de 2027 ›</a>${yearSelect(2028)}</div>
        <div class="team-card" style="${teamStyle(team)}">
          <div class="team-card-head"><h1>${resEsc(team)}</h1>${mark(team)}</div>${teamCar(team)}
        </div><h2>Pilotos de 2028</h2>
        <div class="driver-grid">${drivers.map(d => teamDriverCard(d,driverLink2028(d))).join('')}</div>
      </div></section>`;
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

  function seasonPage(path) {
    const section = path.split('/')[0];
    const sub = path.split('/')[1];
    let title;
    let content;
    if (section === 'calendario') {
      title = 'Calendário 2028';
      content = '<p class="notice">12 etapas · Datas propostas · Horários locais</p>' +
        standingsTable(['Etapa', 'Grande Prêmio', 'Circuito', 'Fim de semana', 'Corrida'], calendar2028.map((r,i) => [pad(i+1), `<a href="${gpLink2028(i+1)}">${eventLabel2028(i+1)} ›</a>`, ...r.slice(1).map(resEsc)]));
    } else if (section === 'resultados') {
      title = 'Resultados 2028';
      content = '<p class="notice">Pré-temporada · Nenhuma corrida disputada.</p>' +
        standingsTable(['Etapa', 'Grande Prêmio', 'Fim de semana', 'Resultado'], calendar2028.map((r,i) =>
          [pad(i+1), `<a href="${gpLink2028(i+1)}">${eventLabel2028(i+1)} ›</a>`, resEsc(r[2]), 'Aguardando etapa']));
    } else if (sub === 'premiacoes') {
      title = 'Premiações 2028';
      content = '<p class="notice">Aguardando os primeiros resultados de 2028 para o FedEx Fastest Lap Award e o Rolex Pole Position Award.</p>';
    } else {
      const byTeam = sub === 'equipes';
      const duos = seasonDuos();
      title = byTeam ? 'Classificação de equipes 2028' : 'Classificação de pilotos 2028';
      content = '<p class="notice">Pré-temporada · Posições a definir.</p>' + (byTeam
        ? standingsTable(['Pos.','Equipe','Pts'], duos.map(([team]) => [
          '—', `<a href="${teamLink2028(team)}">${resEsc(team)} ›</a>`, 0]))
        : standingsTable(['Pos.','Nº','Piloto','Equipe','Pts'], duos.flatMap(([team,drivers]) =>
          drivers.map(d => ['—',d.no,`<a href="${driverLink2028(d)}">${resEsc(d.name)} ›</a>`,resEsc(team),0]))));
    }
    showSeason2028(section, `<section class="result-top"><div class="wrap"><h1>${title}</h1>
      <div class="result-nav standing-nav">${yearSelect(2028)}${sections.map(([key,label]) =>
        `<a href="#/2028/${key}" ${path === key ? 'class="on" aria-current="page"' : ''}>${label}</a>`).join('')}</div>
      </div></section><section class="section"><div class="wrap">${content}</div></section>`);
  }

  function showSeason2028(section, content) {
    home.hidden = true;
    ev.hidden = false;
    const nav = document.querySelector('nav');
    nav.classList.remove('open');
    nav.querySelectorAll('a.active').forEach(link => link.classList.remove('active'));
    nav.querySelector(`a[data-archive="#/${section}"]`)?.classList.add('active');
    ev.innerHTML = content;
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
    ].map(([href,label]) => `<a class="card pws-link-card" href="${href}"><h3>${label}</h3></a>`).join('');
    document.getElementById('latest').innerHTML = '<h3>GP de abertura</h3><a href="#/2028/gp/1">Bahrein · 18–20 de fevereiro ›</a><a href="#/resultados/12/corrida">Último resultado de 2027 · Lusail ›</a>';
    document.getElementById('classificacao').hidden = true;
    document.querySelector('#calendario h2').textContent = 'Calendário 2028';
    document.getElementById('rounds').innerHTML = calendar2028.slice(0,3).map(([name,circuit,weekend],i) =>
      `<a class="round" href="${gpLink2028(i+1)}"><div><span class="eyebrow">ETAPA ${pad(i+1)} · ${resEsc(weekend)}</span>
      <h3>${resEsc(name)}</h3><span>${resEsc(circuit)} ›</span></div></a>`).join('');
    window.scrollTo(0,0);
  }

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
    location.hash = (otherSeason ? '/2028/' : '/') + path;
  });
})();

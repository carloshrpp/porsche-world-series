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

  const grid2028 = {
    'Porsche Penske Motorsport': [14, 5],
    'Manthey Racing': [25, 2],
    'AO Racing': [9, 19],
    'RS1 (Rennsport One)': [38, 544],
    'Absolute Racing': [12, 17],
    'Origine Motorsport': [77, 33],
    'Falken Motorsports': [44, 98],
    'Schumacher CLRT': [74, 32],
    'Dinamic GT': [66, 88],
    'Wright Motorsports': [20, 54],
  };

  function seasonDriver(number) {
    const existing = roster.find(driver => Number(driver.no) === number);
    return existing ?? (number === 544
      ? {no: '544', name: 'Marçal Müller', nationality: 'BRA'}
      : {no: '17', name: 'Victor Bernier', nationality: 'FRA'});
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

  function seasonPage(path) {
    const section = path.split('/')[0];
    const sub = path.split('/')[1];
    let title;
    let content;
    if (section === 'calendario') {
      title = 'Calendário 2028';
      content = '<p class="notice">12 etapas · Datas propostas · Horários locais</p>' +
        standingsTable(['Etapa', 'Grande Prêmio', 'Circuito', 'Fim de semana', 'Corrida'], calendar2028.map((r,i) => [pad(i+1), ...r.map(resEsc)]));
    } else if (section === 'resultados') {
      title = 'Resultados 2028';
      content = '<p class="notice">Pré-temporada · Nenhuma corrida disputada.</p>' +
        standingsTable(['Etapa', 'Grande Prêmio', 'Fim de semana', 'Resultado'], calendar2028.map((r,i) =>
          [pad(i+1), resEsc(r[0]), resEsc(r[2]), 'Aguardando etapa']));
    } else if (sub === 'premiacoes') {
      title = 'Premiações 2028';
      content = '<p class="notice">Aguardando os primeiros resultados de 2028 para o FedEx Fastest Lap Award e o Rolex Pole Position Award.</p>';
    } else {
      const byTeam = section === 'equipes' || sub === 'equipes';
      const directory = section === 'pilotos' || section === 'equipes';
      title = byTeam ? 'Equipes 2028' : 'Pilotos 2028';
      const duos = Object.entries(grid2028).map(([team,numbers]) => [team, numbers.map(seasonDriver)]);
      content = `<p class="notice">${directory ? 'Grid da pré-temporada · 20 pilotos e 10 equipes.' : 'Classificação de pré-temporada · Posições a definir.'}</p>`;
      if (directory) {
        const links = byTeam ? '#/2028/pilotos' : '#/2028/equipes';
        content += `<p><a class="outline" href="${links}">${byTeam ? 'Ver pilotos' : 'Ver equipes'} ›</a></p>`;
      }
      content += byTeam
        ? standingsTable(['Equipe', 'Piloto', 'Piloto', ...(!directory ? ['Pts'] : [])],
          duos.map(([team,drivers]) => [resEsc(team), ...drivers.map(d => `#${d.no} ${resEsc(d.name)}`), ...(!directory ? [0] : [])]))
        : standingsTable(['Nº', 'Piloto', 'Equipe', ...(!directory ? ['Pts'] : [])],
          duos.flatMap(([team,drivers]) => drivers.map(d => [d.no, resEsc(d.name), resEsc(team), ...(!directory ? [0] : [])])));
    }
    home.hidden = true;
    ev.hidden = false;
    const nav = document.querySelector('nav');
    nav.classList.remove('open');
    document.querySelectorAll('nav a.active').forEach(a => a.classList.remove('active'));
    const active = document.querySelector(`nav a[href="#/${section}"]`);
    active?.classList.add('active');
    ev.innerHTML = `<section class="result-top"><div class="wrap"><h1>${title}</h1>
      <div class="result-nav standing-nav">${yearSelect(2028)}${sections.map(([key,label]) =>
        `<a href="#/2028/${key}" ${path === key ? 'class="on" aria-current="page"' : ''}>${label}</a>`).join('')}</div>
      </div></section><section class="section"><div class="wrap">${content}</div></section>`;
    window.scrollTo(0,0);
  }

  function sectionPath(hash) {
    const parts = hash.replace(/^#\/(?:2028\/)?/, '').split('/');
    if (['calendario','resultados','pilotos','equipes'].includes(parts[0])) return parts[0];
    if (parts[0] === 'classificacao' && ['equipes','premiacoes'].includes(parts[1])) return parts.slice(0,2).join('/');
    return 'classificacao/pilotos';
  }

  const renderArchive = route;
  route = function () {
    if (location.hash.startsWith('#/2028/')) {
      seasonPage(sectionPath(location.hash));
      return;
    }
    renderArchive();
    if (ev.hidden) return;
    ev.querySelectorAll('.season-select').forEach(select => {
      if (select.options.length === 1) select.add(new Option('2028', '2028'));
    });
  };

  document.addEventListener('change', event => {
    const select = event.target;
    if (!select.matches('.season-select') || !ev.contains(select)) return;
    const path = sectionPath(location.hash);
    location.hash = select.value === '2028' ? '/2028/' + path : '/' + path;
  });

  document.addEventListener('click', event => {
    if (!location.hash.startsWith('#/2028/')) return;
    const link = event.target.closest('header nav a');
    const href = link?.getAttribute('href') ?? '';
    if (!/^#\/(?:calendario|resultados|classificacao|pilotos|equipes)$/.test(href)) return;
    event.preventDefault();
    location.hash = '/2028/' + sectionPath(href);
  });

  const originalGP = gpPage;
  gpPage = function (round) {
    originalGP(round);
    if (!roundCancelled(round)) return;
    const alert = document.createElement('aside');
    alert.className = 'pws-cancel-alert';
    alert.innerHTML = '<strong>GP CANCELADO</strong><p>Em 26 de agosto, chuva extrema alagou trechos do circuito. Treinos, classificação e corrida foram cancelados. A etapa ficou sem nova data e sem pontuação.</p>';
    ev.querySelector('.gp-cover .wrap').append(alert);
  };
})();

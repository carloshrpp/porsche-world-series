const alonsoHallPath = '#/pilotos/hall-da-fama/fernando-alonso';
const hallImage = (file, alt, caption = '') => `<figure class="hall-photo">
  <img src="assets/pws-2028/hall/alonso-${file}.webp" alt="${alt}" loading="lazy" decoding="async">
  ${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
const alonsoCardImage = '<img class="hall-card-photo" src="assets/pws-2028/hall/alonso-podio.webp" alt="Fernando Alonso ergue o troféu no pódio de Lusail" loading="lazy" decoding="async">';

hallPage = function () {
  ev.innerHTML = `<section class="section"><div class="wrap">
    <a href="#/pilotos">‹ Todos os pilotos</a>
    <h1>Hall da Fama PWS</h1>
    <p>Os campeões mundiais da Porsche World Series.</p>
    <div class="hall-grid"><a href="${alonsoHallPath}" class="hall-entry">
      ${alonsoCardImage}<div><span class="eyebrow">CAMPEÃO MUNDIAL · 2027</span><h2>Fernando Alonso</h2><p>Porsche Penske Motorsport · #14</p></div>
    </a></div></div></section>`;
};

function alonsoHallPage() {
  const victories = events.flatMap((event,i) => resultRows(i+1,'corrida')[0]?.driver === 'Fernando Alonso'
    ? [`<a href="#/resultados/${i+1}/corrida">${resEsc(event[0])}</a>`] : []);
  ev.innerHTML = `<article class="section hall-article"><div class="wrap">
    <a href="#/pilotos/hall-da-fama">‹ Hall da Fama</a>
    <header class="hall-title"><span class="eyebrow">CAMPEÃO MUNDIAL PWS · 2027</span>
      <h1>Fernando Alonso</h1><p class="hall-deck">O espanhol que venceu quatro corridas e deu à Porsche World Series seu primeiro campeão.</p>
    </header>
    ${hallImage('renault','Renault de Fernando Alonso na Fórmula 1')}
    <div class="hall-copy">
      <h2>De Oviedo aos títulos da Renault</h2>
      <p>Fernando Alonso nasceu em Oviedo, nas Astúrias, em 1981. Começou no kart e chegou à Fórmula 1 pela Minardi em 2001. Depois de um ano como piloto de testes da Renault, voltou ao grid com a equipe francesa em 2003. Naquele ano, venceu o GP da Hungria e conquistou a primeira vitória de um espanhol na categoria.</p>
      <p>A Renault encontrou em Alonso o piloto para disputar o campeonato com a Ferrari de Michael Schumacher. Em 2005, ele venceu sete corridas e conquistou seu primeiro título. Em 2006, defendeu a coroa contra Schumacher numa disputa que chegou à última etapa. Dois campeonatos seguidos deram dimensão ao que tinha começado em Hungaroring.</p>
    </div>
    ${hallImage('endurance','Fernando Alonso no cockpit em sua passagem pelo endurance')}
    <div class="hall-copy">
      <h2>Ferrari, Le Mans e a volta à Fórmula 1</h2>
      <p>Depois de passar pela McLaren e de voltar à Renault, Alonso chegou à Ferrari em 2010. Venceu logo na estreia pela equipe, no Bahrein. Naquele ano e em 2012, disputou o título até a última corrida. A campanha de 2012 ficou marcada pela capacidade de pontuar com regularidade em um campeonato com vários vencedores.</p>
      <p>Alonso também buscou desafios fora da Fórmula 1. Venceu as 24 Horas de Le Mans em 2018 e 2019, com a Toyota, e foi campeão mundial de endurance. Voltou à Fórmula 1 com a Alpine em 2021 e acumulou oito pódios no primeiro ano pela Aston Martin, em 2023.</p>
      <p class="hall-source">Carreira real · <a href="https://www.formula1.com/en/information/drivers-hall-of-fame-fernando-alonso.2Ig4mBh2FaPMgAMjI0bBF9">Hall da Fama da Fórmula 1</a> · <a href="https://www.formula1.com/en/drivers/fernando-alonso">Perfil oficial</a> · <a href="https://www.fiawec.com/en/news/toyota-celebrate-dream-season-in-the-wec-with-le-mans-1-2/6398">FIA WEC</a></p>
      <h2>2027 · O primeiro campeão da PWS</h2>
      <p>Na história fictícia da PWS, Alonso assumiu o #14 da Porsche Penske Motorsport ao lado de Sebastian Vettel. Abriu a temporada em quarto no Bahrein e subiu ao pódio em Bathurst. Depois de três quartos lugares seguidos entre Algarve, Spa e Hockenheim, terminou em segundo no Red Bull Ring. Chegou à pausa de verão em quarto no campeonato, com 71 pontos.</p>
    </div>
    <div class="hall-copy">
      <h2>Monza e a arrancada final</h2>
      <p>Em Monza, Alonso largou da pole, venceu e fez a volta mais rápida. Montreal foi cancelado por chuva extrema. Em Daytona, ficou em segundo atrás de Vettel e fez a melhor volta da corrida. Em Sebring, voltou à pole e venceu. Em Interlagos, ganhou a prova que o colocou no topo da classificação, com 164 pontos.</p>
      <p>Na final em Lusail, Carlos Prestes fez a pole do sábado. Alonso venceu no domingo e fez a melhor volta. Fechou o campeonato com <strong>189 pontos</strong>, 28 à frente de Harry King. A Penske também foi campeã, com 323 pontos. Dos cinco GPs disputados após a pausa de verão, Alonso venceu quatro e terminou o outro em segundo.</p>
      <p class="hall-source">Vitórias de 2027 · ${victories.join(' · ')}</p>
    </div>
    ${hallImage('gala','Fernando Alonso com o troféu do Mundial de Pilotos da PWS na gala de 2027','Recriação da gala de 2027 da Porsche World Series.') }
  </div></article>`;
}

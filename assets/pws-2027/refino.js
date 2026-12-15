/* PWS — cumulative presentation update, 2027. */
function tableDriverPic(d){return portraitAssets[d.name]?`<img class="pws-table-portrait" src="${portraitAssets[d.name]}" alt="" loading="lazy">`:''}
(()=>{
const base='assets/pws-2027/bahrein/';const pic=n=>base+'BAH_'+String(n).padStart(3,'0')+'.webp';
Object.assign(teamMarks,{'Porsche Penske Motorsport':'assets/team-marks/0.svg','AO Racing':'assets/team-marks/1.svg','Origine Motorsport':'assets/team-marks/2.svg','Falken Motorsports':'assets/team-marks/3.svg','Schumacher CLRT':'assets/team-marks/4.svg','Wright Motorsports':'assets/team-marks/5.svg'});
const rsmark='assets/pws-2027/rs1-mark.svg';teamMarks['RS1 (Rennsport One)']=rsmark;
const profilePhoto=(el,url,label)=>{if(!el||!url)return;let box=document.createElement('div');box.className='pws-profile-photo';let im=document.createElement('img');im.src=url;im.alt=label;box.append(im);el.replaceWith(box)};
const dp=driverProfile;driverProfile=function(d){dp(d);profilePhoto(ev.querySelector('#driver-bio .pws-editorial-photo, #driver-bio .driver-bio-art'),driverBios[d.name]?.photo,d.name+' · Biografia');};
const tp=teamProfile;teamProfile=function(t){tp(t);profilePhoto(ev.querySelector('#team-info .pws-editorial-photo, #team-info .team-profile-art'),teamCarAssets[t],t+' · Porsche 911 GT3 Cup');};
const origRoute=route;
function driverCell(d){return `<a class="pws-table-link" href="${driverLink(d)}">${tableDriverPic(d)}<span>${resEsc(d.name)}</span></a>`}
function teamCell(t){return `<a class="pws-table-link" href="${teamLink(t)}">${mark(t)}<span>${resEsc(t)}</span></a>`}
function decorateTables(scope){for(const table of scope.querySelectorAll('table')){const headers=[...table.querySelectorAll('thead th')].map(h=>h.textContent.trim().toLowerCase());for(const row of table.querySelectorAll('tbody tr'))for(const [i,cell] of [...row.cells].entries()){let h=headers[i],name=cell.textContent.trim();if(h==='piloto'||h==='vencedor'){let d=roster.find(x=>x.name===name||name===x.no+x.name);if(d)cell.innerHTML=driverCell(d);}else if(h==='equipe'&&teams.includes(name)){cell.innerHTML=teamCell(name);}}table.classList.add('pws-data-table');}}
const renderBase=render;render=function(){renderBase();const head=document.querySelector('#standings')?.closest('table')?.querySelector('thead tr');const rows=document.querySelector('#standings');if(!head||!rows)return;let d=tab==='drivers';head.innerHTML=d?'<th>Pos.</th><th id="namehead">Piloto</th><th>Nacionalidade</th><th id="teamhead">Equipe</th><th>Pts</th>':'<th>Pos.</th><th id="namehead">Equipe</th><th id="teamhead">Temporada</th><th>Pts</th>';let all=totals(d?'drivers':'teams');rows.innerHTML=all.slice(0,full?all.length:6).map((r,i)=>d?`<tr><td>${i+1}</td><td>${driverCell(r)}</td><td>${driverNation(r)}</td><td>${teamCell(r.team)}</td><td>${r.points}</td></tr>`:`<tr><td>${i+1}</td><td>${teamCell(r.name)}</td><td>2027</td><td>${r.points}</td></tr>`).join('');rows.closest('table').classList.add('pws-data-table');};
const schedulePaint=paintGPSession;paintGPSession=function(n){schedulePaint(n);decorateTables(ev)};
route=function(){origRoute();decorateTables(ev)};
})();

(()=>{
const covers={"fevereiro-2027": "assets/pws-2027/bahrein/BAH_030.webp", "analise-equipes-2027": "assets/pws-2027/bahrein/BAH_031.webp", "favoritos-2027": "assets/pws-2027/bahrein/BAH_032.webp", "race-week-bahrein": "assets/pws-2027/bahrein/BAH_033.webp", "expectativas-bahrein": "assets/pws-2027/bahrein/BAH_034.webp", "previa-bahrein": "assets/pws-2027/bahrein/BAH_035.webp"};
const articles=[];
const photos=[];
if(typeof editorialArticles==='undefined'||typeof photoCatalog==='undefined')throw Error('PWS: estrutura incompatível');
for(const a of editorialArticles){if(Object.hasOwn(covers,a.id))a.image=covers[a.id];}
for(const a of articles){if(!editorialArticles.some(x=>x.id===a.id))editorialArticles.unshift(a);}
for(const p of photos){if(!photoCatalog.some(x=>x.id===p.id||x.url===p.url))photoCatalog.push(p);}
refreshHome();render();route();
})();

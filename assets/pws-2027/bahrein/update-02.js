(()=>{
const articles=[];
const photos=[];
if(typeof editorialArticles==='undefined'||typeof photoCatalog==='undefined')throw Error('PWS: estrutura incompatível');
for(let i=editorialArticles.length-1;i>=0;i--){if(articles.some(x=>x.id===editorialArticles[i].id))editorialArticles.splice(i,1);}
editorialArticles.unshift(...articles.slice().reverse());
for(let i=photoCatalog.length-1;i>=0;i--){if(photos.some(x=>x.id===photoCatalog[i].id||x.url===photoCatalog[i].url))photoCatalog.splice(i,1);}
photoCatalog.push(...photos);
refreshHome();render();route();
})();

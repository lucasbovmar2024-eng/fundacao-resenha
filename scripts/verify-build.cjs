/* Verificação do pacote que efetivamente será publicado. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../_site'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html'),manifest=JSON.parse(read('site-manifest.json')),search=JSON.parse(read('search-index.json'));
assert.equal((html.match(/<script defer src=/g)||[]).length,3);assert.ok(!/<script src=/.test(html));assert.ok(html.includes('Quatro passos para entrar no universo'));assert.equal((html.match(/data-nav="/g)||[]).length,7);assert.ok(html.includes('og:image'));assert.ok(fs.existsSync(path.join(root,'compartilhar.jpg')));assert.ok(fs.existsSync(path.join(root,'favicon.svg')));
assert.equal(manifest.visit.length,4);for(const route of ['primeira-visita','plantao','historias','glossario'])assert.ok(manifest.routes[route]);
assert.ok(Object.keys(manifest.routes).length>300);assert.ok(!search.some(x=>/ar-cs-|scp-4824-mentais/.test(x.route)));assert.ok(fs.existsSync(path.join(root,'app.js')));assert.ok(fs.existsSync(path.join(root,'camera-man.png')));
// Disponibilidade não significa download: a entrada continua com só três scripts.
const sourceRoot=path.resolve(__dirname,'..');
for(const name of fs.readdirSync(sourceRoot).filter(x=>/\.(png|js)$/.test(x)))assert.ok(fs.existsSync(path.join(root,name)),'URL de compatibilidade ausente: '+name);
let images=0;const badLinks=[];
for(const [route,{file}] of Object.entries(manifest.routes)){
 assert.match(file,/^pages\/[a-f0-9]{16}\.json$/);const data=JSON.parse(read(file));assert.ok(data.html.includes('<h1'),'Heading '+route);
 const ids=new Set([...data.html.matchAll(/\bid=["']([^"']+)["']/g)].map(x=>x[1]));
 for(const [,src] of data.html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){if(/^(data:|https?:)/.test(src))continue;assert.ok(fs.existsSync(path.join(root,src.split(/[?#]/)[0])),'Image '+route+': '+src);assert.ok(!/\.png$/.test(src));images++;}
 for(const [,target] of data.html.matchAll(/href="#([^"]+)"/g))if(!manifest.routes[target]&&!ids.has(target))badLinks.push([route,target]);
}
assert.deepEqual(badLinks,[],'Broken internal links');
console.log(JSON.stringify({routes:Object.keys(manifest.routes).length,searchRecords:search.length,imageReferences:images,initialScripts:3,publicPackage:true}));

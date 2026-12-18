const fs=require('node:fs'),esbuild=require('esbuild'),path=require('path')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8').replace(/^\ufeff/,'')
const b=f=>fs.readFileSync(f).toString('base64')
const data=Object.fromEntries(['cast','stage','dove','people','memory','sky','cover','impact','rail','detail','wings','rise','cloudbanks','parcel','balcony'].map(s=>[s,b(s+'.png')]))
const book=read('docs/战斗逐句拍点.csv').trim().split(/\r?\n/).slice(1).map(x=>x.split(',').slice(2,4))
let dev=process.argv.includes('--test')
let source=read('main.js')
if(dev)source=source.replace('// DEVELOPMENT',`${read('dodge.js')} window.test={simTest,shot,start,render,go(n,k=0){audio.pause();start(n);audio.pause();let t=T(n);for(let i=0;i<k*100;i++){t+=.01;update(t,.01)}lastT=t;render(t);mode='test'},state(){return {p,N,pat,beat,mode,stringsOn,knots:knots.length,threads:bullets.filter(b=>b.command).length,turned:bullets.filter(b=>b.command?.phase>0).length,pulses:pulses.length,cutMode,cuts,scoreCount:score.map(s=>s.length),lastT,calls:gl?.info.render.calls,hits:stats?.hits,bullets:bullets.length,man,cp,connected,alive:bullets.filter(b=>b.x>=0&&b.x<480&&b.y>0&&b.y<270).length}},run(){difficulty=0;start(0);audio.pause();let modes=new Set(),frames=0;for(let t=0;t<638;t+=1/80){update(t,1/80);modes.add(pat);if(mode!=='play')throw Error('interruption '+t);if(!isFinite(p.x+p.y))throw Error(t);frames++}mode='test';return {N,frames,stats,count:modes.size}},lose(){p.inv=0;p.hp=1;hit()},context(){gl.forceContextLoss();setTimeout(()=>gl.forceContextRestore(),200)}}`)
let js=esbuild.buildSync({stdin:{contents:source,resolveDir:__dirname},bundle:true,minify:true,write:false,platform:'browser',target:'es2021',legalComments:'inline'}).outputFiles[0].text
const song=fs.existsSync('song.mp3')?'song.mp3':process.env.RAIN_AUDIO
const html=read('game.html').replace('%%ENERGY%%',()=>read('energy.json')).replace('<head>',()=>'<head><!--'+read('THREE-LICENSE.txt')+'-->').replace('%%JS%%',()=>js.replace(/<\/script/gi,'<\\/script')).replace('%%DATA%%',()=>JSON.stringify(data)).replace('%%BOOK%%',()=>JSON.stringify(book)).replace('%%MP3%%',()=>b(song))
fs.writeFileSync(dev?'dev.html':'雨停以前-暴雨重制版.html',html)
console.log('bytes',html.length,'phrases',book.length)

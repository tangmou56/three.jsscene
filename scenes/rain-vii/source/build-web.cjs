const fs = require('node:fs')
const path = require('node:path')
const esbuild = require('esbuild')
const {execFileSync} = require('node:child_process')
const {createHash} = require('node:crypto')

const source = __dirname
const target = path.resolve(process.argv[2] || path.join(__dirname, 'dist'))
const assets = path.join(target, 'assets')
fs.mkdirSync(assets, {recursive:true})
const read = name => fs.readFileSync(path.join(source,name),'utf8').replace(/^\ufeff/, '')
const version = buffer => createHash('sha256').update(buffer).digest('hex').slice(0,10)

const pack = read('pack.cjs')
const atlasNames = [...pack.match(/Object\.fromEntries\(\[(.*?)\]\.map\(s=>\[s,b/)[1].matchAll(/'([^']+)'/g)].map(item=>item[1])
const files = []
const keep = new Set(['THREE-LICENSE.txt'])
for (const id of atlasNames) {
 const input = path.join(source,id+'.png')
 const name = id+'-'+version(fs.readFileSync(input))+'.webp'
 const output = path.join(assets,name)
 if (!fs.existsSync(output)) {
  execFileSync('ffmpeg',['-v','error','-y','-i',input,'-frames:v','1','-c:v','libwebp','-quality','93','-compression_level','5',output])
 }
 keep.add(name)
 files.push({url:'assets/'+name,size:fs.statSync(output).size,image:id,type:'image/webp'})
}
fs.copyFileSync(path.join(source,'THREE-LICENSE.txt'),path.join(assets,'THREE-LICENSE.txt'))

const track = fs.readFileSync(path.join(source,'song.mp3'))
const segmentSize = 2*1024*1024
const trackVersion = version(track)
for (let offset=0,part=0;offset<track.length;offset+=segmentSize,part++) {
 const name = 'track-'+trackVersion+'-'+part+'.bin'
 const bytes = track.subarray(offset,offset+segmentSize)
 keep.add(name)
 fs.writeFileSync(path.join(assets,name),bytes)
 files.push({url:'assets/'+name,size:bytes.length,part})
}

const original = read('main.js')
const atlasLoad = original.match(/^ await Promise\.all\(Object\.keys\(DATA\)\..+$/m)[0]
const oldFailure = "init().catch(e=>{\$('load').textContent='载入失败 · '+e.message;console.error(e)})".replace('\\$','$')
if (!original.includes(oldFailure)) throw Error('Original error handler not found')
const engine = original.replace(atlasLoad,' await loadHostedAssets()')
 .replace(oldFailure,'init().catch(e=>{failHostedLoad();console.error(e)})')
const book = read('docs/战斗逐句拍点.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(',').slice(2,4))
const data = 'const HOST_FILES='+JSON.stringify(files)+',BOOK='+JSON.stringify(book)+',ENERGY='+read('energy.json')+';\n'
const bundle = esbuild.buildSync({
 stdin:{contents:data+fs.readFileSync(path.join(source, 'pages-loader.js'),'utf8').replace(/^\ufeff/,'')+'\n'+engine,resolveDir:source,sourcefile:'main.js'},
 write:false,bundle:true,minify:true,platform:'browser',target:'es2021',legalComments:'inline'
}).outputFiles[0].contents
const gameName = 'game-'+version(bundle)+'.js'
fs.writeFileSync(path.join(assets,gameName),bundle)
keep.add(gameName)
for (const name of fs.readdirSync(assets)) {
 if (keep.has(name)) continue
 if (/^(?:[a-z0-9-]+\.(?:png|webp|js|bin)|song\.mp3)$/.test(name)) fs.unlinkSync(path.join(assets,name))
}
const loader = `<div id="load" aria-labelledby="load-title">
 <section class="load-card">
  <div class="load-kicker">第七站 / 接入中</div>
  <div id="load-title">正在连接游戏</div>
  <div class="load-reading"><span id="load-hint" aria-live="polite">正在读取资源清单</span><span id="load-count">0%</span></div>
  <progress id="load-progress" max="100" value="0" aria-label="游戏资源加载进度"></progress>
  <button id="load-retry" type="button" onclick="location.reload()" hidden>重新加载</button>
 </section>
</div>`
const css = `<style>
.load-card{width:min(76%,480px);font:400 clamp(13px,2cqw,17px) "Microsoft YaHei",sans-serif;letter-spacing:0;text-align:left;color:#e3effc}
.load-kicker{font-size:.73em;letter-spacing:.18em;color:#90e3f9;margin-bottom:12px}
#load-title{font-size:1.45em;font-weight:700;margin-bottom:22px}
.load-reading{display:flex;justify-content:space-between;gap:12px;font-variant-numeric:tabular-nums;color:#c0d4e8}
#load-progress{appearance:none;width:100%;height:8px;margin-top:9px;border:0;border-radius:4px;background:#213749;color:#79def5;overflow:hidden}
#load-progress::-webkit-progress-bar{background:#213749}
#load-progress::-webkit-progress-value{background:linear-gradient(90deg,#4da5d6,#9ce6f8)}
#load-progress::-moz-progress-bar{background:#79def5}
#load-retry{margin-top:18px;background:#e3effc;color:#071322;border:0;border-radius:4px;padding:8px 14px;cursor:pointer;font:inherit}
</style>`
const bootError = "document.getElementById('load-title').textContent='连接中断';document.getElementById('load-hint').textContent='游戏脚本暂时无法下载。';document.getElementById('load-retry').hidden=false"
const html = read('game.html').replace('</head>',css+'</head>')
 .replace('<div id="load">VII　接入第七站 …</div>',loader)
 .replace('src="data:audio/mpeg;base64,%%MP3%%"','')
 .replace(/<script>const DATA=%%DATA%%.*?<\/script><script>%%JS%%<\/script>/,`<script src="assets/${gameName}" onerror="${bootError}"></script>`)
if (html.includes('%%')||!html.includes('load-progress')) throw Error('Unresolved HTML template')
fs.writeFileSync(path.join(target,'index.html'),html)
fs.writeFileSync(path.join(target,'_headers'),'/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n')
console.log('Web assets',files.length,'size',files.reduce((sum,file)=>sum+file.size,0),'game',gameName)

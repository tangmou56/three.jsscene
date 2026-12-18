const loadPanel = document.getElementById('load')
const loadBar = document.getElementById('load-progress')
const loadTitle = document.getElementById('load-title')
const loadCount = document.getElementById('load-count')
const loadHint = document.getElementById('load-hint')
const loads = new Map(HOST_FILES.map(file => [file.url, 0]))
const totalBytes = HOST_FILES.reduce((total, file) => total + file.size, 0)
const formatMB = bytes => (bytes / 1e6).toFixed(1)
let paintPending = false

function paintLoad() {
 paintPending = false
 const bytes = [...loads.values()].reduce((sum, value) => sum + value, 0)
 const percent = Math.min(100, Math.floor(bytes / totalBytes * 100))
 loadBar.value = percent
 loadCount.textContent = percent + '%'
 loadHint.textContent = formatMB(bytes) + ' / ' + formatMB(totalBytes) + ' MB'
}
function trackBytes(file, bytes) {
 loads.set(file.url, Math.min(bytes, file.size))
 if (!paintPending) {
  paintPending = true
  requestAnimationFrame(paintLoad)
 }
}
function failHostedLoad() {
 loadPanel.dataset.failed = 'true'
 loadTitle.textContent = '连接中断'
 loadHint.textContent = '部分资源暂时无法下载，请重试。'
 document.getElementById('load-retry').hidden = false
}

async function downloadHostedFile(file) {
 for (let attempt = 0; attempt < 3; attempt++) {
  const controller = new AbortController()
  let timer
  const armTimeout = () => {
   clearTimeout(timer)
   timer = setTimeout(() => controller.abort(), 18000)
  }
  try {
   armTimeout()
   const response = await fetch(file.url, { signal: controller.signal })
   if (!response.ok || !response.body) throw Error('HTTP ' + response.status)
   const reader = response.body.getReader()
   const chunks = []
   let bytes = 0
   armTimeout()
   while (true) {
    const {done, value} = await reader.read()
    if (done) break
    chunks.push(value)
    bytes += value.byteLength
    trackBytes(file, bytes)
    armTimeout()
   }
   if (bytes !== file.size) throw Error('文件接收不完整')
   return new Blob(chunks, {type: file.type})
  } catch (error) {
   controller.abort()
   trackBytes(file, 0)
   if (attempt === 2) throw Error('下载失败 ' + file.url, {cause:error})
  } finally {
   clearTimeout(timer)
  }
 }
}

async function loadHostedAssets() {
 paintLoad()
 let next = 0
 const soundtrack = []
 async function worker() {
  while (next < HOST_FILES.length) {
   const file = HOST_FILES[next++]
   const blob = await downloadHostedFile(file)
   if (file.image) {
    const im = new Image()
    const url = URL.createObjectURL(blob)
    im.src = url
    try {
     await im.decode()
     register(file.image, im)
    } finally {
     URL.revokeObjectURL(url)
    }
   } else {
    soundtrack[file.part] = blob
   }
  }
 }
 await Promise.all(Array.from({length: 5}, worker))
 paintLoad()
 loadTitle.textContent = '正在初始化游戏'
 audio.src = URL.createObjectURL(new Blob(soundtrack, {type:'audio/mpeg'}))
 await new Promise((resolve,reject) => {
  if (audio.readyState >= 1) {resolve();return}
  const deadline = setTimeout(() => reject(Error('音乐初始化超时')), 12000)
  audio.addEventListener('loadedmetadata', () => {clearTimeout(deadline);resolve()}, {once:true})
  audio.addEventListener('error', () => {clearTimeout(deadline);reject(Error('音乐解码失败'))}, {once:true})
 })
}

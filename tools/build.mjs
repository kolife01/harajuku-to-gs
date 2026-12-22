import {preview} from './paths.mjs'
import {build} from 'esbuild'
import fs from 'node:fs/promises'
import path from 'node:path'
import http from 'node:http'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const serve=process.argv.includes('--serve')
const movies={
  'walk.mp4':'Harajuku-40s.mp4','walk-720.mp4':'Harajuku-40s-mobile.mp4',
  'harajuku-2x.mp4':'Harajuku-Platform-1-to-Gs-2x-mobile.mp4',
  'chiyoda-2x.mp4':'Meijijingumae-Chiyoda-to-Gs-2x-mobile.mp4'
}
for(const key of ['harajuku','chiyoda'])movies[key+'-2x.json']=movies[key+'-2x.mp4'].replace(/\.mp4$/,'.json')
const mime={json:'application/json',jpg:'image/jpeg',webp:'image/webp',bin:'application/octet-stream',html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',mp4:'video/mp4',mp3:'audio/mpeg'}
async function bundle(dev){
  const out=await build({
    entryPoints:['src/main.js'],bundle:true,write:false,format:'iife',
    target:['es2022','safari16'],minify:!dev,define:{__DEV__:String(dev)}
  })
  return out.outputFiles[0].text
}
async function page(single=false){
  const source=await fs.readFile('index.html','utf8')
  const css=await fs.readFile('src/style.css','utf8')
  const license=await fs.readFile('node_modules/three/LICENSE','utf8')
  let script='<script src="./app.js"></script>'
  if(single){
    const bank={}
    for(const name of await fs.readdir('art')){
      const ext=path.extname(name).slice(1)
      if(!mime[ext])continue
      const bytes=await fs.readFile('art/'+name)
      bank[name]='data:'+mime[ext]+';base64,'+bytes.toString('base64')
    }
    script='<script>window.HARAJUKU_ASSETS='+JSON.stringify(bank)+'</script><script>'+ (await bundle(false)).replaceAll('</script','<\\/script')+'</script>'
  }
  return source.replace('<!--STYLE-->',()=>'<style>'+css+'</style>').replace('<!--APP-->',()=>script)+'\n<!-- Three.js\n'+license+'-->\n'
}
if(serve){
  const server=http.createServer(async(req,res)=>{
    try{
      let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname.slice(1))||'index.html'
      if(p==='walk'||p==='making')p+='.html'
      if(Object.hasOwn(movies,p)){
        const bytes=await fs.readFile(preview+'/'+movies[p])
        res.writeHead(200,{'content-type':mime[path.extname(p).slice(1)],'Content-Length':bytes.length})
        res.end(bytes);return
      }
      if(!/^(art\/[a-zA-Z0-9_-]+\.(jpg|webp|bin|mp3)|index\.html|app\.js|og\.jpg|making\.html|walk\.html)$/.test(p)) {
        res.writeHead(404);res.end();return
      }
      const body=p==='app.js'?await bundle(true):p==='index.html'?await page():await fs.readFile(p)
      res.writeHead(200,{'content-type':mime[path.extname(p).slice(1)],'Cache-Control':'no-store'})
      res.end(body)
    }catch(e){console.error(e);res.writeHead(500);res.end(e.message)}
  })
  const port=Number(process.env.PORT||5329)
  server.listen(port,'127.0.0.1',()=>console.log('Harajuku http://127.0.0.1:'+port+'/'))
}else{
  await fs.mkdir('dist',{recursive:true})
  await fs.copyFile('og.jpg','dist/og.jpg')
  // The optional reel is fetched only when a visitor follows its link.
  for(const [dest,source] of Object.entries(movies)){
    await fs.copyFile(preview+'/'+source,'dist/'+dest).catch(e=>{if(e.code!=='ENOENT')throw e})
  }
  await fs.copyFile('walk.html','dist/walk.html')
  await fs.copyFile('making.html','dist/making.html')
  await fs.cp('art','dist/art',{recursive:true})
  await fs.writeFile('dist/index.html',await page())
  await fs.writeFile('dist/app.js',await bundle(false))
  await fs.mkdir(preview,{recursive:true})
  await fs.writeFile(preview+'/Harajuku-to-Gs.html',await page(true))
  let story=await fs.readFile('making.html','utf8')
  for(const [,image] of story.matchAll(/src="(art\/step-[\w-]+\.jpg)"/g)){
    const bytes=await fs.readFile(image)
    story=story.replace(image,'data:image/jpeg;base64,'+bytes.toString('base64'))
  }
  await fs.writeFile(preview+'/Harajuku-Making.html',story)
  console.log('Built dist/ and standalone HTML')
}

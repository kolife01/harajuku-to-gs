import {spawnSync} from 'node:child_process'
import {preview} from './paths.mjs'
import {readFileSync,writeFileSync,statSync} from 'node:fs'
for(const n of [1,3]){
  const stem='build/double-'+n,video='build/phone-'+n+'.mp4'
  const base=n===1?'Harajuku-Platform-1':'Meijijingumae-Chiyoda'
  const out=preview+'/'+base+'-to-Gs-2x-mobile.mp4'
  const run=args=>{
    const p=spawnSync('ffmpeg',['-nostdin','-y','-v','error',...args],{stdio:'inherit'})
    if(p.status!==0)throw Error('Failed to encode '+out)
  }
  if(!process.argv.includes('--audio')){
    for(const pass of [1,2])run(['-i',stem+'-image.mp4','-vf','fps=30,scale=1280:720:flags=lanczos','-map','0:v:0','-c:v','libx264','-threads','5','-b:v','1950k','-preset','slow','-g','60','-pix_fmt','yuv420p','-an','-pass',String(pass),'-passlogfile','build/share-'+n,'-f','mp4',pass===1?'/dev/null':video])
  }
  run(['-i',video,'-i',stem+'-final.mp4','-map','0:v:0','-map','1:a:0','-map_chapters','1','-map_metadata','1','-c','copy','-movflags','+faststart',out])
  // A 10 Hz trace lets the viewer jump from any film frame into the same
  // position in the 3D guide, including pauses along the way.
  const frames=JSON.parse(readFileSync(stem+'.json','utf8'))
  const length=frames.at(-1).s
  const trace=frames.filter((f,i)=>i%6===0).map(f=>Math.round(f.s/length*1e7)/1e5)
  trace[0]=0
  writeFileSync(out.replace(/\.mp4$/,'.json'),JSON.stringify(trace))
  const size=statSync(out).size
  if(size>25*1024*1024)throw Error('File exceeds Pages asset limit')
  console.log(out,(size/1e6).toFixed(1)+' MB')
}

import {chapters,chapterAt} from './chapters.js'
import {asset} from './surface.js'
import {icon} from './icons.js'

const cafe=[
  ['cafe-front','正面のドーナツ店','代々木公園方面改札を出ると、正面にドーナツ店があり、その奥にスターバックスがあります。1番出口へは、店の左側を進みます。'],
  ['cafe-window','左側の通路から見た客席','1番出口へ向かう途中、右手のガラス越しに店内が見えます。そのまま突き当たりまで進みます。'],
  ['cafe-entry','反対側にあるスタバの入口','改札から見て右側、JR原宿駅方面の通路です。1番出口へは、ドーナツ店の左側へ進んでください。']
]
export function album(panel,n=1,index=0,view=-1){
  const in3D=panel.tagName==='DIALOG'
  panel.innerHTML=`<div class="reader">
    <div class="sheetHead"><h2>G’s 東京校までの道順</h2>
      ${in3D?'<button class="backTo3d" aria-label="3Dに戻る">3Dに戻る '+icon('close')+'</button>':''}
    </div>
    ${in3D?'':'<p class="notice">この環境では3Dを表示できないため、静止画でご案内します。</p>'}
    <div class="choose">
      <button data-track="1">原宿駅 1番線</button><button data-track="2">原宿駅 2番線</button>
      <button data-track="3">明治神宮前 千代田線</button><button data-track="4">明治神宮前 副都心線</button>
    </div>
    <div class="spread">
      <figure><img alt="" id="still"></figure>
      <div class="story" aria-live="polite"><b></b><h3></h3><p></p></div>
    </div>
    <div class="compare" role="group" aria-label="改札を出た先の目印" hidden>
      <button>道順</button><button>店の正面</button><button>1番出口側</button><button>スタバ入口</button>
    </div>
    <div class="readNav"><button class="prev">前へ</button><button class="next">次へ</button></div>
    <p class="note">3Dモデルによる略図です。現地の標識と信号に従ってください。<a href="https://g-s.dev/contents/access_tokyo/" target="_blank" rel="noreferrer">公式案内 ↗</a></p>
  </div>`
  const q=s=>panel.querySelector(s)
  const back=q('.prev'),next=q('.next')
  let items=chapters(n)
  const compare=q('.compare')
  const angles=Array.from(compare.querySelectorAll('button'))
  for(const [k,b] of angles.entries())b.onclick=()=>show(index,k-1)
  function show(i,angle=-1){
    index=i
    const [step,,,heading,detail]=items[i]
    compare.hidden=!['metro-gate','metro-coffee','metro-roundel','metro-shop'].includes(step)
    const [file,title,body]=(!compare.hidden&&cafe[angle])||[step,heading,detail]
    for(const [k,b] of angles.entries())b.setAttribute('aria-pressed',k===angle+1)
    const img=q('img')
    img.alt=title
    img.src=asset('step-'+file+'.jpg')
    q('.story b').textContent=String(i+1).padStart(2,'0')+' ／ '+items.length
    q('.story h3').textContent=title
    q('.story p').textContent=body
    back.disabled=i===0
    next.textContent=i===items.length-1?'最初に戻る':'次へ'
    for(const b of panel.querySelectorAll('[data-track]'))b.setAttribute('aria-pressed',+b.dataset.track===n)
  }
  if(in3D)q('.backTo3d').onclick=()=>panel.close()
  back.onclick=()=>show(Math.max(0,index-1))
  next.onclick=()=>show((index+1)%items.length)
  for(const b of panel.querySelectorAll('[data-track]'))b.onclick=()=>{
    n=+b.dataset.track
    items=chapters(n)
    show(0)
  }
  panel.onkeydown=e=>{
    if(e.key==='ArrowLeft'){e.preventDefault();back.click()}
    if(e.key==='ArrowRight'){e.preventDefault();next.click()}
  }
  if(n>2&&view>=0)index=items.findIndex(([tag])=>tag==='metro-coffee')
  show(index,view)
}
export function fallback(w){
  const panel=document.getElementById('fallback')
  panel.hidden=false
  album(panel,w.r.n,chapterAt(w),w.preview?w.tour:-1)
  panel.tabIndex=0
  panel.focus()
}

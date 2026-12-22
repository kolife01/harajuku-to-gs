import {chapters,chapterAt} from './chapters.js'
import {asset} from './surface.js'
import {icon} from './icons.js'

export function album(panel,n=1,index=0){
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
    <div class="readNav"><button class="prev">前へ</button><button class="next">次へ</button></div>
    <p class="note">3Dモデルによる略図です。現地の標識と信号に従ってください。<a href="https://g-s.dev/contents/access_tokyo/" target="_blank" rel="noreferrer">公式案内 ↗</a></p>
  </div>`
  const q=s=>panel.querySelector(s)
  const back=q('.prev'),next=q('.next')
  let items=chapters(n)
  function show(i){
    index=i
    const [file,,,title,body]=items[i]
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
  show(index)
}
export function fallback(w){
  const panel=document.getElementById('fallback')
  panel.hidden=false
  album(panel,w.r.n,chapterAt(w))
  panel.tabIndex=0
  panel.focus()
}

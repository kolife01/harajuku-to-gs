const paths={
  to:'M3 12h17m-6-6 6 6-6 6',
  downSmall:'m6 9 6 6 6-6',
  route:'M6 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 6.5h9a2.75 2.75 0 0 1 0 5.5H6a2.75 2.75 0 0 0 0 5.5h9',
  mute:'M11 4 5.5 8H3v8h2.5l5.5 4V4Zm5 5 6 6m0-6-6 6',
  audio:'M11 4 5.5 8H3v8h2.5l5.5 4V4Zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3h.01',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  shrink:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
  close:'M5 5l14 14m0-14L5 19',
  pin:'M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13Zm3-13a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  align:'M12 2v3m0 14v3M2 12h3m14 0h3M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0Zm7-2v4m-2-2h4',
  ahead:'M12 21V3M4 11l8-8 8 8',
  right:'M5 21v-8a5 5 0 0 1 5-5h11m-6-6 6 6-6 6',
  left:'M19 21v-8a5 5 0 0 0-5-5H3m6-6L3 8l6 6',
  up:'M2 21h6v-5h5v-5h5V6h4M2 12l9-9M5 3h6v6',
  down:'M2 6h4v5h5v5h5v5h6M12 3l9 9m-6 0h6V6',
  wait:'M8 5v7-9a1.5 1.5 0 0 1 3 0v7-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v8c0 5-3 8-7 8-3.3 0-5-1.5-6.5-4L3 12q-1-3 2-2l3 3',
  keypad:'M5 4h1m5.5 0h1M18 4h1M5 9h1m5.5 0h1M18 9h1M5 14h1m5.5 0h1m5.5 0h1m-7.5 5h1',
  call:'M8 3H5C3 3 2 4 3 8c1.2 6 7.2 12 13 13 4 1 5 0 5-2v-3l-5-2-2.5 2A18 18 0 0 1 8 10.5L10 8Z',
  arrived:'M5 22V3Q9 1 13 3t7 0v11q-3 2-7 0t-8 0',
  play:'M6 3.8a1 1 0 0 1 1.6-.9l13.2 8.3a1 1 0 0 1 0 1.6L7.6 21.1a1 1 0 0 1-1.6-.9Z',
  pause:'M5 4h5v16H5zm9 0h5v16h-5z',
  pad:'m10 4 2-2 2 2M10 20l2 2 2-2M4 10l-2 2 2 2m16-4 2 2-2 2',
  reset:'M3 5v6h6M3 11a9 9 0 1 1 1 6',
  mouse:'M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0ZM12 6v4',
  drag:'M4 7l-2 2 2 2M2 9h6m12-2 2 2-2 2m2-2h-6m-6 5V5a2 2 0 0 1 4 0v7l5 2v4l-2 4H9l-4-6q-1-3 2-2l3 2',
  show:'M2 12Q12-3 22 12 12 27 2 12Zm6.5 0a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z',
  hide:'M3 3l18 18M9 5.5q7-2 13 6.5l-3 3.5M6 7l-4 5q6.5 9.5 15 6M9 10a3 3 0 0 0 5 5',
  next:'m9 6 6 6-6 6',
  delete:'M9 5h13v14H9l-7-7Zm4 4 5 6m0-6-5 6',
  ok:'M4 12l5 5L20 6'
}
export function icon(id){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="'+(['play','pause'].includes(id)?0:['ahead','left','right'].includes(id)?2.9:'keypad'===id?3.5:1.9)+'" stroke-linecap="round" stroke-linejoin="round" fill="'+(['play','pause'].includes(id)?'currentColor':'none')+'"><path d="'+paths[id]+'"/></svg>'
}
export function setIcon(el,id){
  if(el.dataset.loaded===id)return
  el.dataset.loaded=id
  el.innerHTML=icon(id)
}
export function icons(){
  for(const el of document.querySelectorAll('[data-icon]'))setIcon(el,el.dataset.icon)
}

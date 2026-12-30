// Mobile navigation and responsive sizing for the homepage subtitle.
const menu = document.querySelector('.gr-navmenu')
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open))
  menu.querySelector('span').textContent=open?'Close':'Menu'
}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {
    setMenu(false)
    menu.focus()
  }
})
const site=document.querySelector('.gr-sheet')
if (site.querySelector('.gr-lead')) {
  const lead=site.querySelector('.gr-lead')
  const nameLine=lead.querySelector('h1')
  const roleLine=lead.querySelector('.gr-post')
  function fitRole(){
    const available=nameLine.getBoundingClientRect().width
    if(!available)return
    roleLine.style.removeProperty('font-size')
    roleLine.classList.remove('gr-split')
    const natural=roleLine.getBoundingClientRect().width
    if(natural<=available)return
    const size=parseFloat(getComputedStyle(roleLine).fontSize)
    const fitted=Math.floor(10*size*(available-1)/natural)/10
    if(fitted<16 || fitted<size*.84){
      roleLine.classList.add('gr-split')
    }else{
      roleLine.style.fontSize=fitted+'px'
      // The rendered width can round up at fractional WebKit zoom levels.
      const measured=roleLine.getBoundingClientRect().width
      if(measured>available){
        const adjusted=Math.floor(10*fitted*(available-2)/measured)/10
        roleLine.style.fontSize=Math.max(16,adjusted)+'px'
        if(roleLine.getBoundingClientRect().width>available){
          roleLine.style.removeProperty('font-size')
          roleLine.classList.add('gr-split')
        }
      }
    }
  }
  fitRole()
  const fitObserver=new ResizeObserver(fitRole)
  fitObserver.observe(nameLine)
  fitObserver.observe(site)
  document.fonts.ready.then(fitRole)
  
}

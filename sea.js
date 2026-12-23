'use strict';
// Small, hand-placed pixel sprites on the original reef.
const sea = document.querySelector('.bubbles');
for (let n=0; n<30; n++) {
  const b = document.createElement('i');
  const size = [6,10,7,13,5,17][n%6];
  b.style.cssText='left:'+((n*37.4+3)%99)+'%;width:'+size+'px;animation-duration:'+(14+n%11)+'s;animation-delay:-'+((n*4.2+2)%(14+n%11))+'s;top:'+((n*17+8)%100)+'%';
  sea.appendChild(b);
}
const layer = document.querySelector('.reef');
if(layer){
  for (const [sprite,x,w,b,flip] of [
    ['Arena-Seagrass',1,8,-3,0],['Seagrass',7,10,-2,0],['Arena-Rock',-2,10,-3,0],['Coral',4,9,-2,0],
    ['Arena-Rock',13,6,-2,0],['Seagrass',18,5,-1,0],['Coral',22,4,-1,1],['RockCrab',25,9,-3,0],
    ['Seagrass',64,6,-2,1],['Coral',72,5,-2,1],['Arena-Seagrass',83,6,-3,1],['Arena-Rock',80,6,-3,1],
    ['Seagrass',90,10,-1,1],['Arena-Rock',92,12,-4,0],['Coral',88,8,-1,1],['Arena-Seagrass',95,7,-2,1]
  ]) {
    const img = new Image();
    img.alt=''; img.src='assets/'+sprite+'.png';
    img.style.cssText='left:'+x+'%;width:'+w+'%;bottom:'+b+'vw;transform:scaleX('+(flip?-1:1)+')';
    layer.appendChild(img);
  }
}
const dialog = document.getElementById('community');
const statusText=dialog.querySelector('small');
document.querySelectorAll('[data-join]').forEach(button=>button.addEventListener('click',()=>{
  statusText.textContent='';
  dialog.showModal();
}));
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
});
dialog.querySelector('[data-copygroup]').onclick=async()=>{
  try{
    await navigator.clipboard.writeText('1060506880');
    statusText.textContent='已复制，去 QQ 搜群吧！';
  }catch(e){
    const r=document.createRange();
    r.selectNodeContents(dialog.querySelector('strong'));
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
    statusText.textContent='请长按或按 Ctrl+C 复制群号';
  }
};

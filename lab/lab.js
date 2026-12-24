'use strict';
// Order matches the four digits of the recipe. No player data is sent to the arena.
const parts = [
 ['头部', ['Shark','鲨鱼'],['ToothyFish','尖牙鱼'],['Puffer','河豚'],['SeaTurtle','海龟'],['LanternFish','灯笼鱼']],
 ['身体', ['SeaTurtle','海龟'],['CommonFish','小青鱼'],['Puffer','河豚'],['Shark','鲨鱼'],['LanternFish','灯笼鱼']],
 ['腹部', ['jellyfish','水母'],['doctor','博士'],['Puffer','河豚'],['SeaTurtle','海龟'],['CommonFish','小青鱼']],
 ['尾部', ['Puffer','河豚'],['SeaTurtle','海龟'],['Shark','鲨鱼'],['Human','人类'],['YuLaiTrio','三头鱼']]
];
const $=id=>document.getElementById(id);
const target=$('result'), tank=document.querySelector('.tank'), manual=document.querySelector('.manual');
let key,iteration=0,timer;
function message(msg){
  clearTimeout(timer);
  $('toast').textContent=msg; $('toast').hidden=false;
  timer=setTimeout(()=>$('toast').hidden=true,2200);
}
function decode(){
 const id=location.hash.slice(1);
 return /^[0-4]{4}$/.test(id)?id:'0000';
}
function change(slot,i){
 const digits=[...key];digits[slot]=String(i);
 show(digits.join(''));
}
parts.forEach(([title,...list],n)=>{
 const row=document.createElement('fieldset');
 row.innerHTML='<legend>'+title+'</legend>';
 list.forEach(([asset,label],i)=>{
  const b=document.createElement('button');
  b.className='part';
  b.type='button';b.dataset.slot=n;b.dataset.pick=i;
  b.innerHTML='<img alt="" draggable="false" src="../assets/'+asset+'.png"><span>'+label+'</span>';
  b.onclick=()=>change(n,i);
  b.draggable=true;
  b.ondragstart=e=>{
    e.dataTransfer.setData('text/plain',n+':'+i);
    e.dataTransfer.effectAllowed='copy';tank.classList.add('pending');
  };
  b.ondragend=()=>tank.classList.remove('pending');
  row.appendChild(b);
 });
 $('choices').appendChild(row);
});
tank.ondragover=e=>e.preventDefault();
tank.ondrop=e=>{
 e.preventDefault();tank.classList.remove('pending');
 const v=e.dataTransfer.getData('text/plain');
 if(/^[0-3]:[0-4]$/.test(v))change(+v[0],+v[2]);
};
function show(value){
 const n=++iteration;
 key=value;
 const dna=recipes[key];
 const summary=parts.map((p,i)=>p[1+Number(key[i])][1]).join('＋');
 $('code').textContent='配方 '+key;
 document.querySelectorAll('.part').forEach(b=>b.setAttribute('aria-pressed',String(key[b.dataset.slot]===b.dataset.pick)));
 const url=new URL(location.href);url.hash=key;
 if(location.protocol!=='file:') history.replaceState(null,'',url);
 $('dna').value=dna;
 $('link').value=location.protocol==='file:'?'https://fengbinlin.github.io/yulai/lab/#'+key:url.href;
 $('save').href='../fish/'+key+'.png';$('save').download='这也是鱼？-'+key+'.png';
 const strand=document.querySelector('.gene');
 strand.innerHTML=[...dna.slice(24,40)].map(c=>'<i class="'+c+'">'+c+'</i>').join('');
 target.hidden=true;$('loading').hidden=false;$('loading').textContent='正在捞鱼…';
 const img=new Image();
 img.onload=()=>{
   if(n!==iteration)return;
   target.src=img.src;target.alt=summary;target.hidden=false;$('loading').hidden=true;
 };
 img.onerror=()=>{
   if(n!==iteration)return;
   $('loading').textContent='鱼游远了，点这里重试';
 };
 img.src=$('save').href;
}
$('loading').onclick=()=>show(key);
$('shuffle').onclick=()=>{
 let next=Array.from({length:4},()=>Math.floor(Math.random()*5)).join('');
 if(next===key)next=((Number(key[0])+1)%5)+key.slice(1);
 show(next);
};
$('reset').onclick=()=>show('0000');
async function copy(field,success){
 const box=$(field);
 try{await navigator.clipboard.writeText(box.value);message(success)}
 catch(e){
   manual.open=true;
   box.focus();box.select();box.setSelectionRange(0,box.value.length);
   message('已选中，请长按或按 Ctrl+C 复制');
 }
}
$('copy').onclick=()=>copy('dna','基因已复制，去研究所「粘贴生成」！');
$('share').onclick=()=>copy('link','配方链接已复制，发给朋友试试！');
window.addEventListener('hashchange',()=>show(decode()));
show(decode());

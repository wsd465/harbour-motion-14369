const $=id=>document.getElementById(id),svg=document.querySelector('svg'),names=['PIER A','CENTRAL','PIER C']
let f=60,dir=0,start,base,rev=0
names.forEach((n,i)=>{$('stops').innerHTML+='<circle cy="182" r="13" cx="'+(130+320*i)+'"/>';$('names').innerHTML+='<text x="'+(130+320*i)+'" y="248">'+n+'</text>'})
function draw(frame){
 f=Math.max(0,Math.min(120,Math.round(frame)));rev++
 let d=640*f/120,x=130+d,idx=Math.round(d/320)
 $('boat').setAttribute('transform','translate('+(x+4*$('shift').checked)+',182)')
 $('route').setAttribute('x2',x);$('wipe').setAttribute('width',Math.max(0,(f-100)*30))
 Array.from($('names').children).forEach((el,i)=>el.setAttribute('fill',i===idx?'#ffb363':'#fff3cc'))
 $('scrub').value=f;$('stamp').textContent='F '+String(f).padStart(3,'0')+' / 120　·　'+names[idx]
 const key=[0,60,105].includes(f)
 $('overlay').hidden=!key||!$('compare').checked
 if(key)$('overlay').src='../inputs/frame'+f+'.svg'
 $('diff').disabled=!key;$('msg').textContent=key?'可对照当前帧':'请先选择原稿帧 0、60 或 105'
 $('views').replaceChildren()
}
function seek(n){dir=0;draw(n)}
function play(d){if(d>0&&f===120||d<0&&f===0)draw(d>0?0:120);base=f;start=performance.now();dir=d}
function step(now){if(dir){let target=base+Math.floor(Math.max(0,now-start)*.03)*dir;if(target!==f)draw(target);if(f===0&&dir<0||f===120&&dir>0)dir=0}requestAnimationFrame(step)}
$('back').onclick=()=>play(-1);$('forward').onclick=()=>play(1);$('stop').onclick=()=>dir=0
$('left').onclick=()=>seek(f-1);$('right').onclick=()=>seek(f+1);$('scrub').oninput=e=>seek(+e.target.value)
$('reset').onclick=()=>{$('shift').checked=$('compare').checked=false;seek(0)}
for(let b of document.querySelectorAll('#marks button:not(#diff)'))b.onclick=()=>seek(+b.textContent)
$('compare').onchange=$('shift').onchange=()=>seek(f)
async function raster(url){
 const img=new Image();img.src=url;await img.decode()
 const c=document.createElement('canvas');c.width=900;c.height=360
 const g=c.getContext('2d');g.drawImage(img,0,0);return {c,g,p:g.getImageData(0,0,900,360)}
}
async function report(){
 dir=0;let token=rev,src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))
 const [a,b]=await Promise.all([raster('../inputs/frame'+f+'.svg'),raster(src)])
 if(token!==rev)return
 let out=a.g.createImageData(900,360),counts=[0,0,0],centers=[[0,0],[0,0]]
 for(let i=0;i<out.data.length;i+=4){
  const x=(i/4)%900,y=Math.floor(i/3600),A=a.p.data,B=b.p.data
  let ignore=(y>=32&&y<=70||y>=224&&y<=253)
  let diff=!ignore&&Math.max(...[0,1,2].map(j=>Math.abs(A[i+j]-B[i+j])))>12
  if(diff)counts[Math.floor(x/300)]++
  out.data.set(diff?[255,74,41,255]:[20,52,57,255],i)
  ;[A,B].forEach((p,k)=>{if(p[i]===255&&p[i+1]===112&&p[i+2]===70){centers[k][0]+=x;centers[k][1]++}})
 }
 let dx=centers[1][0]/centers[1][1]-centers[0][0]/centers[0][1]
 $('msg').textContent='左 / 中 / 右差异像素　'+counts.join(' / ')+'　·　船标 Δx '+dx.toFixed(2)+' px'
 let urls=[a.c.toDataURL(),b.c.toDataURL()];a.g.putImageData(out,0,0);urls.push(a.c.toDataURL())
 $('views').replaceChildren(...urls.map((url,i)=>{let link=document.createElement('a');link.href=url;link.download=['design','render','delta'][i]+f+'.png';link.innerHTML='<img src="'+url+'">'+['原稿','实作','差异'][i]+' ↓';return link}))
 return {counts,dx,frame:f}
}
$('diff').onclick=report;draw(60);requestAnimationFrame(step);window.lab={seek,report,get frame(){return f}}

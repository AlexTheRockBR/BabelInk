let page, settings; const $=id=>id==='page'?page:settings[id]; const document={createElement:tag=>{if(tag!=='canvas')throw Error('Unsupported element');return new OffscreenCanvas(1,1);}};
// Page-local keys are permanent. Slot numbers are internal addresses only.
let rtl91=false;
function regionKey91(d,i){return d?.lines?.[i]?.regionId||'R'+(i+1)}
function init91(d){
 const used=new Set([...d.lines,...(d.parents91||[])].map(l=>l.regionId).filter(Boolean));
 d.lines.forEach((l,i)=>{
  if(l.regionId)return;
  let n=i+1;while(used.has('R'+n))n++;
  l.regionId='R'+n;used.add(l.regionId);
 });
 return d;
}
function spatial91(items){
 const boxes=items.map(item=>({...item.l.bbox,item}));
 if(boxes.some(b=>![b.x0,b.x1,b.y0,b.y1].every(Number.isFinite)))return items;
 return orderBoxes(boxes,rtl91).map(b=>b.item);
}
function reading91(d){
 const all=(d?.lines||[]).map((l,i)=>({l,i,key:regionKey91(d,i)}));
 const groups=new Map(),roots=[],parents=d?.parents91||[];
 const archived=new Set(parents.map(l=>l.regionId));
 for(const item of [...all,...parents.map(l=>({l,key:l.regionId}))]){
  const p=item.l.parentId;
  if(!p||!archived.has(p)){roots.push(item);continue}
  if(!groups.has(p))groups.set(p,[]);
  groups.get(p).push(item);
 }
 const out=[],seen=new Set();
 function visit(v){
  if(seen.has(v))return;
  seen.add(v);
  if(v.i!==undefined)out.push(v);
  else for(const child of spatial91(groups.get(v.key)||[]))visit(child);
 }
 spatial91(roots).forEach(visit);
 all.forEach(visit);
 let n=0;
 for(const v of out)v.order=v.l.ignored?null:++n;
 return out;
}
function split91(d,old,children){
 init91(d);
 (d.parents91??=[]).push(structuredClone(old));
 spatial91(children.map(l=>({l}))).forEach(({l},j)=>{
  l.parentId=old.regionId;l.regionId=old.regionId+'.'+(j+1);
 });
}
function insert91(d,l){
 init91(d);
 const current=reading91({...d,lines:[...d.lines,l]});
 const pos=current.findIndex(v=>v.l===l);
 const base=current[pos-1]?.key.match(/^R\d+/)?.[0]||'R0';
 const keys=new Set([...d.lines,...(d.parents91||[])].map(x=>x.regionId));
 for(let i=1;;i++){
  let s='';for(let n=i;n;n=Math.floor((n-1)/26))s=String.fromCharCode(97+(n-1)%26)+s;
  if(!keys.has(base+s)){l.regionId=base+s;break}
 }
 delete l.parentId;l.recovered91=true;
 return l;
}
function orderBoxes(items,rtl=false){const rows=[];for(const b of [...items].sort((a,b)=>a.y0-b.y0)){let row=rows.find(r=>Math.min(r.bottom,b.y1)-Math.max(r.top,b.y0)>=Math.min(r.bottom-r.top,b.y1-b.y0)*.30);if(!row){row={top:b.y0,bottom:b.y1,items:[]};rows.push(row);}row.items.push(b);row.top=Math.min(row.top,b.y0);row.bottom=Math.max(row.bottom,b.y1);}return rows.flatMap(r=>r.items.sort((a,b)=>rtl?b.x1-a.x1:a.x0-b.x0));}
function detect(canvas,local=false){const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),d=ctx.getImageData(0,0,w,h).data,mask=new Uint8Array(w*h),q=new Int32Array(w*h);for(let i=0;i<mask.length;i++){const k=i*4;mask[i]=Math.min(d[k],d[k+1],d[k+2])>=190&&Math.max(d[k],d[k+1],d[k+2])-Math.min(d[k],d[k+1],d[k+2])<55?1:0;}const out=[];for(let i=0;i<mask.length;i++){if(!mask[i])continue;let head=0,tail=1,minX=w,maxX=0,minY=h,maxY=0;mask[i]=0;q[0]=i;while(head<tail){const j=q[head++],x=j%w,y=Math.floor(j/w);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);for(const n of [x>0?j-1:-1,x<w-1?j+1:-1,y>0?j-w:-1,y<h-1?j+w:-1])if(n>=0&&mask[n]){mask[n]=0;q[tail++]=n;}}const bw=maxX-minX+1,bh=maxY-minY+1,area=bw*bh;if(bw<w*.035||bh<h*.012||bw>w*(local?.99:.93)||bh>h*(local?.99:.35)||area<w*h*.0007||tail/area<.40||minX===0||minY===0||maxX===w-1||maxY===h-1)continue;let dark=0;for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){const k=(y*w+x)*4;if(Math.max(d[k],d[k+1],d[k+2])<110)dark++;}if(dark/area<.012||dark/area>.48)continue;const left=new Int32Array(bh).fill(w),right=new Int32Array(bh).fill(-1);for(let z=0;z<tail;z++){const j=q[z],yy=Math.floor(j/w)-minY,xx=j%w;left[yy]=Math.min(left[yy],xx);right[yy]=Math.max(right[yy],xx);}const contour=[];const step=Math.max(1,Math.floor(bh/80));for(let yy=0;yy<bh;yy+=step)if(right[yy]>=0)contour.push([left[yy]/w*1000,(minY+yy)/h*1000]);for(let yy=bh-1;yy>=0;yy-=step)if(right[yy]>=0)contour.push([(right[yy]+1)/w*1000,(minY+yy)/h*1000]);const fill=tail/area;out.push({x0:minX/w*1000,y0:minY/h*1000,x1:(maxX+1)/w*1000,y1:(maxY+1)/h*1000,contour,kind:fill>.82?'caixa provável':fill>.58?'balão provável':'irregular'});}return orderBoxes(out).slice(0,35);}
function balancedLines(ctx,text,widths){
 const words=text.trim().split(/\s+/),memo=new Map(),measured=new Map();
 // Prefer complete phrases among feasible layouts, without shrinking the type.
 function solve(i,j){
  if(j===widths.length)return i===words.length?{cost:0,lines:[]}:null;
  const key=i+':'+j;
  if(memo.has(key))return memo.get(key);
  let best=null,line='';
  for(let k=i;k<=words.length-(widths.length-j);k++){
   line+=(k===i?'':' ')+words[k];
   if(!measured.has(line)){
    const m=ctx.measureText(line);
    measured.set(line,Math.max(m.width,2*(m.actualBoundingBoxLeft||0),2*(m.actualBoundingBoxRight||0)));
   }
   const width=measured.get(line);
   if(width>widths[j])break;
   if(j===widths.length-1&&k!==words.length-1)continue;
   const tail=solve(k+1,j+1);
   if(!tail)continue;
   let cost=tail.cost+(1-width/widths[j])**2;
   if(tail.lines.length){
    if(/^(a|o|as|os|um|uma|de|do|da|dos|das|ao|à|às|em|no|na|e|ou|com|por|para|que)$/iu.test(words[k]))cost+=.32;
    if(/^[,.;:!?…]/u.test(words[k+1]))cost+=2;
    if(/[,.;:!?…]$/u.test(words[k]))cost-=.055;
   }else if(j&&i===k&&words[k].length<4)cost+=.25;
   if(!best||cost<best.cost)best={cost,lines:[line,...tail.lines]};
  }
  memo.set(key,best);return best;
 }
 return solve(0,0)?.lines||null;
}

function adaptiveBalloonLayout(ctx,path,x,y,w,h,text,l,pageWidth,face,previous=0,probe=null){
 const pad=Math.max(1.5,h*.025), rows=[];
 for(let yy=Math.ceil(y);yy<y+h;yy++){
  if(probe){
   const [a,z]=probe(yy,0);
   rows.push(z>a?[a,z]:null);
   continue;
  }
  let best=null,start=null;
  for(let xx=Math.ceil(x);xx<=Math.ceil(x+w);xx++){
   const inside=xx<x+w&&ctx.isPointInPath(path,xx+.5,yy+.5);
   if(inside&&start===null)start=xx;
   if(!inside&&start!==null){if(!best||xx-start>best[1]-best[0])best=[start,xx];start=null;}
  }
  rows.push(best);
 }
 const words=text.split(/\s+/).filter(Boolean);if(!words.length)return null;
 const maxSize=Math.floor(Math.min(h*.78,w*.24,l.bbox?.sourceEm>0?Math.max(6,pageWidth*.005,l.bbox.sourceEm*ctx.canvas.height/1000):Infinity)*Number($('letterScale').value)/100*Number(l.letterScale||100)/100);
 const minSize=Math.max(5,pageWidth*.0035);
 // Limit horizontal drift toward the tail using the median of broad rows.
 const axes=previous?rows.filter(r=>r&&r[1]-r[0]>=w*.5).map(r=>(r[0]+r[1])/2).sort((a,b)=>a-b):[];
 if(previous&&!axes.length)return null;
 const axis=axes[Math.floor(axes.length/2)];
 const step=previous ? .25 : 1;
 const ceiling=previous?Math.min(maxSize,Math.ceil(previous*1.5)):maxSize;
 for(let size=ceiling;size>=minSize&&size>previous;size-=step){
  ctx.font=letterFont(size,l);const lh=size*(previous?1.085:1.12);
  const metrics=face?face.metrics(size):ctx;
  const required=previous?metrics.measureText(words.join('')).width:0;
  for(let n=1;n<=Math.min(words.length,Math.floor((h-2*pad)/lh));n++){
   if(n*w<required)continue;
   const mid=y+h/2, base=mid-n*lh/2;
   for(const shift of previous?[0,-.025,.025,-.05,.05]:[0,-.08,.08,-.16,.16,-.24,.24]){
    const top=base+shift*h;if(top<y+pad||top+n*lh>y+h-pad)continue;
    const widths=[],centers=[];
    for(let j=0;j<n;j++){
     let a=-Infinity,b=Infinity;const from=Math.floor(top+j*lh-Math.ceil(y)-pad),to=Math.ceil(top+(j+1)*lh-Math.ceil(y)+pad);
     for(let k=from;k<=to;k++){const r=rows[k];if(!r){a=Infinity;b=-Infinity;break;}a=Math.max(a,r[0]);b=Math.min(b,r[1]);}
     const middle=(a+b)/2;
     const cx=previous?Math.min(axis+w*.025,Math.max(axis-w*.025,middle)):middle;
     widths.push(b-a-2*pad-2*Math.abs(cx-middle));centers.push(cx);
    }
    if(widths.some(v=>!(v>0)))continue;
    if(previous&&widths.reduce((a,b)=>a+b,0)<required)continue;
    const lines=balancedLines(metrics,text,widths);
    if(lines){
     const result={size,lh,top,lines,centers};
     if(previous&&lines.some((t,k)=>k&&/Ç/.test(lines[k-1])&&/[ÀÁÂÃÉÊÍÓÔÕÚÜ]/.test(t)))result.compact=true;
     return result;
    }
   }
  }
 }
 return null;
}
// A pair of ordered left/right chains has one continuous interval per row.
// Keep the original pixel walk for freehand and concave masks.
function spanProbe(ctx,path,poly,x,w,diagonal=false){
 const center=x+w/2,half=poly.length/2;
 let paired=Number.isInteger(half)&&half>=2;
 for(let i=0;paired&&i<half;i++){
  const a=poly[i],b=poly[poly.length-1-i];
  paired=a[0]<b[0]&&a[1]===b[1]&&(!i||poly[i-1][1]<a[1]);
 }
 // A clipped diagonal mask can have unequal vertex counts on its sides.
 // One rising chain and one falling chain still give a single span.
 if(diagonal&&!paired){
  let changes=0,first=0,last=0;
  for(let i=0;i<poly.length;i++){
   const sign=Math.sign(poly[(i+1)%poly.length][1]-poly[i][1]);
   if(!sign)continue;
   if(last&&last!==sign)changes++;
   if(!first)first=sign;
   last=sign;
  }
  paired=changes+Number(first!==last)===2;
 }
 return (yy,pad)=>{
  const lo=x+pad,hi=x+w-pad;
  function distance(sign,limit){
   if(!ctx.isPointInPath(path,center+sign,yy))return 0;
   let start=1,end=limit;
   while(start<end){
    const mid=Math.ceil((start+end)/2);
    if(ctx.isPointInPath(path,center+sign*mid,yy))start=mid;
    else end=mid-1;
   }
   return start;
  }
  if(paired&&center>lo&&center<hi){
   return [center-distance(-1,Math.ceil(center-lo)),center+distance(1,Math.ceil(hi-center))];
  }
  let a=center,b=center;
  while(a>lo&&ctx.isPointInPath(path,a-1,yy))a--;
  while(b<hi&&ctx.isPointInPath(path,b+1,yy))b++;
  return [a,b];
 };
}
function renderTranslation(img,data,c,full=false){if(!data||!img.naturalWidth)return;const scale=1;c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,c.width,c.height);ctx.textAlign="center";let done=0,skipped=0;for(const l of (data.preservePage?[]:activeLines(data))){delete l.renderIssue;if(legacySplit(l)){l.renderIssue='Revisão espacial necessária';skipped++;continue;}if(!l.translation?.trim()){l.renderIssue="Tradução pendente";continue;}const b=l.bbox;if(!b.contour){l.renderIssue="Área sem contorno seguro";skipped++;continue;}const X=v=>v*c.width/1000,Y=v=>v*c.height/1000;const x=X(b.x0),y=Y(b.y0),w=X(b.x1-b.x0),h=Y(b.y1-b.y0);if(w<12||h<10){l.renderIssue="Área pequena demais";skipped++;continue;}const poly=b.contour.map(([a,b])=>[X(a),Y(b)]);const path=new Path2D();poly.forEach(([a,b],i)=>i?path.lineTo(a,b):path.moveTo(a,b));path.closePath();const rect=isCaption61(b,poly,w,h);const pad=Math.max(2,h*(rect&&$('letterFont').value==='ink'?.026:.035));let layout=null;let bodyTop=y,bodyBottom=y+h;const center=x+w/2;const probe=spanProbe(ctx,path,poly,x,w,b.diagonal||(b.kind==='irregular'&&l.translation.length>=180)),spans=[];for(let yy=Math.ceil(y);yy<y+h;yy++){const [a,z]=ctx.isPointInPath(path,center,yy)?probe(yy,0):[center,center];spans.push([yy,z-a]);}const wide=spans.filter(v=>v[1]>=w*.55);if(wide.length){bodyTop=wide[0][0];bodyBottom=wide[wide.length-1][0]+1;}const bodyH=bodyBottom-bodyTop;const raw=l.translation.trim();const text=($('letterUpper').checked?raw.toLocaleUpperCase('pt-BR'):raw).normalize('NFC');const face=inkFace(text,rect);for(let size=Math.floor(Math.min(bodyH*.78,w*.24,b.sourceEm>0?Math.max(6,c.width*.005,b.sourceEm*c.height/1000):Infinity)*Number($('letterScale').value)/100*Number(l.letterScale||100)/100);size>=Math.max(5,c.width*.004);size--){ctx.font=letterFont(size,l);const lh=size*(face?(rect?1.035:1.085):1.1);for(let n=1,maxLines=Math.min(text.split(/\s+/).length,Math.floor((bodyH-2*pad)/lh));n<=maxLines;n++){const top=bodyTop+(bodyH-n*lh)/2;const widths=[];for(let j=0;j<n;j++){let width=w-2*pad;const yy=top+j*lh;for(const py of [yy,yy+lh/2,yy+lh]){const [left,right]=probe(py,pad);width=Math.min(width,2*Math.min(x+w/2-left,right-x-w/2)-2*pad);}widths.push(width);}if(widths.some(v=>v<=0))continue;const lines=balancedLines(face?face.metrics(size):ctx,text,widths);if(lines){    if(face&&lines.some((t,k)=>k&&/Ç/.test(lines[k-1])&&/[ÀÁÂÃÉÊÍÓÔÕÚÜ]/.test(t))){     const safe=size*1.21;     if(n*safe<=bodyH-2*pad&&rect&&poly.length===4&&new Set(poly.map(p=>p[0])).size===2&&new Set(poly.map(p=>p[1])).size===2)      layout={size,lh:safe,top:bodyTop+(bodyH-n*safe)/2,lines};     else layout={size,lh,top,lines,compact:true};    }else layout={size,lh,top,lines};    break;   }}if(layout)break;}if(layout&&face&&!rect&&!b.diagonal&&b.kind==='irregular'&&text.length>=180)layout=adaptiveBalloonLayout(ctx,path,x,y,w,h,text,l,c.width,face,layout.size,probe)||layout;if(!layout&&l.coverageAdded&&b.adaptive)layout=adaptiveBalloonLayout(ctx,path,x,y,w,h,text,l,c.width,face);if(!layout){l.renderIssue="Texto não cabe na área segura";skipped++;continue;}const sample=ctx.getImageData(Math.max(0,Math.floor(x)),Math.max(0,Math.floor(y)),Math.max(1,Math.min(c.width-Math.floor(x),Math.floor(w))),Math.max(1,Math.min(c.height-Math.floor(y),Math.floor(h)))).data;let r=0,g=0,bl=0,count=0;for(let i=0;i<sample.length;i+=4){if(Math.min(sample[i],sample[i+1],sample[i+2])>=190&&Math.max(sample[i],sample[i+1],sample[i+2])-Math.min(sample[i],sample[i+1],sample[i+2])<55){r+=sample[i];g+=sample[i+1];bl+=sample[i+2];count++;}}const tint=b.panelColor;if(Array.isArray(tint)&&tint.length===3&&tint.every(v=>Number.isInteger(v)&&v>=0&&v<=255)){[r,g,bl]=tint;count=1;}if(!count){l.renderIssue="Fundo claro não identificado";skipped++;continue;}if(b.kind==='irregular'&&count/(sample.length/4)<.40){l.renderIssue="Contorno irregular sem fundo seguro";skipped++;continue;}ctx.save();if(b.reconstructed&&Array.isArray(b.edgeInk)&&b.edgeInk.length<=4){ctx.fillStyle=`rgb(${Math.round(r/count)},${Math.round(g/count)},${Math.round(bl/count)})`;for(const [u,v,du,dv] of b.edgeInk){const ax=Math.round(X(u)),ay=Math.round(Y(v)),aw=Math.round(X(du)),ah=Math.round(Y(dv));if(aw>0&&ah>0&&aw<w*.22&&ah<h*.32&&ax>=x-h*.14&&ax+aw<=x+w+h*.14&&ay>=y&&ay+ah<=y+h)ctx.fillRect(ax,ay,aw,ah);}}ctx.clip(path);ctx.fillStyle=`rgb(${Math.round(r/count)},${Math.round(g/count)},${Math.round(bl/count)})`;if(b.adaptive&&!b.diagonal&&!b.panelColor){const ix=Math.floor(x),iy=Math.floor(y),iw=Math.min(c.width-ix,Math.ceil(x+w)-ix),ih=Math.min(c.height-iy,Math.ceil(y+h)-iy);const pixels=ctx.getImageData(ix,iy,iw,ih).data;for(let j=0;j<ih;j++)for(let k=0;k<iw;k++){const i=(j*iw+k)*4;if(Math.min(pixels[i],pixels[i+1],pixels[i+2])<225&&ctx.isPointInPath(path,ix+k+.5,iy+j+.5))ctx.fillRect(ix+k,iy+j,1,1);}}else ctx.fillRect(x,y,w,h);ctx.fillStyle='#171717';ctx.font=letterFont(layout.size,l);ctx.textAlign='center';ctx.textBaseline='middle';layout.lines.forEach((line,i)=>{const cx=layout.centers?.[i]??x+w/2,cy=layout.top+(i+.5)*layout.lh;if(face)face.draw(ctx,line,cx,cy,layout.size,layout.compact);else ctx.fillText(line,cx,cy);});ctx.restore();done++;}return {done,skipped};}
// BabelInk Traço. Original monoline capitals, in a 10-unit cap height.
// Evaluate the outline instead of relying on the amount of white paper left
// after the original letters were printed. A dense caption is still a box.
function isCaption61(b,poly,w,h){
 if(b.diagonal||b.relocated)return false;
 if(b.kind==='caixa provável'||w/h>5)return true;
 if(w/h<1.55||poly.length<4)return false;
 let area=0;
 for(let j=0;j<poly.length;j++){
  const a=poly[j],z=poly[(j+1)%poly.length];
  area+=a[0]*z[1]-z[0]*a[1];
 }
 const fill=Math.abs(area)/(2*w*h);
 return fill>=.9&&fill<=1.04;
}
function inkFace(text,caption){
 if($('letterFont').value!=='ink'||!$('letterUpper').checked)return null;
 const alphabet={
 A:[7,'M0 10 Q1.4 5 3.6 0 L7 10 M1.2 6.6 L5.7 6.4'],
 B:[6,'M0 10 L.2 .3 Q5.6 -1 5.5 2.2 Q5.5 4.4 .4 5 Q6.1 4.2 6 7.1 Q6 10 0 10'],
 C:[6.4,'M6.3 1.3 C4 -2 .1 .8 0 5.5 C-.1 10.2 3.6 11.4 6.4 8.5'],
 D:[6.6,'M0 10 L.2 .2 C8 -1.1 9.3 9.3 0 10'],
 E:[5.6,'M5.5 0 L.1 .3 L0 10 L5.6 9.8 M.2 5 L4.5 4.9'],
 F:[5.5,'M0 10 L.2 .3 L5.5 0 M.1 5 L4.5 4.9'],
 G:[7,'M6.2 1.5 C4 -2 .1 .8 0 5.4 C-.2 11.2 6.3 11.7 6.9 5.5 L3.8 5.7'],
 H:[6.5,'M.2 0 L0 10 M6.5 0 L6.3 10 M0 5.4 L6.4 4.9'],
 I:[.3,'M.3 0 L0 10'],J:[5,'M5 0 L4.8 7 Q4.5 12 0 9'],
 K:[6.5,'M.1 0 L0 10 M6 0 L.2 5.4 L6.5 10'],
 L:[5.4,'M.3 0 L0 10 L5.4 9.7'],
 M:[8.6,'M0 10 L1 0 L4.2 7.9 L7.5 0 L8.6 10'],
 N:[6.7,'M0 10 L.3 0 L6.4 10 L6.7 0'],
 O:[7,'M3.7 0 C-.8 0 -1.4 10 3.3 10 C8 10 8.3 0 3.7 0Z'],
 P:[5.9,'M0 10 L.2 .3 C7.3 -1.7 8.4 5.9 .2 5.8'],
 Q:[7.3,'M3.7 0 C-.8 0 -1.4 10 3.3 10 C8 10 8.3 0 3.7 0Z M4.6 7.6 L7.3 10.6'],
 R:[6.3,'M0 10 L.2 .3 C7 -1.6 8.5 5.3 .4 5.2 L6.3 10'],
 S:[6,'M5.9 1.2 C2 -2.6 -2.7 2.8 2.3 4.6 L4 5.3 C9 7.3 4.3 12.5 0 8.8'],
 T:[6.5,'M0 .3 L6.5 0 M3.4 .3 L3.1 10'],
 U:[6.6,'M.2 0 C.2 3 -1.2 10 3 10 Q6.4 10 6.5 4 L6.6 0'],
 V:[7,'M0 0 L3.1 10 L7 0'],W:[9.5,'M0 0 L1.9 10 L4.8 2.6 L7.1 10 L9.5 0'],
 X:[6.6,'M0 .1 L6.6 10 M6.5 0 L.1 10'],Y:[6.8,'M0 0 L3.3 5.5 L6.8 0 M3.3 5.5 L3.1 10'],
 Z:[6.3,'M0 .3 L6.2 0 L.1 10 L6.3 9.8'],
 0:[6,'M3.3 0 C-.6 0 -1.5 10 2.7 10 C6.8 10 7.1 0 3.3 0Z'],
 1:[3,'M0 2.5 L3 0 L2.8 10'],2:[6,'M0 2 Q1 0 3 0 C10 0 2.7 7 0 10 L6 9.8'],
 3:[6,'M0 1 C5 -2.3 8 3.6 2 4.6 C8.6 4 6.4 12.7 0 9'],
 4:[6,'M4 0 L0 6.6 L6 6.4 M4.6 3 L4.6 10'],
 5:[6,'M5.7 0 L.6 .2 L0 4.9 C7 -0.2 8.5 12.2 .2 9.6'],
 6:[6,'M5 0 C-1 2 -2 10 3 10 C7.4 10 7 2 .4 5.5'],
 7:[6,'M0 .2 L6 0 L1.7 10'],8:[6,'M3 4.8 C-4 1 4 -2 5.4 1.6 C7 5.2 -2 5 0.5 9 C3 12 10 8 3 4.8Z'],
 9:[6,'M5.7 4 C4.5 -4 -3 2 1 5 Q3 7 5.7 4 L4.8 10'],
 '!':[1,'M.9 0 L.3 6.7 M0 9.6 L0 9.9'],'?':[5.7,'M0 1.7 C2 -2 9 .5 4 4 L2.4 5.4 L2.3 6.7 M2 9.6 L2 10'],
 '.':[.5,'M0 9.6 L0 10'],',':[1,'M1 9.3 L0 11.4'],':':[.5,'M0 3 L0 3.3 M0 9 L0 9.3'],
 ';':[1,'M1 3 L1 3.3 M1 9 L0 11'],'…':[6,'M0 9.7 L0 10 M3 9.7 L3 10 M6 9.7 L6 10'],
 '-':[4,'M0 5.5 L4 5.4'],'—':[9,'M0 5.5 L9 5.4'],'–':[6,'M0 5.5 L6 5.4'],
 '(': [2.5,'M2.5 -.4 Q-2.1 5 2.5 11'],')':[2.5,'M0 -.4 Q4.5 5 0 11'],
 '«':[5,'M2.4 3 L0 5.5 L2.3 8 M5.5 3 L3.3 5.5 L5.5 8'],'»':[5,'M0 3 L2.2 5.5 L0 8 M3.2 3 L5.4 5.5 L3.2 8'],
 '"':[3,'M.6 0 L0 2 M3.2 0 L2.7 2'],"'":[1,'M1 0 L.4 2'],'/':[5,'M5 0 L0 10']
 };
 const accents={'́':'M-1 -2 L1 -3.5','̀':'M-1 -3.5 L1 -2','̂':'M-1.8 -2 L0 -3.4 L1.8 -2','̃':'M-2 -2.4 Q-1 -3.4 0 -2.6 T2 -2.8','̈':'M-1.4 -2.6 L-1.4 -2.5 M1.4 -2.6 L1.4 -2.5','̧':'M.4 10.3 L-.4 11.4 Q1.8 12.6 -1 13'};
 const glyphs=new Map(),unit=caption?.059:.065;
 for(const c of new Set(text)){
  if(/\s/.test(c)){glyphs.set(c,{advance:4.4});continue;}
  const [base,a,...rest]=c.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").normalize('NFD');
  const entry=alphabet[base];
  if(!entry||rest.length||(a&&!accents[a]))return null;
  const [w,d]=entry;
  glyphs.set(c,{w,advance:w+2.85,path:new Path2D(d),accent:a&&new Path2D(accents[a])});
 }
 function length(t){let n=0;for(const c of t)n+=glyphs.get(c).advance;return n;}
 return {
  metrics(size){return {measureText:t=>({width:(length(t)+1)*unit*size})};},
  draw(ctx,t,x,y,size,compact=false){
   ctx.save();ctx.translate(x,y);ctx.scale(unit*size,(compact?.057:.067)*size);
   ctx.transform(1,0,caption?-.014:-.105,1,0,0);
   ctx.translate(-length(t)/2+1.425,-5);ctx.strokeStyle='#141318';
   ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=caption?1.44:1.49;
   for(const c of t){
    const g=glyphs.get(c);
    if(g.path)ctx.stroke(g.path);
    if(g.accent){ctx.save();ctx.translate(g.w/2,0);ctx.lineWidth=1.15;ctx.stroke(g.accent);ctx.restore();}
    ctx.translate(g.advance,0);
   }
   ctx.restore();
  }
 };
}
function letterFont(size,l){const style=$('letterFont').value;return (style==='auto'&&l?.italic||style==='classic')?`italic 500 ${size}px Arial, sans-serif`:style==='clean'?`500 ${size}px Arial, sans-serif`:`500 ${size}px "Comic Sans MS", "Chalkboard SE", Arial, sans-serif`;}
function activeLines(d){return d?.lines.filter(l=>!l.ignored)||[];}
function legacySplit(l){return l.coverageAdded&&l.bbox?.adaptive&&!l.spatialValidated;}
function coverageArea(b){return Math.max(0,b.x1-b.x0)*Math.max(0,b.y1-b.y0)}
function coverageOverlap(a,b){return Math.max(0,Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0))*Math.max(0,Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0))}
function coverageBox(v){if(!Array.isArray(v)||v.length!==4||!v.every(n=>Number.isFinite(n)&&n>=0&&n<=1000))return null;const [y0,x0,y1,x1]=v;return x1-x0>=8&&y1-y0>=8?{x0,y0,x1,y1}:null;}
function coverageCandidates(box){const img=$('page'),c=document.createElement('canvas');const padX=Math.max(12,(box.x1-box.x0)*.12),padY=Math.max(12,(box.y1-box.y0)*.35);const x=Math.max(0,box.x0-padX),y=Math.max(0,box.y0-padY),w=Math.min(1000,box.x1+padX)-x,h=Math.min(1000,box.y1+padY)-y;const sw=w*img.naturalWidth/1000,sh=h*img.naturalHeight/1000,scale=Math.min(2,1600/Math.max(sw,sh));c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));try{c.getContext('2d').drawImage(img,x*img.naturalWidth/1000,y*img.naturalHeight/1000,sw,sh,0,0,c.width,c.height);return detect(c,true).map(q=>({...q,x0:x+q.x0*w/1000,x1:x+q.x1*w/1000,y0:y+q.y0*h/1000,y1:y+q.y1*h/1000,contour:q.contour.map(([a,b])=>[x+a*w/1000,y+b*h/1000])}));}finally{c.width=c.height=1;}}
function splitInterior(b,parent,p){
 const fail=m=>{p.diagnostic=m;return null;};
 if(!parent?.contour)return fail('Região original sem contorno');
 const img=$('page'),c=document.createElement('canvas');
 const x=Math.max(b.x0,parent.x0),y=Math.max(b.y0,parent.y0),z=Math.min(b.x1,parent.x1),t=Math.min(b.y1,parent.y1);
 if(z-x<8||t-y<8)return fail('Interseção insuficiente');
 c.width=Math.max(1,Math.round((z-x)*img.naturalWidth/1000));c.height=Math.max(1,Math.round((t-y)*img.naturalHeight/1000));
 try{const ctx=c.getContext('2d');ctx.drawImage(img,x*img.naturalWidth/1000,y*img.naturalHeight/1000,(z-x)*img.naturalWidth/1000,(t-y)*img.naturalHeight/1000,0,0,c.width,c.height);
 const W=c.width,H=c.height,d=ctx.getImageData(0,0,W,H).data,path=new Path2D();parent.contour.forEach(([a,v],i)=>i?path.lineTo((a-x)/(z-x)*W,(v-y)/(t-y)*H):path.moveTo((a-x)/(z-x)*W,(v-y)/(t-y)*H));path.closePath();
 const inside=(a,j)=>ctx.isPointInPath(path,a,j)&&ctx.isPointInPath(path,a-2,j)&&ctx.isPointInPath(path,a+2,j)&&ctx.isPointInPath(path,a,j-2)&&ctx.isPointInPath(path,a,j+2);
 const rows=[];for(let j=2;j<H-2;j++){let ink=[];for(let k=2;k<W-2;k++){const i=(j*W+k)*4;if(inside(k,j)&&Math.max(d[i],d[i+1],d[i+2])<145)ink.push(k);}if(ink.length>=Math.max(2,W*.015))rows.push([j,ink[0],ink.at(-1)]);}
 if(rows.length<3)return fail('Núcleo textual não localizado');
 const lo=Math.min(...rows.map(r=>r[1])),hi=Math.max(...rows.map(r=>r[2])),top=rows[0][0],bottom=rows.at(-1)[0];
 // Use a row-wise eroded interior, not a rectangle enclosing every glyph.
 // Select the local interior span independently on each row; the text center may drift.
 const mid=(lo+hi)/2, spans=[], inkRows=new Map(rows.map(r=>[r[0],r]));
 for(let j=2;j<H-2;j++){
   const candidates=[];let k=2;
   while(k<W-2){if(!inside(k,j)){k++;continue;}const a=k;while(k<W-2&&inside(k,j))k++;if(k-a>=5)candidates.push([j,a,k-1]);}
   const ink=inkRows.get(j), center=ink?(ink[1]+ink[2])/2:mid;
   const valid=candidates.filter(r=>!ink||(r[1]<=ink[1]&&r[2]>=ink[2]));
   valid.sort((a,b)=>Math.abs((a[1]+a[2])/2-center)-Math.abs((b[1]+b[2])/2-center));
   if(valid.length)spans.push(valid[0]);
 }
 // Bridge only tiny gaps with a verified interior intersection, never across artwork.
 const joined=[];for(const r of spans){const prev=joined.at(-1);if(prev&&r[0]-prev[0]>1&&r[0]-prev[0]<=3){const a=Math.max(prev[1],r[1]),v=Math.min(prev[2],r[2]);const bridge=[];for(let j=prev[0]+1;j<r[0];j++){if(v-a<4||!Array.from({length:v-a+1},(_,i)=>a+i).every(k=>inside(k,j)))break;bridge.push([j,a,v]);}if(bridge.length===r[0]-prev[0]-1)joined.push(...bridge);}joined.push(r);}
 const runs=[];for(const r of joined){const last=runs.at(-1)?.at(-1);if(!last||r[0]!==last[0]+1||Math.min(r[2],last[2])-Math.max(r[1],last[1])<2)runs.push([]);runs.at(-1).push(r);}
 const run=runs.find(r=>rows.every(([j,a,v])=>r.some(([yy,l,h])=>yy===j&&a>=l&&v<=h)));if(!run)return fail('Pixels textuais não cobertos por interior seguro');
 let light=0,total=0;for(const [j,a,v] of run)for(let k=a;k<=v;k++){const i=(j*W+k)*4;total++;if(Math.min(d[i],d[i+1],d[i+2])>=185&&Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])<55)light++;}
 if(!total||light/total<.60)return fail('Fundo interno insuficiente: '+Math.round(100*light/Math.max(1,total))+'%');
 if(rows.some(([j,a,v])=>!run.some(([r,l,h])=>r===j&&a>=l&&v<=h)))return fail('Núcleo ultrapassa interior delimitado');
 const norm=(u,f)=>[x+u/W*(z-x),y+f/H*(t-y)];
 const contour=run.flatMap(([j,a,v])=>[norm(a,j-.5),norm(a,j+.5)]).concat([...run].reverse().flatMap(([j,a,v])=>[norm(v,j+.5),norm(v,j-.5)]));
 return {x0:Math.min(...contour.map(r=>r[0])),y0:contour[0][1],x1:Math.max(...contour.map(r=>r[0])),y1:run.at(-1)[0]/H*(t-y)+y+.5/H*(t-y),contour,kind:'irregular',adaptive:true};
 }finally{c.width=c.height=1;}
}
function partitionParents(parent,group){
 if(!parent?.contour)return null;
 const boxes=group.map(q=>coverageBox(q.box));if(boxes.some(b=>!b))return null;
 const seeds=boxes.map(b=>[(b.x0+b.x1)/2,(b.y0+b.y1)/2]);
 const img=$('page'),sx=img.naturalWidth/1000,sy=img.naturalHeight/1000;
 return seeds.map((a,i)=>{
 let poly=parent.contour.map(v=>[...v]);
 for(let j=0;j<seeds.length;j++){if(j===i)continue;const b=seeds[j],dx=(b[0]-a[0])*sx*sx,dy=(b[1]-a[1])*sy*sy,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
 const dist=Math.hypot((b[0]-a[0])*sx,(b[1]-a[1])*sy);if(dist<8)return null;
 const gap=2*dist;const f=v=>dx*(v[0]-mx)+dy*(v[1]-my)+gap;
 const out=[];for(let k=0;k<poly.length;k++){const u=poly[k],v=poly[(k+1)%poly.length],fu=f(u),fv=f(v);if(fu<=0)out.push(u);if((fu<=0)!==(fv<=0)){const t=fu/(fu-fv);out.push([u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])]);}}poly=out;if(poly.length<3)return null;
 }
 return {...parent,partitionFallback:true,contour:poly,x0:Math.min(...poly.map(v=>v[0])),x1:Math.max(...poly.map(v=>v[0])),y0:Math.min(...poly.map(v=>v[1])),y1:Math.max(...poly.map(v=>v[1]))};
 });
}
function independentBalloonParents(parent,group){
 const boxes=group.map(q=>coverageBox(q.box));if(boxes.some(b=>!b))return null;
 const candidates=coverageCandidates(parent).filter(q=>q.kind!=='irregular');
 const chosen=boxes.map(b=>{const ranked=candidates.map(q=>({q,v:coverageOverlap(q,b)/Math.max(1,coverageArea(q)+coverageArea(b)-coverageOverlap(q,b))})).sort((a,b)=>b.v-a.v);return ranked[0]?.v>=.35&&(!ranked[1]||ranked[0].v-ranked[1].v>=.12)?ranked[0].q:null;});
 if(chosen.some(q=>!q)||new Set(chosen).size!==chosen.length)return null;
 return chosen;
}
function smartCaptionCandidates(img,old,point,relaxed=false){
 const c=document.createElement('canvas'),ow=old.x1-old.x0,oh=old.y1-old.y0;
 const x=Math.max(0,old.x0-Math.max(25,ow*.25)),y=Math.max(0,old.y0-Math.max(20,oh*2)),rw=Math.min(1000,old.x1+Math.max(25,ow*.25))-x,rh=Math.min(1000,old.y1+Math.max(20,oh*2))-y;
 const sw=rw*img.naturalWidth/1000,sh=rh*img.naturalHeight/1000,scale=Math.min(2,1800/Math.max(sw,sh));c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));const w=c.width,h=c.height,ctx=c.getContext('2d');
 try{ctx.drawImage(img,x*img.naturalWidth/1000,y*img.naturalHeight/1000,sw,sh,0,0,w,h);const d=ctx.getImageData(0,0,w,h).data, X=a=>x+a/w*rw,Y=b=>y+b/h*rh,px=(point[0]-x)/rw*w,py=(point[1]-y)/rh*h,out=[];
 const dark=(a,b)=>{const k=(b*w+a)*4;return Math.max(d[k],d[k+1],d[k+2])<(relaxed?175:145);};
 const light=(a,b)=>{const k=(b*w+a)*4;return Math.min(d[k],d[k+1],d[k+2])>185&&Math.max(d[k],d[k+1],d[k+2])-Math.min(d[k],d[k+1],d[k+2])<55;};
 const a0=Math.max(1,Math.floor((old.x0-x)/rw*w)),a1=Math.min(w-2,Math.ceil((old.x1-x)/rw*w)),b0=(old.y0-y)/rh*h,b1=(old.y1-y)/rh*h;
 const lo=Math.round(a0+(a1-a0)*.12),hi=Math.round(a1-(a1-a0)*.12);if(hi-lo<12)return [];
 const rows=[];for(let b=1;b<h-1;b++){let n=0;for(let a=lo;a<=hi;a++)if(dark(a,b))n++;if(n/(hi-lo+1)>(relaxed?.55:.72))rows.push(b);}
 if(rows.length<2)return [];
 // Vertical ink counts and four interleaved summed-area tables. The latter
 // preserve the original every-other-pixel sampling for either starting parity.
 const ink=new Uint16Array(w*(h+1)),white=new Uint32Array(w*h);
 for(let b=0;b<h;b++)for(let a=0;a<w;a++){
  const k=b*w+a;
  ink[k+w]=ink[k]+Number(dark(a,b));
  white[k]=Number(light(a,b))+(a>=2?white[k-2]:0)+(b>=2?white[k-2*w]:0)-(a>=2&&b>=2?white[k-2*w-2]:0);
 }
 const sum=(a,b)=>a<0||b<0?0:white[b*w+a];
 const edge=new Uint16Array(w+1),area=coverageArea(old);
 const rank=(a,b)=>b.score-a.score||a.t-b.t||a.bot-b.bot||a.L-b.L||a.R-b.R;
 let budget=16000000;
 const check=n=>{budget-=n;if(budget<0)throw Error('Bordas ambíguas demais. Revise o contorno manualmente.');};
 const tops=rows.filter(b=>b<=py+3).sort((a,b)=>Math.abs(a-b0)-Math.abs(b-b0));
 const bottoms=rows.filter(b=>b>=py-3).sort((a,b)=>Math.abs(a-b1)-Math.abs(b-b1));
 for(const t of tops)for(const bot of bottoms){
  if(bot-t<8||bot-t>Math.max(12,(b1-b0)*3))continue;
  const inset=Math.max(2,Math.round((bot-t)*.045)),u=t+inset,v=bot-inset;
  const y0=Y(u),y1=Y(v),dy=Math.max(0,Math.min(y1,old.y1)-Math.max(y0,old.y0));
  // Intersection over union cannot exceed the vertical overlap ratio.
  if(dy<oh*.4-1e-9||out.length===8&&dy/(oh+y1-y0-dy)+1e-9<out[7].score)continue;
  check(w);
  const left=[],right=[];
  for(let a=1;a<w-1;a++){
   edge[a+1]=edge[a]+Number(dark(a,t)&&dark(a,bot));
   if((ink[(bot+1)*w+a]-ink[t*w+a])/(bot-t+1)<=(relaxed?.65:.78))continue;
   if(a<=lo&&a<px)left.push(a);
   if(a>=hi&&a>px)right.push(a);
  }
  const V=v-((v-u)%2);
  for(const L of left){
   check(right.length);
   for(const R of right){
    if(R-L<(bot-t)*2||(edge[R+1]-edge[L])/(R-L+1)<(relaxed?.48:.72))continue;
    const l=L+inset,r=R-inset;if(r<=l||v<=u)continue;
    const x0=X(l),x1=X(r),qa=(x1-x0)*(y1-y0),ov=dy*Math.max(0,Math.min(x1,old.x1)-Math.max(x0,old.x0));
    const score=ov/Math.max(1,qa+area-ov);
    if(score<.15||ov/Math.max(1,area)<.4||qa>area*3||out.length===8&&score<out[7].score)continue;
    const H=r-((r-l)%2),count=sum(H,V)-sum(l-2,V)-sum(H,u-2)+sum(l-2,u-2);
    if(count/(((H-l)/2+1)*((V-u)/2+1))<(relaxed?.72:.60))continue;
    const q={x0,x1,y0,y1,kind:'caixa provável',adaptive:true,contour:[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]};
    out.push({q,score,t,bot,L,R});out.sort(rank);if(out.length>8)out.pop();
   }
  }
 }
 return out.map(({q,score})=>({q,score}));
 }finally{c.width=c.height=1;}
}
function smartBalloonCandidates(img,old,point,preview75=false){
 const c=document.createElement('canvas'),padX=Math.max(45,(old.x1-old.x0)*.85),padY=Math.max(45,(old.y1-old.y0)*1.6),x=Math.max(0,old.x0-padX),y=Math.max(0,old.y0-padY),rw=Math.min(1000,old.x1+padX)-x,rh=Math.min(1000,old.y1+padY)-y;
 const sw=rw*img.naturalWidth/1000,sh=rh*img.naturalHeight/1000,scale=Math.min(2,900/Math.max(sw,sh));c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));const w=c.width,h=c.height,ctx=c.getContext('2d');ctx.drawImage(img,x*img.naturalWidth/1000,y*img.naturalHeight/1000,sw,sh,0,0,w,h);const pixels=ctx.getImageData(0,0,w,h).data;const out=[];
 try{for(const threshold of [245,235,225,215,205,185,165]){const mask=new Uint8Array(w*h),queue=new Int32Array(w*h);for(let i=0;i<mask.length;i++){const k=i*4,a=pixels[k],b=pixels[k+1],z=pixels[k+2];mask[i]=Math.min(a,b,z)>=threshold&&Math.max(a,b,z)-Math.min(a,b,z)<48?1:0;}for(let i=0;i<mask.length;i++){if(!mask[i])continue;let head=0,tail=1,L=w,R=0,T=h,B=0;queue[0]=i;mask[i]=0;while(head<tail){const j=queue[head++],a=j%w,b=Math.floor(j/w);L=Math.min(L,a);R=Math.max(R,a);T=Math.min(T,b);B=Math.max(B,b);for(const n of [a?j-1:-1,a<w-1?j+1:-1,b?j-w:-1,b<h-1?j+w:-1])if(n>=0&&mask[n]){mask[n]=0;queue[tail++]=n;}}const bw=R-L+1,bh=B-T+1;if(L===0||T===0||R===w-1||B===h-1||bw<12||bh<8||tail/(bw*bh)<.30)continue;
 const left=new Int32Array(bh).fill(w),right=new Int32Array(bh).fill(-1);for(let k=0;k<tail;k++){const j=queue[k],a=j%w,b=Math.floor(j/w)-T;left[b]=Math.min(left[b],a);right[b]=Math.max(right[b],a);}const rows=[];for(let b=0;b<bh;b++){if(right[b]-left[b]<4)continue;const a=left[b]+1,z=right[b]-1;let neutral=0;for(let k=a;k<=z;k++){const j=((T+b)*w+k)*4;if(Math.max(pixels[j],pixels[j+1],pixels[j+2])-Math.min(pixels[j],pixels[j+1],pixels[j+2])<65)neutral++;}if(neutral/(z-a+1)<.94){
 if(!preview75)continue;
 // A thin balloon tail may cross the same scanline as the body.
 // Keep only the widest neutral run, never the intervening artwork.
 let best=0,start=a,lo,hi;
 for(let k=a;k<=z+1;k++){
  const j=((T+b)*w+k)*4;
  if(k<=z&&Math.max(pixels[j],pixels[j+1],pixels[j+2])-Math.min(pixels[j],pixels[j+1],pixels[j+2])<65)continue;
  if(k-start>best){best=k-start;lo=start;hi=k-1;}
  start=k+1;
 }
 if(best>6&&best>(z-a)*.32)rows.push([b,lo,hi]);
 continue;
}
rows.push([b,a,z]);}const runs=[];for(const row of rows){const last=runs.at(-1);if(!last||row[0]!==last.at(-1)[0]+1)runs.push([row]);else last.push(row);}const body=runs.sort((a,b)=>b.reduce((n,r)=>n+r[2]-r[1],0)-a.reduce((n,r)=>n+r[2]-r[1],0))[0];if(!body||body.length<Math.max(8,bh*.35)||body.reduce((n,r)=>n+r[2]-r[1],0)<tail*.55)continue;rows.splice(0,rows.length,...body);
 const X=a=>x+a/w*rw,Y=b=>y+b/h*rh;const contour=rows.map(([b,a])=>[X(a),Y(T+b)]).concat(rows.slice().reverse().map(([b,a,z])=>[X(z),Y(T+b)]));const q={x0:X(Math.min(...rows.map(r=>r[1]))),x1:X(Math.max(...rows.map(r=>r[2]))),y0:Y(T+rows[0][0]),y1:Y(T+rows.at(-1)[0]),contour,kind:'balão provável',adaptive:true};const overlap=coverageOverlap(q,old),score=overlap/Math.max(1,coverageArea(q)+coverageArea(old)-overlap);const py=(point[1]-y)/rh*h-T,px=(point[0]-x)/rw*w;const near=rows.some(([b,a,z])=>Math.abs(b-py)<=Math.max(5,bh*.18)&&px>=a-bw*.12&&px<=z+bw*.12);if(!near||score<.12||overlap/Math.max(1,coverageArea(old))<.35||coverageArea(q)>coverageArea(old)*4)continue;out.push({q,score});}}
 return out.sort((a,b)=>b.score-a.score);
 }finally{c.width=c.height=1;}
}
function auditSmartCandidate(b){
 const img=$('page'),w=b.x1-b.x0,h=b.y1-b.y0,center=[b.x0+w/2,b.y0+h/2];
 const ratio=w*img.naturalWidth/Math.max(1,h*img.naturalHeight);
 const candidates=[];const add=vs=>candidates.push(...vs.filter(v=>v.score>=.55));
 add(smartBalloonCandidates(img,b,center));if(ratio>=2){splitPhase('bordas da caixa');add(smartCaptionCandidates(img,b,center));}
 if(!candidates.length){splitPhase('busca alternativa');for(const f of [.30,.70])add(smartBalloonCandidates(img,b,[center[0],b.y0+h*f]));if(ratio>=2)add(smartCaptionCandidates(img,b,center,true));}
 candidates.sort((a,b)=>b.score-a.score);const best=candidates[0];if(!best)return null;
 if(candidates.some(v=>best.score-v.score<.12&&coverageOverlap(v.q,best.q)/Math.max(1,coverageArea(v.q)+coverageArea(best.q)-coverageOverlap(v.q,best.q))<.80))return null;
 return best.q;
}
function proposalLine(p,manual=false,parent=null){delete p.diagnostic;const b=coverageBox(p.box);if(!b||(!manual&&!p.certain)||!p.original?.trim()||!p.translation?.trim()){p.diagnostic='Proposta incompleta ou não confirmada pela IA';return null;}const matches=(p.kind==='split'?[]:coverageCandidates(b)).map(q=>({q,score:coverageOverlap(q,b)/Math.max(1,coverageArea(q)+coverageArea(b)-coverageOverlap(q,b))})).filter(v=>v.q.kind!=='irregular'&&v.score>=(manual?.38:.55)).sort((a,b)=>b.score-a.score);let candidate=p.kind==='split'?splitInterior(parent.partitionFallback?b:parent,parent,p):(!matches.length||matches[1]&&matches[0].score-matches[1].score<.12?null:matches[0].q);if(!candidate&&p.kind==='missing'&&p.certain){try{candidate=auditSmartCandidate(b);}catch{}}if(!candidate){p.diagnostic ||= 'Contorno seguro não localizado';return null;}const l={text:p.original.trim(),translation:p.translation.trim(),confidence:74,qualityReview:'confirmed',italic:!!p.italic,bbox:candidate,coverageAdded:true,spatialValidated:true};const c=document.createElement('canvas');try{renderTranslation($('page'),{lines:[l]},c);if(l.renderIssue){p.diagnostic=l.renderIssue;return null;}return l;}finally{c.width=c.height=1;}}
function splitApprovedLine(p){return {text:p.original.trim(),translation:p.translation.trim(),confidence:74,qualityReview:'confirmed',italic:!!p.italic,bbox:structuredClone(p.approvedBox),coverageAdded:true,spatialValidated:true};}
function proposalTarget(d,p){if(p.targetKey){const matches=d.lines.filter(l=>coverageKey(l)===p.targetKey);return matches.length===1?matches[0]:null;}return d.lines[p.id-1];}
function coverageKey(l){return JSON.stringify([l.text,l.bbox.x0,l.bbox.y0,l.bbox.x1,l.bbox.y1]);}
function maskOverlap(a,b){
 if(!coverageOverlap(a,b))return 0;
 if(!a.contour||!b.contour)return coverageOverlap(a,b)/Math.max(1,Math.min(coverageArea(a),coverageArea(b)));
 const c=document.createElement('canvas');c.width=c.height=1000;
 try{const ctx=c.getContext('2d',{willReadFrequently:true});const raster=q=>{ctx.clearRect(0,0,1000,1000);const path=new Path2D();q.contour.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();ctx.fill(path);return ctx.getImageData(0,0,1000,1000).data;};const A=raster(a),B=raster(b);let na=0,nb=0,n=0;for(let i=3;i<A.length;i+=4){const x=A[i]>=128,y=B[i]>=128;na+=x;nb+=y;n+=x&&y;}return n/Math.max(1,Math.min(na,nb));}finally{c.width=c.height=1;}
}
function coverageResolve(d,p,manual=false){const ps=d.coverage.proposals,old=p.kind==='missing'?null:proposalTarget(d,p);let group=p.kind==='split'?ps.filter(q=>q.kind==='split'&&q.targetKey===p.targetKey):[p];if(p.kind==='nontext'){if(!manual||!old||old.ignored)return 0;old.ignored={reason:'sem conteúdo textual (revisão manual)'};}else{if(p.kind==='split'&&(!old||old.ignored||group.length<2)){p.diagnostic='Região original não localizada ou grupo incompleto';return 0;}if(p.kind==='split'&&!old.renderIssue){const test=document.createElement('canvas');try{renderTranslation($('page'),{lines:[old]},test);}finally{test.width=test.height=1;}if(!old.renderIssue){p.diagnostic='Região composta: confirme separadamente os contornos de todos os balões';return 0;}}const partitions=p.kind==='split'?(independentBalloonParents(old.bbox,group)||partitionParents(old.bbox,group)):null;if(p.kind==='split'&&(!partitions||partitions.some(v=>!v))){for(const q of group)q.diagnostic='Sementes insuficientes para separar balões';return 0;}const ls=group.map((q,i)=>proposalLine(q,manual,partitions?partitions[i]:old?.bbox));if(ls.some(l=>!l)){for(const q of group)if(!q.diagnostic)q.diagnostic='Aguardando validação dos demais balões';return 0;}const fail=msg=>{for(const q of group)q.diagnostic=msg;return 0;};for(let j=0;j<ls.length;j++){const l=ls[j];for(const q of d.lines){if(q===old||q.ignored)continue;const ratio=maskOverlap(q.bbox,l.bbox);if(ratio>(p.kind==='missing'?.02:.15))return fail(`Balão ${j+1}: conflito com região ${d.lines.indexOf(q)+1} (${Math.round(ratio*100)}% da máscara)`);}for(let k=0;k<j;k++){const ratio=maskOverlap(ls[k].bbox,l.bbox);if(ratio>.02)return fail(`Balões ${k+1} e ${j+1}: máscaras sobrepostas (${(ratio*100).toFixed(1)}%)`);}if(p.kind==='split'&&coverageOverlap(l.bbox,old.bbox)/Math.max(1,coverageArea(l.bbox))<.45)return fail(`Balão ${j+1}: fora da região original`);}if(old)split91(d,old,ls);else insert91(d,ls[0]);d.lines=d.lines.filter(l=>p.kind!=='split'||l!==old).concat(ls);d.coverage.added=(d.coverage.added||0)+ls.length;}d.coverage.proposals=ps.filter(q=>!group.includes(q));d.coverage.open=d.coverage.proposals.length;return group.length;}
function autoText(s){return String(s||'').normalize('NFKD').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}
function autoSimilarity(a,b){if(!a||!b)return 0;let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]!==b[j-1]));prev=row;}return 1-prev[b.length]/Math.max(a.length,b.length);}
function autoDuplicate(d,p){const b=coverageBox(p.box),t=autoText(p.original);return p.kind==='missing'&&p.certain&&b&&t.length>=2&&d.lines.some(l=>!l.ignored&&!l.renderIssue&&l.translation?.trim()&&l.bbox.contour&&autoText(l.text)===t&&coverageOverlap(b,l.bbox)/Math.max(1,Math.min(coverageArea(b),coverageArea(l.bbox)))>=.85);}
function splitPhase(phase){self.postMessage({phase});}
// Sample only the interior of the recovered rows, away from the outline.
function pairHasText(mask){
 const img=$('page'),c=document.createElement('canvas'),p=mask.contour;
 const sx=mask.x0*img.naturalWidth/1000,sy=mask.y0*img.naturalHeight/1000;
 const sw=(mask.x1-mask.x0)*img.naturalWidth/1000,sh=(mask.y1-mask.y0)*img.naturalHeight/1000;
 const w=c.width=Math.max(1,Math.min(640,Math.round(sw))),h=c.height=p.length/2;
 try{
  const ctx=c.getContext('2d');ctx.drawImage(img,sx,sy,sw,sh,0,0,w,h);
  const pixels=ctx.getImageData(0,0,w,h).data;
  const X=x=>w*(x-mask.x0)/(mask.x1-mask.x0);
  let n=0,ink=0,light=0,inkRows=0;
  for(let j=Math.ceil(h*.10);j<h*.90;j++){
   const left=Math.ceil(X(p[j][0])+w*.05),right=Math.floor(X(p[p.length-1-j][0])-w*.05);
   let dark=0;
   for(let i=left;i<right;i++){
    const k=(j*w+i)*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2];
    n++;
    if(Math.max(r,g,b)<165)dark++;
    if(Math.min(r,g,b)>185&&Math.max(r,g,b)-Math.min(r,g,b)<55)light++;
   }
   ink+=dark;if(dark>=2)inkRows++;
  }
  return n>=50&&inkRows>=2&&ink/n>=.005&&ink/n<.38&&light/n>=.56;
 }finally{c.width=c.height=1;}
}
// Two stacked utterances may share a single light background. Recover the
// narrow bridge from paired scanlines, never drawing across the bridge.
function connectedPair(group,preview75=false){
 if(group.length!==2)return null;
 const boxes=group.map(p=>coverageBox(p.box));
 if(boxes.some(b=>!b))return null;
 const cy=b=>(b.y0+b.y1)/2,cx=b=>(b.x0+b.x1)/2;
 const [a,b]=boxes.slice().sort((x,y)=>cy(x)-cy(y));
 const gap=cy(b)-cy(a);
 if(gap<.38*((a.y1-a.y0)+(b.y1-b.y0))||a.y1>b.y0+.25*gap||
    Math.min(a.x1,b.x1)<=Math.max(a.x0,b.x0))return null;
 splitPhase('verificando ligação entre balões');
 const region={x0:Math.min(a.x0,b.x0),x1:Math.max(a.x1,b.x1),y0:a.y0,y1:b.y1};
 const iou=(p,q)=>{const n=coverageOverlap(p,q);return n/Math.max(1,coverageArea(p)+coverageArea(q)-n);};
 const matches=[];
 for(const {q} of smartBalloonCandidates($('page'),region,[cx(a),cy(a)],preview75)){
  if(q.y0>=cy(a)||q.y1<=cy(b))continue;
  const rows=[],c=q.contour;
  for(let i=0;i<c.length/2;i++){
   const [l,y]=c[i],r=c[c.length-1-i][0];
   rows.push({l,r,y,w:r-l});
  }
  const top=rows.filter(t=>Math.abs(t.y-cy(a))<gap*.23);
  const bottom=rows.filter(t=>Math.abs(t.y-cy(b))<gap*.23);
  if(top.length<3||bottom.length<3)continue;
  const peak=rs=>Math.max(...rs.map(t=>t.w));
  const narrow=(preview75?.36:.30)*Math.min(peak(top),peak(bottom));
  const neck=rows.filter(t=>t.y>cy(a)+gap*.23&&t.y<cy(b)-gap*.23&&t.w<narrow);
  if(neck.length<(preview75?1:2)||neck.at(-1).y-neck[0].y>gap*.38)continue;
  const first=rows.indexOf(neck[0]),last=rows.indexOf(neck.at(-1));
  if(last-first+1!==neck.length)continue;
  function body(rs,proposal){
   if(preview75){
    // Remove isolated outward spikes where a speech tail rejoins the body.
    const d=Math.max(2,Math.floor(rs.length*.12));
    const mid=rs.slice(Math.floor(rs.length*.45),Math.ceil(rs.length*.56));
    const median=k=>mid.map(t=>t[k]).sort((a,b)=>a-b)[Math.floor(mid.length/2)];
    const centerLeft=median("l"),centerRight=median("r");
    rs=rs.map((t,j)=>{
     if(j<d*1.5||j+d*1.5>=rs.length){const l=Math.max(t.l,Math.min(t.r-1,centerLeft+centerRight-t.r));return {...t,l,w:t.r-l};}
     const a=rs[j-d],b=rs[j+d],slack=t.w*.04;
     const l=Math.max(t.l,centerLeft+centerRight-t.r,centerLeft,(a.l+b.l)/2-slack),r=Math.min(t.r,centerRight,(a.r+b.r)/2+slack);
     return {...t,l,r,w:r-l};
    });
    if(rs.some(t=>t.w<=0))return null;
   }
   if(rs.length<8||!rs.some(t=>Math.abs(t.y-cy(proposal))<gap*.08&&t.l<cx(proposal)&&cx(proposal)<t.r))return null;
   const width=peak(rs);
   if(rs.filter(t=>t.w>=width*.55).length<rs.length*.45)return null;
   const mask={x0:Math.min(...rs.map(t=>t.l)),x1:Math.max(...rs.map(t=>t.r)),
    y0:rs[0].y,y1:rs.at(-1).y,kind:'balão provável',adaptive:true,
    contour:rs.map(t=>[t.l,t.y]).concat(rs.slice().reverse().map(t=>[t.r,t.y]))};
   const score=iou(mask,proposal);
   // A proposal may outline just the lettering. Require centered, contained
   // text when the box does not describe the full balloon.
   if(score<.65&&(score<.32||coverageOverlap(mask,proposal)/coverageArea(proposal)<.93||
     Math.abs(cx(proposal)-cx(mask))>width*.13||Math.abs(cy(proposal)-cy(mask))>(mask.y1-mask.y0)*.16))return null;
   return mask;
  }
  const upper=body(rows.slice(0,first),a),lower=body(rows.slice(last+1),b);
  if(upper&&lower)matches.push(boxes[0]===a?[upper,lower]:[lower,upper]);
 }
 if(matches.length<2)return null;
 if(preview75){
  const stable=matches.map(p=>matches.filter(q=>p.every((m,j)=>iou(m,q[j])>=.88))).sort((a,b)=>b.length-a.length)[0];
  if(stable.length<2||stable.length<=matches.length/2)return null;
  matches.splice(0,matches.length,...stable);
 }
 const best=matches[0];
 if(matches.some(pair=>pair.some((m,i)=>iou(m,best[i])<.85)))return null;
 if(!best.every(pairHasText))throw Error('Texto ou fundo dos balões interligados inconclusivo. Revise manualmente.');
 return best;
}
function autoSplit(d,p){const old=proposalTarget(d,p),group=d.coverage.proposals.filter(q=>q.kind==='split'&&q.targetKey===p.targetKey);const fail=msg=>{for(const q of group)q.diagnostic=msg;return 0;};if(!old)return fail('Região original não localizada');if(old.ignored||old.spatialValidated)return fail('Região original protegida');if(group.length<2)return fail('Grupo incompleto');if(group.some(q=>q.approvedBox))return fail('Grupo com aprovação manual parcial');if(group.some(q=>!q.certain||!autoText(q.original)||!q.translation?.trim()))return fail('Grupo sem confirmação ou texto completo');
 const joined=autoText(group.map(q=>q.original).join('')),reverse=autoText([...group].reverse().map(q=>q.original).join('')),original=autoText(old.text);if(Math.max(autoSimilarity(original,joined),autoSimilarity(original,reverse))<(original.length>=30?.94:1))return fail('Transcrição composta diverge do OCR original');
 const ls=[],pair=connectedPair(group);
 for(const q of group){
  if(pair){ls.push(splitApprovedLine({...q,approvedBox:pair[ls.length]}));continue;}
  splitPhase('contorno '+(ls.length+1)+'/'+group.length);
  const b=coverageBox(q.box);if(!b)return fail('Coordenadas inválidas');
  const candidate=auditSmartCandidate(b);if(!candidate||!candidate.contour||coverageOverlap(candidate,b)/Math.max(1,coverageArea(candidate)+coverageArea(b)-coverageOverlap(candidate,b))<.65)return fail('Contorno individual não localizado com segurança');
  ls.push(splitApprovedLine({...q,approvedBox:candidate}));
 }
 splitPhase('conflitos de máscaras');
 const others=d.lines.filter(l=>l!==old);for(let i=0;i<ls.length;i++){const b=ls[i].bbox;if(coverageOverlap(b,old.bbox)/Math.max(1,coverageArea(b))<.85)return fail('Máscara fora da região original');if(others.some(l=>!l.ignored&&maskOverlap(l.bbox,b)>.02))return fail('Conflito com região existente');if(ls.slice(0,i).some(l=>maskOverlap(l.bbox,b)>.02))return fail('Conflito entre balões compostos');}
 splitPhase('encaixe do texto');const c=document.createElement('canvas');try{renderTranslation($('page'),{...d,lines:ls},c);if(ls.some(l=>l.renderIssue))return fail('Renderização: '+ls.filter(l=>l.renderIssue).map(l=>l.renderIssue).join('; '));}finally{c.width=c.height=1;}
 if(pair)splitPhase('balões interligados separados');
 split91(d,old,ls);d.lines=[...others,...ls];d.coverage.proposals=d.coverage.proposals.filter(q=>!group.includes(q));d.coverage.added=(d.coverage.added||0)+ls.length;return group.length;
}
self.onmessage=async e=>{let bitmap;try{const {blob,data,settings:opts,operation,proposalIndex}=e.data;settings=opts;rtl91=!!e.data.rtl91;if(typeof OffscreenCanvas==='undefined')throw Error('OffscreenCanvas indisponível');bitmap=await createImageBitmap(blob);page=new OffscreenCanvas(bitmap.width,bitmap.height);page.naturalWidth=bitmap.width;page.naturalHeight=bitmap.height;page.getContext('2d').drawImage(bitmap,0,0);bitmap.close();bitmap=null;if(operation==='validate68'){
 const canvas=new OffscreenCanvas(1,1);
 try{
  const stats=renderTranslation(page,data,canvas);
  self.postMessage({...stats,issue:activeLines(data).find(l=>l.renderIssue)?.renderIssue||''});
 }finally{canvas.width=canvas.height=1;}
 return;
}if(operation==='pair73'){self.postMessage(await previewPair73(data));return;}if(operation==='editPreview'){self.postMessage(await renderMissingPreview(data.line,'edição local'));return;}if(operation==='inspectSplits'){self.postMessage(await inspectSplits(data));return;}if(operation==='diagonal'||operation==='diagonalPreview'){self.postMessage(await diagonalReview(data,operation));return;}let resolved=0;const p=data.coverage.proposals[proposalIndex];if(operation==='validate'){const c=new OffscreenCanvas(1,1);renderTranslation(page,data,c);data.renderChecked=true;c.width=c.height=1;}else if(operation==='split')resolved=autoSplit(data,p);else if(operation==='missing')resolved=coverageResolve(data,p);self.postMessage({data,resolved});}catch(e){self.postMessage({error:String(e.message||e)});}finally{bitmap?.close();if(page)page.width=page.height=1;}};

// Project the dark pixels inside an existing OCR contour onto slanted axes.
// Accept a gap only when both the text and the envelope shift sideways.
function diagonalBlocks(img,b){
 const poly=b?.contour;
 if(!poly||poly.length<8||poly.length>4096)return null;
 const dx=b.x1-b.x0,dy=b.y1-b.y0,W=dx*img.naturalWidth/1000,H=dy*img.naturalHeight/1000;
 if(!(W>=50&&H>=36&&W/H>.65&&W/H<6))return null;
 const scale=Math.min(2,640/Math.max(W,H)),w=Math.round(W*scale),h=Math.round(H*scale);
 const canvas=new OffscreenCanvas(w,h);
 try{
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,b.x0*img.naturalWidth/1000,b.y0*img.naturalHeight/1000,W,H,0,0,w,h);
  const pixels=ctx.getImageData(0,0,w,h).data;
  const path=new Path2D();
  poly.forEach(([x,y],j)=>path[j?'lineTo':'moveTo']((x-b.x0)*w/dx,(y-b.y0)*h/dy));path.closePath();
  ctx.clearRect(0,0,w,h);ctx.fill(path);
  const mask=ctx.getImageData(0,0,w,h).data;
  const xs=[],ys=[],rows=[];
  let light=0,area=0;
  const pad=Math.max(2,Math.round(Math.min(w,h)*.026));
  for(let y=pad;y<h-pad;y++){
   let left=w,right=-1;
   for(let x=pad;x<w-pad;x++){
    const k=4*(y*w+x);
    if(mask[k+3]<200)continue;
    left=Math.min(x,left);right=x;
    if([k-4*pad,k+4*pad,k-4*w*pad,k+4*w*pad].some(j=>mask[j+3]<200))continue;
    area++;
    if(Math.min(pixels[k],pixels[k+1],pixels[k+2])>=183)light++;
    if(Math.max(pixels[k],pixels[k+1],pixels[k+2])<149){xs.push((x+.5)/w);ys.push((y+.5)/h);}
   }
   if(right-left>w*.26)rows.push({x:(left+right+1)/(2*w),y:(y+.5)/h});
  }
  const n=xs.length;
  if(n<60||n<area*.012||n>area*.36||light<area*.55)return null;
  const mean=a=>a.reduce((s,r)=>s+r.x,0)/a.length;
  const shift=mean(rows.filter(r=>r.y>.6&&r.y<.85))-mean(rows.filter(r=>r.y>.15&&r.y<.4));
  if(!(Math.abs(shift)>.15))return null;
  let best=null;
  for(const slope of [.18,.26,.34,.44,.56,.68,.8,1].map(v=>v*Math.sign(shift))){
   const bins=200,cnt=new Uint32Array(400),sx=new Float64Array(400),sy=new Float64Array(400);
   let tx=0,ty=0;
   for(let j=0;j<n;j++){
    const k=Math.floor((ys[j]+slope*(xs[j]-.5)+.5)*bins);
    cnt[k]++;sx[k]+=xs[j];sy[k]+=ys[j];tx+=xs[j];ty+=ys[j];
   }
   let m=0,x=0,y=0;
   for(let k=0;k<240;k++){
    m+=cnt[k];x+=sx[k];y+=sy[k];
    if(k<160||m<n*.16||n-m<n*.16)continue;
    const delta=(tx-x)/(n-m)-x/m;
    if(delta*Math.sign(shift)<.18||(ty-y)/(n-m)-y/m<.24)continue;
    let radius=0;
    while(radius<28&&cnt[k-radius]+cnt[k+1+radius]<=n*.00065)radius++;
    if(radius<3)continue;
    const score=radius/(1+Math.abs(slope))-.04*Math.abs(k-200);
    if(!best||score>best.score)best={slope,cut:(k+1)/bins-.5,ratio:m/n,score};
   }
  }
  if(!best)return null;
  const distance=([x,y])=>(y-b.y0)/dy+best.slope*((x-b.x0)/dx-.5)-best.cut;
  const halves=[-1,1].map(side=>{
   const contour=[];
   let prev=poly.at(-1),a=distance(prev)*side;
   for(const point of poly){
    const z=distance(point)*side;
    if((a>=0)!==(z>=0))contour.push(prev.map((v,i)=>v+(point[i]-v)*a/(a-z)));
    if(z>=0)contour.push(point);
    prev=point;a=z;
   }
   const X=contour.map(p=>p[0]),Y=contour.map(p=>p[1]);
   return {contour,x0:Math.min(...X),x1:Math.max(...X),y0:Math.min(...Y),y1:Math.max(...Y),kind:'balão provável',diagonal:true,adaptive:true};
  });
  if(halves.some(q=>q.contour.length<5||coverageArea(q)<.15*coverageArea(b)))return null;
  return {halves,ratio:best.ratio};
 }finally{canvas.width=canvas.height=1;}
}
async function diagonalReview(data,operation){
 const {lines,slot,pair}=data;
 if(operation==='diagonal'){
  const candidates=[];
  for(let i=0;i<lines.length;i++){
   const l=lines[i];if(!l||l.ignored||l.spatialValidated||legacySplit(l)||!l.translation?.trim()||!l.text?.trim())continue;
   const found=diagonalBlocks(page,l.bbox);
   if(found)candidates.push({slot:i,...found});
  }
  return {candidates};
 }
 const parent=lines[slot].bbox;
 for(const l of pair){
  if(lines.some((other,i)=>i!==slot&&!other.ignored&&maskOverlap(other.bbox,l.bbox)>.02))throw Error('A divisão atingiria outra região. Confira os contornos.');
 }
 if(maskOverlap(pair[0].bbox,pair[1].bbox)>.02)throw Error('Contornos sobrepostos.');
 const drawn=new OffscreenCanvas(1,1),crop=new OffscreenCanvas(1,1);
 try{
  const result=renderTranslation(page,{lines:pair},drawn);
  if(result?.done!==2)throw Error(pair.find(l=>l.renderIssue)?.renderIssue||'Confira o encaixe das duas falas.');
  const x=Math.max(0,parent.x0-10)*page.width/1000,y=Math.max(0,parent.y0-10)*page.height/1000;
  const w=Math.min(1000,parent.x1+10)*page.width/1000-x,h=Math.min(1000,parent.y1+10)*page.height/1000-y;
  const scale=Math.min(1,1080/Math.max(w,h));
  crop.width=Math.round(w*scale);crop.height=Math.round(h*scale);
  const ctx=crop.getContext('2d');
  const shot=async source=>{ctx.drawImage(source,x,y,w,h,0,0,crop.width,crop.height);return crop.convertToBlob({type:'image/png'});};
  return {before:await shot(page),after:await shot(drawn)};
 }finally{crop.width=crop.height=drawn.width=drawn.height=1;}
}


// Evaluate the existing contour, without changing the user's OCR or lettering.
function measureSpeech(lines,slot,scale){
 const line=lines[slot],b=line.bbox,poly=b?.contour;
 const uncertain=reason=>({reason,single:false});
 if(!poly||poly.length<8||poly.length>4096)return uncertain('Contorno insuficiente');
 const W=(b.x1-b.x0)*page.width/1000,H=(b.y1-b.y0)*page.height/1000;
 const w=Math.round(W*scale),h=Math.round(H*scale);
 const c=new OffscreenCanvas(w,h);
 try{
  const g=c.getContext('2d',{willReadFrequently:true}),path=new Path2D();
  poly.forEach(([x,y],n)=>path[n?'lineTo':'moveTo']((x-b.x0)*w/(b.x1-b.x0),(y-b.y0)*h/(b.y1-b.y0)));
  path.closePath();g.fill(path);
  const mask=g.getImageData(0,0,w,h).data;
  g.clearRect(0,0,w,h);
  g.drawImage(page,b.x0*page.width/1000,b.y0*page.height/1000,W,H,0,0,w,h);
  const pix=g.getImageData(0,0,w,h).data;
  const rows=new Uint32Array(h),cols=new Uint32Array(w),inkY=new Uint32Array(h),inkX=new Uint32Array(w);
  let count=0,ink=0,bright=0;
  const pad=Math.max(2,Math.round(Math.min(w,h)*.04));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=4*(y*w+x);
   if(mask[k+3]<180)continue;
   rows[y]++;cols[x]++;
   if(x<pad||y<pad||x>=w-pad||y>=h-pad||mask[k+3-4*pad]<180||mask[k+3+4*pad]<180||mask[k+3-4*pad*w]<180||mask[k+3+4*pad*w]<180)continue;
   count++;
   if(Math.min(pix[k],pix[k+1],pix[k+2])>185)bright++;
   if(Math.max(pix[k],pix[k+1],pix[k+2])<145){ink++;inkY[y]++;inkX[x]++;}
  }
  // A narrow neck between wide sections can indicate a joined balloon.
  function neck(a){
   const n=a.length,peak=Math.max(...a);let left=0;
   const right=new Uint32Array(n);
   for(let j=n-2;j>=0;j--)right[j]=Math.max(right[j+1],a[j+1]);
   for(let j=0;j<n;j++){
    const side=Math.min(left,right[j]);
    if(side>peak*.44&&a[j]<side*.70)return true;
    left=Math.max(left,a[j]);
   }
   return false;
  }
  function gap(a,ratio){
   let seen=0,blank=0;
   for(const v of a){
    seen+=v;
    blank=v>0?0:blank+1;
    if(blank>a.length*ratio&&seen>ink*.19&&seen<ink*.81)return true;
   }
   return false;
  }
  if(neck(rows)||neck(cols))return uncertain('Possível ligação entre balões');
  if(count<600||ink<45||ink/count<.013||ink/count>.32||bright/count<.62)return {single:false,weak:true,reason:'Contraste ou quantidade de texto inconclusivos'};
  if(gap(inkY,.17)||gap(inkX,.21))return uncertain('Faixa vazia entre blocos de texto');
  if(lines.some((l,j)=>j!==slot&&!l.ignored&&l.bbox&&maskOverlap(l.bbox,b)>.02))return uncertain('Conflito com outra região');
  return {single:true,reason:'Contorno contínuo e texto sem divisão evidente'};
 }finally{c.width=c.height=1;}
}
function splitEvidence(lines,slot){
 const b=lines[slot]?.bbox;
 if(!b)return {single:false,reason:'Sem região vinculada'};
 const W=(b.x1-b.x0)*page.width/1000,H=(b.y1-b.y0)*page.height/1000;
 if(W<40||H<20||W/H<.45||W/H>11)return {single:false,reason:'Dimensões fora dos limites de análise'};
 if(diagonalBlocks(page,b))return {single:false,reason:'Dois blocos diagonais possíveis'};
 const small=W<64||H<32||W/H<.6||W/H>7;
 const scales=small?[2,3,4]:[1,2,2.75];
 const results=[],sizes=new Set();
 for(const scale of scales){
  const factor=Math.min(scale,(scale===scales[0]?480:scale===scales[1]?680:880)/Math.max(W,H));
  const size=Math.round(W*factor)+'x'+Math.round(H*factor);
  if(sizes.has(size))continue;
  sizes.add(size);results.push(measureSpeech(lines,slot,factor));
 }
 const passed=results.filter(r=>r.single).length;
 const count=passed+'/'+results.length+' escalas favoráveis';
 const veto=results.find(r=>!r.single&&!r.weak);
 if(veto||passed<2||small&&passed!==results.length)return {single:false,reason:(veto||results.find(r=>!r.single))?.reason+' · '+count};
 return {single:true,consensus:passed===results.length,reason:count};
}
// Dry run on worker-owned copies. Never apply a missing proposal in this scan.
function inspectMissing(lines,input){
 const p={...input},box=coverageBox(p.box),text=autoText(p.original);
 if(!box||!text)return 'Inconclusiva · texto ou limites inválidos';
 if(p.approvedBox)return 'Protegida · aprovação manual';
 const related=[];
 for(const [j,l] of lines.entries()){
  if(l.ignored||!l.bbox)continue;
  const area=coverageOverlap(box,l.bbox)/Math.max(1,Math.min(coverageArea(box),coverageArea(l.bbox)));
  if(area<.15)continue;
  const old=autoText(l.text);
  if(text.length>=8&&old===text&&area>=.85&&l.translation?.trim()&&!l.renderIssue&&l.bbox.contour?.length)
   return 'Provável duplicata · região '+(j+1)+' · texto idêntico e sobreposição de '+Math.round(area*100)+'%';
  if(text.length>=10&&old.includes(text))return 'Possível trecho repetido · região '+(j+1);
  related.push(j+1);
 }
 if(!p.certain||!p.translation?.trim())return 'Conferir · auditoria ou tradução incompleta';
 return null;
}
// Search enclosed light components around the proposal at several luminance cutoffs.
// Reject open backgrounds, flat fills without lettering and ambiguous enclosures.
// Estimate a flat, light background from the central portion of an audit box.
// The output is used only for optional previews, never to modify the input image.
function samplePanel(pixels,w,h,x0,y0,x1,y1){
 const bins=new Map();let total=0,best=null;
 const dx=(x1-x0)*.1,dy=(y1-y0)*.1;
 for(let y=Math.max(0,Math.ceil(y0+dy));y<Math.min(h,y1-dy);y++)
 for(let x=Math.max(0,Math.ceil(x0+dx));x<Math.min(w,x1-dx);x++){
  const j=(y*w+x)*4,r=pixels[j],g=pixels[j+1],b=pixels[j+2];total++;
  if(pixels[j+3]<245||.299*r+.587*g+.114*b<158)continue;
  const key=(r>>4)*256+(g>>4)*16+(b>>4);
  let bin=bins.get(key);
  if(!bin){bin=[0,0,0,0];bins.set(key,bin);}
  bin[0]+=r;bin[1]+=g;bin[2]+=b;bin[3]++;
  if(!best||bin[3]>best[3])best=bin;
 }
 if(!best||best[3]<total*.27)return null;
 return best.slice(0,3).map(v=>Math.round(v/best[3]));
}
// Close small interruptions in the detection mask only. Keep the text core
// untouched and require actual boundary pixels on both sides of each gap.
function bridgeGaps(gray,w,h,bw,bh,cx,cy){
 const out=gray.slice(),limit=Math.min(28,Math.max(3,Math.floor(Math.min(bw,bh)*.14)));
 function scan(first,step,n){
  let last=-1,run=0;
  for(let j=0;j<n;j++){
   const idx=first+j*step;
   if(gray[idx]>=151){run=0;continue;}
   run++;
   if(run===1&&last>=0&&j-last>1&&j-last<=limit+1){
    const mid=first+Math.floor((j+last)/2)*step;
    if(Math.abs(mid%w-cx)>bw*.39||Math.abs(Math.floor(mid/w)-cy)>bh*.39){
     for(let m=last+1;m<j;m++)out[first+m*step]=0;
    }
   }
   last=j;
  }
 }
 for(let y=0;y<h;y++)scan(y*w,1,w);
 for(let x=0;x<w;x++)scan(x,w,h);
 return out;
}
function needsColorCheck(b){
 const c=new OffscreenCanvas(96,64);
 try{
  const g=c.getContext('2d');
  g.drawImage(page,b.x0*page.width/1000,b.y0*page.height/1000,(b.x1-b.x0)*page.width/1000,(b.y1-b.y0)*page.height/1000,0,0,96,64);
  const d=g.getImageData(0,0,96,64).data;let colored=0;
  for(let y=10;y<54;y++)for(let x=15;x<81;x++){
   const i=(y*96+x)*4,r=d[i],v=d[i+1],a=d[i+2];
   if(Math.max(r,v,a)-Math.min(r,v,a)>25)colored++;
  }
  return colored>290;
 }finally{c.width=c.height=1;}
}

function recoverEnclosure(b,repair=false,dense=false,shift=false){
 const rejected=new Set();
 const W=page.width,H=page.height,bw=(b.x1-b.x0)*W/1000,bh=(b.y1-b.y0)*H/1000;
 if(bw<16||bh<10)return {reason:'resolução insuficiente'};
 const X=Math.max(0,Math.floor(b.x0*W/1000-Math.max(16,bw*(shift==='long'?.98:shift?1.35:.7))));
 const Y=Math.max(0,Math.floor(b.y0*H/1000-Math.max(16,bh*(shift?2.55:.85))));
 const sw=Math.min(W-X,Math.ceil(b.x1*W/1000+Math.max(16,bw*(shift==='long'?.98:shift?1.35:.7)))-X);
 const sh=Math.min(H-Y,Math.ceil(b.y1*H/1000+Math.max(16,bh*(shift?2.55:.85)))-Y);
 const k=Math.min(1,1050/Math.max(sw,sh)),w=Math.round(sw*k),h=Math.round(sh*k);
 const c=new OffscreenCanvas(w,h);
 try{
  const ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(page,X,Y,sw,sh,0,0,w,h);
  const pixels=ctx.getImageData(0,0,w,h).data,N=w*h;
  const gray=new Uint8Array(N),queue=new Int32Array(N),seen=new Uint8Array(N);
  const xx=x=>(X+x*sw/w)*1000/W,yy=y=>(Y+y*sh/h)*1000/H;
  for(let j=0;j<N;j++){
   const i=4*j;
   gray[j]=pixels[i+3]<245?0:Math.min(pixels[i],pixels[i+1],pixels[i+2]);
  }
  let color=null,mask=gray;
  if(repair){
   const left=(b.x0*W/1000-X)*w/sw,top=(b.y0*H/1000-Y)*h/sh;
   const width=bw*w/sw,height=bh*h/sh;
   color=samplePanel(pixels,w,h,left,top,left+width,top+height);
   if(!color)return {reason:'fundo sem cor clara dominante'};
   for(let j=0;j<N;j++){
    const i=j*4;
    const dist=Math.max(Math.abs(pixels[i]-color[0]),Math.abs(pixels[i+1]-color[1]),Math.abs(pixels[i+2]-color[2]));
    const lum=.299*pixels[i]+.587*pixels[i+1]+.114*pixels[i+2];
    // Neutral gray pixels at letter edges are antialiasing candidates.
    const neutral=dense&&Math.min(...color)>214&&Math.max(pixels[i],pixels[i+1],pixels[i+2])-Math.min(pixels[i],pixels[i+1],pixels[i+2])<=20;
    gray[j]=pixels[i+3]<245?0:neutral?(Math.round(lum)===140?141:Math.round(lum)):dist<48?255-dist*2:lum<117?0:140;
   }
   mask=bridgeGaps(gray,w,h,width,height,left+width/2,top+height/2);
  }
  let reason='fundo aberto ou sem contorno estável';
  const candidates=[];
  for(const cut of [202,177,151]){
   seen.fill(0);
   for(let start=0;start<N;start++){
    if(seen[start]||mask[start]<cut)continue;
    let count=1,x0=w,x1=-1,y0=h,y1=-1;
    queue[0]=start;seen[start]=1;
    for(let i=0;i<count;i++){
     const j=queue[i],x=j%w,y=Math.floor(j/w);
     x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
     for(const u of [j-w,j+w,x?j-1:-1,x<w-1?j+1:-1]){
      if(u>=0&&u<N&&!seen[u]&&mask[u]>=cut){seen[u]=1;queue[count++]=u;}
     }
    }
    // A border balloon may end at the physical page edge, never an interior crop.
    const edge71=shift==='long'&&x1===w-1&&X+sw===W&&b.x1>=960&&x0>0&&y0>0&&y1<h-1;
    if(count<220||!x0||!y0||(x1>=w-1&&!edge71)||(!dense&&y1>=h-1))continue;
    if(edge71){
     let side=0;
     for(let j=0;j<count;j++)if(queue[j]%w===w-1)side++;
     if(side<5||side>(y1-y0+1)*.92)continue;
    }
    if(dense||shift==='long'){
     const widths=new Int32Array(h),lo=new Int32Array(h).fill(w),hi=new Int32Array(h);
     for(let i=0;i<count;i++){
      const j=Math.floor(queue[i]/w),u=queue[i]%w;
      lo[j]=Math.min(lo[j],u);hi[j]=Math.max(hi[j],u);widths[j]=hi[j]-lo[j]+1;
     }
     const mid=shift==='long'?widths.indexOf(Math.max(...widths)):Math.round(((b.y0+b.y1)*H/2000-Y)*h/sh),wide=(x1-x0+1)*.32;
     if(mid<=y0||mid>=y1||widths[mid]<wide*2)continue;
     let t=mid,e=mid;
     while(t>y0&&widths[t-1]>=wide)t--;
     while(e<y1&&widths[e+1]>=wide)e++;
     if(e>=h-1||e-t<32||e-t>(x1-x0)*1.4)continue;
     y0=t;y1=e;
     let used=0;
     for(let i=0;i<count;i++){const j=Math.floor(queue[i]/w);if(j>=t&&j<=e)queue[used++]=queue[i];}
     count=used;
    }
    const outer={x0:xx(x0),x1:xx(x1+1),y0:yy(y0),y1:yy(y1+1)};
    const area=coverageArea(outer),overlap=coverageOverlap(outer,b);
    if(shift){
     const dx=Math.abs(outer.x0+outer.x1-b.x0-b.x1)/(2*(b.x1-b.x0));
     const dy=Math.abs(outer.y0+outer.y1-b.y0-b.y1)/(2*(b.y1-b.y0));
     const rw=(outer.x1-outer.x0)/(b.x1-b.x0),rh=(outer.y1-outer.y0)/(b.y1-b.y0);
     if(shift==='long'){
      if(rw<.55||rw>2.1||rh<.38||rh>2.65||dx>.75||dy>1.8||dx>.5&&dy>.8)continue;
     }else if(rw<.65||rw>1.85||rh<.5||rh>2.1||dx>.90||dy>1.82||Math.hypot(dx,dy)<.40||(dx>.57&&dy>.83))continue;
    }else if(overlap/area<.34||overlap/coverageArea(b)<.52){rejected.add('sobreposição insuficiente');continue;}
    const mw=x1-x0+1,mh=y1-y0+1;
    if(mw<24||mh<14||count/(mw*mh)<.44){rejected.add('área clara pequena ou fragmentada');continue;}
    const L=new Int32Array(h).fill(w),R=new Int32Array(h).fill(-1);
    for(let i=0;i<count;i++){
     const x=queue[i]%w,y=Math.floor(queue[i]/w);
     L[y]=Math.min(L[y],x);R[y]=Math.max(R[y],x);
    }
    if(shift==='long'){
     // Keep the central body when a slanted tail shares scanlines with the oval.
     const mid=Math.floor((y0+y1)/2),cx=(L[mid]+R[mid])/2;
     for(let j=y0;j<=y1;j++){
      const radius=Math.min(cx-L[j],R[j]-cx)+mw*.025;
      L[j]=Math.max(L[j],Math.ceil(cx-radius));R[j]=Math.min(R[j],Math.floor(cx+radius));
     }
    }
    const pad=Math.max(2,Math.ceil(Math.min(mw,mh)*.023)),spans=[];
    let bands=0,prior=-10,strokes=0;let ink=0,total=0,light=0,inside=0,darkRows=0,invalid=false,texture=0,broken=false,chromatic=0;
    for(let y=y0+pad;y<=y1-pad;y++){
     let left=0,right=w-1;
     for(let j=y-pad;j<=y+pad;j++){left=Math.max(left,L[j]);right=Math.min(right,R[j]);}
     left+=pad;right-=pad;
     if(right-left<mw*.22)continue;
     if(spans.length&&y!==spans.at(-1)[0]+1){broken=true;break;}
     spans.push([y,left,right]);let row=0,run=0;
     for(let x=left;x<=right;x++){
      const v=gray[y*w+x];total++;if(repair&&v===140)texture++;
      if(shift){
       const m=4*(y*w+x),a=pixels[m],c=pixels[m+1],d=pixels[m+2];
       if(Math.max(a,c,d)-Math.min(a,c,d)>35)chromatic++;
      }
      if(v>=177)light++;
      if(v<135){
       row++;ink++;run++;if(run===1)strokes++;
       if(run>mw*.46)invalid=true;
       if(xx(x)>=b.x0&&xx(x)<=b.x1&&yy(y)>=b.y0&&yy(y)<=b.y1)inside++;
      }else run=0;
     }
     if(row>=2){darkRows++;if(y-prior>2)bands++;prior=y;}
    }
    const issues=[],pct=(v,n=total)=>Math.round(v*100/Math.max(1,n))+'%';
    if(dense&&bands<3)issues.push('menos de 3 faixas');
    if(dense&&strokes<darkRows*5)issues.push('poucos traços por linha');
    if(shift==='long'){
     if(strokes<darkRows*3||chromatic>total*.015||light<total*.63||ink<total*.025||darkRows<10)issues.push('sem padrão de fala');
    }else if(shift&&(bands<1||bands>3||strokes<darkRows*3||chromatic>total*.012||light<total*.74||ink<total*.025))issues.push('área vizinha sem padrão de fala curta');
    if(invalid)issues.push('traço contínuo acima de 46% da largura');
    if(broken)issues.push('margem interrompida');
    if(texture>total*.045)issues.push('textura '+pct(texture)+' acima de 4,5%');
    if(spans.length<mh*.60)issues.push('altura útil '+pct(spans.length,mh)+' abaixo de 60%');
    if(light<total*.62)issues.push('fundo claro '+pct(light)+' abaixo de 62%');
    if(ink<20||darkRows<4)issues.push('poucos pixels ou linhas com tinta');
    if(ink/total<.012||ink/total>.30)issues.push('tinta fora de 1,2–30%');
    if(!shift&&inside<ink*(dense?.85:.88))issues.push('texto fora da caixa');
    if(edge71&&(inside<ink*.86||overlap<coverageArea(b)*.65||strokes<darkRows*5||mw<mh||ink<60))issues.push('margem direita sem evidência suficiente');
    if(issues.length){
     reason=issues.join(', ')+' · tinta '+pct(ink)+' · dentro da caixa '+pct(inside,ink)+' · '+bands+' faixas';
     rejected.add(issues.join(', '));continue;
    }
    const path=spans.map(([y,l])=>[xx(l),yy(y+.5)]).concat(spans.slice().reverse().map(([y,l,r])=>[xx(r),yy(y+.5)]));
    const q={x0:Math.min(...path.map(v=>v[0])),x1:Math.max(...path.map(v=>v[0])),y0:path[0][1],y1:yy(spans.at(-1)[0]+.5),contour:path,kind:count/(mw*mh)>.80?'caixa provável':'balão provável',adaptive:true,reconstructed:true};
    if(repair){
     q.panelColor=color;
     q.recoveryMethod=count/(mw*mh)>.80?'legenda com fundo uniforme':'balão com borda recomposta';
    }
    if(dense)q.recoveryMethod='corpo do balão com várias linhas';
    if(shift){q.relocated=true;q.recoveryMethod='balão vizinho';}
    if(edge71)q.pageEdge71=true;
    candidates.push({q,cut,ink,score:overlap/(area+coverageArea(b)-overlap)});
   }
  }
  candidates.sort((a,b)=>b.score-a.score);
  if(!candidates.length)return {reason,detail:[...rejected].slice(0,5).join(' / ')|| (dense?'sem corpo central largo e contínuo':'sem área fechada compatível')};
  if(shift==='long'){
   const options=[];
   for(const t of candidates){
    if(options.some(o=>maskOverlap(o.q,t.q)>.18))continue;
    const votes=new Set(candidates.filter(v=>coverageOverlap(t.q,v.q)/(coverageArea(t.q)+coverageArea(v.q)-coverageOverlap(t.q,v.q))>.89&&maskOverlap(t.q,v.q)>.93).map(v=>v.cut)).size;
    if(votes>=2)options.push({...t,votes});
   }
   return {options:options.slice(0,3),reason,detail:[...rejected].join(' / ')};
  }
  const best=candidates[0],similar=t=>coverageOverlap(best.q,t.q)/(coverageArea(best.q)+coverageArea(t.q)-coverageOverlap(best.q,t.q));
  if(candidates.some(t=>(shift||t.score>=best.score-.10)&&similar(t)<.78))return {reason:'mais de um contorno plausível'};
  const votes=new Set(candidates.filter(t=>similar(t)>.89&&maskOverlap(best.q,t.q)>.93).map(t=>t.cut)).size;
  return votes>=2?{box:best.q,votes}:{reason:'contorno instável entre níveis de luminosidade'};
 }finally{c.width=c.height=1;}
}
// Find one ruled caption near a wide, vertically displaced proposal.
function ruledCaption(b,text,trace=[]){
 const W=page.width,H=page.height,bw=W*(b.x1-b.x0)/1000,bh=H*(b.y1-b.y0)/1000;
 if(bw<Math.max(130,bh*5)||bh<8||text.trim().length<18)return null;
 const x=Math.max(0,Math.floor(W*b.x0/1000-bw*.45)),y=Math.max(0,Math.floor(H*b.y0/1000-bh*2));
 const w=Math.min(W-x,Math.ceil(b.x1*W/1000+bw*.45)-x),h=Math.min(H-y,Math.ceil(b.y1*H/1000+2*bh)-y);
 const c=new OffscreenCanvas(w,h);
 try{
  const ctx=c.getContext('2d');ctx.drawImage(page,x,y,w,h,0,0,w,h);
  const d=ctx.getImageData(0,0,w,h).data;
  const dark=(i,j,limit=145)=>{const k=(j*w+i)*4;return Math.max(d[k],d[k+1],d[k+2])<limit};
  const cx=Math.round((b.x0+b.x1)*W/2000-x),cy=(b.y0+b.y1)*H/2000-y;
  const a=Math.round(cx-bw*.32),z=Math.round(cx+bw*.32),rules=[],options=[];
  for(let j=0;j<h;j++){
   let n=0;for(let i=a;i<=z;i++)if(dark(i,j,176)&&Math.min(d[(j*w+i)*4],d[(j*w+i)*4+1],d[(j*w+i)*4+2])>Math.max(d[(j*w+i)*4],d[(j*w+i)*4+1],d[(j*w+i)*4+2])-45)n++;
   if(n<(z-a+1)*.83)continue;
   if(rules.length&&rules.at(-1)[1]>=j-2)rules.at(-1)[1]=j;
   else rules.push([j,j]);
  }
  const failures=new Set();
  for(let k=1;k<rules.length;k++){
   const top=rules[k-1][1]+1,end=rules[k][0]-1,ht=end-top+1;
   if(ht<Math.max(11,bh*.31)||ht>bh*2||Math.abs((top+end)/2-cy)>bh*1.75){failures.add('altura ou distância incompatível');continue;}
   function side(start,step){
    for(let i=start;i>=0&&i<w;i+=step){
     let n=0;for(let j=top;j<=end;j++){
      const k=(j*w+i)*4;
      const hi=Math.max(d[k],d[k+1],d[k+2]),lo=Math.min(d[k],d[k+1],d[k+2]);
      if(hi<145||(hi<176&&hi-lo<30))n++;
     }
     if(n>=ht*.75)return i;
    }
   }
   const left=side(a,-1),right=side(z,1),width=right-left;
   if(!Number.isFinite(width)){failures.add('lateral ausente');continue;}
   if(width<bw*.76||width>bw*1.5||width<ht*6){failures.add('largura incompatível');continue;}
   const pad=Math.max(1,Math.ceil(ht*.05)),L=left+pad,R=right-pad,T=top+pad,B=end-pad;
   let ink=0,white=0,other=0,runs=0,rows=0;
   for(let j=T;j<=B;j++){
    let count=0,run=0;
    for(let i=L;i<=R;i++){
     const u=(j*w+i)*4,r=d[u],g=d[u+1],v=d[u+2];
     if(Math.min(r,g,v)>191)white++;
     else if(Math.max(r,g,v)-Math.min(r,g,v)>42)other++;
     if(dark(i,j)){ink++;count++;if(++run===1)runs++;}else run=0;
    }
    if(count>2)rows++;
    if(count>width*.65||((j===T||j===B)&&count>1))other+=width;
   }
   const area=(R-L+1)*(B-T+1);
   const fail=[];
   if(ink<area*.022||ink>area*.32)fail.push('densidade de tinta');
   if(white<area*.61)fail.push('fundo escuro');
   if(other>area*.012)fail.push('cor ou margem ocupada');
   if(rows<4||runs<rows*6)fail.push('traços insuficientes');
   if(fail.length){failures.add(fail.join(', '));continue;}
   const x0=(L+x)*1000/W,x1=(R+x)*1000/W,y0=(T+y)*1000/H,y1=(B+y)*1000/H;
   options.push({x0,x1,y0,y1,kind:'caixa provável',adaptive:true,reconstructed:true,relocated:true,
    contour:[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],recoveryMethod:'legenda delimitada por quatro bordas'});
  }
  trace.push('Legenda · '+rules.length+' bordas horizontais · '+options.length+' faixas válidas'+(options.length>1?' · ambígua':rules.length<2?' · faltam bordas':failures.size?' · '+[...failures].join(' / '):''));
  return options.length===1?options[0]:null;
 }finally{c.width=c.height=1;}
}

// Inspect only isolated ink components on neutral paper near a reconstructed edge.
function refineLettering(img,b){
 if(!b.adaptive||!b.contour?.length||b.diagonal)return;
 const W=img.width,H=img.height,w=(b.x1-b.x0)*W/1000,h=(b.y1-b.y0)*H/1000;
 if(w<30||h<16)return;
 const pad=Math.ceil(Math.min(14,h*.13)),X=Math.max(0,Math.floor(b.x0*W/1000)-pad),Y=Math.max(0,Math.floor(b.y0*H/1000)-pad);
 const cw=Math.min(W-X,Math.ceil(w)+2*pad+2),ch=Math.min(H-Y,Math.ceil(h)+2*pad+2);
 if(cw*ch>1500000)return;
 const c=new OffscreenCanvas(cw,ch);
 try{
  const ctx=c.getContext('2d');ctx.drawImage(img,-X,-Y);
  const pixels=ctx.getImageData(0,0,cw,ch).data;
  const mask=new Path2D();b.contour.forEach(([x,y],j)=>mask[j?'lineTo':'moveTo'](x*W/1000-X,y*H/1000-Y));mask.closePath();
  ctx.clearRect(0,0,cw,ch);ctx.fillStyle='black';ctx.fill(mask);
  const alpha=ctx.getImageData(0,0,cw,ch).data;
  const N=cw*ch,inside=new Uint8Array(N),paper=new Uint8Array(N),rows=new Uint16Array(ch);
  for(let i=0;i<N;i++){
   const j=i*4,r=pixels[j],g=pixels[j+1],v=pixels[j+2],hi=Math.max(r,g,v),lo=Math.min(r,g,v);
   inside[i]=alpha[j+3]>=128;
   paper[i]=hi-lo<=34&&pixels[j+3]>245?(lo>=204?1:2):0;
   if(inside[i]&&hi<142)rows[Math.floor(i/cw)]++;
  }
  const bands=[];
  for(let y=0;y<ch;y++)if(rows[y]>=Math.max(2,w*.014)){
   if(!bands.length||y>bands.at(-1)[1]+2)bands.push([y,y]);else bands.at(-1)[1]=y;
  }
  const heights=bands.map(([a,z])=>z-a+1).filter(n=>n>=4).sort((a,b)=>a-b);
  if(!heights.length)return;
  const cap=heights[Math.floor(heights.length/2)];
  if(cap<h*.82)b.sourceEm=cap*1.54/H*1000;
  if(bands.length<3||!b.reconstructed||b.panelColor?.some(v=>v<218))return;
  const seen=new Uint8Array(N),queue=new Int32Array(N),patches=[];
  for(let i=0;i<N;i++){
   if(seen[i]||paper[i]!==2)continue;
   let count=1,left=cw,right=0,top=ch,bottom=0,valid=true,outside=0,black=0;
   queue[0]=i;seen[i]=1;
   for(let k=0;k<count;k++){
    const u=queue[k],x=u%cw,y=Math.floor(u/cw);
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    if(!inside[u])outside++;
    if(pixels[u*4]<125)black++;
    if(!x||!y||x>=cw-1||y>=ch-1){valid=false;continue;}
    for(const d of [-cw-1,-cw,-cw+1,-1,1,cw-1,cw,cw+1]){
     const j=u+d;if(!paper[j])valid=false;
     if(paper[j]===2&&!seen[j]){queue[count++]=j;seen[j]=1;}
    }
   }
   if(!valid||!outside||black<2||right-left>cap*1.45||bottom-top>cap*1.4||count>cap*cap*.88)continue;
   const mid=Math.floor((top+bottom)/2),mx=Math.floor((left+right)/2);
   if(!bands.some(([a,z])=>mid>=a-1&&mid<=z+1))continue;
   let near=false;
   for(let dx=-Math.ceil(cap*.82);dx<=cap*.82;dx++)if(mx+dx>=0&&mx+dx<cw&&inside[mid*cw+mx+dx])near=true;
   if(!near)continue;
   for(let y=top-1;y<=bottom+1;y++)for(let x=left-1;x<=right+1;x++){
    const j=y*cw+x;
    if(!paper[j]||((y===top-1||y===bottom+1||x===left-1||x===right+1)&&paper[j]!==1))valid=false;
   }
   if(valid)patches.push([(X+left)*1000/W,(Y+top)*1000/H,(right-left+1)*1000/W,(bottom-top+1)*1000/H]);
  }
  if(patches.length&&patches.length<=4)b.edgeInk=patches;
 }finally{c.width=c.height=1;}
}

// A short-height OCR rectangle can cut off the first or last line.
// Expand vertically within its neighbourhood and require unanimous outlines.
function narrowSpeech61(box,original){
 const h=box.y1-box.y0,w=box.x1-box.x0;
 if(original.length<35||original.length>155||h<12||h>60||w>465||w*page.width<h*page.height*2.4)return null;
 const enlarged={...box,y0:Math.max(0,box.y0-h*.85),y1:Math.min(1000,box.y1+h*.85)};
 const hit=recoverEnclosure(enlarged,true,true);
 const q=hit.box;
 if(!q||hit.votes!==3||!q.panelColor||Math.min(...q.panelColor)<210)return null;
 const overlap=coverageOverlap(q,box);
 if(overlap<.58*coverageArea(box)||overlap<.26*coverageArea(q)||
    Math.abs(q.x1+q.x0-box.x0-box.x1)>w*.38||Math.abs(q.y1+q.y0-box.y1-box.y0)>h*1.3||
    q.x1-q.x0>w*1.4||q.y1-q.y0>h*2.7)return null;
 q.recoveryMethod='balão com faixa vertical ampliada';
 return hit;
}
async function missingPreview(lines,p,boxes,trace=[]){
 const record=(name,r)=>{trace.push(name+' · '+(r.box?'contorno localizado':r.reason)+(r.detail?' · '+r.detail:''));return r;};
 const box=coverageBox(p.box);
 if(!box||p.approvedBox||p.certain!==true||!p.original?.trim()||!p.translation?.trim())return {reason:'Conferir · proposta sem confirmação'};
 const copy={...p},temp={lines,coverage:{proposals:[copy]}};
 let line,source='contorno detectado';
 const resolved=coverageResolve(temp,copy),colored=needsColorCheck(box);
 trace.push('Caixa original [topo, esquerda, base, direita] em milésimos · '+p.box.join(', ')+' · '+page.width+' × '+page.height+' px');
 trace.push('Busca inicial · '+(resolved?(colored?'conferir cor':'contorno localizado'):copy.diagnostic||'inconclusiva'));
 if(resolved&&!colored)line=temp.lines.at(-1);
 else{
  if(!resolved&&copy.diagnostic!=='Contorno seguro não localizado')return {reason:'Conferir · '+(copy.diagnostic||'encaixe inconclusivo')};
  let found=record(colored?'Fundo colorido':'Área clara',recoverEnclosure(box,colored));
  if(!colored&&!found.box&&found.reason!=='mais de um contorno plausível'){
   splitPhase('busca de bordas interrompidas e legendas');
   found=record('Bordas',recoverEnclosure(box,true));
  }
  if(!found.box&&!/plausível|instável entre/.test(found.reason)){
   if(p.original.length>=42&&box.x1-box.x0<750){
    const body=record("Várias linhas",recoverEnclosure(box,true,true));
    if(body.box||/plausível|instável entre/.test(body.reason))found=body;
   }
   const strip=!found.box&&!/plausível|instável entre/.test(found.reason)&&ruledCaption(box,p.original,trace);
   if(strip)found={box:strip};
   if(!found.box&&!/plausível|instável entre/.test(found.reason)){
    const extra=narrowSpeech61(box,p.original);
    if(extra)found=record('Faixa ampliada',extra);
    else trace.push('Faixa ampliada · sem contorno unânime compatível');
   }
   const key=autoText(p.original);
   if(!found.box&&lines.some(l=>autoText(l.text)===key))trace.push('Busca próxima suspensa · texto idêntico já registrado na página');
   if(!found.box&&key.length>=4&&key.length<=16&&!/plausível|instável entre/.test(found.reason)&&
      (box.x1-box.x0)*page.width<4*(box.y1-box.y0)*page.height&&
      !lines.some(l=>autoText(l.text)===key)){
    const adjacent=record('Busca próxima',recoverEnclosure(box,false,false,true));
    if(adjacent.box||/plausível|instável entre/.test(adjacent.reason))found=adjacent;
   }
  }
  if(!found.box){
   const near=lines.findIndex(l=>l.bbox&&autoText(l.text||'')===autoText(p.original)&&l.translation?.trim());
   return {reason:'Conferir · '+found.reason+(near>=0?' · mesmo texto na região '+(near+1)+' da página, confira a posição':'')};
  }
  source=(found.box.recoveryMethod||'contorno reconstruído')+(found.votes?' em '+found.votes+'/3 níveis':'');
  line={text:p.original.trim(),translation:p.translation.trim(),bbox:found.box,italic:!!p.italic,confidence:74,qualityReview:'confirmed',coverageAdded:true,spatialValidated:true};
 }
 return checkedPreview69(line,source,lines,boxes,trace);
}
async function checkedPreview69(line,source,lines,boxes,trace){
 const q=line.bbox;
 trace.push('Área candidata · '+[q.y0,q.x0,q.y1,q.x1].map(Math.round).join(', '));
 const hits=[];
 for(const [slot,l] of lines.entries())if(l.bbox){
  const ratio=maskOverlap(l.bbox,q);
  if(ratio>.005){
   const overlap=coverageOverlap(q,l.bbox),union=coverageArea(q)+coverageArea(l.bbox)-overlap;
   const src=autoSimilarity(autoText(line.text),autoText(l.text)),dst=autoSimilarity(autoText(line.translation),autoText(l.translation));
   hits.push({slot,ratio,area:overlap/Math.max(1,union),src,dst});
   trace.push('Região '+(slot+1)+' · máscara '+Math.round(100*ratio)+'% · OCR '+Math.round(src*100)+'% · tradução '+Math.round(dst*100)+'% · '+(l.ignored?'preservada':l.translation?.trim()?'traduzida':'sem tradução'));
  }
 }
 if(hits.length)return {reason:'Conferir · conflito com região existente ou preservada',hits};
 if(boxes.some(b=>coverageOverlap(q,b)>.02*Math.min(coverageArea(q),coverageArea(b))))return {reason:'Conferir · conflito entre propostas'};
 refineLettering(page,q);
 if(q.edgeInk){
  const others=boxes.concat(lines.map(l=>l.bbox).filter(Boolean));
  q.edgeInk=q.edgeInk.filter(([x0,y0,w,h])=>!others.some(o=>coverageOverlap({x0,y0,x1:x0+w,y1:y0+h},o)>0));
 }
 trace.push('Tipografia · '+(q.sourceEm?'limite proporcional':'encaixe automático')+' · '+(q.edgeInk?.length||0)+' fragmentos candidatos');
 return renderMissingPreview(line,source);
}
async function renderMissingPreview(line,source){
 const q=line.bbox;
 const drawn=new OffscreenCanvas(1,1),crop=new OffscreenCanvas(1,1);
 try{
  const result=renderTranslation(page,{lines:[line]},drawn);
  if(result?.done!==1)return {reason:'Conferir · '+(line.renderIssue||'falha no encaixe')};
  const x=Math.max(0,q.x0-15)*page.width/1000,y=Math.max(0,q.y0-15)*page.height/1000;
  const w=Math.min(1000,q.x1+15)*page.width/1000-x,h=Math.min(1000,q.y1+15)*page.height/1000-y;
  const scale=Math.min(1,900/Math.max(w,h));
  crop.width=Math.ceil(w*scale);crop.height=Math.ceil(h*scale);
  async function shot(img){
   crop.getContext('2d').drawImage(img,x,y,w,h,0,0,crop.width,crop.height);
   return crop.convertToBlob({type:'image/png'});
  }
  return {reason:'Prévia disponível · '+source,line,before:await shot(page),after:await shot(drawn)};
 }finally{drawn.width=drawn.height=crop.width=crop.height=1;}
}
// A numeric mismatch can only unlock an individual preview, never automatic splitting.
function numbers75(raw,ref){
 const digits=t=>(t.match(/\d+(?:[.,:/-]\d+)*/g)||[]).join('|');
 if(digits(raw)===digits(ref))return '';
 if(digits(ref)||!digits(raw)||autoText(ref).length<45)return null;
 const words=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toUpperCase().match(/[A-Z0-9]+/g)||[];
 const a=words(raw),b=words(ref),idx=a.findIndex(w=>/\d/.test(w));
 if(idx<1||idx===a.length-1||a.filter(w=>/\d/.test(w)).length!==1)return null;
 const token=a[idx],fixed=token.replace(/5/g,'S').replace(/0/g,'O').replace(/4/g,'A');
 if(!/^[A-Z]{2,12}$/.test(fixed)||(!/[A-Z]/.test(token)&&fixed!=='SA'))return null;
 const prev=a[idx-1],next=a[idx+1];
 const hits=b.filter((w,j)=>w===fixed&&b[j+1]===next&&next.length>=3&&
    (b[j-1]===prev&&prev.length>=3||prev==='A'&&a[idx-2]?.length>=4&&b[j-1]===a[idx-2]));
 return hits.length===1?token+' → '+fixed:null;
}
function caption75(lines,slot,group){
 const line=lines[slot],b=line?.bbox;
 if(!b||!group?.length||group.length>2||line.renderIssue||!line.translation?.trim()||
    group.some(p=>!p.original?.trim()||p.approvedBox||p.kind!=='split')||
    lines.some((l,j)=>j!==slot&&!l.ignored&&l.bbox&&coverageOverlap(l.bbox,b)>.02*Math.min(coverageArea(l.bbox),coverageArea(b))))return;
 const join=parts=>parts.map(p=>p.original.trim()).join(' ').replace(/(\p{L}{2,})-\s+(\p{Ll}+|\p{Lu}{2,})/gu,'$1$2');
 const raw=autoText(line.text);
 if(raw.length<42||raw.length>900)return;
 let ref=join(group);
 if(ref.length>1400)return;
 if(group.length===2){
  const rev=join(group.slice().reverse());
  if(autoSimilarity(raw,autoText(rev))>autoSimilarity(raw,autoText(ref)))ref=rev;
 }
 const score=autoSimilarity(raw,autoText(ref)),noise=numbers75(line.text,ref);
 if(score<.95||noise===null||!/[.!?…]$/.test(ref))return;
 const roman=t=>(t.toUpperCase().match(/\b[IVXLCDM]{2,}\b/g)||[]).join('|');
 if(roman(line.text)!==roman(ref))return;
 const x=b.x0*page.width/1000,y=b.y0*page.height/1000,w=(b.x1-b.x0)*page.width/1000,h=(b.y1-b.y0)*page.height/1000;
 if(w<95||h<16||w/h<3||w/h>28)return;
 // Sample the inner rectangle. Reject a curved corner, a divider or a blank strip.
 const W=Math.min(800,Math.round(w)),H=Math.min(160,Math.round(h));
 const c=new OffscreenCanvas(W,H),ctx=c.getContext('2d');
 ctx.drawImage(page,x,y,w,h,0,0,W,H);
 const px=ctx.getImageData(0,0,W,H).data;c.width=c.height=1;
 const mx=Math.max(3,Math.round(W*.018)),my=Math.max(3,Math.round(H*.075));
 let light=0,ink=0,n=0,gap=0;
 const cols=new Uint16Array(W),corners=[0,0,0,0],sizes=[0,0,0,0];
 for(let j=my;j<H-my;j++){
  let row=0;
  for(let i=mx;i<W-mx;i++){
   const k=4*(j*W+i),lo=Math.min(px[k],px[k+1],px[k+2]),hi=Math.max(px[k],px[k+1],px[k+2]);
   const white=lo>=191&&hi-lo<46;
   light+=+white;n++;
   if(hi<151){ink++;row++;cols[i]++;}
   if((i<W*.085||i>=W*.915)&&(j<H*.26||j>=H*.74)){
    const q=2*Number(j>H/2)+Number(i>W/2);sizes[q]++;corners[q]+=+white;
   }
  }
  if(row>W*.80)return;
  gap=row?0:gap+1;
  if(j>H*.38&&j<H*.70&&gap>H*.22)return;
 }
 if(light/n<.60||ink/n<.015||ink/n>.28||corners.some((v,i)=>!sizes[i]||v/sizes[i]<.56)||
    cols.some(v=>v>(H-2*my)*.82))return;
 // Do not silently rewrite numbers or OCR. Offer the joined text for review.
 return {single:true,caption75:ref,score75:score,noise75:noise,reason:'Caixa narrativa provável'};
}

async function inspectSplits({lines,slots,groups75=[],missing=[],protectedBoxes=[],reserved72=[]}){
 const checks=slots.map((slot,j)=>{
  try{return caption75(lines,slot,groups75[j])||splitEvidence(lines,slot);}
  catch{return {single:false,reason:'Não foi possível medir o contorno'};}
 });
 const conflicts71=[],classifications=[],previews=[],diagnostics=missing.map(()=>[]);
 for(const [j,p] of missing.entries()){
  try{
   const status=inspectMissing(lines,p);
   if(status){classifications[j]=status;continue;}
   const boxes=missing.filter(other=>other!==p).map(other=>coverageBox(other.box)).filter(Boolean).concat(protectedBoxes);
   if(p.original.trim()===p.translation.trim()){
    classifications[j]='Texto idêntico à tradução · confira a arte original';continue;
   }
   let item=await missingPreview([...lines],p,boxes,diagnostics[j]);
   const key=autoText(p.original);
   if(!item.line&&key.length>16&&p.certain===true&&/fundo aberto|sem cor clara|contorno estável|sobreposição insuficiente/.test(item.reason)&&
      !lines.some(l=>autoText(l.text||'').includes(key))){
    const trace=diagnostics[j],found=recoverEnclosure(coverageBox(p.box),false,false,'long');
    trace.push('Busca de falas próximas · '+(found.options?.length||0)+' contornos estáveis');
    if(!found.options?.length)trace.push('Busca próxima · '+(found.detail||found.reason||'sem consenso em dois níveis'));
    const alternatives=[],rejected71=[];

    for(const {q,votes} of found.options||[]){
     const line={text:p.original.trim(),translation:p.translation.trim(),bbox:q,italic:!!p.italic,confidence:74,qualityReview:'confirmed',coverageAdded:true,spatialValidated:true};
     const result=await checkedPreview69(line,(q.pageEdge71?'balão vizinho na margem direita':'balão vizinho')+' · confira a transcrição · '+votes+'/3 níveis',lines,boxes,trace);
     if(result.line)alternatives.push(result);else{trace.push(result.reason);rejected71.push(result);}
    }
    if(alternatives.length)item={...alternatives[0],alternatives};
    else if(rejected71.length===1)item=rejected71[0];
    else if(rejected71.length)item={reason:'Conferir · vários balões próximos sem encaixe seguro'};
    else item={reason:'Conferir · nenhum contorno próximo estável'};

   }
   if(item.hits?.length){
    const hit=item.hits[0],l=lines[hit.slot];
    const eligible=item.hits.length===1&&!l.ignored&&!l.renderIssue&&!!l.translation?.trim()&&!!l.bbox.contour?.length&&hit.ratio>=.7&&hit.area>=.48&&Math.max(hit.src,hit.dst)>=.75;
    conflicts71[j]={...hit,eligible,total:item.hits.length};
    item.reason='Conferir · sobreposição com '+(item.hits.length===1?'região '+(hit.slot+1):item.hits.length+' regiões')+(eligible?' · possível repetição':' · inclusão bloqueada');
    const digits=t=>JSON.stringify(t.match(/\d+/g)||[]);
    if(eligible&&p.certain===true&&hit.ratio>=.9&&hit.src>=.75&&!l.spatialValidated&&!l.coverageAdded&&
       !slots.includes(hit.slot)&&!reserved72.includes(hit.slot)&&l.text?.trim()!==p.original.trim()&&
       digits(l.text||'')===digits(p.original)&&digits(p.original)===digits(p.translation)&&
       !lines.some(v=>v!==l&&v.bbox&&maskOverlap(v.bbox,l.bbox)>.005)){
     try{
      const proof=await renderMissingPreview({...structuredClone(l),text:p.original.trim(),translation:p.translation.trim()},'correção no mesmo balão');
      if(proof.after&&proof.before&&proof.line&&!proof.line.renderIssue){
       conflicts71[j].proof72=proof;
       item.reason='Conferir · possível correção da região '+(hit.slot+1)+' sem criar outro balão';
      }
      diagnostics[j].push(proof.reason);
     }catch{diagnostics[j].push('Prévia da correção indisponível');}
    }
   }
   classifications[j]=item.reason;
   if(item.line)previews[j]=item;
  }catch{classifications[j]='Inconclusiva · falha ao testar contorno ou encaixe';}
 }
 for(let j=0;j<previews.length;j++)for(let k=0;k<j;k++){
  if(previews[j]&&previews[k]&&(previews[j].alternatives||[previews[j]]).some(a=>(previews[k].alternatives||[previews[k]]).some(b=>maskOverlap(a.line.bbox,b.line.bbox)>.005))){
   classifications[j]=classifications[k]='Conferir · prévias sobrepostas';
   previews[j].conflict=previews[k].conflict=true;
  }
 }
 return {checks,classifications,diagnostics,conflicts71,previews:previews.map(v=>v?.conflict?null:v)};
}


async function previewPair73({lines,slot,group}){
 const parent=lines[slot],base=parent?.bbox;
 if(!base||parent.ignored||parent.spatialValidated||parent.coverageAdded||group.length!==2||
    group.some(p=>p.kind!=='split'||p.approvedBox||!p.original?.trim()||!p.translation?.trim()||!coverageBox(p.box)))
  throw Error('Faltam dois trechos completos com coordenadas válidas.');
 const raw=autoText(parent.text),parts=group.map(p=>autoText(p.original));
 const score=a=>autoSimilarity(raw,a.join(''));
 const forward=score(parts),backward=score([...parts].reverse()),similarity=Math.max(forward,backward);
 const ref=(backward>forward?group.slice().reverse():group).map(p=>p.original).join(' ');
 const noise75=numbers75(parent.text,ref);
 if(!parts.every(Boolean)||parts[0]===parts[1]||similarity<(raw.length<30?1:noise75?.93:.90)||noise75===null)
  throw Error(noise75===null?'Números divergentes. Confira o original.':'Transcrição conjunta divergente ('+Math.round(similarity*100)+'%).');
 const boxes=group.map(p=>coverageBox(p.box));
 let masks=connectedPair(group,true),source='balões ligados';
 if(!masks){
  const found=diagonalBlocks(page,base);
  if(found){
   const fit=(b,m)=>coverageOverlap(b,m)/coverageArea(b);
   const orders=[found.halves,[...found.halves].reverse()].filter(order=>order.every((m,j)=>fit(boxes[j],m)>.65&&fit(boxes[j],m)-fit(boxes[j],order[1-j])>.2));
   if(orders.length===1){masks=orders[0];source='blocos em diagonal';}
  }
 }
 if(!masks){
  masks=boxes.map(b=>{const r=recoverEnclosure(b);return r.votes>=2?r.box:null;});
  source='contornos independentes';
 }
 if(masks.some((m,j)=>!m?.contour?.length||coverageOverlap(m,base)/coverageArea(m)<.85||
     coverageOverlap(m,boxes[j])/coverageArea(boxes[j])<.55||lines.some((v,k)=>k!==slot&&v.bbox&&maskOverlap(v.bbox,m)>.005))||
     maskOverlap(masks[0],masks[1])>.005)throw Error('Sem dois contornos distintos e livres de conflitos.');
 const pair=group.map((p,j)=>splitApprovedLine({...p,approvedBox:masks[j]}));
 const bounds={};
 for(const axis of ['x','y']){
  bounds[axis+0]=Math.min(base[axis+0],...masks.map(m=>m[axis+0]));
  bounds[axis+1]=Math.max(base[axis+1],...masks.map(m=>m[axis+1]));
 }
 const previewLines=lines.slice();previewLines[slot]={...parent,bbox:bounds};
 const images=await diagonalReview({lines:previewLines,slot,pair},'diagonalPreview');
 return {...images,pair,source,noise75,similarity,reverse:backward>forward};
}

// Reusable data-driven renderer, original canvas artwork. Fictional data only.
const A='#0e2028', G='#006d5b', WA='#e9e1d6', MSG='#d9fdd3', C='#ffffff';
function drawIcon(x,name,cx,cy,s,col=A){
 x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=1.75;x.lineCap='round';x.lineJoin='round';
 const path=(pts)=>{x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke()};
 if(name==='back')path([[4,-7],[-4,0],[4,7]]);
 else if(name==='dots'){for(let a of [-5,0,5]){x.beginPath();x.arc(0,a,1.4,0,Math.PI*2);x.fill();}}
 else if(name==='call'){x.beginPath();x.moveTo(-7,-7);x.bezierCurveTo(-12,-1,-2,11,6,7);x.lineTo(9,3);x.lineTo(3,-1);x.lineTo(0,2);x.lineTo(-3,-2);x.lineTo(-1,-5);x.closePath();x.fill();}
 else if(name==='video'){x.strokeRect(-8,-6,12,12);path([[4,-3],[9,-6],[9,6],[4,3]]);}
 else if(name==='search'){x.beginPath();x.arc(-2,-2,5.1,0,Math.PI*2);x.stroke();path([[2,2],[8,8]]);}
 else if(name==='mic'){x.beginPath();x.roundRect(-3,-8,6,11,3);x.stroke();x.beginPath();x.arc(0,1,6,0,Math.PI);x.stroke();path([[0,7],[0,10],[-3,10],[3,10]]);}
 else if(name==='camera'){x.strokeRect(-8,-5,16,12);x.beginPath();x.arc(0,1,3,0,Math.PI*2);x.stroke();path([[-5,-5],[-3,-8],[3,-8],[5,-5]]);}
 else if(name==='paperclip'){x.beginPath();x.moveTo(-4,5);x.lineTo(4,-5);x.quadraticCurveTo(10,-8,9,-1);x.lineTo(1,8);x.quadraticCurveTo(-7,12,-7,5);x.lineTo(1,-4);x.stroke();}
 else if(name==='tick'){path([[-6,0],[-2,4],[6,-5]]);}
 else if(name==='double'){path([[-9,1],[-5,5],[3,-5]]);path([[-1,2],[2,5],[10,-5]]);}
 else if(name==='play'){x.beginPath();x.moveTo(-4,-7);x.lineTo(8,0);x.lineTo(-4,7);x.closePath();x.fill();}
 else if(name==='send'){x.beginPath();x.moveTo(-8,-7);x.lineTo(9,0);x.lineTo(-8,7);x.lineTo(-4,0);x.closePath();x.fill();}
 else if(name==='wifi'){for(let j=0;j<3;j++){x.beginPath();x.arc(0,4,10-j*3,Math.PI*1.22,Math.PI*1.78);x.stroke();}x.beginPath();x.arc(0,5,1.15,0,Math.PI*2);x.fill();}
 else if(name==='signal'){for(let i=0;i<4;i++)x.fillRect(-8+i*4,6-(4+i*2.7),2.7,4+i*2.7);}
 else if(name==='bolt'){x.beginPath();x.moveTo(2,-9);x.lineTo(-5,1);x.lineTo(-1,1);x.lineTo(-3,9);x.lineTo(6,-3);x.lineTo(1,-3);x.closePath();x.fill();}
 else if(name==='calendar'){x.strokeRect(-9,-7,18,15);path([[-8,-2],[8,-2]]);path([[-4,-10],[-4,-4]]);path([[4,-10],[4,-4]]);}
 x.restore();
}
function battery(x,l,y,level,col=A,charging=false,scale=1){x.save();x.translate(l,y);x.scale(scale,scale);x.strokeStyle=col;x.lineWidth=1.4;x.beginPath();x.roundRect(0,-6,26,12,3);x.stroke();x.fillStyle=col;x.fillRect(27,-2.6,2.5,5.2);x.fillStyle=level<=10?'#e74d51':charging?'#45df85':col;x.beginPath();x.roundRect(2,-4,Math.max(1,22*level/100),8,1.5);x.fill();if(charging)drawIcon(x,'bolt',13,0,.58, '#143d32');x.restore();}
function status(x,W,s,dark=false){const col=dark?'#fff':A;x.fillStyle=col;x.font='600 14px Arial';x.textAlign='left';x.fillText(s.time||'09:41',18,25);x.save();x.translate(W-110,19);x.scale(.8,.8);for(let i=0;i<4;i++){x.fillStyle=i<(s.signal??4)?col:dark?'#ffffff44':'#14242c33';x.fillRect(-8+i*4,6-(4+i*2.7),2.7,4+i*2.7);}x.restore();if(s.wifi!==false)drawIcon(x,'wifi',W-90,19,.85,col);x.font='600 11px Arial';x.textAlign='right';x.fillText(String(s.battery)+'%',W-48,23);battery(x,W-43,19,s.battery,col,s.charging,.95);x.textAlign='left';}
function line(x,t,px,y,size=16,col=A,bold=false,align='left',width=null){
 t=String(t);x.fillStyle=col;x.textAlign=align;
 let max=width??(align==='center'?Math.min(px,360-px)*2-12:align==='right'?px-8:360-px-10),min=Math.min(size,11);
 for(let n=size;n>=min;n--){x.font=(bold?'600 ':'400 ')+n+'px Arial';if(x.measureText(t).width<=max){x.fillText(t,px,y);x.textAlign='left';return;}}
 throw Error('Unreadable phone text: '+t.slice(0,90)+'; split or shorten this shot');
}
function rr(x,a,b,w,h,r,col){x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill();}
function avatar(x,a,b,r,name){let initials=name.split(/\s+/).filter(q=>q[0]).slice(0,2).map(q=>q[0]).join('').toUpperCase();x.fillStyle='#b4d4c8';x.beginPath();x.arc(a,b,r,0,7);x.fill();line(x,initials,a,b+5,r*.9,'#28564e',true,'center');}
function wrap(x,t,width,size=15){x.font='400 '+size+'px Arial';const a=[];for(let para of String(t).split('\n')){let l='';for(let word of para.split(/\s+/)){if(x.measureText(word).width>width)throw Error('Unbreakable text: '+word);let z=l?l+' '+word:word;if(x.measureText(z).width>width&&l){a.push(l);l=word}else l=z;}a.push(l);}return a;}
function cropCard(x,a,y,w,attachment){rr(x,a,y,w,108,5,'#fafafa');line(x,attachment.title,a+11,y+17,13,A,true,'left',w-22);let ls=wrap(x,attachment.body,w-22,15);if(ls.length>4)throw Error('Attachment too long; edit story-visible text');ls.forEach((l,i)=>line(x,l,a+11,y+38+i*16,15,A,false,'left',w-22));}
function wa(x,W,H,s){
 const whatsapp=s.style==='whatsapp',instagram=s.style==='instagram',head=whatsapp?G:'#fff',headerInk=whatsapp?'#fff':A,bg=whatsapp?WA:'#f5f7f9',outColor=whatsapp?MSG:(instagram?'#dce4ff':'#dce7ed'),theme=whatsapp?G:instagram?'#485eb0':'#52758a';
 x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=head;x.fillRect(0,0,W,96);status(x,W,s,whatsapp);
 drawIcon(x,'back',17,63,1,headerInk);avatar(x,51,63,18,s.name);line(x,s.name,78,59,16,headerInk,true,'left',W-157);line(x,s.subtitle||'Messages',78,77,11,whatsapp?'#d4f1e9':'#677880',false,'left',W-157);
 drawIcon(x,'video',W-67,63,.95,headerInk);drawIcon(x,'call',W-41,63,.8,headerInk);drawIcon(x,'dots',W-15,63,.8,headerInk);
 // Subtle original pattern, not an extracted app wallpaper.
 x.strokeStyle=whatsapp?'rgba(105,120,100,.09)':'rgba(105,120,100,0)';x.lineWidth=.9;for(let y=126;y<H-50;y+=35)for(let a=16;a<W;a+=39){x.beginPath();x.ellipse(a+(y%2?11:0),y,4,2,.55,0,7);x.stroke();}
 rr(x,W/2-35,106,70,20,10,'#faf7ef');line(x,s.dateLabel||'Today',W/2,120,12,'#576761',true,'center',65);
 let y=139;
 for(const m of s.messages){const out=m.direction==='out',bw=W*.82,bx=out?W-bw-12:13;
 const kind=m.kind||'text',ls=kind==='text'?wrap(x,m.body,bw-22,17):[],nh=kind==='voice'?73:kind==='attachment'?139:42+ls.length*21;
 if(y+nh>H-64)throw Error('Chat overflows; show fewer relevant messages instead of unreadable tiny type');
 rr(x,bx,y,bw,nh,whatsapp?10:15,out?outColor:C);x.fillStyle=out?outColor:C;
 if(whatsapp){x.beginPath();x.moveTo(out?bx+bw-2:bx+2,y+12);x.lineTo(out?bx+bw+6:bx-6,y+5);x.lineTo(out?bx+bw-2:bx+2,y+27);x.fill();}
 line(x,m.sender,bx+10,y+17,13,whatsapp?'#187c67':'#485776',true,'left',bw-20);
 if(kind==='voice'){drawIcon(x,'play',bx+26,y+36,1.15,'#55736a');for(let i=0;i<30;i++){let h=4+11*Math.abs(Math.sin(i*2.18));rr(x,bx+47+i*6,y+36-h/2,2,h,1,'#799890');}line(x,m.duration,bx+46,y+53,11,'#788884');}
 else if(kind==='attachment')cropCard(x,bx+10,y+21,bw-20,m);
 else ls.forEach((l,i)=>line(x,l,bx+10,y+38+i*21,17,A,false,'left',bw-22));
 line(x,m.time,bx+bw-(out&&whatsapp?28:10),y+nh-9,11,'#647975',false,'right',56);
 if(out&&whatsapp)drawIcon(x,'double',bx+bw-13,y+nh-13,.64,m.read===false?'#647975':'#3b9fc5');
 if(out&&instagram&&m.read)line(x,'Seen',bx+bw-67,y+nh-9,10,'#657782',false,'right',42);y+=nh+9;
 }
 rr(x,9,H-51,W-59,39,20,'#ffffff');line(x,'Message',32,H-27,14,'#8b9997');drawIcon(x,'paperclip',W-88,H-32,.85,'#657d78');drawIcon(x,'camera',W-65,H-32,.82,'#657d78');x.fillStyle=theme;x.beginPath();x.arc(W-24,H-31,19,0,7);x.fill();drawIcon(x,instagram?'send':'mic',W-24,H-31,.83,'#fff');
}
function header(x,W,s,title){x.fillStyle='#f7f8fa';x.fillRect(0,0,W,92);status(x,W,s);drawIcon(x,'back',17,65,1,A);line(x,title,36,71,18,A,true);drawIcon(x,'dots',W-16,65,.8,A);}
function notice(x,W,H,s){x.fillStyle='#f2f5f7';x.fillRect(0,0,W,H);header(x,W,s,'Messages');rr(x,12,105,W-24,254,12,'#fff');avatar(x,42,138,18,s.title);line(x,s.title,69,135,16,A,true);line(x,'Official notice',69,153,12,'#77868d');if(s.alert)rr(x,24,173,W-48,34,6,'#ffe5b9');let ls=wrap(x,s.body,W-50,18);if(ls.length>4)throw Error('Notice too long; compose a new shot');ls.forEach((l,i)=>line(x,l,25,199+i*28,18,i===0?'#22383e':A,i===0));line(x,s.source||'Administration',25,335,11,'#75818a');}
function calendar(x,W,H,s){x.fillStyle='#eef1f5';x.fillRect(0,0,W,H);header(x,W,s,'Calendar');line(x,s.day,19,128,17,'#4e738f',true);line(x,s.hour,19,186,44,A,true);rr(x,13,213,W-26,135,12,'#ffffff');rr(x,22,225,5,110,2,'#408a7a');line(x,s.title,38,251,22,A,true);line(x,s.description,38,285,16,A);line(x,s.detail||'Confirmed · Personal event',38,316,12,'#567b70');drawIcon(x,'calendar',W-41,247,1.25,'#53898d');}
function call(x,W,H,s){const grad=x.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#1d3937');grad.addColorStop(1,'#0c262b');x.fillStyle=grad;x.fillRect(0,0,W,H);status(x,W,s,true);line(x,(s.style==='whatsapp'?'WhatsApp':s.style==='instagram'?'Instagram':'Phone')+' voice call',W/2,80,15,'#b8d9d0',true,'center');avatar(x,W/2,188,55,s.name);line(x,s.name,W/2,278,27,'#fff',true,'center');line(x,s.connected?(s.duration||'Connected'):'Incoming call',W/2,306,16,'#b6d6c9',false,'center');for(let j=0;j<3;j++){let a=W/2+(j-1)*90;x.fillStyle=j===1?'#3b5757':'#42625c';x.beginPath();x.arc(a,H-143,23,0,7);x.fill();drawIcon(x,['mic','video','call'][j],a,H-143,1.2,'#fff');}x.fillStyle='#d94e57';x.beginPath();x.arc(W/2,H-64,29,0,7);x.fill();x.save();x.translate(W/2,H-64);x.rotate(2.34);drawIcon(x,'call',0,0,1.4,'#fff');x.restore();}
function home(x,W,H,s){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#345768');g.addColorStop(1,'#172f46');x.fillStyle=g;x.fillRect(0,0,W,H);status(x,W,s,true);line(x,s.time,W/2,167,61,'#fff',true,'center');line(x,s.day||'Today',W/2,197,17,'#e2f1ec',false,'center');if(s.noticeTitle){rr(x,18,255,W-36,94,13,'rgba(245,250,249,.91)');line(x,s.noticeTitle,31,282,13,'#356d69',true);let ls=wrap(x,s.noticeBody||'',W-62,15);if(ls.length>2)throw Error('Lock-screen notice too long');ls.forEach((l,i)=>line(x,l,31,309+i*18,15,A));}}
function batteryView(x,W,H,s){home(x,W,H,s);rr(x,13,H*.51,W-26,190,15,'#f8fbfa');line(x,s.charging?'Charging':'Low Battery',W/2,H*.51+40,23,A,true,'center');battery(x,W/2-48,H*.51+85,s.battery,s.charging?'#327962':'#ac3d3f',s.charging,3);line(x,s.battery+'% '+(s.charging?'charged':'remaining'),W/2,H*.51+128,18,A,true,'center');line(x,s.charging?'Power connected':'Connect your charger',W/2,H*.51+155,13,'#64777b',false,'center');}
function sceneArtwork(x,a,y,w,h,s){x.save();x.beginPath();x.rect(a,y,w,h);x.clip();x.fillStyle='#a8c9c7';x.fillRect(a,y,w,h);x.fillStyle='#8aa898';x.beginPath();x.moveTo(a,y+h*.52);for(let i=0;i<=8;i++)x.lineTo(a+i*w/8,y+h*(.35+.18*Math.sin(i*1.3)));x.lineTo(a+w,y+h);x.lineTo(a,y+h);x.fill();x.fillStyle='#5c8f91';x.beginPath();x.moveTo(a,y+h*.67);x.quadraticCurveTo(a+w*.3,y+h*.53,a+w,y+h*.65);x.lineTo(a+w,y+h);x.lineTo(a,y+h);x.fill();x.strokeStyle='#597a58';x.lineWidth=2;for(let i=0;i<28;i++){let q=a+(i*37%w);x.beginPath();x.moveTo(q,y+h);x.lineTo(q+(i%3-1)*12,y+h*(.67+.17*Math.sin(i*4)));x.stroke();}if(typeof s.drawPhoneArtwork==='function')s.drawPhoneArtwork(x,a,y,w,h);x.restore();}
function camera(x,W,H,s){x.fillStyle='#141e22';x.fillRect(0,0,W,H);status(x,W,s,true);sceneArtwork(x,0,66,W,H-156,s);if(s.recording){rr(x,W/2-45,77,90,25,10,'#be4446');line(x,'● '+(s.duration||'00:12'),W/2,94,14,'#fff',true,'center');}line(x,'VIDEO',W/2,H-70,12,'#f9d96c',true,'center');x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(W/2,H-42,23,0,7);x.stroke();x.fillStyle='#dc555c';x.beginPath();s.recording?x.roundRect(W/2-12,H-54,24,24,4):x.arc(W/2,H-42,17,0,7);x.fill();if(s.storageFull){rr(x,15,H*.32,W-30,157,15,'#fbfafa');line(x,'Storage full',W/2,H*.32+38,22,A,true,'center');line(x,'Not enough space to record.',W/2,H*.32+74,14,'#52636a',false,'center');line(x,'Free space: 0 MB',W/2,H*.32+94,14,'#52636a',false,'center');line(x,'OK',W/2,H*.32+136,17,'#397a89',true,'center');}}
function editor(x,W,H,s){x.fillStyle='#20282e';x.fillRect(0,0,W,H);status(x,W,s,true);line(x,'Video editor',17,70,17,'#fff',true);line(x,'Done',W-17,70,13,'#8ad6bf',true,'right');sceneArtwork(x,11,89,W-22,H*.34,s);line(x,s.title,W/2,H*.42+15,13,'#eee',true,'center');drawIcon(x,'play',W/2,H*.51,1.5,'#fff');line(x,s.duration||'00:18 / 01:24',W/2,H*.56,12,'#c3d1d5',false,'center');for(let i=0;i<s.clips.length;i++){let cw=(W-27)/s.clips.length,a=12+i*cw;rr(x,a,H*.63,cw-6,56,6,['#638b90','#597d82','#a67b6c','#867f9a'][i]);line(x,s.clips[i],a+(cw-6)/2,H*.63+33,11,'#fff',true,'center',cw-14);}x.fillStyle='#fff';x.fillRect(W*.49,H*.60,2,H*.19);line(x,s.subtitle||'Trim  •  Audio  •  Text',W/2,H-49,13,'#c9dddc',true,'center');}
function save(x,W,H,s){x.fillStyle='#f1f4f5';x.fillRect(0,0,W,H);header(x,W,s,s.subtitle||'Uploads');sceneArtwork(x,14,107,W-28,H*.32,s);line(x,s.title,W/2,H*.32+140,17,A,true,'center');rr(x,16,H*.58,W-32,115,13,'#fff');x.fillStyle='#16977a';x.beginPath();x.arc(W/2,H*.58+25,16,0,7);x.fill();drawIcon(x,'tick',W/2,H*.58+25,1.2,'#fff');line(x,s.status,W/2,H*.58+66,16,A,true,'center');line(x,s.detail||'Saved locally',W/2,H*.58+88,12,'#67817e',false,'center');}
function video(x,W,H,s){x.fillStyle='#1d2a31';x.fillRect(0,0,W,H);status(x,W,s,true);line(x,s.subtitle||'Video',17,68,17,'#fff',true);sceneArtwork(x,0,145,W,H*.42,s);x.fillStyle='#243841b5';x.beginPath();x.arc(W/2,145+H*.21,31,0,7);x.fill();drawIcon(x,'play',W/2,145+H*.21,1.9,'#fff');const ls=wrap(x,s.title,W-42,21);if(ls.length>2)throw Error('Video title too long');ls.forEach((l,i)=>line(x,l,W/2,H*.42+185+i*25,21,'#fff',true,'center'));line(x,s.duration||'01:24',W/2,H*.42+236,13,'#b2c5c5',false,'center');}
const APPS=['lock','chat','call','camera','battery','calendar','notice','editor','upload','video'];
const STYLES=['native','whatsapp','instagram'];
const TIME=/^([01]\d|2[0-3]):[0-5]\d$/;
const need=(x,k,optional=false)=>{if(optional&&x===undefined)return;if(typeof x!=='string'||!x.trim()||x.length>1500)throw Error('Phone state: invalid '+k);};
export function validatePhoneState(s){
 if(!s||typeof s!=='object'||Array.isArray(s)||!APPS.includes(s.app))throw Error('Phone state: unknown app');
 if(!TIME.test(s.time||''))throw Error('Phone state: status time must be HH:MM');
 if(!Number.isInteger(s.battery)||s.battery<0||s.battery>100)throw Error('Phone state: battery 0..100');
 if(s.signal!==undefined&&(!Number.isInteger(s.signal)||s.signal<0||s.signal>4))throw Error('Phone state: signal 0..4');
 for(const k of ['charging','wifi','recording','storageFull','connected','alert'])if(k in s&&typeof s[k]!=='boolean')throw Error('Phone state: '+k+' must be boolean');
 if(!STYLES.includes(s.style||'native')||((s.style||'native')!=='native'&&!['chat','call'].includes(s.app)))throw Error('Phone state: social app only for scripted chat/call');
 if(s.app==='chat'){
 need(s.name,'name');need(s.subtitle,'subtitle',true);
 if(!Array.isArray(s.messages)||s.messages.length<1||s.messages.length>6)throw Error('Choose 1..6 relevant visible messages');
 for(const m of s.messages){if(!m||!['in','out'].includes(m.direction)||!TIME.test(m.time||''))throw Error('Chat message requires direction and time');need(m.sender,'sender');
 let k=m.kind||'text';if(!['text','voice','attachment'].includes(k))throw Error('Unsupported message kind');
 if(k==='text'||k==='attachment')need(m.body,'body');if(k==='attachment')need(m.title,'attachment title');
 if(k==='voice'){need(m.duration,'duration');if(!/^\d{1,2}:[0-5]\d$/.test(m.duration))throw Error('Voice duration expected mm:ss');}}
 }
 if(s.app==='call')need(s.name,'name');
 if(s.app==='notice'){need(s.title,'title');need(s.body,'body');}
 if(s.app==='calendar')for(let k of ['day','hour','title','description'])need(s[k],k);
 if(s.app==='lock'){need(s.day,'day');if(s.noticeTitle)need(s.noticeBody,'noticeBody');}
 if(['video','editor','upload'].includes(s.app))need(s.title,'title');
 if(s.app==='editor'&&(!Array.isArray(s.clips)||s.clips.length<1||s.clips.length>4||s.clips.some(c=>typeof c!=='string'||!c.trim())))throw Error('Editor requires 1..4 clip labels');
 if(s.app==='upload')need(s.status,'status');
 return s;
}
export function drawPhoneScreen(tex,stateOrBeat,registry={}){
 const s=typeof stateOrBeat==='object'?stateOrBeat:registry[stateOrBeat];
 validatePhoneState(s);
 const image=tex?.image,tw=image?.width,th=image?.height;
 if(!image||typeof image.getContext!=='function'||tw<360||Math.abs(th/tw-.255/.130)>.08)throw Error('Phone texture requires a canvas 1024x2009 or equivalent portrait ratio');
 const x=image.getContext('2d'),W=360,H=th/tw*W;
 x.save();try{x.setTransform(1,0,0,1,0,0);x.fillStyle='#101820';x.fillRect(0,0,tw,th);x.scale(tw/W,tw/W);x.beginPath();x.roundRect(1,1,W-2,H-2,15);x.clip();
 ({chat:wa,notice,calendar,call,lock:home,battery:batteryView,camera,editor,upload:save,video})[s.app](x,W,H,s);
 rr(x,W*.38,H-5,W*.24,3,1.5,['chat','calendar','notice','upload'].includes(s.app)?'#3d5458':'#e5f0f0');
 }finally{x.restore();}tex.needsUpdate=true;
 return {app:s.app,time:s.time,battery:s.battery};
}
// Physical prop dimensions and layer offsets; inject compatible scene-construction helpers.
export function buildPhoneProp(g,{THREE,box,mesh,canvasTex,toon},options={}){
 const b=(d,p,col,o={})=>box(g,d,p,toon(col,{brush:.09,rim:.20}),{b:.008,hull:.35,...o});
 b([.145,.28,.028],[0,0,0],options.bodyColor||'#29374c',{b:.015});
 b([.138,.272,.008],[0,0,.014],'#101820',{b:.012});
 let tex=canvasTex(1024,Math.round(1024*.255/.130),(x,W,H)=>{x.fillStyle='#101820';x.fillRect(0,0,W,H);});
 let m=mesh(g,new THREE.PlaneGeometry(.130,.255),new THREE.MeshBasicMaterial({map:tex}),[0,-.002,.019],{cast:false,ink:false});
 b([.035,.004,.003],[0,.130,.018],'#111820',{b:.002});b([.003,.044,.009],[.073,.04,0],'#39485a',{b:.001});b([.003,.025,.009],[-.073,.056,0],'#39485a',{b:.001});
 return {tex,m,draw:(s,registry)=>drawPhoneScreen(tex,s,registry)};
}

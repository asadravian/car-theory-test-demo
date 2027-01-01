// Hazard clips drawn in canvas. World: x metres (0 = our path, left kerb -3.4, right kerb 5), z metres ahead.
const HW=960,HH=540;
const CLIPS=[
{n:['Quiet street with parked cars','کھڑی گاڑیوں والی گلی'],v:9,d:19,h:[[9.5,13.5]],why:['A child runs out from between the parked cars.','کھڑی گاڑیوں کے بیچ سے بچہ بھاگ کر آتا ہے۔'],b:12.2,
o:Z=>[...[30,44,58,72,150,166].map((z,i)=>({k:'car',x:-2.5,z,c:i})),{k:'car',x:-2.5,z:Z(12)+24,c:3},{k:'car',x:-2.5,z:Z(12)+16.5,c:1},{k:'man',s:.72,x:t=>Math.min(6.5,-3.6+Math.max(0,t-9.5)*2.3),z:Z(12)+20.6,c:'#e23b2e',w:1},{k:'front',x:3.2,z:t=>150-t*9,c:2}]},
{n:['Following a car','گاڑی کے پیچھے'],v:12,d:18,h:[[9,12.5]],why:['The car ahead brakes hard for a cat or a problem that you cannot see.','آگے والی گاڑی اچانک زور سے بریک لگاتی ہے۔'],b:10,v2:.4,
o:Z=>[{k:'car',x:0,z:t=>t<9?15+12*t:123+12*Math.min(t-9,2.6)-2.2*Math.min(t-9,2.6)**2+Math.max(0,t-11.6)*.6,c:4,br:t=>t>9},{k:'front',x:3.2,z:t=>210-t*11,c:0},{k:'front',x:3.2,z:t=>330-t*12,c:5},{k:'car',x:-2.6,z:150,c:1}]},
{n:['Zebra crossing in town','شہر میں زیبرا کراسنگ'],v:9,d:19,h:[[8.6,13]],why:['A person walks onto the zebra crossing.','ایک شخص زیبرا کراسنگ پر آ جاتا ہے۔'],b:10.8,v2:0,
z:Z=>Z(13)+12,o:Z=>[{k:'pole',x:-3.9,z:Z(13)+12},{k:'pole',x:5.6,z:Z(13)+12},{k:'man',s:1,x:t=>t<8.6?-9+t*.55:Math.min(7,-4.3+(t-8.6)*1.35),z:Z(13)+13,c:'#2457c5',w:1},{k:'man',s:1,x:-5,z:t=>40+t*1.2,c:'#444',w:1},{k:'front',x:3.2,z:t=>110-t*9,c:3}]},
{n:['Side road on the left','بائیں طرف سے سڑک'],v:11,d:18,h:[[9,12.6]],gap:Z=>[Z(12)+18,Z(12)+30],why:['A car comes out of the side road in front of you.','بائیں سڑک سے گاڑی آپ کے آگے نکل آتی ہے۔'],b:11.2,v2:3,
o:Z=>[{k:'side',x:t=>t<9?-7.6:Math.min(3.4,-7.6+(t-9)**1.35*2.1),z:Z(12)+24,c:0},{k:'car',x:-2.6,z:60,c:2},{k:'front',x:3.2,z:t=>190-t*10,c:1},{k:'man',s:1,x:-5,z:78,c:'#777'}]},
{n:['Bus at a bus stop','بس سٹاپ پر بس'],v:10,d:18,h:[[8,12]],why:['The bus signals and moves out in front of you.','بس اشارہ دے کر آپ کے آگے نکلتی ہے۔'],b:10.8,v2:3,
o:Z=>[{k:'bus',x:t=>-2.3+Math.min(2.2,Math.max(0,t-9.2)*1.0),z:t=>Z(12)+20+Math.max(0,t-9.2)*2.6,ri:t=>t>8},{k:'man',s:1,x:-4.6,z:Z(12)+26,c:'#933'},{k:'front',x:3.2,z:t=>140-t*9,c:4},{k:'car',x:-2.6,z:48,c:5}]},
{n:['Cyclist and a parked van','سائیکل سوار اور کھڑی وین'],v:9.5,d:19,h:[[9,13]],why:['The cyclist must move out to pass the parked van.','سائیکل سوار کو کھڑی وین سے گزرنے کے لیے باہر آنا پڑتا ہے۔'],b:11,v2:5,
o:Z=>[{k:'van',x:-2.3,z:Z(13)+30},{k:'bike',x:t=>-2.4+Math.min(2,Math.max(0,t-9)*.75),z:t=>Z(9)+22+(t-9)*5.2},{k:'front',x:3.2,z:t=>170-t*10,c:2},{k:'front',x:3.2,z:t=>250-t*10,c:0}]},
{n:['Country road','دیہی سڑک'],v:15,d:17,rural:1,h:[[8.6,11.8]],why:['An oncoming car overtakes a tractor and comes onto your side.','سامنے کی گاڑی ٹریکٹر کو اوورٹیک کرتے ہوئے آپ کی طرف آ جاتی ہے۔'],b:9.8,v2:5,
o:Z=>[{k:'tractor',x:3.4,z:t=>Z(11.4)+58-(t-8.6)*6},{k:'front',x:t=>3.3-(t<8.6?0:t<11.4?Math.min(3.1,(t-8.6)*2.6):Math.max(0,3.1-(t-11.4)*3)),z:t=>Z(11.4)+76-(t-8.6)*12.6,c:0},{k:'front',x:3.2,z:t=>150-t*14,c:4}]},
{n:['Parked cars near shops','دکانوں کے پاس کھڑی گاڑیاں'],v:9.5,d:18,h:[[8.5,12.2]],why:['A parked car signals and pulls out.','کھڑی گاڑی اشارہ دے کر باہر نکلتی ہے۔'],b:10.8,v2:3,
o:Z=>[{k:'car',x:-2.6,z:34,c:5},{k:'car',x:-2.6,z:50,c:2},{k:'car',x:t=>-2.6+Math.min(2.6,Math.max(0,t-9.6)*1.15),z:t=>Z(12)+15+Math.max(0,t-9.6)*3,c:0,ri:t=>t>8.5},{k:'car',x:-2.6,z:Z(12)+7,c:3},{k:'man',s:1,x:-5,z:t=>70-t,c:'#355',w:1},{k:'front',x:3.2,z:t=>170-t*10,c:1}]},
{n:['Near a park','پارک کے پاس'],v:8.5,d:18,h:[[8.2,12.6]],park:1,why:['A ball rolls into the road and a child follows it.','گیند سڑک پر آتی ہے اور بچہ اس کے پیچھے آتا ہے۔'],b:11,
o:Z=>[{k:'ball',x:t=>t<8.2?-7:Math.min(7,-4.6+(t-8.2)*2.6),z:Z(12)+22},{k:'man',s:.72,x:t=>t<9.6?-8:Math.min(3.4,-6+(t-9.6)*2.2),z:Z(12)+22.5,c:'#d97a00',w:1},{k:'front',x:3.2,z:t=>120-t*8,c:4},{k:'car',x:-2.6,z:44,c:1}]},
{n:['Long street: two hazards','لمبی سڑک: دو خطرے'],v:9.5,d:27,h:[[7,10.6],[17,20.8]],why:['First a car door opens. Later a person steps out in front of the van.','پہلے گاڑی کا دروازہ کھلتا ہے۔ بعد میں وین کے آگے سے ایک شخص نکلتا ہے۔'],b:9,v2:6,b2:19,
o:Z=>[{k:'car',x:-2.4,z:Z(10.6)+17,c:2,door:t=>Math.max(0,Math.min(1,(t-7)*1.2))},{k:'car',x:-2.5,z:40,c:4},{k:'van',x:-2.3,z:Z(20.4)+15},{k:'man',s:1,x:t=>t<17?-5:Math.min(6.5,-3.3+(t-17)*1.15),z:Z(20.4)+18.8,c:'#7a2ea0',w:1},{k:'front',x:3.2,z:t=>140-t*9,c:0},{k:'front',x:3.2,z:t=>330-t*9.5,c:1}]}];
const COL=['#c8332b','#2f6fb7','#e6e8ea','#33383d','#7b8794','#2e8b62'];
function clipZ(c){const a=[0],dt=.05;let v=c.v,z=0;for(let t=dt;t<=c.d+1;t+=dt){const goal=t>c.b&&t<c.b+3.6||c.b2&&t>c.b2?(c.v2??1.5):c.v;v+=Math.max(-5.5*dt,Math.min(2.2*dt,goal-v));z+=v*dt;a.push(z)}return t=>{const i=Math.max(0,Math.min(a.length-2,t/dt)),f=i|0;return a[f]+(a[f+1]-a[f])*(i-f)}}
function clipObjs(c){if(!c._z){c._z=clipZ(c);const lead=c.b,z0=c._z;const Z=c.b2?z0:t=>t<=lead?c.v*t:z0(lead)+(t-lead)*c.v*.35;c._o=c.o(Z);c._x=c.z?c.z(Z):null;c._g=c.gap?c.gap(Z):null}return c._o}
function drawClip(g,c,t){const O=clipObjs(c),cz=c._z(t),F=880,CX=HW/2,HY=HH*.43,CH=1.35,rnd=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
const P=(x,y,z)=>{const s=F/Math.max(.6,z);return[CX+x*s,HY+(CH-y)*s,s]};
const poly=(pts,f)=>{g.fillStyle=f;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
const flat=(x1,x2,z1,z2,f)=>{const a=z1-cz,b=z2-cz;if(b<.7)return;const n=Math.max(.7,a);poly([P(x1,0,n),P(x2,0,n),P(x2,0,b),P(x1,0,b)],f)};
let s=g.createLinearGradient(0,0,0,HY);s.addColorStop(0,c.rural?'#6fb0dc':'#8fb4cf');s.addColorStop(1,'#e4eef2');g.fillStyle=s;g.fillRect(0,0,HW,HY+1);
g.fillStyle=c.rural||c.park?'#5e8f45':'#9aa58f';g.fillRect(0,HY,HW,HH-HY);const far=cz+260;
if(!c.rural){flat(-6.2,-3.4,cz,far,'#b7b4ac');flat(5,7.8,cz,far,'#b7b4ac');flat(-3.55,-3.4,cz,far,'#dcd9d2');flat(5,5.15,cz,far,'#dcd9d2')}
flat(-3.4,5,cz,far,'#565b5f');
if(c._g){flat(-40,-3.4,c._g[0],c._g[1],'#565b5f')}
for(let z=Math.floor(cz/9)*9;z<cz+150;z+=9)flat(1.55,1.7,z,z+5,'#f2f2ee');
if(c.rural){flat(-3.2,-3.05,cz,far,'#f2f2ee');flat(4.65,4.8,cz,far,'#f2f2ee')}
if(c._x)for(let x=-3.2;x<4.8;x+=1.2)flat(x,x+.6,c._x-1.3,c._x+1.5,'#fff');
// scenery blocks, far to near, mixed with objects
const L=[];const step=c.rural?7:12;for(let i=Math.floor(cz/step)+18;i>=Math.floor(cz/step)-1;i--){const z=i*step;for(const sd of[-1,1]){if(sd<0&&c._g&&z+step>c._g[0]&&z<c._g[1])continue;L.push({z:z+step*.5,f:()=>{const a=Math.max(.7,z-cz),b=z+step-cz;if(b<.8)return;const r=rnd(i*2+sd),x=sd<0?-6.4:8;
if(c.rural||c.park&&sd<0){const X=sd<0?-4.6:6.2;poly([P(X,0,a),P(X,1.25,a),P(X,1.25,b),P(X,0,b)],r>.5?'#3f6e33':'#467a39');poly([P(X,1.25,a),P(X*3,1.25,a),P(X*3,1.25,b),P(X,1.25,b)],'#5a8c48');if(r>.55){const q=P(X*1.6,0,b);g.fillStyle='#5b4632';g.fillRect(q[0]-.2*q[2],q[1]-3*q[2],.4*q[2],3*q[2]);g.fillStyle=r>.8?'#3c7a3a':'#4c8a42';g.beginPath();g.arc(q[0],q[1]-4.4*q[2],2.2*q[2],0,7);g.fill()}return}
const h=5.5+r*3,cl=['#a9664c','#c9b79c','#8d5a48','#d6cfc2','#9c7a63'][Math.floor(r*4.99)];poly([P(x,0,a),P(x,h,a),P(x,h,b),P(x,0,b)],cl);if(z>cz)poly([P(x,0,a),P(x,h,a),P(x+sd*9,h,a),P(x+sd*9,0,a)],'#7c5a4a');
for(const y of[.9,3.4])for(const k of[.12,.42,.72]){const m=a+(b-a)*k,n=a+(b-a)*(k+.17);if(z<cz)continue;poly([P(x,y,m),P(x,y+1.4,m),P(x,y+1.4,n),P(x,y,n)],y<1&&k===.42?'#3d4a3f':'#5d7588')}}})}}
O.forEach(o=>{const v=q=>typeof q==='function'?q(t):q,z=v(o.z);L.push({z,f:()=>{const dz=z-cz;if(dz<1.6||dz>230)return;const p=P(v(o.x),0,dz),S=p[2];g.save();g.translate(p[0],p[1]);g.scale(S,S);obj(g,o,t,v);g.restore()}})});
L.sort((a,b)=>b.z-a.z).forEach(o=>o.f());
// bonnet
g.fillStyle='#24303c';g.beginPath();g.moveTo(HW*.12,HH);g.quadraticCurveTo(HW*.5,HH*.85,HW*.88,HH);g.fill()}
function obj(g,o,t,v){const R=(x,y,w,h,f,r=.08)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,-y-h,w,h,r);g.fill()},C=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,-y,r,0,7);g.fill()},c=COL[o.c||0],bl=Math.floor(t*3)%2;
g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,0,o.k==='man'||o.k==='bike'||o.k==='ball'?.35:o.k==='side'?2.3:1.15,.12,0,0,7);g.fill();
if(o.k==='car'||o.k==='front'){const fr=o.k==='front';R(-.8,.02,.28,.45,'#111');R(.52,.02,.28,.45,'#111');R(-.88,.28,1.76,.62,c,.14);g.fillStyle=c;g.beginPath();g.moveTo(-.78,-.86);g.lineTo(-.58,-1.45);g.lineTo(.58,-1.45);g.lineTo(.78,-.86);g.fill();g.fillStyle='#26343f';g.beginPath();g.moveTo(-.64,-.9);g.lineTo(-.5,-1.36);g.lineTo(.5,-1.36);g.lineTo(.64,-.9);g.fill();const on=o.br&&v(o.br);if(fr){C(-.66,.68,.13,'#fffbe0');C(.66,.68,.13,'#fffbe0');R(-.3,.4,.6,.13,'#fff',.02)}else{R(-.84,.6,.24,.17,on?'#ff1f1f':'#8e1512',.03);R(.6,.6,.24,.17,on?'#ff1f1f':'#8e1512',.03);if(on)R(-.25,1.38,.5,.07,'#ff1f1f',.02);R(-.3,.42,.6,.14,'#f5d33a',.02)}
if(o.ri&&v(o.ri)&&bl)C(.8,.72,.17,'#ffa400');if(o.door){const d=v(o.door);if(d>0){g.fillStyle=c;g.beginPath();g.moveTo(.86,-.3);g.lineTo(.86+.95*d,-.22);g.lineTo(.86+.95*d,-1.0);g.lineTo(.8,-1.3);g.fill()}}}
else if(o.k==='side'){R(-2.1,.3,4.2,.6,c,.2);g.fillStyle=c;g.beginPath();g.moveTo(-1.5,-.86);g.lineTo(-.9,-1.45);g.lineTo(.7,-1.45);g.lineTo(1.3,-.86);g.fill();g.fillStyle='#26343f';g.beginPath();g.moveTo(-1.25,-.9);g.lineTo(-.8,-1.35);g.lineTo(-.1,-1.35);g.lineTo(-.1,-.9);g.moveTo(0,-.9);g.lineTo(0,-1.35);g.lineTo(.62,-1.35);g.lineTo(1.05,-.9);g.fill();C(-1.3,.32,.33,'#111');C(1.3,.32,.33,'#111');C(2.02,.66,.1,'#fffbe0')}
else if(o.k==='bus'||o.k==='van'){const b=o.k==='bus',w=b?2.4:1.95,h=b?3.9:2.25,f=b?'#c4161c':'#eef0f2';R(-w/2+.1,.02,.3,.5,'#111');R(w/2-.4,.02,.3,.5,'#111');R(-w/2,.3,w,h-.3,f,.12);if(b){R(-1,2.6,2,.9,'#26343f');R(-1,1.3,2,.75,'#26343f')}else{R(-.8,1.2,.75,.7,'#26343f');R(.05,1.2,.75,.7,'#26343f')}R(-w/2+.06,.62,.2,.32,'#8e1512');R(w/2-.26,.62,.2,.32,'#8e1512');if(o.ri&&v(o.ri)&&bl)C(w/2-.16,1.12,.2,'#ffa400')}
else if(o.k==='tractor'){C(-.75,.7,.68,'#151515');C(.75,.7,.68,'#151515');R(-.5,.5,1,.9,'#2f7d32');R(-.62,1.35,1.24,1.15,'#24303a');R(-.7,2.45,1.4,.14,'#2f7d32');C(-.3,1.05,.1,'#fffbe0');C(.3,1.05,.1,'#fffbe0')}
else if(o.k==='bike'){R(-.05,.02,.1,.68,'#111',.05);R(-.16,.6,.32,.35,'#26303a');R(-.24,.9,.48,.6,'#f0c419',.12);C(0,1.68,.14,'#c58c65');C(0,1.75,.15,'#e8ecef');C(0,.72,.05,'#ff2a2a')}
else if(o.k==='ball')C(0,.24,.24,'#fff'),C(.05,.27,.09,'#222');
else if(o.k==='pole'){for(let i=0;i<5;i++)R(-.06,i*.5,.12,.5,i%2?'#fff':'#111',0);C(0,2.7,.22,bl?'#ffb400':'#b07a00')}
else if(o.k==='man'){const s=o.s||1,w=o.w?Math.sin(t*9)*.22:0;g.scale(s,s);g.lineWidth=.16;g.lineCap='round';g.strokeStyle='#26303a';g.beginPath();g.moveTo(0,-.85);g.lineTo(w,0);g.moveTo(0,-.85);g.lineTo(-w,0);g.stroke();R(-.2,.8,.4,.65,o.c,.12);g.strokeStyle=o.c;g.lineWidth=.12;g.beginPath();g.moveTo(-.1,-1.35);g.lineTo(-w*1.2-.12,-.85);g.moveTo(.1,-1.35);g.lineTo(w*1.2+.12,-.85);g.stroke();C(0,1.63,.15,'#b9835d');C(0,1.69,.15,'#2a1c14')}}
function scoreClip(c,k){const odd=k.length>9||k.length>4&&(()=>{const d=k.slice(1).map((x,i)=>x-k[i]),m=d.reduce((a,b)=>a+b)/d.length;return d.every(x=>Math.abs(x-m)<.18)})();return{cheat:odd,s:c.h.map(([a,b])=>{if(odd)return 0;const x=k.find(q=>q>=a&&q<=b);return x==null?0:5-Math.min(4,Math.floor((x-a)/(b-a)*5))})}}

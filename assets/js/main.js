(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.getElementById('burger').onclick=function(){document.querySelector('nav ul').classList.toggle('o')};
document.querySelectorAll('nav a').forEach(function(a){a.onclick=function(){document.querySelector('nav ul').classList.remove('o')}});
/* particle network */
var c=document.getElementById('bg'),x=c.getContext('2d'),W,H,P=[],m={x:-999,y:-999};
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
for(var i=0;i<(innerWidth<700?40:85);i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.8+.6});
addEventListener('pointermove',function(e){m.x=e.clientX;m.y=e.clientY;var g=document.getElementById('glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
function dr(){x.clearRect(0,0,W,H);P.forEach(function(p,i){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
var dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*1.5;p.y+=dy/d*1.5}
x.fillStyle='rgba(46,229,157,.7)';x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],e=Math.hypot(p.x-q.x,p.y-q.y);if(e<120){x.strokeStyle='rgba(46,229,157,'+(.16*(1-e/120))+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
if(!rm)requestAnimationFrame(dr)}dr();
/* faq */
document.querySelectorAll('.q').forEach(function(q){var d=q.querySelector('div');if(q.classList.contains('on'))d.style.maxHeight=d.scrollHeight+'px';
q.querySelector('button').onclick=function(){var o=q.classList.contains('on');document.querySelectorAll('.q').forEach(function(z){z.classList.remove('on');z.querySelector('div').style.maxHeight=0});if(!o){q.classList.add('on');d.style.maxHeight=d.scrollHeight+'px'}}});
/* card spotlight */
document.querySelectorAll('.card').forEach(function(k){k.onpointermove=function(e){var r=k.getBoundingClientRect();k.style.setProperty('--x',e.clientX-r.left+'px');k.style.setProperty('--y',e.clientY-r.top+'px')}});
/* tilt */
var tl=document.querySelector('.tilt'),ti=tl.querySelector('.in');
tl.onpointermove=function(e){var r=tl.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;ti.style.transform='rotateY('+px*18+'deg) rotateX('+-py*18+'deg)'};
tl.onpointerleave=function(){ti.style.transform=''};
/* magnetic buttons */
document.querySelectorAll('.mag').forEach(function(b){b.onpointermove=function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)'};b.onpointerleave=function(){b.style.transform=''}});
if(rm||!window.gsap){document.querySelectorAll('[data-n]').forEach(function(n){n.textContent=n.dataset.n});return}
gsap.registerPlugin(ScrollTrigger);
/* split title */
var t=document.getElementById('t1');t.innerHTML=t.textContent.split('').map(function(l){return '<span style="display:inline-block">'+l+'</span>'}).join('');
gsap.from('#t1 span',{y:120,rotationX:-90,opacity:0,stagger:.09,duration:1.1,ease:'back.out(1.7)'});
gsap.from('.hl:not(h1)',{y:40,opacity:0,stagger:.12,duration:1,delay:.5,ease:'power3.out'});
/* scroll progress */
gsap.to('#bar',{width:'100%',ease:'none',scrollTrigger:{scrub:.3,start:0,end:'max'}});
/* reveals */
gsap.utils.toArray('.rv').forEach(function(e,i){gsap.to(e,{opacity:1,y:0,duration:1,ease:'power3.out',delay:(i%4)*.08,scrollTrigger:{trigger:e,start:'top 88%'}})});
gsap.utils.toArray('.st i').forEach(function(l){gsap.from(l,{scaleX:0,duration:1,scrollTrigger:{trigger:l,start:'top 90%'}})});
/* counters */
document.querySelectorAll('[data-n]').forEach(function(n){var o={v:0};gsap.to(o,{v:+n.dataset.n,duration:2,ease:'power2.out',scrollTrigger:{trigger:n,start:'top 90%'},onUpdate:function(){n.textContent=Math.round(o.v)}})});
/* parallax */
gsap.to('.tilt',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',scrub:1,start:'top top',end:'bottom top'}});
gsap.utils.toArray('.img img').forEach(function(i){gsap.fromTo(i,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:i,scrub:1}})});
})();
(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,g=document.getElementById('gate');
function ok(){g.style.display='none';document.body.style.overflow=''}
try{if(sessionStorage.getItem('k21'))g.style.display='none'}catch(e){}
if(g.style.display!=='none')document.body.style.overflow='hidden';
document.getElementById('yes').onclick=function(){try{sessionStorage.setItem('k21','1')}catch(e){}ok()};
document.getElementById('no').onclick=function(){document.querySelector('#gate .b').innerHTML='<h2>Sorry</h2><p>You must be 21 or older to enter.</p>'};
if(rm||!window.gsap)return;
var cu=document.getElementById('cur'),qx=gsap.quickTo(cu,'x',{duration:.25}),qy=gsap.quickTo(cu,'y',{duration:.25});
addEventListener('pointermove',function(e){qx(e.clientX-17);qy(e.clientY-17)});
document.querySelectorAll('a,button,.card,.q button').forEach(function(e){e.addEventListener('pointerenter',function(){cu.classList.add('h')});e.addEventListener('pointerleave',function(){cu.classList.remove('h')})});
/* word-mask headings */
document.querySelectorAll('.st h2,.cta h2,.call h3').forEach(function(h){if(h.closest('.call'))return;var w=h.textContent.split(' ');h.innerHTML=w.map(function(x){return '<span class="wd"><i>'+x+'</i></span>'}).join(' ');
gsap.to(h.querySelectorAll('i'),{y:0,duration:1,stagger:.07,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
/* clip reveal images */
document.querySelectorAll('.img').forEach(function(e){gsap.from(e,{clipPath:'inset(0 0 100% 0)',duration:1.3,ease:'power4.inOut',scrollTrigger:{trigger:e,start:'top 90%'}})});
/* floating cards in hero */
var T=document.querySelector('.tilt'),op=document.querySelector('.row img[alt^="Open"]'),sd=document.querySelector('.row img[alt^="Side"]');
if(innerWidth>900&&op&&sd){[[op,'-18%','62%',150,150],[sd,'88%','66%',92,150]].forEach(function(a,i){var d=document.createElement('div');d.className='fc';d.style.cssText='left:'+a[1]+';top:'+a[2]+';width:'+a[3]+'px;height:'+a[4]+'px';d.innerHTML='<img alt="" src="'+a[0].src+'">';T.appendChild(d);
gsap.from(d,{scale:0,rotation:-25,opacity:0,delay:1.4+i*.2,duration:1.2,ease:'elastic.out(1,.6)'});gsap.to(d,{y:i?-18:16,rotation:i?4:-4,duration:3+i,repeat:-1,yoyo:true,ease:'sine.inOut'})})}
gsap.from('.ring,.badge,.bd',{scale:.4,opacity:0,duration:1.6,delay:.6,stagger:.15,ease:'expo.out'});
/* velocity skew marquee */
ScrollTrigger.create({onUpdate:function(s){gsap.to('.mq2 div',{skewX:Math.max(-12,Math.min(12,s.getVelocity()/-120)),duration:.4,overwrite:true})}});
/* flip showcase */
ScrollTrigger.matchMedia?0:0;
var mm=gsap.matchMedia();mm.add('(min-width:901px)',function(){var calls=document.querySelectorAll('.call');
var tl=gsap.timeline({scrollTrigger:{trigger:'#showcase',start:'top top',end:'+=1500',pin:true,scrub:.8}});
tl.fromTo('.flip-in',{rotationY:0},{rotationY:180,ease:'power2.inOut',duration:1}).fromTo(calls[0],{opacity:1,y:0},{opacity:0,y:-30,duration:.4},.15).fromTo(calls[1],{opacity:0,y:30},{opacity:1,y:0,duration:.4},.55)});
/* feature cards tilt */
document.querySelectorAll('.feat .card,.steps .card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();gsap.to(c,{rotationY:((e.clientX-r.left)/r.width-.5)*10,rotationX:-((e.clientY-r.top)/r.height-.5)*10,transformPerspective:700,duration:.4})});c.addEventListener('pointerleave',function(){gsap.to(c,{rotationX:0,rotationY:0,duration:.6})})});
gsap.from('.cta .box',{scale:.92,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.cta',start:'top 85%'}});
})();

(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap)return;
var s=gsap.utils.toArray('.rot span');if(s.length<2)return;gsap.set(s,{opacity:0,yPercent:100});gsap.set(s[0],{opacity:1,yPercent:0});
var i=0;setInterval(function(){var a=s[i],b=s[i=(i+1)%s.length];gsap.to(a,{yPercent:-100,opacity:0,duration:.6,ease:'power3.in'});gsap.fromTo(b,{yPercent:100,opacity:0},{yPercent:0,opacity:1,duration:.7,delay:.3,ease:'power3.out'})},2200)})();

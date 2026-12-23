(function(){
var $=function(s){return document.querySelector(s)};
var nav=$('#nav');addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>60)});
var m=$('#menu');$('#burger').onclick=function(){m.classList.toggle('open')};m.querySelectorAll('a').forEach(function(a){a.onclick=function(){m.classList.remove('open')}});
$('#y').textContent=new Date().getFullYear();
var gl=$('#glow');addEventListener('mousemove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
/* elevator rail + floor counter */
var map={top:'G',about:'1',tower:'3',venues:'4',leadership:'12',gallery:'14',contact:'R'};
var links=document.querySelectorAll('#lift a'),fno=$('#floorNo');
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id;links.forEach(function(a){a.classList.toggle('on',a.dataset.t===id)})}})},{rootMargin:'-45% 0px -50% 0px'});
['top','about','tower','venues','leadership','gallery','contact'].forEach(function(id){var el=document.getElementById(id);if(el&&links.length)so.observe(el)});
/* photo lightbox */
var lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);lb.onclick=function(){lb.classList.remove('on')};
function zoom(s){lb.firstChild.src=s;lb.classList.add('on')}
document.querySelectorAll('.strip img').forEach(function(i){i.onclick=function(){zoom(i.src)}});
/* tower floors (Odoo "Explore Every Floor" list) */
var P='/images/';
var FL=[
['15','Exclusive Rooftop Space','An open-sky rooftop space at the very top of Cityscape Tower.',['odoo-cave-terrace.jpg','terrace.jpg']],
['14','The Cave Bar','Private booths, skyline sofas, bottle-keep lockers and hosted tastings, high above Gulshan.',['odoo-cave-bar.jpg','odoo-cave-cavern.jpg','odoo-cave-neon.jpg','odoo-cave-booths.jpg','odoo-cave-sofas.jpg','odoo-cave-tunnel.jpg','cave.jpg']],
['13','Andaaz Fine Dining','Multi-cuisine fine dining with a chef\u2019s table and a private dining room for guests.',['odoo-andaaz.jpg','dining.jpg']],
['12','Corporate Lounge','The Sky Lounge: boardroom table, executive seating and AV for meetings, workshops and presentations. Up to 40 guests.',['odoo-sky-lounge.jpg','odoo-boardroom.jpg','odoo-exec-seating.jpg','odoo-presentation.jpg','odoo-details.jpg','lounge-2.jpeg','lounge-12.jpeg']],
['11','Bar & Restaurant','The bar and restaurant floor of the tower.',['botanist.jpg']],
['10','Executive Dining','The executive dining floor.',['steak.jpeg','dining.jpg']],
['09','Private Suite & Lounge','Private suite and lounge for members.',['suite.png']],
['08','Members Lounge','The members\u2019 lounge for relaxed gatherings.',['library.jpg']],
['07','Premium Luxury Suite','Premium luxury suites for members.',['room.jpg']],
['06','Wellness (Nirvana)','Yoga, acupuncture, acupressure and consultation, for body and mind.',['spa.jpg']],
['05','Kitchen','The tower\u2019s kitchen floor.',['cafe2.jpg']],
['04','Event Space \u00b7 The Grand Lounge','Our multipurpose event space for up to 150 guests: aquarium wall, welcome sofa and one open floor.',['grand-lounge.jpg','odoo-welcome-sofa.jpg','odoo-aquarium.jpg','odoo-open-floor.jpg','odoo-lounge-seating.jpg']],
['03','Gym, Yoga, Sauna, Jacuzzi & Steam','Gym, yoga, sauna, jacuzzi and steam.',['gym.jpg']],
['02','Happiness Restaurant & Caf\u00e9','\u201cWe share happiness.\u201d Crafted drinks and food in a warm ambiance. Open 08:30 AM to 09:00 PM.',['odoo-cafe.jpg','cafe.jpg','cafe2.jpg']],
['01','Parking Ground','Ground-level parking and the tower entrance.',['tower-render.png']]];
var SH=['Rooftop Space','The Cave Bar','Andaaz Dining','Corporate Lounge','Bar & Restaurant','Executive Dining','Private Suite','Members Lounge','Luxury Suite','Wellness','Kitchen','Event Space','Gym & Yoga','Happiness Caf\u00e9','Parking'];
if($('#slabs')){
var ul=$('#slabs'),band=$('#band'),zones=$('#zones'),timg=$('#timg'),thumbs=$('#thumbs'),cur=0,ph=0,timer;
function show(n){var f=FL[cur],list=f[3];ph=(n+list.length)%list.length;timg.classList.remove('on');var src=P+list[ph];var t=new Image();t.onload=function(){timg.src=src;timg.classList.add('on')};t.onerror=function(){timg.removeAttribute('src')};t.src=src;
 thumbs.querySelectorAll('img').forEach(function(im,j){im.classList.toggle('on',j===ph)});$('#cnt').textContent=(ph+1)+' / '+list.length;}
function pick(i,scroll){cur=i;var f=FL[i];ul.querySelectorAll('li').forEach(function(l,j){l.classList.toggle('on',i===j)});
 band.style.top=(6+i*5.8)+'%';$('#fnum').textContent='FLOOR '+f[0];$('#fname').textContent=f[1];$('#fdesc').textContent=f[2];
 thumbs.innerHTML='';f[3].forEach(function(p,j){var im=new Image();im.src=P+p;im.alt='';im.onclick=function(){show(j);auto()};thumbs.appendChild(im)});
 $('#prev').style.display=$('#next').style.display=$('#cnt').style.display=f[3].length>1?'':'none';
 show(0);auto();if(scroll&&matchMedia('(max-width:900px)').matches)$('#stage').scrollIntoView({behavior:'smooth',block:'center'})}
function auto(){clearInterval(timer);if(FL[cur][3].length>1)timer=setInterval(function(){show(ph+1)},4500)}
FL.forEach(function(f,i){var go=function(){pick(i,true)},hv=function(){if(matchMedia('(hover:hover)').matches&&cur!==i)pick(i)};
 var li=document.createElement('li');li.innerHTML='<b>'+f[0]+'</b><span>'+SH[i]+'</span>';li.onclick=go;li.onmouseenter=hv;ul.appendChild(li);
 var z=document.createElement('li');z.title='Floor '+f[0]+': '+f[1].split(' \u00b7 ')[0];z.onclick=go;z.onmouseenter=hv;zones.appendChild(z)});
$('#prev').onclick=function(){show(ph-1);auto()};$('#next').onclick=function(){show(ph+1);auto()};
pick(FL.length-1);
$('#brochureBtn').onclick=function(){zoom('/images/tower-cutaway.png')};
}
/* gallery */
var imgs=['lounge-3.jpeg','cafe.jpg','lounge-7.jpeg','terrace.jpg','lounge-1.jpeg','dining.jpg','gym.jpg','lounge-10.jpeg','spa.jpg','cafe2.jpg','lounge-4.jpeg','steak.jpeg','lounge-12.jpeg','tower-render.png'];
var g=$('#grid');
if(g)imgs.forEach(function(p){var s='/images/'+p,i=new Image();i.loading='lazy';i.src=s;i.alt='Cityscape Lifestyle';i.onclick=function(){zoom(s)};i.onerror=function(){i.remove()};g.appendChild(i)});
if($('#form'))$('#form').onsubmit=function(e){e.preventDefault();var f=e.target;var b='Name: '+f.name.value+'\nPhone: '+f.phone.value+'\nEmail: '+f.email.value+'\n\n'+f.msg.value;location.href='mailto:info@cityscapelifestyle.com?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(b)};
})();

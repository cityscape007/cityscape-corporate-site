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
['top','about','tower','venues','leadership','gallery','contact'].forEach(function(id){so.observe(document.getElementById(id))});
/* tower floors (from the Cityscape brochure) */
var F=[
['14th','The Cave Bar','A refined, elegant bar at the top of the tower with an exclusive atmosphere for our guests.','/images/cave.jpg'],
['13th','Aandaaz Fine Dining','Multi-cuisine fine dining with a distinctive character.','/images/dining.jpg'],
['12th','Corporate Lounge','Sky-level lounge for board meetings, workshops, presentations and intimate dinners. Up to 40 guests.','/images/lounge-2.jpeg'],
['11th','Member’s Lounge','The members’ lounge floor for relaxed gatherings.','/images/library.jpg'],
['10th','Member’s Premium Suite','Premium suites on the members’ floors.','/images/suite.png'],
['9th','Member’s Presidential Suite','Presidential suites on the members’ floors.','/images/suite.png'],
['8th','Member’s Executive Suite','Executive suites on the members’ floors.','/images/room.jpg'],
['5th','Woman Entrepreneur Lounge','A lounge created for women entrepreneurs.',''],
['4th','Happiness & Aandaaz Lounge · The Grand Lounge','Home of The Grand Lounge, our multipurpose event space for up to 150 guests.','/images/grand-lounge.jpg'],
['3rd','Gym, Spa & Yoga','Gym, sauna, spa, grooming salon, yoga, acupuncture and acupressure.','/images/gym.jpg'],
['1st','Happiness Café','“We share happiness.” Crafted drinks and food in a warm, dim ambiance.','/images/cafe.jpg']];
var ul=$('#floors');
function pick(i){ul.querySelectorAll('li').forEach(function(l,j){l.classList.toggle('on',i===j)});var f=F[i];$('#fnum').textContent=f[0]+' floor';$('#fname').textContent=f[1];$('#fdesc').textContent=f[2];$('#fimg').style.backgroundImage=f[3]?'url("'+f[3]+'")':'none'}
F.forEach(function(f,i){var li=document.createElement('li');li.innerHTML='<b>'+f[0]+'</b><span>'+f[1].split(' · ')[0]+'</span>';li.onclick=function(){pick(i)};li.onmouseenter=function(){if(matchMedia('(hover:hover)').matches)pick(i)};ul.appendChild(li)});
pick(0);
/* gallery */
var imgs=['lounge-3.jpeg','cafe.jpg','lounge-7.jpeg','terrace.jpg','lounge-1.jpeg','dining.jpg','gym.jpg','lounge-10.jpeg','spa.jpg','cafe2.jpg','lounge-4.jpeg','steak.jpeg','lounge-12.jpeg','tower-render.png'];
var g=$('#grid'),lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
imgs.forEach(function(p){var s='/images/'+p,i=new Image();i.loading='lazy';i.src=s;i.alt='Cityscape Lifestyle';i.onclick=function(){lb.firstChild.src=s;lb.classList.add('on')};i.onerror=function(){i.remove()};g.appendChild(i)});
lb.onclick=function(){lb.classList.remove('on')};
$('#form').onsubmit=function(e){e.preventDefault();var f=e.target;var b='Name: '+f.name.value+'\nPhone: '+f.phone.value+'\nEmail: '+f.email.value+'\n\n'+f.msg.value;location.href='mailto:info@cityscapelifestyle.com?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(b)};
})();

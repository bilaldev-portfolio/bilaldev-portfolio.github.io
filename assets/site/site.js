(function(){
var d=document.documentElement,top=document.querySelector('.top'),b=document.querySelector('.burger');
addEventListener('scroll',function(){top.classList.toggle('on',scrollY>8)},{passive:true});
b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
document.querySelectorAll('.filters button').forEach(function(x,_,all){x.addEventListener('click',function(){all.forEach(function(y){y.setAttribute('aria-pressed',y===x)});var f=x.dataset.filter;document.querySelectorAll('.card[data-cat]').forEach(function(c){c.hidden=f!=='all'&&c.dataset.cat!==f})})});
var form=document.getElementById('contactForm');
if(form)form.addEventListener('submit',function(e){e.preventDefault();var v=function(i){var el=document.getElementById(i);return el?el.value.trim():''};
var t='Hi Bilal, I am '+v('fName')+'.'+(v('fEmail')?'\nEmail: '+v('fEmail'):'')+'\nService: '+v('fService')+(v('fBudget')?'\nBudget: '+v('fBudget'):'')+'\n\n'+v('fMsg');open('https://wa.me/923074755518?text='+encodeURIComponent(t),'_blank','noopener')});
var w=document.querySelector('.wall');
if(w&&'IntersectionObserver' in window)new IntersectionObserver(function(e){var s=e[0].isIntersecting?'running':'paused';w.querySelectorAll('.col').forEach(function(c){c.style.animationPlayState=s})}).observe(w);
})();

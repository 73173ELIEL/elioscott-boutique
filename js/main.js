(function(){
  var btn=document.querySelector('.menu-btn'),links=document.querySelector('.nav-links');
  if(btn)btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  // favoris (mémorisés dans le navigateur)
  var KEY='elioscott-fav',fav=[];
  try{fav=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
  document.querySelectorAll('.product').forEach(function(p){
    var id=location.pathname.split('/').pop()+'|'+p.querySelector('h3').textContent+'|'+p.querySelector('img').getAttribute('src');
    var b=p.querySelector('.fav');if(!b)return;
    function paint(){var on=fav.indexOf(id)>-1;b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡'}
    b.addEventListener('click',function(){var i=fav.indexOf(id);i>-1?fav.splice(i,1):fav.push(id);try{localStorage.setItem(KEY,JSON.stringify(fav))}catch(e){}paint()});
    paint();
  });
  // formulaire de contact -> WhatsApp
  var f=document.getElementById('contact-form');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();
    var t='Bonjour ELIOSCOTT, je suis '+f.nom.value+(f.email.value?' ('+f.email.value+')':'')+'.\n'+f.msg.value;
    window.open('https://wa.me/2250503710839?text='+encodeURIComponent(t),'_blank','noopener');
  });
})();

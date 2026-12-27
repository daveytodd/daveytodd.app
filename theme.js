(function(){var dots=document.querySelectorAll('.theme-dot');function apply(name){document.documentElement.dataset.theme=name;dots.forEach(function(d){var on=d.dataset.themeChoice===name;d.classList.toggle('active',on);d.setAttribute('aria-pressed',on?'true':'false')});try{localStorage.setItem('daveytodd-theme',name)}catch(e){}}var saved='orange';try{saved=localStorage.getItem('daveytodd-theme')||'orange'}catch(e){}if(['orange','green','blue','purple'].indexOf(saved)<0)saved='orange';apply(saved);dots.forEach(function(d){d.addEventListener('click',function(){apply(d.dataset.themeChoice)})});})();
(function(){
  var header=document.querySelector('.header-inner');
  if(!header||document.querySelector('.menu-button'))return;
  var button=document.createElement('button');
  button.type='button';button.className='menu-button';
  button.setAttribute('aria-label','Open menu');
  button.setAttribute('aria-expanded','false');
  button.setAttribute('aria-controls','site-menu');
  button.innerHTML='<span></span><span></span><span></span>';
  var menu=document.createElement('div');
  menu.className='site-menu';menu.id='site-menu';
  menu.innerHTML='<ul>'+
    '<li><a href="/">Home<small>Daveytodd Inc.</small></a></li>'+
    '<li><a href="/apps/">All Apps<small>Everything in one place</small></a></li>'+
    '<li><a href="/tank/">Tank<small>Fuel tracker</small></a></li>'+
    '<li><a href="/coastfuel/">CoastFuel<small>Cheaper fuel near you</small></a></li>'+
    '<li><a href="/nightpulse/">NightPulse<small>Sleep tracking</small></a></li>'+
    '<li><a href="/MoI/">Master of Imagination<small>The story and app</small></a></li>'+
    '<li><a href="/CrossLife/">CrossLife<small>Luke chapter 2 reading</small></a></li>'+
    '<li><a href="/doors/">On Doors That Are Not Destinations<small>The book</small></a></li>'+
    '<li><a href="/support/">Support<small>Get help</small></a></li>'+
    '<li><a href="/privacy/">Privacy<small>How data is handled</small></a></li>'+
    '<li><a href="mailto:support@daveytodd.app">Email support<small>support@daveytodd.app</small></a></li>'+
  '</ul>';
  header.appendChild(button);
  header.appendChild(menu);
  function setOpen(open){
    menu.classList.toggle('open',open);
    button.setAttribute('aria-expanded',open?'true':'false');
    button.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  button.addEventListener('click',function(){setOpen(!menu.classList.contains('open'))});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false)});
  document.addEventListener('click',function(e){if(menu.classList.contains('open')&&!header.contains(e.target))setOpen(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){setOpen(false);button.focus()}});
})();

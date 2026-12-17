/* Jasmine Portz · rolagem suave, menu ativo e brilho holográfico dos números */
(function(){
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var topo = document.querySelector('.topo');

  /* prévia esticada: se a janela tem a altura da página toda, prende o fundo à primeira tela */
  var ajustaFundo = function(){
    var tela = Math.min(window.screen && screen.height || 900, 1200);
    var alto = window.innerHeight > tela + 200;
    document.documentElement.classList.toggle('alto', alto);
    if(alto) document.documentElement.style.setProperty('--alt', tela + 'px');
  };
  ajustaFundo(); window.addEventListener('resize', ajustaFundo);

  /* rolagem suave até a seção (o CSS já faz; isto cobre navegadores antigos e compensa o menu fixo) */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if(!a) return;
    var url = new URL(a.href, location.href);
    if(url.pathname !== location.pathname) return;
    var alvo = document.getElementById(url.hash.slice(1));
    if(!alvo) return;
    e.preventDefault();
    var y = alvo.getBoundingClientRect().top + window.pageYOffset - (topo ? topo.offsetHeight : 0) + 1;
    window.scrollTo({top: url.hash === '#inicio' ? 0 : y, behavior: reduz ? 'auto' : 'smooth'});
    history.replaceState(null, '', url.hash);
  });

  /* menu marca a seção que está na tela */
  var links = [].slice.call(document.querySelectorAll('.menu [data-sec]'));
  var secs = links.map(function(a){ return document.getElementById(a.getAttribute('data-sec')); }).filter(Boolean);
  if(secs.length && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(ents){
      ents.forEach(function(en){
        if(!en.isIntersecting) return;
        links.forEach(function(a){
          var ok = a.getAttribute('data-sec') === en.target.id;
          a.classList.toggle('ativa', ok);
          if(ok){ var m = a.parentNode; if(m.scrollWidth > m.clientWidth) m.scrollTo({left: a.offsetLeft - 20, behavior: reduz ? 'auto' : 'smooth'}); }
        });
      });
    }, {rootMargin: '-45% 0px -50% 0px'});
    secs.forEach(function(s){ io.observe(s); });
  }
  if(topo){
    var marca = function(){ topo.classList.toggle('rolou', window.pageYOffset > 24); };
    window.addEventListener('scroll', marca, {passive: true}); marca();
  }

  /* reflexo prata nos cards: aparece ao passar o mouse (segue o ponteiro) ou ao tocar, e some rápido ao sair */
  [].slice.call(document.querySelectorAll('.holo, .chips li')).forEach(function(el){
    var inicio = 0, tSai;
    function pos(x, y){
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    }
    function rel(e){ var r = el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
    function liga(){
      clearTimeout(tSai); inicio = Date.now(); el.classList.add('ativo');
    }
    function desliga(min){
      clearTimeout(tSai);
      var falta = Math.max(0, (min || 0) - (Date.now() - inicio));
      tSai = setTimeout(function(){ el.classList.remove('ativo'); }, falta);
    }
    el.addEventListener('pointerenter', function(e){
      if(e.pointerType !== 'mouse') return;
      var p = rel(e); pos(p[0], p[1]); liga();
    });
    el.addEventListener('pointermove', function(e){
      var p = rel(e); pos(p[0], p[1]);
    });
    el.addEventListener('pointerleave', function(e){
      if(e.pointerType === 'mouse') desliga(0);
    });
    el.addEventListener('pointerdown', function(e){
      var p = rel(e); pos(p[0], p[1]);
      if(e.pointerType !== 'mouse') liga();
    });
    /* no toque, segura o efeito enquanto o dedo está no card (e um instante mínimo num toque rápido) */
    ['pointerup', 'pointercancel'].forEach(function(ev){
      el.addEventListener(ev, function(e){ if(e.pointerType !== 'mouse') desliga(450); });
    });
    el.addEventListener('keydown', function(e){
      if(e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); pos(.5, .5); liga(); desliga(600);
    });
  });
})();

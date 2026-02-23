// Page transition script: intercept internal link clicks and fade out
(function(){
  document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());
  function isLocal(href){
    return href && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('#');
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a');
    if(!a) return;
    var href = a.getAttribute('href');
    if(!isLocal(href)) return;
    // allow same-page anchors
    if(a.getAttribute('target') === '_blank') return;
    e.preventDefault();
    document.body.classList.remove('fade-in');
    document.body.classList.add('fade-out');
    setTimeout(function(){ window.location = href; }, 320);
  });
})();

// Reveal-on-scroll: adds 'in-view' to elements with class 'reveal' when they enter viewport
(function(){
  var selector = '.card, .project-card, .hero, .avatar-lg, h2, .project-feature, .card-img-top';
  var nodes = Array.prototype.slice.call(document.querySelectorAll(selector));
  if(!nodes.length) return;
  var io = new IntersectionObserver(function(entries, obs){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        // ensure it has reveal class
        if(!entry.target.classList.contains('reveal')) entry.target.classList.add('reveal');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});

  nodes.forEach(function(el, idx){
    el.classList.add('reveal');
    // stagger delay (wrap to a few values)
    var d = (idx % 6) * 80;
    el.style.transitionDelay = d + 'ms';
    io.observe(el);
  });
})();

document.addEventListener('DOMContentLoaded',function(){
  const toggle=document.getElementById('nav-toggle');
  const nav=document.getElementById('main-nav');
  if(toggle&&nav){
    // Prefer class toggling for predictable behavior and ARIA updates
    toggle.setAttribute('aria-expanded','false');
    toggle.addEventListener('click',function(){
      const isOpen = nav.classList.toggle('open');
      if(isOpen){ nav.style.display = 'flex'; toggle.setAttribute('aria-expanded','true'); }
      else { nav.style.display = 'none'; toggle.setAttribute('aria-expanded','false'); }
    });
  }
  
  // Simple carousel
  const carousel = document.getElementById('hero-carousel');
  if(carousel){
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prev = carousel.querySelector('.carousel-prev');
    const next = carousel.querySelector('.carousel-next');
    const indicators = carousel.querySelector('.carousel-indicators');
    let index = 0;
    let interval = null;

    function goTo(i){
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      // set active class on slides so CSS animations show the current slide
      slides.forEach((s, idx)=>{
        if(idx === index) s.classList.add('is-active'); else s.classList.remove('is-active');
      });
      Array.from(indicators.children).forEach((b,idx)=>{
        b.setAttribute('aria-current', idx===index ? 'true' : 'false');
      });
    }

    function buildIndicators(){
      slides.forEach((s,idx)=>{
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Slide ${idx+1}`);
        b.addEventListener('click', ()=>{ pause(); goTo(idx); });
        indicators.appendChild(b);
      });
    }

    function nextSlide(){ goTo(index+1); }
    function prevSlide(){ goTo(index-1); }

    function play(){ if(!interval) interval = setInterval(nextSlide, 3500); }
    function pause(){ if(interval){ clearInterval(interval); interval = null; } }

    buildIndicators();
    goTo(0);
    play();

    next.addEventListener('click', ()=>{ pause(); nextSlide(); play(); });
    prev.addEventListener('click', ()=>{ pause(); prevSlide(); play(); });
    carousel.addEventListener('mouseenter', pause);
    carousel.addEventListener('focusin', pause);
    carousel.addEventListener('mouseleave', play);
    // Touch / swipe support
    let startX = 0;
    let deltaX = 0;
    carousel.addEventListener('touchstart', (e)=>{
      pause();
      startX = e.touches[0].clientX;
      deltaX = 0;
    }, {passive:true});
    carousel.addEventListener('touchmove', (e)=>{
      deltaX = e.touches[0].clientX - startX;
    }, {passive:true});
    carousel.addEventListener('touchend', ()=>{
      if(Math.abs(deltaX) > 50){ if(deltaX < 0) nextSlide(); else prevSlide(); }
      play();
    });
  }

  // Sticky header: toggle .scrolled when page scrolls
  const header = document.querySelector('.site-header');
  if(header){
    const checkScroll = ()=>{
      if(window.scrollY > 24) header.classList.add('scrolled'); else header.classList.remove('scrolled');
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, {passive:true});
  }

  // Reveal hero text when in view
  const heroText = document.querySelector('.hero-text');
  if(heroText){
    requestAnimationFrame(()=>{ setTimeout(()=>heroText.classList.add('is-visible'),120); });
  }

  // Page load class for fade-in
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    requestAnimationFrame(()=>{ document.body.classList.add('page-loaded'); });
  } else {
    document.body.classList.add('page-loaded');
  }

  // Reveal sections on scroll using IntersectionObserver
  try{
    const sections = Array.from(document.querySelectorAll('main > section'));
    sections.forEach(s=>s.classList.add('reveal'));
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      const io = new IntersectionObserver((entries, obs)=>{
        entries.forEach(en=>{
          if(en.isIntersecting){
            en.target.classList.add('is-visible');
            obs.unobserve(en.target);
          }
        });
      },{threshold:0.12});
      sections.forEach(s=>io.observe(s));
    } else {
      sections.forEach(s=>s.classList.add('is-visible'));
    }
  } catch(e){/* IntersectionObserver not supported — silently skip */}

  // Subtle parallax for hero media on pointer move (desktop)
  const heroMedia = document.querySelector('.hero-media');
  if(heroMedia && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const img = heroMedia.querySelector('img');
    heroMedia.addEventListener('pointermove', (ev)=>{
      const r = heroMedia.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      if(img) img.style.transform = `translate(${x * 8}px, ${y * 6}px) scale(1.03)`;
    });
    heroMedia.addEventListener('pointerleave', ()=>{ if(img) img.style.transform = 'translate(0,0) scale(1)'; });
  }

  // Mobile nav: close on outside click
  document.addEventListener('click', (e)=>{
    if(nav && !nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('open')){
      nav.classList.remove('open'); nav.style.display='none'; toggle.setAttribute('aria-expanded','false');
    }
  });

  // Footer toggle (mobile): show/hide footer content behind hamburger
  const footerToggle = document.getElementById('footer-toggle');
  const footerInner = document.getElementById('footer-inner');
  if(footerToggle && footerInner){
    footerToggle.addEventListener('click', ()=>{
      const expanded = footerInner.classList.toggle('expanded');
      footerToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      if(expanded) footerInner.scrollIntoView({behavior:'smooth',block:'end'});
    });
  }

  // Bottom nav: set active item and provide simple UX for mobile app style nav
  const bottomNav = document.querySelector('.bottom-nav');
  if(bottomNav){
    const items = Array.from(bottomNav.querySelectorAll('.bottom-nav__item'));
    function setActive(key){
      items.forEach(i=>{
        const is = i.getAttribute('data-nav') === key;
        i.setAttribute('aria-current', is ? 'true' : 'false');
      });
    }
    // Set active based on URL path
    const path = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
    if(path.includes('index') || path === '') setActive('home');
    else if(path.includes('menu')) setActive('menu');
    else if(path.includes('cart')) setActive('cart');
    else if(path.includes('contact')) setActive('contact');
    else if(path.includes('about')) setActive('about');

    // Smooth behavior for Home button: scroll to top if already on home
    items.forEach(it=>{
      it.addEventListener('click', (e)=>{
        const key = it.getAttribute('data-nav');
        if(key === 'home' && (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/'))){
          e.preventDefault();
          window.scrollTo({top:0,behavior:'smooth'});
        }
      });
    });
  }
});

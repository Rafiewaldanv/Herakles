  componentDidMount() {
    const el = this.el;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('tunggu'); this.io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    el.querySelectorAll('[data-muncul],[data-buka]').forEach((x) => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('tunggu'); this.io.observe(x); } });
  }
  componentWillUnmount() { if (this.io) this.io.disconnect(); }

document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const page = document.body.dataset.page;

    /* ---------- Nav: scrolled state, mobile toggle, active section ---------- */
    const nav = document.querySelector('.nav');
    const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => links.classList.toggle('open'));
        links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
    }

    const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    if (sectionLinks.length) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    sectionLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sectionLinks.forEach(a => {
            const s = document.querySelector(a.getAttribute('href'));
            if (s) spy.observe(s);
        });
    }

    /* ---------- Reveal on scroll ---------- */
    const reveals = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        reveals.forEach(el => el.classList.add('in'));
    } else {
        const ro = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        reveals.forEach((el, i) => { el.style.transitionDelay = (i % 6) * 60 + 'ms'; ro.observe(el); });
    }

    /* ---------- Cursor glow + card spotlight ---------- */
    const glow = document.querySelector('.cursor-glow');
    if (glow && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', e => {
            glow.style.opacity = 1;
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }, { passive: true });
    }
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });

    /* ---------- Typed hero line ---------- */
    const typed = document.querySelector('.typed');
    if (typed) {
        const out = typed.querySelector('.typed-text');
        const lines = JSON.parse(typed.dataset.lines || '[]');
        if (reduceMotion) {
            out.textContent = lines[0] || '';
        } else {
            let li = 0, ci = 0, deleting = false;
            const tick = () => {
                const line = lines[li];
                out.textContent = line.slice(0, ci);
                if (!deleting && ci < line.length) { ci++; setTimeout(tick, 45); }
                else if (!deleting) { deleting = true; setTimeout(tick, 1800); }
                else if (ci > 0) { ci--; setTimeout(tick, 22); }
                else { deleting = false; li = (li + 1) % lines.length; setTimeout(tick, 300); }
            };
            tick();
        }
    }

    /* ---------- Stat counters ---------- */
    const counters = document.querySelectorAll('[data-count]');
    const runCount = el => {
        const target = +el.dataset.count;
        if (reduceMotion) { el.textContent = target; return; }
        const start = performance.now(), dur = 1200;
        const step = now => {
            const p = Math.min((now - start) / dur, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    if (counters.length) {
        const co = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } });
        }, { threshold: 0.5 });
        counters.forEach(c => co.observe(c));
    }

    /* ---------- Collapsible jobs ---------- */
    document.querySelectorAll('.job').forEach(job => {
        const body = job.querySelector('.job-body');
        const top = job.querySelector('.job-top');
        if (!body || !top) return;
        const setH = () => { body.style.maxHeight = body.scrollHeight + 'px'; };
        setH();
        window.addEventListener('resize', setH);
        top.addEventListener('click', e => {
            if (e.target.closest('a')) return;
            job.classList.toggle('collapsed');
        });
    });

    /* ---------- Toast + copy ---------- */
    const toastEl = document.querySelector('.toast');
    const toast = msg => {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toast.t);
        toast.t = setTimeout(() => toastEl.classList.remove('show'), 1800);
    };
    document.querySelectorAll('.copy-btn').forEach(b => {
        b.addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(b.dataset.copy); toast('Copied ' + b.dataset.copy); }
            catch { toast('Copy failed'); }
        });
    });

    /* ---------- Print / PDF ---------- */
    const printBtn = document.querySelector('.print-btn');
    if (printBtn) printBtn.addEventListener('click', () => {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
        window.print();
    });
    const pdfBtn = document.querySelector('.pdf-btn');
    // Uses resume.pdf when it exists; otherwise opens the printable resume page.
    if (pdfBtn && pdfBtn.dataset.pdf) {
        fetch(pdfBtn.dataset.pdf, { method: 'HEAD' })
            .then(r => {
                if (r.ok) {
                    pdfBtn.href = pdfBtn.dataset.pdf;
                    pdfBtn.setAttribute('download', 'Austin-Berquam-Resume.pdf');
                }
            })
            .catch(() => {});
    }

    /* ---------- "Read the full story" links on project cards ---------- */
    if (page === 'projects') {
        document.querySelectorAll('.project[id]').forEach(card => {
            const url = `project.html?p=${card.id}`;
            const body = card.querySelector('.project-body');
            const h3 = card.querySelector('h3');
            if (h3 && !h3.querySelector('a')) h3.innerHTML = `<a href="${url}">${h3.innerHTML}</a>`;
            if (body) {
                const a = document.createElement('a');
                a.className = 'read-more';
                a.href = url;
                a.textContent = 'Read the full story →';
                body.appendChild(a);
            }
        });
    }

    /* ---------- Project filters ---------- */
    const filters = document.querySelectorAll('.filter');
    filters.forEach(f => f.addEventListener('click', () => {
        filters.forEach(x => x.classList.remove('active'));
        f.classList.add('active');
        const cat = f.dataset.filter;
        document.querySelectorAll('.project').forEach(p => {
            const cats = (p.dataset.cat || '').split(' ');
            p.classList.toggle('hide', cat !== 'all' && !cats.includes(cat));
        });
    }));

    /* ---------- Screenshot galleries ---------- */
    const loadImg = src => new Promise(res => {
        const i = new Image();
        i.onload = () => res(src);
        i.onerror = () => res(null);
        i.src = src;
    });

    document.querySelectorAll('.shot[data-images]').forEach(async shot => {
        const list = shot.dataset.images.split(',').map(s => s.trim()).filter(Boolean);
        const found = (await Promise.all(list.map(loadImg))).filter(Boolean);
        shot.gallery = found;
        if (!found.length) { shot.classList.add('missing'); return; }
        shot.querySelector('img').src = found[0];
        const count = shot.querySelector('.count');
        if (count) count.textContent = found.length > 1 ? `1 / ${found.length}` : 'View';
        shot.addEventListener('click', () => openLightbox(found, 0, shot.dataset.title));
    });

    /* ---------- Lightbox ---------- */
    const lb = document.querySelector('.lightbox');
    let lbList = [], lbIdx = 0, lbTitle = '';
    const lbImg = lb && lb.querySelector('img');
    const lbCap = lb && lb.querySelector('.lb-cap');
    const show = () => {
        lbImg.src = lbList[lbIdx];
        lbImg.alt = lbTitle;
        lbCap.textContent = `${lbTitle}${lbList.length > 1 ? `  ·  ${lbIdx + 1} / ${lbList.length}` : ''}`;
        lb.querySelector('.lb-prev').style.display = lbList.length > 1 ? '' : 'none';
        lb.querySelector('.lb-next').style.display = lbList.length > 1 ? '' : 'none';
    };
    function openLightbox(list, idx, title) {
        if (!lb) return;
        lbList = list; lbIdx = idx; lbTitle = title || '';
        show();
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    const move = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; show(); };
    if (lb) {
        lb.querySelector('.lb-close').addEventListener('click', closeLb);
        lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); move(-1); });
        lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); move(1); });
        lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
        document.addEventListener('keydown', e => {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'Escape') closeLb();
            if (e.key === 'ArrowLeft') move(-1);
            if (e.key === 'ArrowRight') move(1);
        });
        let sx = null;
        lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
        lb.addEventListener('touchend', e => {
            if (sx === null) return;
            const dx = e.changedTouches[0].clientX - sx;
            if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
            sx = null;
        });
    }

    /* ---------- Path rail: a network trace through each section ---------- */
    window.openLightbox = openLightbox;
    const isProjects = page !== 'resume';
    const railRoot = document.body.dataset.root || (isProjects ? '~/projects' : '~/resume');
    const railFoot = page === 'project'
        ? '<a href="projects.html">← cd ~/projects</a>'
        : isProjects ? '<a href="index.html">← cd ~/resume</a>' : '<a href="projects.html">→ cd ~/projects</a>';
    const rail = document.createElement('aside');
    rail.className = 'path-rail';
    rail.setAttribute('aria-label', 'Section path');
    rail.innerHTML = `
        <div class="rail-head">$ traceroute <b>${railRoot}</b></div>
        <div class="rail-track"><div class="rail-line"></div><div class="rail-fill"></div><div class="rail-packet"></div></div>
        <div class="rail-foot">${railFoot}</div>`;
    document.body.append(rail);
    document.body.classList.add('has-rail');

    const track = rail.querySelector('.rail-track');
    const fill = rail.querySelector('.rail-fill');
    const packet = rail.querySelector('.rail-packet');
    const crumb = document.querySelector('.brand .crumb');
    let stops = [], nodes = [];

    const buildRail = () => {
        track.querySelectorAll('.rail-node').forEach(n => n.remove());
        stops = [...document.querySelectorAll('[data-path]')].filter(el => !el.classList.contains('hide'));
        nodes = stops.map((el, i) => {
            const a = document.createElement('a');
            a.className = 'rail-node';
            a.href = '#' + el.id;
            a.style.top = (stops.length > 1 ? (i / (stops.length - 1)) * 100 : 0) + '%';
            a.innerHTML = `<span class="dot"></span><span class="lbl"><em>${String(i + 1).padStart(2, '0')}</em>${el.dataset.path}</span>`;
            a.addEventListener('click', e => {
                e.preventDefault();
                el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
                history.replaceState(null, '', '#' + el.id);
            });
            track.appendChild(a);
            return a;
        });
        updateRail();
    };

    const updateRail = () => {
        if (!stops.length) return;
        const probe = window.scrollY + window.innerHeight * 0.35;
        const tops = stops.map(el => el.getBoundingClientRect().top + window.scrollY);
        let idx = 0;
        tops.forEach((t, i) => { if (probe >= t) idx = i; });
        let frac = 0;
        if (idx < tops.length - 1) frac = Math.min(Math.max((probe - tops[idx]) / (tops[idx + 1] - tops[idx]), 0), 1);
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) { idx = stops.length - 1; frac = 0; }
        const pos = stops.length > 1 ? (idx + frac) / (stops.length - 1) : 0;

        fill.style.height = (pos * 100) + '%';
        packet.style.top = (pos * 100) + '%';
        nodes.forEach((n, i) => {
            n.classList.toggle('active', i === idx);
            n.classList.toggle('passed', i < idx);
        });
        if (crumb) crumb.textContent = idx === 0 && page !== 'projects' ? '' : '/' + stops[idx].dataset.path.replace(/\s*&\s*/g, '-').replace(/\s+/g, '-');
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { updateRail(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', updateRail);
    filters.forEach(f => f.addEventListener('click', () => setTimeout(buildRail, 0)));
    buildRail();

    console.log('%c austin@berquam:~$ hello, recruiter 👋', 'color:#1efca7;font-weight:bold;font-size:13px');
});

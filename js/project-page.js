/* Renders one project from window.PROJECTS into project.html.
   Runs before scripts.js so the path rail, reveals and lightbox pick up the new content. */
(function () {
    const root = document.getElementById('project-root');
    const list = window.PROJECTS || [];
    const id = new URLSearchParams(location.search).get('p');
    const idx = list.findIndex(p => p.id === id);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    if (idx === -1) {
        root.innerHTML = `
            <header class="page-hero reveal" id="top" data-path="not-found">
                <div class="eyebrow"><span class="pulse"></span> 404</div>
                <h1>Project not found</h1>
                <p>That project doesn't exist (yet). <a class="link-arrow" href="projects.html">Back to all projects →</a></p>
            </header>`;
        return;
    }

    const p = list[idx];
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];

    document.title = `${p.title} | Austin Berquam`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', p.tagline.replace(/<[^>]+>/g, ''));
    const pc = document.querySelector('.proj-crumb');
    if (pc) pc.textContent = '/' + p.id;
    document.body.dataset.root = '~/projects/' + p.id;

    const links = (p.links || []).map(l =>
        `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('');

    const stats = (p.stats || []).length
        ? `<div class="stats detail-stats">${p.stats.map(s =>
            `<div class="stat reveal"><div class="n">${esc(s.n)}</div><div class="l">${esc(s.l)}</div></div>`).join('')}</div>`
        : '';

    const sections = p.sections.map((s, i) => `
        <section class="detail-section" id="${slug(s.title)}" data-path="${esc(s.title.toLowerCase())}">
            <div class="section-head reveal"><span class="num">${String(i + 1).padStart(2, '0')}.</span><h2>${s.title}</h2><span class="line"></span></div>
            <div class="card reveal">
                ${(s.paras || []).map(t => `<p class="detail-p">${t}</p>`).join('')}
                ${s.bullets ? `<ul class="bullets">${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
            </div>
        </section>`).join('');

    root.innerHTML = `
        <a class="back-link reveal" href="projects.html#${p.id}">← All projects</a>

        <header class="page-hero detail-hero reveal" id="top" data-path="overview">
            <div class="project-meta"><span class="kind">${esc(p.kind)}</span><span class="status ${p.status.cls}">${esc(p.status.label)}</span></div>
            <h1>${esc(p.title)}</h1>
            <p class="lead">${p.tagline}</p>
            <div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
            ${links ? `<div class="hero-actions">${links}</div>` : ''}
        </header>

        ${stats}

        <div class="detail-gallery reveal">
            <div class="card project detail-shot-card">
                <div class="shot" data-images="${p.images.join(',')}" data-title="${esc(p.title)}">
                    <img alt="${esc(p.title)} screenshot">
                    <div class="ph"><span class="big">${esc(p.title)}</span>screenshot coming soon</div>
                    <span class="count"></span>
                </div>
            </div>
            <div class="thumbs"></div>
        </div>

        ${sections}

        <nav class="pager reveal" aria-label="More projects">
            <a class="card pager-link" href="project.html?p=${prev.id}"><span class="muted">← Previous</span><strong>${esc(prev.title)}</strong></a>
            <a class="card pager-link next" href="project.html?p=${next.id}"><span class="muted">Next →</span><strong>${esc(next.title)}</strong></a>
        </nav>`;

    // Thumbnail strip for projects with more than one image
    const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(src); i.onerror = () => res(null); i.src = src; });
    Promise.all(p.images.map(loadImg)).then(found => {
        found = found.filter(Boolean);
        if (found.length < 2) return;
        const strip = root.querySelector('.thumbs');
        found.forEach((src, i) => {
            const b = document.createElement('button');
            b.className = 'thumb';
            b.setAttribute('aria-label', `Open screenshot ${i + 1}`);
            b.innerHTML = `<img src="${src}" alt="">`;
            b.addEventListener('click', () => window.openLightbox && window.openLightbox(found, i, p.title));
            strip.appendChild(b);
        });
    });
})();

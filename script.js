const people = {
  saad: {
    label: 'Built / Led by',
    name: 'Saad Tariq',
    role: 'Founder / Software Engineer',
    avatar: 'ST',
    links: [
      { label: 'GitHub', url: 'https://github.com/SaadMwa' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/saad-tariq-ab7827336/' }
    ]
  }
};

const DELETED_SLUG_REDIRECTS = [
  'techstem-technologies',
  'online-course-landing-page',
  'e-commerce-app',
  'dental-clinic',
  'veylora-the-fine-dining',
  'veylora'
];

const projects = [
  {
    name: 'VidaAI',
    slug: 'vidaai',
    category: 'AI Assessment Platform',
    year: '2026',
    role: 'Full-Stack Architecture & Engineering',
    status: 'In Development',
    visualLabel: 'AI Assessment Generator',
    // TODO: Add VidaAI screenshot to images/ and update image path
    image: null,
    // TODO: Add verified Live Demo URL when ready to display button
    liveUrl: null,
    liveLabel: 'Live Demo',
    // TODO: Add verified GitHub URL when ready to display button
    githubUrl: null,
    hook: 'An AI assessment generator that stays fast and responsive, even while heavy AI work runs in the background.',
    description: 'An AI assessment generator that stays fast and responsive, even while heavy AI work runs in the background.',
    challenge: 'AI generation takes about 15 seconds. Running it inside a normal request would freeze the app and hurt the user experience.',
    built: 'A full-stack platform where educators generate assessments with AI. Generation runs in background worker services so the main app never blocks, and users see live progress in real time.',
    highlights: [
      'Background job processing with a queue system, so heavy tasks never slow the main API',
      'Real-time status updates pushed to the UI via WebSockets',
      'Unit tests covering job processing and API logic, for reliability'
    ],
    technologies: ['Next.js', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'WebSockets'],
    services: ['System Architecture', 'Background Queues', 'Real-Time WebSockets', 'API Reliability'],
    collaborators: [],
    problem: 'AI generation takes about 15 seconds. Running it inside a normal request would freeze the app and hurt the user experience.',
    system: 'A full-stack platform where educators generate assessments with AI. Generation runs in background worker services so the main app never blocks, and users see live progress in real time.',
    result: 'A responsive, resilient assessment platform that handles heavy AI workflows without UI degradation or request timeouts.',
    engineering: 'Decoupled background worker architecture using BullMQ and Redis to isolate CPU-intensive LLM workflows from the primary API process. Live job status updates are broadcast via persistent WebSocket channels directly to the Next.js client, backed by comprehensive unit tests covering queue orchestration and API endpoints.',
    featured: true
  },
  {
    name: 'AI Business Management Platform',
    slug: 'ai-business-management-platform',
    category: 'Conversational Business SaaS',
    year: '2026',
    role: 'Full-Stack & AI Systems Engineering',
    status: 'Live',
    visualLabel: 'AI Management Platform',
    image: 'images/aisaas.png',
    // TODO: Add verified Live Site URL when ready to display button
    liveUrl: null,
    liveLabel: 'Live Site',
    // TODO: Add verified GitHub URL when ready to display button
    githubUrl: null,
    hook: 'Manage your business data by simply typing what you want.',
    description: 'Manage your business data by simply typing what you want.',
    challenge: 'Traditional dashboards need menus, forms, and training. Non-technical users just want to say "add this" or "show me that."',
    built: 'A SaaS platform where users create, read, update, and delete business records using plain-language commands, powered by the Gemini API with responses in about 3 seconds.',
    highlights: [
      'Natural-language commands translated into the right database operations',
      'Secure authentication with JWT',
      'Separate frontend and backend, deployed independently on Vercel for easier scaling and maintenance',
      'Integration tests confirming each command does exactly what the user intended'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Gemini API', 'JWT'],
    services: ['Conversational UI', 'API Integration', 'Authentication & JWT', 'Integration Testing'],
    collaborators: [],
    problem: 'Traditional dashboards need menus, forms, and training. Non-technical users just want to say "add this" or "show me that."',
    system: 'A SaaS platform where users create, read, update, and delete business records using plain-language commands, powered by the Gemini API with responses in about 3 seconds.',
    result: 'Intuitive business data management delivering rapid ~3-second conversational CRUD operations without complex database forms.',
    engineering: 'Engineered an intent-parsing pipeline leveraging the Gemini API to reliably map natural-language business prompts into safe database transactions. Built with a decoupled frontend and backend deployed independently on Vercel, guarded by comprehensive integration test suites verifying command fidelity and authorization states.',
    featured: true
  },
  {
    name: 'University Website & CMS',
    slug: 'university-website-cms',
    category: 'Dynamic CMS & Web Platform',
    year: '2026',
    role: 'CMS Engineering & Full-System Delivery',
    status: 'Delivered',
    visualLabel: 'Institutional CMS',
    image: 'images/university-cms.svg',
    // TODO: Add verified links if provided in the future (Buttons: none unless provided)
    liveUrl: null,
    githubUrl: null,
    hook: 'From a static page to a fully manageable website, with no developer needed for updates.',
    description: 'From a static page to a fully manageable website, with no developer needed for updates.',
    challenge: "The university's website was static, so every change required a developer. The hosting environment also limited the technology options.",
    built: 'A dynamic website with an admin panel where staff manage page content, announcements, faculty listings, and media uploads themselves.',
    highlights: [
      'Custom CMS backed by MySQL',
      "Technology chosen to fit the client's server constraints",
      'Delivered as a complete system and handed over for deployment'
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    services: ['Custom CMS Architecture', 'Admin Dashboard', 'Database Design', 'Client Handover'],
    collaborators: [],
    problem: "The university's website was static, so every change required a developer. The hosting environment also limited the technology options.",
    system: 'A dynamic website with an admin panel where staff manage page content, announcements, faculty listings, and media uploads themselves.',
    result: 'A self-sustaining institutional platform allowing non-technical staff to publish announcements, faculty profiles, and updates autonomously.',
    engineering: 'Built a custom relational content management engine designed to run seamlessly on restricted server infrastructure. Employs lightweight PHP and MySQL with a clean administrative interface, complete schema migrations, and full operational documentation for independent deployment.',
    featured: true
  },
  {
    name: 'Yousafzai Agri Foods',
    slug: 'yousafzai-agri-foods',
    category: 'B2B supply website',
    description: 'A unified operations platform designed to replace manual buyer inquiries with a structured, credible product catalog and direct quote system.',
    hook: 'A structured B2B digital catalog and direct quote system replacing manual buyer inquiries.',
    challenge: 'The business needed a credible public presence that could support supplier conversations and make the offer easy to understand.',
    built: 'The site was structured around clarity: company context, product communication, and a short path to inquiry.',
    highlights: [
      'Structured catalog and direct quote request workflow',
      'Optimized static delivery for international loading speed',
      'Clean supplier positioning built around buyer inquiries'
    ],
    year: '2026',
    role: 'Project lead',
    services: ['Web strategy', 'Responsive website', 'Business positioning'],
    status: 'Live',
    visualLabel: 'Live business site',
    image: 'images/yousafzay.PNG',
    liveUrl: 'https://yousafzaiagrifoods.com/',
    liveLabel: 'Live Site',
    githubUrl: null,
    technologies: ['B2B Supply', 'Quote System', 'Digital Storefront'],
    collaborators: [
      { ...people.saad, creditRole: 'Product Direction & Engineering' }
    ],
    problem: 'The business needed a credible public presence that could support supplier conversations and make the offer easy to understand.',
    system: 'The site was structured around clarity: company context, product communication, and a short path to inquiry.',
    result: 'A focused responsive website that presents the business as a serious supplier rather than a generic brochure.',
    engineering: 'The implementation prioritizes fast loading, simple navigation, and maintainable static delivery.',
    featured: false
  },
  {
    name: 'Crispiano Cafe',
    slug: 'crispiano-cafe',
    category: 'Hospitality web experience',
    description: 'A dedicated web experience built to transition scattered social media traffic into a centralized ordering path with a premium atmosphere.',
    hook: 'Transitioning scattered social traffic into a centralized ordering path with a premium atmosphere.',
    challenge: 'The cafe needed a web presence that communicated atmosphere and made common customer actions easy.',
    built: 'The interface uses a warm visual direction, clear navigation, and menu-focused content hierarchy.',
    highlights: [
      'Atmospheric hospitality design with clear menu architecture',
      'Direct ordering funnel replacing fragmented social direct messages',
      'Responsive performance optimized for mobile guests'
    ],
    year: '2026',
    role: 'Project lead',
    services: ['Front-end build', 'Hospitality UI', 'Responsive experience'],
    status: 'Live',
    visualLabel: 'Hospitality experience',
    image: 'images/crispiano_cafe.PNG',
    liveUrl: 'https://crispiano-cafe-eight.vercel.app/',
    liveLabel: 'Live Site',
    githubUrl: null,
    technologies: ['Hospitality Web', 'Direct Ordering', 'Menu Management'],
    collaborators: [
      { ...people.saad, creditRole: 'Product Direction & Engineering' }
    ],
    problem: 'The cafe needed a web presence that communicated atmosphere and made common customer actions easy.',
    system: 'The interface uses a warm visual direction, clear navigation, and menu-focused content hierarchy.',
    result: 'A responsive hospitality website with a strong first impression and visible ordering path.',
    engineering: 'The build keeps the presentation lightweight while preserving large visual impact.',
    featured: false
  }
];

const pageTemplates = {};
let activePage = null;

function externalLink(label, url, className = 'text-link') {
  if (className.includes('button')) {
    return `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} opens in a new tab"><span class="button-label">${label}</span> <span class="button-icon" aria-hidden="true">-&gt;</span></a>`;
  }
  return `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} opens in a new tab">${label} <span class="link-arrow" aria-hidden="true">-&gt;</span></a>`;
}

function assetPath(filePath) {
  if (!filePath || filePath.startsWith('/') || filePath.startsWith('http')) return filePath;
  return '/' + filePath;
}

function capturePageTemplates() {
  document.querySelectorAll('template[id^="template-page-"]').forEach((template) => {
    const page = template.content.firstElementChild;
    if (page?.classList.contains('page-view')) {
      pageTemplates[page.id] = page;
    }
  });

  document.querySelectorAll('body > .page-view').forEach((page) => {
    pageTemplates[page.id] = page;
    page.remove();
  });
}

function mountPage(id) {
  if (activePage?.id === id) return activePage;

  activePage?.remove();

  const source = pageTemplates[id];
  if (!source) return null;

  const page = source.cloneNode(true);
  page.classList.add('is-active');
  document.querySelector('.footer')?.before(page);
  activePage = page;
  return page;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function renderPersonLinks(person, className = 'text-link') {
  return person.links.map((link) => externalLink(link.label, link.url, className)).join('');
}

function creditContribution(person) {
  if (person.contribution) return person.contribution;
  const role = person.creditRole || person.role || '';
  if (/web development/i.test(role)) return 'Frontend implementation and web development.';
  if (/product direction|engineering/i.test(role)) return 'Product direction, engineering, and delivery.';
  return '';
}

function socialIcon(label) {
  const key = label.toLowerCase();
  const commonAttrs = 'class="credit-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"';

  if (key.includes('instagram')) {
    return `<svg ${commonAttrs}><rect x="4" y="4" width="16" height="16" rx="5"></rect><circle cx="12" cy="12" r="3.4"></circle><circle cx="17" cy="7" r="1"></circle></svg>`;
  }

  if (key.includes('linkedin')) {
    return `<svg ${commonAttrs}><path d="M6.5 10v8"></path><path d="M6.5 7v.01"></path><path d="M11 18v-8"></path><path d="M11 13.4c0-2.1 1.3-3.6 3.3-3.6 1.9 0 3.2 1.2 3.2 3.8V18"></path></svg>`;
  }

  if (key.includes('github')) {
    return `<svg ${commonAttrs}><path d="M9 19c-4 1.2-4-2-5.6-2.4"></path><path d="M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.7-1.4 5.7-6.1 0-1.4-.5-2.5-1.3-3.4.1-.3.6-1.7-.1-3.4 0 0-1.1-.3-3.5 1.3a12.2 12.2 0 0 0-6.4 0C6.5 3.3 5.4 3.6 5.4 3.6c-.7 1.7-.2 3.1-.1 3.4A5 5 0 0 0 4 10.4c0 4.7 2.9 5.8 5.7 6.1-.4.4-.7 1-.7 2V22"></path></svg>`;
  }

  return `<svg ${commonAttrs}><path d="M10 6H6.8A2.8 2.8 0 0 0 4 8.8v8.4A2.8 2.8 0 0 0 6.8 20h8.4a2.8 2.8 0 0 0 2.8-2.8V14"></path><path d="M14 4h6v6"></path><path d="M11 13 20 4"></path></svg>`;
}

function renderCreditLinks(person) {
  return (person.links || []).map((link) => `
    <a href="${link.url}" target="_blank" rel="noopener noreferrer">
      ${socialIcon(link.label)}
      <span>${link.label}</span>
      <span class="link-arrow" aria-hidden="true">-&gt;</span>
    </a>
  `).join('');
}

function renderProjectCredits(project) {
  const collaborators = project.collaborators || [];
  if (!collaborators.length) return '';

  const credits = collaborators.map((person, index) => `
    <article class="project-credit-row">
      <div class="credit-index">${String(index + 1).padStart(2, '0')}</div>
      <div class="credit-main">
        <h4>${person.name}</h4>
        <p>${person.creditRole || person.role}</p>
        ${creditContribution(person) ? `<span>${creditContribution(person)}</span>` : ''}
        <div class="credit-links">${renderCreditLinks(person)}</div>
      </div>
      <div class="credit-monogram" aria-hidden="true">${person.avatar}</div>
    </article>
  `).join('');

  return `
    <aside class="project-credits" aria-label="${project.name} project credits">
      <div class="credit-heading">
        <p>Project Team</p>
        <span>${String(collaborators.length).padStart(2, '0')}</span>
      </div>
      <div class="project-credit-list">${credits}</div>
    </aside>
  `;
}

function renderCardButtons(project) {
  const buttons = [];

  // Live URL (Demo / Site)
  if (project.liveUrl) {
    const liveLabel = project.liveLabel || (project.status === 'Live' ? 'Live Site' : 'Live Demo');
    buttons.push(`<a href="${project.liveUrl}" class="button button-secondary button-sm" target="_blank" rel="noopener noreferrer" aria-label="${project.name} ${liveLabel} (opens in new tab)"><span class="button-label">${liveLabel}</span> <span class="link-arrow" aria-hidden="true">↗</span></a>`);
  }

  // GitHub URL
  if (project.githubUrl) {
    buttons.push(`<a href="${project.githubUrl}" class="button button-secondary button-sm" target="_blank" rel="noopener noreferrer" aria-label="${project.name} GitHub Repository (opens in new tab)"><span class="button-label">GitHub</span> <span class="link-arrow" aria-hidden="true">↗</span></a>`);
  }

  // View Case Study button
  if (project.slug) {
    buttons.push(`<a href="/work/${project.slug}" class="button button-primary button-sm"><span class="button-label">View Case Study</span> <span class="button-icon" aria-hidden="true">-&gt;</span></a>`);
  }

  if (!buttons.length) return '';
  return `<div class="project-card-actions">${buttons.join('')}</div>`;
}

function renderProjectCardContent(project) {
  const hook = project.hook || project.description || '';
  const challenge = project.challenge || project.problem || '';
  const built = project.built || project.system || '';
  const highlights = project.highlights || [];
  const technologies = project.technologies || [];

  return `
    <div class="project-line">
      <span>${project.year}</span>
      <span>${project.category}</span>
    </div>
    <h3 class="project-name">${project.name}</h3>
    ${hook ? `<p class="project-hook">${hook}</p>` : ''}

    <div class="project-card-intel">
      ${challenge ? `
        <div class="project-intel-block">
          <span class="project-intel-label">Challenge</span>
          <p>${challenge}</p>
        </div>
      ` : ''}
      ${built ? `
        <div class="project-intel-block">
          <span class="project-intel-label">What Was Built</span>
          <p>${built}</p>
        </div>
      ` : ''}
    </div>

    ${highlights.length ? `
      <div class="project-highlights">
        <span class="project-intel-label">Key Highlights</span>
        <ul class="project-highlights-list">
          ${highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    ` : ''}

    ${technologies.length ? `
      <div class="project-tech-chips" aria-label="Technologies used in ${project.name}">
        ${technologies.map(t => `<span class="tech-pill">${t}</span>`).join('')}
      </div>
    ` : ''}

    ${renderProjectCredits(project)}
    ${renderCardButtons(project)}
  `;
}

function renderMedia(project) {
  const image = assetPath(project.image);

  if (project.image) {
    return `
      <div class="media-canvas">
        <span class="media-depth-bg" aria-hidden="true"></span>
        <div class="browser-shell">
          <div class="browser-top">
            <span></span><span></span><span></span>
            <strong>${project.category}</strong>
          </div>
          <img class="main-screen" src="${image}" alt="${project.name} project screenshot" loading="lazy" decoding="async" />
        </div>
        <div class="detail-screen" aria-hidden="true">
          <span>${project.status || 'Live'}</span>
          <img src="${image}" alt="" loading="lazy" decoding="async" />
        </div>
      </div>
    `;
  }

  return `
    <div class="media-canvas media-canvas-abstract" role="img" aria-label="${project.name} architecture preview">
      <span class="media-depth-bg" aria-hidden="true"></span>
      <div class="abstract-window">
        <span>${project.visualLabel || project.category}</span>
        <strong>${project.name}</strong>
        <p class="abstract-placeholder-note">Production Architecture &amp; Service Pipeline</p>
        <div class="abstract-flow"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="detail-screen abstract-detail" aria-hidden="true">
        <span>Pipeline</span>
        <strong>Queue -&gt; Worker -&gt; WS</strong>
      </div>
    </div>
  `;
}

function renderFeaturedProjects() {
  const mount = document.getElementById('featuredProjects');
  if (!mount) return;

  const featured = projects.filter(p => p.featured).slice(0, 3);
  
  let html = '';
  featured.forEach((project, index) => {
    const isLarge = index === 0;
    const linkUrl = project.slug ? '/work/' + project.slug : (project.liveUrl || '#');
    const wrapper = isLarge ? 'article' : 'div';
    const classes = isLarge ? 'project-feature is-large' : 'project-tile';
    
    html += `
      <${wrapper} class="${classes}" data-project-card>
        ${!isLarge ? `<div class="tile-image" data-project-media data-cursor-label="${project.slug ? 'VIEW CASE' : 'EXPLORE'}" data-link="${linkUrl}">${renderMedia(project)}</div>` : ''}
        
        <div class="${isLarge ? 'project-brief' : 'tile-body'}">
          ${renderProjectCardContent(project)}
        </div>
        
        ${isLarge ? `
        <div class="project-media" data-project-media data-cursor-label="${project.slug ? 'VIEW CASE' : 'EXPLORE'}" data-link="${linkUrl}">
          ${renderMedia(project)}
        </div>
        ` : ''}
      </${wrapper}>
    `;
  });

  mount.innerHTML = html;
  bindMediaClicks();
}

function renderArchiveProjects() {
  const mount = document.getElementById('archiveProjects');
  if (!mount) return;

  mount.innerHTML = projects.map((project) => {
    const linkUrl = project.slug ? '/work/' + project.slug : (project.liveUrl || '#');
    return `
    <article class="project-tile ${project.featured ? 'is-featured' : ''}" data-project-card>
      <div class="tile-image" data-project-media data-cursor-label="${project.slug ? 'VIEW CASE' : 'EXPLORE'}" data-link="${linkUrl}">
        ${renderMedia(project)}
      </div>
      <div class="tile-body">
        ${renderProjectCardContent(project)}
      </div>
    </article>
  `}).join('');
  bindMediaClicks();
}

function renderCaseStudy(slug) {
  const project = projects.find(p => p.slug === slug);
  if (!project) return false;

  const titleEl = document.getElementById('csTitle');
  const posEl = document.getElementById('csPositioning');
  if (titleEl) titleEl.textContent = project.name;
  if (posEl) posEl.textContent = project.hook || project.description;
  
  const hero = document.getElementById('csHero');
  if (hero) {
    if (project.image) {
      hero.innerHTML = `<img src="${assetPath(project.image)}" alt="${project.name} preview">`;
    } else {
      hero.innerHTML = `
        <div class="cs-placeholder-hero" role="img" aria-label="${project.name} architecture preview">
          <div class="cs-placeholder-inner">
            <span class="cs-placeholder-kicker">${project.category}</span>
            <h2>${project.name}</h2>
            <p>${project.hook || project.description}</p>
            <div class="cs-placeholder-tags">
              ${(project.technologies || []).map(t => `<span class="tech-pill">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    }
  }

  const metaEl = document.getElementById('csMetadata');
  if (metaEl) {
    const actions = [];
    if (project.liveUrl) {
      actions.push(`<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-link">${project.liveLabel || 'Live Product'} ↗</a>`);
    }
    if (project.githubUrl) {
      actions.push(`<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>`);
    }

    metaEl.innerHTML = `
      <div class="cs-meta-item"><dt>Year</dt><dd>${project.year}</dd></div>
      <div class="cs-meta-item"><dt>Type</dt><dd>${project.category}</dd></div>
      <div class="cs-meta-item"><dt>Core Tech</dt><dd>${(project.technologies || []).slice(0, 4).join(', ')}</dd></div>
      <div class="cs-meta-item"><dt>Links</dt><dd>${actions.length ? actions.join(' &middot; ') : 'Internal / Private System'}</dd></div>
    `;
  }

  const fillSection = (id, text) => {
    const el = document.getElementById(id);
    if (!el) return;
    const sec = el.closest('.cs-section') || el.parentElement;
    if (text) {
      el.innerHTML = typeof text === 'string' && text.includes('<') ? text : `<p>${text}</p>`;
      if (sec) sec.style.display = 'block';
    } else {
      if (sec) sec.style.display = 'none';
    }
  };

  fillSection('csProblem', project.problem || project.challenge || '');
  fillSection('csSystem', project.system || project.built || '');
  fillSection('csProduct', project.product || '');

  const engineeringContent = [
    project.engineering ? `<p>${project.engineering}</p>` : '',
    project.highlights && project.highlights.length
      ? `<ul class="cs-highlights-list">${project.highlights.map(h => `<li>${h}</li>`).join('')}</ul>`
      : ''
  ].filter(Boolean).join('');
  fillSection('csEngineering', engineeringContent);

  fillSection('csResult', project.result || '');

  // Collaborator credits
  const creditsEl = document.getElementById('csCredits');
  const creditsSec = document.getElementById('csCreditsSec') || creditsEl?.parentElement;
  const creditsHtml = renderProjectCredits(project);
  if (creditsEl) creditsEl.innerHTML = creditsHtml;
  if (creditsSec) creditsSec.style.display = creditsHtml ? 'block' : 'none';

  // Next Project
  const currentIndex = projects.findIndex(p => p.slug === slug);
  let nextProject = null;
  for (let i = currentIndex + 1; i < projects.length; i++) {
    if (projects[i].slug) {
      nextProject = projects[i];
      break;
    }
  }
  if (!nextProject) nextProject = projects.find(p => p.slug && p.slug !== slug);

  const nextEl = document.getElementById('csNext');
  if (nextEl) {
    if (nextProject) {
      nextEl.innerHTML = `
        <p>Next Project</p>
        <a href="/work/${nextProject.slug}" style="text-decoration:none;"><h2>${nextProject.name} <span aria-hidden="true">-&gt;</span></h2></a>
      `;
      nextEl.style.display = 'block';
    } else {
      nextEl.style.display = 'none';
    }
  }

  document.title = project.name + " - Tariq & Co.Tech";
  return true;
}

function restoreRouteScroll() {
  if (window.location.hash) {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const target = document.getElementById(targetId);

    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }));
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
}

function handleRoute() {
  const path = window.location.pathname;

  // Custom cursor cleanup
  const cursor = document.getElementById('cursorDot');
  if (cursor) cursor.classList.remove('is-active', 'is-project');

  if (path === '/' || path.endsWith('/index.html') || (!path.includes('/work') && !path.includes('/work/'))) {
    document.title = "Tariq & Co.Tech - Software Studio";
    mountPage('page-home');
    renderFeaturedProjects();
    initContactForm();
    initTeamVisual();
  } else if (path === '/work' || path === '/work/') {
    document.title = "Selected Work - Tariq & Co.Tech";
    mountPage('page-work');
    renderArchiveProjects();
  } else if (path.startsWith('/work/')) {
    const slug = path.split('/work/')[1].replace('/', '');

    // Redirect deleted slugs to /work cleanly without 404
    if (DELETED_SLUG_REDIRECTS.includes(slug)) {
      history.replaceState(null, '', '/work');
      mountPage('page-work');
      renderArchiveProjects();
      restoreRouteScroll();
      return;
    }

    mountPage('page-case-study');
    if (renderCaseStudy(slug)) {
      activePage?.classList.add('is-active');
    } else {
      history.replaceState(null, '', '/work');
      mountPage('page-work');
      renderArchiveProjects();
    }
  } else {
    document.title = "Tariq & Co.Tech - Software Studio";
    mountPage('page-home');
    renderFeaturedProjects();
    initContactForm();
    initTeamVisual();
  }

  restoreRouteScroll();
}

function bindMediaClicks() {
  document.querySelectorAll('[data-project-media]').forEach((media) => {
    if (media.dataset.clickBound) return;
    media.dataset.clickBound = 'true';

    media.addEventListener('click', () => {
      const link = media.dataset.link;
      if (!link) return;
      if (link.startsWith('/')) {
        history.pushState(null, '', link);
        handleRoute();
      } else if (link.startsWith('#')) {
        const target = document.querySelector(link);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.open(link, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

function initRouter() {
  window.addEventListener('popstate', handleRoute);

  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (!link.href.startsWith(window.location.origin)) return;
    if (link.target === '_blank') return;

    const url = new URL(link.href);
    if (url.pathname === window.location.pathname && url.hash) return;

    e.preventDefault();
    history.pushState(null, '', url.pathname + url.search + url.hash);
    handleRoute();
  });

  handleRoute();
  bindMediaClicks();
}

function initNavigation() {
  const header = document.getElementById('siteHeader');
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');

  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  navLinks?.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    navLinks.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
}

function initTeamVisual() {
  const visual = document.querySelector('.team-orbit');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!visual || !canHover || visual.dataset.teamBound) return;

  visual.dataset.teamBound = 'true';
  const labels = visual.querySelectorAll('span[data-depth]');

  visual.addEventListener('pointermove', (event) => {
    const rect = visual.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;

    labels.forEach((label) => {
      const depth = Number(label.dataset.depth || 0);
      label.style.translate = `${x * depth}px ${y * depth}px`;
    });
  }, { passive: true });

  visual.addEventListener('pointerleave', () => {
    labels.forEach((label) => {
      label.style.translate = '0 0';
    });
  });
}

function initProjectMediaInteractions() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduced) return;

  document.querySelectorAll('[data-project-media]').forEach((media) => {
    if (media.dataset.cursorBound) return;
    media.dataset.cursorBound = 'true';
    const canvas = media.querySelector('.media-canvas');
    const main = media.querySelector('.main-screen, .abstract-window');
    const secondary = media.querySelector('.detail-screen');
    const depthBg = media.querySelector('.media-depth-bg');
    const quick = window.gsap ? {
      canvasRotateX: canvas ? gsap.quickTo(canvas, 'rotateX', { duration: 0.45, ease: 'power3.out' }) : null,
      canvasRotateY: canvas ? gsap.quickTo(canvas, 'rotateY', { duration: 0.45, ease: 'power3.out' }) : null,
      mainX: main ? gsap.quickTo(main, 'x', { duration: 0.45, ease: 'power3.out' }) : null,
      mainY: main ? gsap.quickTo(main, 'y', { duration: 0.45, ease: 'power3.out' }) : null,
      secondaryX: secondary ? gsap.quickTo(secondary, 'x', { duration: 0.45, ease: 'power3.out' }) : null,
      secondaryY: secondary ? gsap.quickTo(secondary, 'y', { duration: 0.45, ease: 'power3.out' }) : null,
      secondaryRotate: secondary ? gsap.quickTo(secondary, 'rotate', { duration: 0.45, ease: 'power3.out' }) : null,
      bgX: depthBg ? gsap.quickTo(depthBg, 'x', { duration: 0.45, ease: 'power3.out' }) : null,
      bgY: depthBg ? gsap.quickTo(depthBg, 'y', { duration: 0.45, ease: 'power3.out' }) : null
    } : null;

    const apply = (target, values) => {
      if (!target || window.gsap) return;
      const transforms = [];
      if (typeof values.x === 'number' || typeof values.y === 'number') transforms.push(`translate3d(${values.x || 0}px, ${values.y || 0}px, 0)`);
      if (typeof values.rotateX === 'number') transforms.push(`rotateX(${values.rotateX}deg)`);
      if (typeof values.rotateY === 'number') transforms.push(`rotateY(${values.rotateY}deg)`);
      if (typeof values.rotate === 'number') transforms.push(`rotate(${values.rotate}deg)`);
      target.style.transform = transforms.join(' ');
    };

    media.addEventListener('pointermove', (event) => {
      const rect = media.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (quick) {
        quick.canvasRotateX?.(y * -0.8);
        quick.canvasRotateY?.(x * 0.8);
        quick.mainX?.(x * 4);
        quick.mainY?.(y * 4);
        quick.secondaryX?.(x * 8);
        quick.secondaryY?.(y * 7);
        quick.secondaryRotate?.(x * 0.7);
        quick.bgX?.(x * -7);
        quick.bgY?.(y * -7);
        return;
      }

      apply(canvas, { rotateX: y * -0.8, rotateY: x * 0.8 });
      apply(main, { x: x * 4, y: y * 4 });
      apply(secondary, { x: x * 8, y: y * 7, rotate: x * 0.7 });
      apply(depthBg, { x: x * -7, y: y * -7 });
    }, { passive: true });

    media.addEventListener('pointerleave', () => {
      if (quick) {
        quick.canvasRotateX?.(0);
        quick.canvasRotateY?.(0);
        quick.mainX?.(0);
        quick.mainY?.(0);
        quick.secondaryX?.(0);
        quick.secondaryY?.(0);
        quick.secondaryRotate?.(0);
        quick.bgX?.(0);
        quick.bgY?.(0);
        return;
      }

      apply(canvas, { rotateX: 0, rotateY: 0 });
      apply(main, { x: 0, y: 0 });
      apply(secondary, { x: 0, y: 0, rotate: 0 });
      apply(depthBg, { x: 0, y: 0 });
    });
  });
}

function initTheme() {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-theme-choice]');
  const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const validModes = ['system', 'light', 'dark'];

  const getSavedMode = () => {
    try {
      const saved = localStorage.getItem('tc-theme');
      return validModes.includes(saved) ? saved : 'system';
    } catch (error) {
      return 'system';
    }
  };

  const resolveTheme = (mode) => mode === 'system'
    ? (systemQuery.matches ? 'dark' : 'light')
    : mode;

  const setTheme = (mode, persist = true) => {
    const safeMode = validModes.includes(mode) ? mode : 'system';
    const theme = resolveTheme(safeMode);

    root.dataset.theme = theme;
    root.dataset.themeMode = safeMode;
    root.style.colorScheme = theme;

    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === safeMode));
    });

    if (persist) {
      try {
        localStorage.setItem('tc-theme', safeMode);
      } catch (error) {
        // Storage can be blocked in some browser privacy modes.
      }
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      root.classList.add('is-theme-changing');
      setTheme(button.dataset.themeChoice);
      window.setTimeout(() => root.classList.remove('is-theme-changing'), 320);
    });
  });

  systemQuery.addEventListener?.('change', () => {
    if (root.dataset.themeMode === 'system') setTheme('system', false);
  });

  setTheme(getSavedMode(), false);
}

function fallbackReveal() {
  const targets = document.querySelectorAll('[data-animate], .project-feature, .project-tile, .services-list article, .process-rail article, .person-row, .people-block, .about-copy, .contact-copy, .contact-form, .editorial-grid > *');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  targets.forEach((target) => {
    target.classList.add('will-animate');
    observer.observe(target);
  });
}

function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = window.gsap && window.ScrollTrigger;

  if (reduced || !hasGsap) {
    fallbackReveal();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.split-line', {
    y: 34,
    opacity: 0,
    filter: 'blur(10px)',
    duration: 1,
    stagger: 0.12,
    ease: 'power3.out'
  });

  gsap.utils.toArray('.reveal-item').forEach(item => {
    // Force visibility just in case
    item.style.opacity = '1';
  });
  
  gsap.from('.reveal-item', {
    y: 24,
    opacity: 0,
    filter: 'blur(8px)',
    duration: 0.9,
    delay: 0.2,
    stagger: 0.14,
    ease: 'power3.out'
  });

  gsap.utils.toArray('.section-heading').forEach((heading) => {
    const kicker = heading.querySelector('.kicker');
    const title = heading.querySelector('.section-title');
    const copy = heading.querySelector(':scope > p:not(.kicker)');
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: heading,
        start: 'top 84%',
        once: true
      }
    });

    if (kicker) timeline.from(kicker, { y: 14, opacity: 0, duration: 0.45, ease: 'power3.out' }, 0);
    if (title) {
      timeline.fromTo(title, {
        clipPath: 'inset(100% 0 0 0)',
        y: 18
      }, {
        clipPath: 'inset(0% 0 0 0)',
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      }, 0.08);
    }
    if (copy) timeline.from(copy, { y: 20, opacity: 0, duration: 0.55, ease: 'power3.out' }, 0.18);
  });

  gsap.utils.toArray('.editorial-grid > *, .services-list article, .process-rail article, .person-row, .people-block, .about-copy, .contact-copy, .contact-form').forEach((item) => {
    item.classList.add('will-animate');
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 84%'
      }
    });
  });

  gsap.utils.toArray('.project-feature, .project-tile').forEach((card) => {
    card.classList.add('will-animate');
    gsap.to(card, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 82%'
      }
    });
  });

  gsap.from('.system-panel', {
    y: 24,
    opacity: 0,
    scale: 0.98,
    duration: 0.9,
    delay: 0.55,
    ease: 'power3.out'
  });

  gsap.from('.system-chip', {
    y: 16,
    opacity: 0,
    scale: 0.9,
    duration: 0.7,
    delay: 0.72,
    stagger: 0.08,
    ease: 'power3.out'
  });

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!canHover) return;

  document.querySelectorAll('.magnetic, .nav-cta').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(button, { x: x * 0.12, y: y * 0.18, duration: 0.3, ease: 'power2.out' });
    });
    button.addEventListener('pointerleave', () => {
      gsap.to(button, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = {
      name: document.getElementById('name'),
      email: document.getElementById('email'),
      company: document.getElementById('company'),
      message: document.getElementById('message')
    };
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    const errors = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    Object.values(fields).forEach((field) => field.classList.remove('input-error'));

    if (!fields.name.value.trim()) {
      errors.push('Name is required.');
      fields.name.classList.add('input-error');
    }
    if (!emailRegex.test(fields.email.value.trim())) {
      errors.push('Enter a valid email address.');
      fields.email.classList.add('input-error');
    }
    if (!fields.company.value.trim()) {
      errors.push('Company or business is required.');
      fields.company.classList.add('input-error');
    }
    if (!fields.message.value.trim()) {
      errors.push('Project details are required.');
      fields.message.classList.add('input-error');
    }

    if (errors.length) {
      status.className = 'form-status error';
      status.textContent = errors.join(' ');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="button-label">Preparing...</span><span class="button-icon" aria-hidden="true">-&gt;</span>';
    status.className = 'form-status';
    status.textContent = 'Preparing your email draft.';

    const subject = `Project discussion - ${fields.company.value.trim()}`;
    const body = [
      `Name: ${fields.name.value.trim()}`,
      `Email: ${fields.email.value.trim()}`,
      `Company / Business: ${fields.company.value.trim()}`,
      '',
      'Workflow or project:',
      fields.message.value.trim()
    ].join('\n');
    const mailtoUrl = `mailto:saadtariq.dev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      status.className = 'form-status success';
      status.innerHTML = `Draft ready. <a href="${mailtoUrl}">Open your email app</a>.`;
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span class="button-label">Send Project Brief</span><span class="button-icon" aria-hidden="true">-&gt;</span>';
    }, 400);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  capturePageTemplates();
  initRouter();
  initNavigation();
  initTheme();
  initTeamVisual();
  if (typeof initSystemCanvas === 'function') initSystemCanvas();
  if (typeof initHeroSystem === 'function') initHeroSystem();
});

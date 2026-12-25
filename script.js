const projects = [
  {
    title: "Multi-Channel Commerce Automation", category: "automation", label: "CASE STUDY · 01",
    image: "assets/commerce-1.png", tags: ["Make", "monday.com", "Etsy", "Shopify", "Faire"],
    summary: "Connected Etsy, Shopify and Faire to a central monday.com inventory and order hub.",
    problem: "Managing products, orders and stock across several marketplaces required repeated listing and order-tracking work. Different APIs also made synchronization and temporary rate limits difficult to handle consistently.",
    solution: "I built Make scenarios with monday.com as the central product and order hub. New products are published to Etsy and Faire with photos and starting inventory. Orders from Etsy, Shopify and Faire become monday.com tasks, with shipments and line items organized as subitems. Inventory changes sync across channels.",
    tools: "Make, monday.com, Etsy REST API, Shopify GraphQL and Faire endpoints. Separate integration logic and retry routines handle the different API responses and temporary rate limits.",
    results: "Automated order intake from 3 sales channels and product publishing to 2 marketplaces. The workflow replaces manual re-listing and order tracking. No measured hours saved or order totals were provided.",
    gallery: [
      ["assets/commerce-1.png", "Inventory synchronization across channels"],
      ["assets/commerce-2.png", "Etsy order to monday.com task"],
      ["assets/commerce-3.png", "Shopify order to monday.com task"],
      ["assets/commerce-4.png", "Product creation and Etsy listing workflow"],
      ["assets/commerce-5.png", "Order retrieval and subitem processing"]
    ]
  },
  {
    title: "Cyber Twin", category: "software", label: "GITHUB PROJECT · 03", art: "repository",
    summary: "An interactive simulation dashboard for exploring risk across IT and industrial systems.",
    problem: "Understanding the behavior of connected IT and industrial systems benefits from repeatable simulation and clear visual reporting.",
    solution: "I built a synthetic network simulation with an interactive Streamlit dashboard to present scenario estimates.",
    tools: "Python, Mesa, NetworkX and Streamlit.",
    results: "Each scenario runs 500 seeded trials and displays estimates with 95% confidence intervals.",
    tags: ["Python", "Mesa", "NetworkX", "Streamlit"],
    link: "https://github.com/Noor20006/Cyber-Twin"
  },
  {
    title: "Make Workflow Study", category: "automation", label: "WORKFLOW VISUAL · 04",
    image: "assets/workflow-study.png", tags: ["Make", "Workflow routing"],
    summary: "A visual overview of a branching Make scenario with multiple monday.com modules.",
    problem: "A workflow with several possible branches needs a clear way to route and organize its steps.",
    solution: "The scenario uses Make routers, data-processing steps and monday.com modules to organize a multi-branch workflow.",
    tools: "Make and monday.com.",
    results: "The screenshot shows the routing structure. A business outcome or time-saving figure has not been provided.",
    gallery: [["assets/workflow-study.png", "Supplied Make scenario overview"]]
  },
  {
    title: "Hybrid AI Database Engine", category: "software", label: "AI PROJECT · 02", art: "language",
    tags: ["Python", "NLP", "SQL", "NoSQL"],
    summary: "Built a natural-language interface that queries SQL and NoSQL databases together.",
    problem: "Users need to ask questions across SQL and NoSQL data without manually combining separate query results.",
    solution: "I built a Python engine that accepts natural-language questions, queries both database types and consolidates their results into one response. Schema, seed-data and service layers are separated for maintainability.",
    tools: "Python, natural language processing, SQL and NoSQL.",
    results: "One natural-language request returns consolidated SQL and NoSQL results.",
    link: "https://github.com/Noor20006/AI-Database-Engine-for-Unified-Querying"
  }
];

// Keep the NLP project visible alongside the featured automation work.
projects.splice(1, 0, projects.pop());

function illustration(type) {
  if (type === 'language') {
    return '<svg viewBox="0 0 360 190" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M48 95h55m121 0h50" stroke="#284dc5" stroke-width="3" stroke-dasharray="5 5"/>' +
      '<g stroke="#172b64" stroke-width="2.5"><path d="M104 54v76c0 19 120 19 120 0V54" fill="#5278ff"/>' +
      '<ellipse cx="164" cy="54" rx="60" ry="17" fill="#9bb8ff"/>' +
      '<path d="M104 79c0 20 120 20 120 0M104 104c0 20 120 20 120 0" fill="none"/>' +
      '<path d="M109 133c12 13 100 15 110 0" fill="none"/></g>' +
      '<g transform="translate(250 104) rotate(7 38 24)"><rect x="3" y="4" width="78" height="46" rx="8" fill="#172b64"/>' +
      '<rect width="78" height="46" rx="8" fill="#37e2c4" stroke="#172b64" stroke-width="2"/>' +
      '<path d="m23 14-9 9 9 9m30-18 9 9-9 9m-12-22-7 24" fill="none" stroke="#172b64" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<circle cx="54" cy="95" r="8" fill="#ffd45c" stroke="#172b64" stroke-width="2"/></svg>';
  }
  const base = '<svg viewBox="0 0 360 190" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="g-' + type + '" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#7864a0" stroke-opacity=".16"/></pattern></defs><rect width="360" height="190" fill="url(#g-' + type + ')"/>';
  const art = {
    language: '<g transform="translate(55 22)"><rect x="4" y="6" width="178" height="94" rx="16" fill="#a383ca"/><path d="M16 0h146a16 16 0 0 1 16 16v62a16 16 0 0 1-16 16H45L24 111V94h-8A16 16 0 0 1 0 78V16A16 16 0 0 1 16 0Z" fill="#fff1e6" stroke="#9b649e" stroke-width="2"/><path d="M22 24h112M22 40h90M22 56h67" stroke="#b278b0" stroke-width="6" stroke-linecap="round"/><g transform="translate(166 65)"><rect width="83" height="62" rx="12" fill="#6c429d"/><path d="M14 19h55M14 31h39M14 43h48" stroke="#e7c7ff" stroke-width="4" stroke-linecap="round"/></g></g>',
    repository: '<g transform="translate(92 30) rotate(-5 85 60)"><rect x="7" y="8" width="174" height="124" rx="13" fill="#a88cce"/><rect width="174" height="124" rx="13" fill="#f9f1ff" stroke="#7253a1" stroke-width="2"/><path d="M0 29h174" stroke="#b69bd9"/><g fill="#fa8768"><circle cx="15" cy="15" r="4"/><circle cx="28" cy="15" r="4"/></g><path d="M37 61l-14 11 14 11m47-22 14 11-14 11m-17-29-13 36" stroke="#6940a5" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M113 62h38m-38 12h27m-27 12h34" stroke="#b49ad8" stroke-width="4" stroke-linecap="round"/></g>',
    terminal: '<g transform="translate(75 29) rotate(4 100 60)"><rect x="6" y="7" width="197" height="128" rx="12" fill="#a784c7"/><rect width="197" height="128" rx="12" fill="#302440" stroke="#624481" stroke-width="2"/><path d="M0 25h197" stroke="#765b91"/><circle cx="14" cy="13" r="4" fill="#f88968"/><circle cx="27" cy="13" r="4" fill="#c6a3f2"/><path d="M21 49l12 10-12 10m20 0h20" fill="none" stroke="#efbbff" stroke-width="4" stroke-linecap="round"/><path d="M21 86h91m-91 12h65" stroke="#9073b7" stroke-width="4" stroke-linecap="round"/></g>',
    game: '<g transform="translate(91 34) rotate(-4 90 60)"><rect x="6" y="7" width="180" height="121" rx="16" fill="#b197d3"/><rect width="180" height="121" rx="16" fill="#f4e8ff" stroke="#75519e" stroke-width="2"/><rect x="13" y="13" width="154" height="76" rx="7" fill="#715396"/><path d="M25 72h34v-9h25v9h36V53h30v19h10" stroke="#d4b0f4" stroke-width="7" fill="none"/><rect x="74" y="40" width="14" height="14" rx="3" fill="#ff9474"/><path d="M22 104h32m-16-10v20" stroke="#73539b" stroke-width="5" stroke-linecap="round"/><circle cx="140" cy="104" r="5" fill="#fa8768"/></g>'
  };
  return (base + art[type] + '</svg>').replace(/#[0-9a-fA-F]{6}/g, color => ({
    '#a88cce': '#7995ff', '#f9f1ff': '#eef4ff', '#7253a1': '#203b8f',
    '#b69bd9': '#9bb3f0', '#fa8768': '#ff826c', '#6940a5': '#3155f5',
    '#b49ad8': '#7b9cff', '#7864a0': '#3155f5'
  })[color] || color);
}

const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#project-dialog');
const content = document.querySelector('#dialog-content');
let lastTrigger;
function render(filter = 'all') {
  grid.innerHTML = projects.map((project, index) => {
    if (filter !== 'all' && project.category !== filter) return '';
    const visual = project.image
      ? '<div class="project-visual workflow"><img src="' + project.image + '" alt="Make scenario screenshot"></div>'
      : '<div class="project-visual">' + illustration(project.art) + '</div>';
    return '<article class="project">' + visual + '<div class="project-body"><h3>' + project.title + '</h3><p>' + project.summary + '</p>' +
      '<div class="tags">' + (project.tags || ['GitHub']).map(tag => '<span>' + tag + '</span>').join('') + '</div>' +
      '<button class="detail-button" data-project="' + index + '">View description <span aria-hidden="true">↗</span></button>' + '</div></article>';
  }).join('');
}
render();
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    render(button.dataset.filter);
  });
});
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  const project = projects[Number(button.dataset.project)];
  lastTrigger = button;
  content.innerHTML = '<h2 id="dialog-title">' + project.title + '</h2><p class="dialog-summary">' + project.summary + '</p>' +
    '<div class="case-sections">' +
    '<section><h3>Problem</h3><p>' + project.problem + '</p></section>' +
    '<section><h3>Solution</h3><p>' + project.solution + '</p></section>' +
    '<section><h3>Technology</h3><p>' + project.tools + '</p></section>' +
    '<section><h3>Results</h3><p>' + project.results + '</p></section></div>' +
    '<div class="tags">' + (project.tags || ['GitHub']).map(tag => '<span>' + tag + '</span>').join('') + '</div>' +
    (project.link ? '<a class="external" href="' + project.link + '" target="_blank" rel="noopener noreferrer">View GitHub repository ↗</a>' : '') +
    (project.gallery ? '<h3>Workflow screenshots</h3><div class="gallery">' + project.gallery.map(([src, caption], index) => '<figure><button type="button" class="image-zoom" data-image="' + index + '" aria-label="Enlarge ' + caption + '"><img loading="lazy" src="' + src + '" alt="' + caption + '"></button><figcaption>' + caption + ' · Select to enlarge</figcaption></figure>').join('') + '</div>' : '');
  dialog.showModal();
  dialog.scrollTop = 0;
});
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus(); });
const imageDialog = document.querySelector('#image-dialog');
content.addEventListener('click', event => {
  const button = event.target.closest('[data-image]');
  if (!button) return;
  const src = button.querySelector('img');
  const enlarged = imageDialog.querySelector('img');
  enlarged.src = src.src;
  enlarged.alt = src.alt;
  imageDialog.querySelector('figcaption').textContent = src.alt;
  imageDialog.showModal();
});
imageDialog.querySelector('button').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

const example = document.querySelector('#flow-example');
const runButton = document.querySelector('#run-flow');
const flowStatus = document.querySelector('.flow-status');
const nodes = [...document.querySelectorAll('.flow-node')];
const codePreview = document.querySelector('#code-preview');
const examples = {
  order: {
    trigger: 'New order', action: 'Create task',
    input: { id: 'ORD-104', qty: 3 },
    code: ['function transform(order) {', '  return {', '    id: order.id,', '    units: order.qty', '  };', '}'],
    transform: order => ({ id: order.id, units: order.qty })
  },
  product: {
    trigger: 'New product', action: 'Create listing',
    input: { sku: 'SKU-21', stock: 12 },
    code: ['function transform(product) {', '  return {', '    sku: product.sku,', '    inventory: product.stock', '  };', '}'],
    transform: product => ({ sku: product.sku, inventory: product.stock })
  }
};
function resetFlow() {
  const current = examples[example.value];
  document.querySelector('#flow-input').textContent = JSON.stringify(current.input);
  document.querySelector('#trigger-name').textContent = current.trigger;
  document.querySelector('#action-name').textContent = current.action;
  nodes.forEach(node => node.classList.remove('running', 'done'));
  codePreview.replaceChildren();
  current.code.forEach((line, index) => {
    const row = document.createElement('span');
    row.className = 'code-line';
    const number = document.createElement('span');
    number.className = 'line-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = String(index + 1);
    const source = document.createElement('span');
    source.className = 'line-source';
    source.innerHTML = line.replace(/\b(function|return)\b/g, '<span class="syntax-keyword">$1</span>')
      .replace(/\b(transform)\b/g, '<span class="syntax-function">$1</span>');
    row.append(number, source);
    codePreview.append(row);
  });
  flowStatus.textContent = 'Run the example to see the output.';
}
resetFlow();
example.addEventListener('change', resetFlow);
runButton.addEventListener('click', async () => {
  runButton.disabled = true;
  example.disabled = true;
  const current = examples[example.value];
  nodes.forEach(node => node.classList.remove('running', 'done'));
  const messages = ['Trigger received', 'Mapping data', 'Sending to destination'];
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  for (let i = 0; i < nodes.length; i++) {
    nodes[i].classList.add('running');
    flowStatus.textContent = messages[i];
    await delay(400);
    nodes[i].classList.remove('running');
    nodes[i].classList.add('done');
  }
  flowStatus.textContent = 'Output  ' + JSON.stringify(current.transform(current.input));
  runButton.disabled = false;
  example.disabled = false;
});

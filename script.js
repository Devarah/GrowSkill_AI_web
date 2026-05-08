const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("[data-route]");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

/* ═══════════════════════ DATA ═══════════════════════ */

const tools = [
  {
    id: "chatgpt", name: "ChatGPT", category: "Assistant", pricing: "Freemium", rating: "96%", popularity: "Very high",
    description: "General AI assistant for writing, analysis, brainstorming, coding help, and multimodal workflows.",
    purpose: "Best for flexible daily productivity, learning, drafting, analysis, and AI-assisted workflows.",
    useCases: ["Research summaries", "Content drafts", "Data analysis", "Study support", "Code explanation"],
    tokenInfo: "API usage is token-based. Keep system prompts compact and summarize long context before repeated calls.",
    efficiency: "High when prompts are structured and long files are chunked before analysis.",
    features: ["Text and multimodal reasoning", "Custom assistants", "File analysis", "Code support"],
    pros: ["Broad capability", "Strong ecosystem", "Useful for many roles"],
    cons: ["Pricing and model limits change", "Outputs still need review"],
  },
  {
    id: "claude", name: "Claude", category: "Assistant", pricing: "Freemium", rating: "94%", popularity: "Very high",
    description: "Long-context assistant for careful writing, planning, document review, and reasoning-heavy tasks.",
    purpose: "Best for long documents, policy review, technical planning, and structured written output.",
    useCases: ["Document analysis", "Strategy memos", "Long-form editing", "Knowledge synthesis"],
    tokenInfo: "Long-context workflows can become expensive. Use targeted excerpts when full context is unnecessary.",
    efficiency: "Strong for fewer, deeper requests rather than many small calls.",
    features: ["Long-context analysis", "Writing quality", "Reasoning", "File support"],
    pros: ["Excellent tone control", "Strong document work", "Good reasoning"],
    cons: ["Less ideal for every integration", "Long context can increase spend"],
  },
  {
    id: "perplexity", name: "Perplexity", category: "Research", pricing: "Freemium", rating: "91%", popularity: "High",
    description: "AI answer engine for web research, citation discovery, and topic exploration.",
    purpose: "Best for fast research starts, source discovery, and keeping a visible citation trail.",
    useCases: ["Competitive research", "Learning new topics", "News scanning", "Source discovery"],
    tokenInfo: "Subscription products hide token details. Cost efficiency depends on query quality and source needs.",
    efficiency: "Use precise questions and follow-up refinements instead of broad repeated searches.",
    features: ["Web search", "Citations", "Collections", "Research modes"],
    pros: ["Fast source-oriented answers", "Good discovery UX", "Easy to use"],
    cons: ["Sources still need verification", "Not a replacement for primary research"],
  },
  {
    id: "github-copilot", name: "GitHub Copilot", category: "Coding", pricing: "Paid", rating: "92%", popularity: "Very high",
    description: "Developer assistant for code completion, chat, tests, explanations, and IDE productivity.",
    purpose: "Best for accelerating software development inside familiar coding environments.",
    useCases: ["Autocomplete", "Unit tests", "Refactors", "Code explanation", "PR support"],
    tokenInfo: "Seat-based pricing often simplifies budgeting, but generated code review time remains a real cost.",
    efficiency: "Most efficient when paired with clear file context and small scoped tasks.",
    features: ["IDE integration", "Code chat", "Test generation", "Repository context"],
    pros: ["Developer-native", "Mature ecosystem", "Strong autocomplete"],
    cons: ["Requires code review", "May miss project-specific conventions"],
  },
  {
    id: "cursor", name: "Cursor", category: "Coding", pricing: "Freemium", rating: "90%", popularity: "High",
    description: "AI-native editor for repository-aware chat, codebase edits, and rapid implementation.",
    purpose: "Best for building features, exploring codebases, and making multi-file changes with review.",
    useCases: ["Feature implementation", "Bug fixing", "Codebase Q&A", "Migration assistance"],
    tokenInfo: "Large repository context can consume usage quickly. Scope files before asking broad questions.",
    efficiency: "High when tasks include file ownership, constraints, and expected tests.",
    features: ["Repo-aware chat", "Inline edits", "Composer workflows", "Model selection"],
    pros: ["Fast coding workflow", "Strong context UX", "Great for prototypes"],
    cons: ["Needs careful diff review", "Usage plans can constrain heavy users"],
  },
  {
    id: "midjourney", name: "Midjourney", category: "Image", pricing: "Paid", rating: "89%", popularity: "High",
    description: "Image generation platform for polished visual concepts, campaign art, and moodboards.",
    purpose: "Best for visually rich creative exploration and high-style image generation.",
    useCases: ["Concept art", "Brand moodboards", "Campaign visuals", "Editorial imagery"],
    tokenInfo: "Usage is typically plan or generation based rather than text token based.",
    efficiency: "Iterate with reference images and consistent style parameters to reduce wasted generations.",
    features: ["High-quality images", "Style control", "Variations", "Upscaling"],
    pros: ["Excellent aesthetics", "Strong community", "Fast ideation"],
    cons: ["Not ideal for exact UI assets", "Licensing and plan rules require review"],
  },
  {
    id: "runway", name: "Runway", category: "Video", pricing: "Freemium", rating: "87%", popularity: "High",
    description: "AI video generation and editing suite for creative clips, motion, and production workflows.",
    purpose: "Best for video ideation, generative clips, background tools, and creative production.",
    useCases: ["Short video clips", "Storyboards", "Video effects", "Creator workflows"],
    tokenInfo: "Video products usually meter credits, seconds, or generation quality rather than text tokens.",
    efficiency: "Use tight shot descriptions and lower-cost drafts before high-quality exports.",
    features: ["Text-to-video", "Image-to-video", "Editing tools", "Creative controls"],
    pros: ["Strong creative video UX", "Broad editing features", "Good for prototypes"],
    cons: ["Credit usage can rise quickly", "Output consistency varies"],
  },
  {
    id: "notion-ai", name: "Notion AI", category: "Productivity", pricing: "Paid", rating: "85%", popularity: "High",
    description: "Workspace assistant for notes, docs, summaries, project planning, and team knowledge.",
    purpose: "Best for teams already using Notion for documentation and collaboration.",
    useCases: ["Meeting summaries", "Project docs", "Knowledge base Q&A", "Task planning"],
    tokenInfo: "Seat or add-on pricing often matters more than visible token costs.",
    efficiency: "Keep databases clean and docs structured to improve answers and reduce repeated work.",
    features: ["Doc summarization", "Q&A", "Writing help", "Workspace search"],
    pros: ["Integrated workspace", "Low learning curve", "Good team fit"],
    cons: ["Best only if team uses Notion", "Less specialized for deep research"],
  },
  {
    id: "zapier-ai", name: "Zapier AI", category: "Automation", pricing: "Freemium", rating: "84%", popularity: "High",
    description: "No-code automation platform with AI-assisted workflows across thousands of apps.",
    purpose: "Best for connecting tools, routing data, and automating repeated business tasks.",
    useCases: ["Lead routing", "Email workflows", "CRM updates", "Support handoffs"],
    tokenInfo: "Costs combine task volume, plan limits, and any connected AI API usage.",
    efficiency: "Use AI only for judgment steps; keep deterministic steps outside model calls.",
    features: ["App integrations", "AI actions", "Workflow builder", "Triggers"],
    pros: ["Huge integration library", "Great for operations", "No-code friendly"],
    cons: ["Complex automations need monitoring", "Task volume can increase cost"],
  },
  {
    id: "hugging-face", name: "Hugging Face", category: "Research", pricing: "Freemium", rating: "88%", popularity: "Very high",
    description: "Open AI community and platform for models, datasets, demos, and deployment tooling.",
    purpose: "Best for exploring open models, datasets, benchmarks, and prototype deployments.",
    useCases: ["Model discovery", "Dataset exploration", "Research demos", "Open-source deployment"],
    tokenInfo: "Costs vary by hosted inference, endpoints, spaces, and compute choices.",
    efficiency: "Start with hosted demos, then choose smaller models or dedicated endpoints for scale.",
    features: ["Model hub", "Datasets", "Spaces", "Inference endpoints"],
    pros: ["Massive open ecosystem", "Great for learning", "Flexible deployment paths"],
    cons: ["Quality varies by model", "Requires technical judgment"],
  },
  {
    id: "gemini", name: "Gemini", category: "Assistant", pricing: "Freemium", rating: "90%", popularity: "Very high",
    description: "Google AI assistant and model family for multimodal productivity, coding, and search-connected work.",
    purpose: "Best for Google ecosystem users, multimodal tasks, and workspace-connected productivity.",
    useCases: ["Workspace support", "Multimodal analysis", "Coding help", "Search-connected answers"],
    tokenInfo: "API costs depend on model tier, modality, and context size.",
    efficiency: "Route simple tasks to smaller models and reserve frontier tiers for complex reasoning.",
    features: ["Multimodal models", "Google integrations", "Long context", "Developer APIs"],
    pros: ["Strong ecosystem reach", "Good multimodal direction", "Useful for Workspace teams"],
    cons: ["Feature availability can vary", "Pricing needs current verification"],
  },
  {
    id: "elevenlabs", name: "ElevenLabs", category: "Productivity", pricing: "Freemium", rating: "86%", popularity: "High",
    description: "AI voice platform for text-to-speech, voice agents, dubbing, and audio generation.",
    purpose: "Best for voiceovers, narrated learning content, product audio, and localized media.",
    useCases: ["Voiceovers", "Dubbing", "Audio agents", "Creator narration"],
    tokenInfo: "Audio tools usually meter characters, minutes, or credits rather than text tokens.",
    efficiency: "Finalize scripts before generation and use previews to reduce repeated exports.",
    features: ["Voice generation", "Dubbing", "Voice design", "API access"],
    pros: ["High-quality voices", "Broad audio use cases", "API-friendly"],
    cons: ["Voice rights require care", "High-volume audio can become expensive"],
  },
];

const resources = [
  { title: "AI Fundamentals Roadmap", category: "Guide", level: "Beginner", summary: "A structured path covering AI concepts, model types, tokens, hallucinations, privacy, and evaluation." },
  { title: "Prompt Engineering Playbook", category: "Tutorial", level: "Beginner", summary: "Reusable prompt patterns for role, task, context, examples, constraints, and output formatting." },
  { title: "RAG System Builder Notes", category: "Technical guide", level: "Advanced", summary: "Chunking, embeddings, retrieval, reranking, evaluation, and production monitoring considerations." },
  { title: "AI for Business Operations", category: "Guide", level: "Business", summary: "How to identify automation candidates, estimate ROI, manage risk, and keep humans in approval loops." },
  { title: "Responsible AI Checklist", category: "Framework", level: "Intermediate", summary: "A practical checklist for privacy, bias, source attribution, security, evaluation, and governance." },
  { title: "Model Evaluation Starter Kit", category: "Template", level: "Advanced", summary: "Score outputs for correctness, groundedness, safety, latency, cost, and user satisfaction." },
  { title: "AI Content Workflow System", category: "Tutorial", level: "Intermediate", summary: "Plan, draft, edit, repurpose, and measure content with AI while keeping brand voice consistent." },
  { title: "Student AI Study Guide", category: "Guide", level: "Beginner", summary: "Use AI for explanation, quizzes, study plans, summarization, and practice without outsourcing learning." },
  { title: "Founder Tool Selection Matrix", category: "Template", level: "Business", summary: "Compare tools by cost, workflow fit, integration effort, data sensitivity, and team adoption." },
];

const testimonials = [
  { name: "Sarah Chen", role: "Product Manager, TechFlow", initials: "SC", stars: 5, quote: "GrowSkill_AI saved our team weeks of research. The side-by-side comparison tool made our AI vendor decision straightforward and data-driven.", tag: "Tool Comparison" },
  { name: "Marcus Johnson", role: "Founder, DataBridge", initials: "MJ", stars: 5, quote: "The cost calculator alone is worth it. We were overspending by 40% on API tokens before using the optimization tips here.", tag: "Cost Planning" },
  { name: "Priya Patel", role: "ML Engineer, Nexora", initials: "PP", stars: 5, quote: "Finally, a directory that doesn't just list tools but actually explains when and why to use each one. The research feed keeps me ahead of the curve.", tag: "Research Feed" },
  { name: "David Kim", role: "CS Student, Stanford", initials: "DK", stars: 5, quote: "The beginner guides gave me a clear learning path instead of random YouTube videos. I went from confused to confident in two weeks.", tag: "Learning Path" },
  { name: "Elena Rodriguez", role: "CTO, GreenScale AI", initials: "ER", stars: 5, quote: "We use the comparison engine every quarter during our tool audit. It surfaces tradeoffs that aren't obvious from vendor pages alone.", tag: "Team Decision" },
  { name: "James Wright", role: "Freelance Developer", initials: "JW", stars: 4, quote: "Clean, no-nonsense interface. I check the research feed weekly and use the calculator before every new project scoping call.", tag: "Freelance Workflow" },
];

const faqItems = [
  { q: "What is GrowSkill_AI?", a: "GrowSkill_AI is a professional AI tools directory, comparison engine, cost estimator, and learning resource hub. It helps learners, founders, and teams discover, compare, and use AI tools with confidence." },
  { q: "Is it free to use?", a: "Yes! The Free plan gives you access to the full tool directory, basic comparisons, the research feed, and community resources. Pro and Enterprise plans unlock advanced features like unlimited comparisons, saved collections, and priority research." },
  { q: "How are tools selected and reviewed?", a: "Every tool is evaluated based on real-world usage, community feedback, feature depth, pricing transparency, and documentation quality. We update listings regularly as tools evolve." },
  { q: "Can I suggest a tool to be listed?", a: "Absolutely. Use the Contact form to submit a tool suggestion. Our editorial team reviews every submission and adds qualifying tools within one to two weeks." },
  { q: "How does the pricing calculator work?", a: "Enter your expected request volume, token counts, and model tier. The calculator estimates your monthly spend and provides optimization tips to reduce waste — like caching prompts and using smaller models for routing tasks." },
  { q: "What's included in the Pro plan?", a: "Pro includes unlimited 4-tool comparisons, advanced calculator modes, saved tool collections, exportable reports, priority research signals, and the weekly AI digest newsletter. It's built for professionals who need deeper insights." },
  { q: "Is my data private?", a: "Yes. We don't sell user data or train models on your usage. Search queries and comparisons are processed client-side. Newsletter emails are stored securely and never shared with third parties." },
  { q: "How often is the research feed updated?", a: "The research feed is updated weekly with curated signals from major AI labs, industry publications, and policy developments. Pro users get priority access to breaking research within 24 hours." },
];

/* ═══════════════════════ ROUTING ═══════════════════════ */

function routeFromHash() {
  return location.hash.replace("#", "") || "home";
}

function setRoute(route) {
  const normalizedRoute = route || "home";
  pages.forEach((page) => page.classList.toggle("active-page", page.id === normalizedRoute));
  navLinks.forEach((link) => link.classList.toggle("active", link.dataset.route === normalizedRoute));
  siteNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ═══════════════════════ TOOL RENDERING ═══════════════════════ */

const categoryIcons = { Assistant: "🤖", Coding: "💻", Research: "🔬", Image: "🎨", Video: "🎬", Automation: "⚙️", Productivity: "📋" };

function toolCard(tool) {
  const icon = categoryIcons[tool.category] || "🔧";
  const freeBadge = tool.pricing === "Freemium" || tool.pricing === "Free" ? `<span class="free-badge">FREE TIER</span>` : "";
  return `
    <article class="tool-card">
      <div class="tag-row">
        <span class="tool-category">${icon} ${tool.category}</span>
        <span class="pricing-pill">${tool.pricing}</span>
        ${freeBadge}
      </div>
      <h3>${tool.name}</h3>
      <p>${tool.description}</p>
      <div class="tag-row">
        ${tool.useCases.slice(0, 3).map((item) => `<span>${item}</span>`).join("")}
      </div>
      <div class="tool-card-footer">
        <span class="rating">${tool.rating} popularity</span>
        <button class="btn btn-ghost" type="button" data-detail="${tool.id}">View details</button>
      </div>
    </article>
  `;
}

function renderTools() {
  const query = document.querySelector("#toolSearch").value.trim().toLowerCase();
  const category = document.querySelector("#categoryFilter").value;
  const pricing = document.querySelector("#pricingFilter").value;
  const filtered = tools.filter((tool) => {
    const searchBlob = [tool.name, tool.category, tool.pricing, tool.description, tool.purpose, tool.useCases.join(" "), tool.features.join(" ")].join(" ").toLowerCase();
    return (!query || searchBlob.includes(query)) && (category === "all" || tool.category === category) && (pricing === "all" || tool.pricing === pricing);
  });
  document.querySelector("#toolCount").textContent = `${filtered.length} tool${filtered.length === 1 ? "" : "s"} found`;
  document.querySelector("#toolGrid").innerHTML = filtered.length
    ? filtered.map(toolCard).join("")
    : `<article class="tool-card"><h3>No tools found</h3><p>Try a broader search or reset the filters.</p></article>`;
}

function renderToolDetail(id) {
  const tool = tools.find((item) => item.id === id) || tools[0];
  const panel = document.querySelector("#toolDetail");
  panel.classList.add("active");
  panel.innerHTML = `
    <p class="section-kicker">Tool detail</p>
    <h2>${tool.name}</h2>
    <p>${tool.purpose}</p>
    <div class="detail-grid">
      <article class="detail-block"><h3>Pricing and usage</h3><p><strong>${tool.pricing}</strong> model. ${tool.tokenInfo}</p><p><strong>Efficiency:</strong> ${tool.efficiency}</p></article>
      <article class="detail-block"><h3>Key features</h3><ul>${tool.features.map((i) => `<li>${i}</li>`).join("")}</ul></article>
      <article class="detail-block"><h3>Pros</h3><ul>${tool.pros.map((i) => `<li>${i}</li>`).join("")}</ul></article>
      <article class="detail-block"><h3>Cons</h3><ul>${tool.cons.map((i) => `<li>${i}</li>`).join("")}</ul></article>
    </div>
  `;
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ═══════════════════════ COMPARISON ═══════════════════════ */

function renderComparePicker() {
  const defaults = new Set(["chatgpt", "claude", "github-copilot"]);
  document.querySelector("#comparePicker").innerHTML = tools
    .map((tool) => `<label class="compare-option"><input type="checkbox" value="${tool.id}" ${defaults.has(tool.id) ? "checked" : ""} /><span><strong>${tool.name}</strong><br />${tool.category} - ${tool.pricing}</span></label>`)
    .join("");
  renderComparison();
}

function selectedComparisonTools() {
  return [...document.querySelectorAll("#comparePicker input:checked")].slice(0, 4).map((input) => tools.find((tool) => tool.id === input.value)).filter(Boolean);
}

function renderComparison() {
  const selected = selectedComparisonTools();
  const table = document.querySelector("#comparisonTable");
  if (!selected.length) { table.innerHTML = `<tbody><tr><td>Select at least one tool to compare.</td></tr></tbody>`; return; }
  const rows = [["Category", (t) => t.category], ["Pricing", (t) => t.pricing], ["Best suited for", (t) => t.purpose], ["Token or cost notes", (t) => t.tokenInfo], ["Efficiency tips", (t) => t.efficiency], ["Key features", (t) => t.features.join(", ")], ["Pros", (t) => t.pros.join(", ")], ["Cons", (t) => t.cons.join(", ")], ["Popularity", (t) => `${t.rating} - ${t.popularity}`]];
  table.innerHTML = `<thead><tr><th>Criteria</th>${selected.map((t) => `<th>${t.name}</th>`).join("")}</tr></thead><tbody>${rows.map(([label, getValue]) => `<tr><th>${label}</th>${selected.map((t) => `<td>${getValue(t)}</td>`).join("")}</tr>`).join("")}</tbody>`;
}

/* ═══════════════════════ RESOURCES ═══════════════════════ */

function renderResources(filter = "all") {
  const visible = filter === "all" ? resources : resources.filter((r) => r.level === filter);
  document.querySelector("#resourceGrid").innerHTML = visible
    .map((r) => `<article class="resource-card"><div class="resource-meta"><span>${r.category}</span><span>${r.level}</span></div><h3>${r.title}</h3><p>${r.summary}</p></article>`)
    .join("");
}

/* ═══════════════════════ TESTIMONIALS ═══════════════════════ */

function renderTestimonials() {
  document.querySelector("#testimonialGrid").innerHTML = testimonials
    .map((t) => `
      <article class="testimonial-card">
        <div class="testimonial-stars">${"★".repeat(t.stars)}${"☆".repeat(5 - t.stars)}</div>
        <p class="testimonial-quote">${t.quote}</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${t.initials}</div>
          <div><span class="testimonial-name">${t.name}</span><span class="testimonial-role">${t.role}</span></div>
        </div>
        <span class="testimonial-tag">${t.tag}</span>
      </article>
    `).join("");
}

/* ═══════════════════════ FAQ ═══════════════════════ */

function renderFAQ() {
  document.querySelector("#faqList").innerHTML = faqItems
    .map((item, i) => `
      <div class="faq-item" id="faq-${i}">
        <button class="faq-question" type="button" aria-expanded="false" aria-controls="faq-answer-${i}">
          <span>${item.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer" id="faq-answer-${i}" role="region">
          <div class="faq-answer-inner">${item.a}</div>
        </div>
      </div>
    `).join("");

  document.querySelector("#faqList").addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-question");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const wasOpen = item.classList.contains("open");
    // Close all others
    document.querySelectorAll(".faq-item.open").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
}

/* ═══════════════════════ 3D TILT EFFECTS ═══════════════════════ */

function init3DEffects() {
  const cards = document.querySelectorAll('.card-3d');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
  });
}

/* ═══════════════════════ CALCULATOR ═══════════════════════ */

function updateCost() {
  const rate = Number(document.querySelector("#modelRate").value);
  const requests = Number(document.querySelector("#requestsPerDay").value);
  const input = Number(document.querySelector("#inputTokens").value);
  const output = Number(document.querySelector("#outputTokens").value);
  const savings = Number(document.querySelector("#cacheSavings").value);
  const grossTokens = requests * (input + output) * 30;
  const netTokens = grossTokens * (1 - savings / 100);
  const cost = (netTokens / 1_000_000) * rate;
  document.querySelector("#savingsOutput").textContent = `${savings}%`;
  document.querySelector("#monthlyCost").textContent = cost.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  document.querySelector("#monthlyTokens").textContent = `${Math.round(netTokens).toLocaleString()} estimated monthly tokens`;
}

/* ═══════════════════════ SCROLL REVEAL ═══════════════════════ */

function initScrollReveal() {
  const sections = document.querySelectorAll(".section, .page-hero");
  sections.forEach((s) => s.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  sections.forEach((s) => observer.observe(s));
}

/* ═══════════════════════ EVENT LISTENERS ═══════════════════════ */

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("hashchange", () => setRoute(routeFromHash()));

document.querySelector("#toolSearch").addEventListener("input", renderTools);
document.querySelector("#categoryFilter").addEventListener("change", renderTools);
document.querySelector("#pricingFilter").addEventListener("change", renderTools);
document.querySelector("#resetFilters").addEventListener("click", () => {
  document.querySelector("#toolSearch").value = "";
  document.querySelector("#categoryFilter").value = "all";
  document.querySelector("#pricingFilter").value = "all";
  renderTools();
});

document.querySelector("#toolGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-detail]");
  if (button) renderToolDetail(button.dataset.detail);
});

document.querySelector("#comparePicker").addEventListener("change", (event) => {
  const checked = document.querySelectorAll("#comparePicker input:checked");
  if (checked.length > 4) event.target.checked = false;
  renderComparison();
});

document.querySelectorAll("#costForm input, #costForm select").forEach((control) => {
  control.addEventListener("input", updateCost);
});

document.querySelectorAll("[data-resource-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-resource-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderResources(button.dataset.resourceFilter);
  });
});

/* ═══════════════════════ INIT ═══════════════════════ */

renderTools();
renderComparePicker();
renderResources();
renderTestimonials();
renderFAQ();
init3DEffects();
updateCost();
setRoute(routeFromHash());
initScrollReveal();

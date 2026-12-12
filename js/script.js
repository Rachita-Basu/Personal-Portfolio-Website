(() => {
  "use strict";

  const STORAGE_KEY = "portfolio_builder_data_v1";

  const SAMPLE_DATA = {
    name: "Rachita Basu",
    role: "Aspiring Data Analyst & Software Developer",
    about:
      "I am an aspiring Data Analyst and Software Developer passionate about turning raw datasets into clear insights and building practical, user-friendly applications. With hands-on experience in Python, SQL, Pandas, Java, and web technologies, I enjoy solving analytical problems and shipping clean code.",
    email: "rachita.basu@example.com",
    linkedin: "https://www.linkedin.com/in/rachita-basu",
    github: "https://github.com/rachita-basu",
    skills: ["Java", "Python", "SQL", "Pandas", "HTML", "CSS", "JavaScript", "GitHub"],
    projects: [
      {
        id: "sample-1",
        name: "Task Management App — TaskFlow",
        description:
          "A cat-themed productivity app that lets users add and edit tasks effortlessly and organize workloads with priority-based sorting.",
        tech: "HTML, CSS, JavaScript",
        demo: "#",
        github: "#"
      },
      {
        id: "sample-2",
        name: "Network Utility Toolkit",
        description:
          "A Python CLI toolkit supporting ping checks, traceroute diagnostics, port scanning, and AI-assisted security analysis.",
        tech: "Python, CLI, Networking, AI Analysis",
        demo: "#",
        github: "#"
      },
      {
        id: "sample-3",
        name: "Data Visualization Dashboard",
        description:
          "A 12-month sales data analysis dashboard highlighting monthly revenue trends, top categories, and key performance metrics.",
        tech: "Python, Pandas, SQL, Charts",
        demo: "#",
        github: "#"
      }
    ]
  };

  const createEmptyState = () => ({
    name: "",
    role: "",
    about: "",
    email: "",
    linkedin: "",
    github: "",
    skills: [],
    projects: []
  });

  // DOM References — Editor Inputs
  const inputName = document.getElementById("input-name");
  const inputRole = document.getElementById("input-role");
  const inputAbout = document.getElementById("input-about");
  const inputEmail = document.getElementById("input-email");
  const inputLinkedin = document.getElementById("input-linkedin");
  const inputGithub = document.getElementById("input-github");

  const inputSkill = document.getElementById("input-skill");
  const addSkillBtn = document.getElementById("add-skill-btn");
  const editorSkillsList = document.getElementById("editor-skills-list");

  const projectAdderForm = document.getElementById("project-adder-form");
  const projName = document.getElementById("proj-name");
  const projTech = document.getElementById("proj-tech");
  const projDesc = document.getElementById("proj-desc");
  const projDemo = document.getElementById("proj-demo");
  const projGithub = document.getElementById("proj-github");
  const projError = document.getElementById("proj-error");
  const editorProjectsList = document.getElementById("editor-projects-list");
  const projectCount = document.getElementById("project-count");

  const saveIndicator = document.getElementById("save-indicator");
  const loadSampleBtn = document.getElementById("load-sample-btn");
  const downloadBtn = document.getElementById("download-portfolio-btn");
  const resetBtn = document.getElementById("reset-portfolio-btn");

  // DOM References — Live Preview
  const sampleNotice = document.getElementById("sample-notice");
  const previewBrand = document.getElementById("preview-brand");
  const previewName = document.getElementById("preview-name");
  const previewRole = document.getElementById("preview-role");
  const previewGithubBtn = document.getElementById("preview-github-btn");
  const previewLinkedinBtn = document.getElementById("preview-linkedin-btn");
  const previewAboutText = document.getElementById("preview-about-text");
  const previewSkillsWrap = document.getElementById("preview-skills-wrap");
  const previewProjectsGrid = document.getElementById("preview-projects-grid");
  const previewEmailLink = document.getElementById("preview-email-link");
  const previewFooterName = document.getElementById("preview-footer-name");
  const previewYear = document.getElementById("preview-year");

  const previewContactForm = document.getElementById("preview-contact-form");
  const pfMsgName = document.getElementById("pf-msg-name");
  const pfMsgEmail = document.getElementById("pf-msg-email");
  const pfMsgBody = document.getElementById("pf-msg-body");
  const previewFormError = document.getElementById("preview-form-error");
  const previewFormThanks = document.getElementById("preview-form-thanks");
  const toastEl = document.getElementById("toast");

  let state = loadState();
  let toastTimer = null;
  let saveTimer = null;

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      return {
        name: typeof parsed.name === "string" ? parsed.name : "",
        role: typeof parsed.role === "string" ? parsed.role : "",
        about: typeof parsed.about === "string" ? parsed.about : "",
        email: typeof parsed.email === "string" ? parsed.email : "",
        linkedin: typeof parsed.linkedin === "string" ? parsed.linkedin : "",
        github: typeof parsed.github === "string" ? parsed.github : "",
        skills: Array.isArray(parsed.skills) ? parsed.skills.filter((s) => typeof s === "string") : [],
        projects: Array.isArray(parsed.projects) ? parsed.projects : []
      };
    } catch {
      return createEmptyState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      flashSaveIndicator();
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function flashSaveIndicator() {
    if (!saveIndicator) return;
    saveIndicator.textContent = "";
    const dot = document.createElement("span");
    dot.className = "save-dot";
    dot.setAttribute("aria-hidden", "true");
    saveIndicator.appendChild(dot);
    saveIndicator.appendChild(document.createTextNode("Saved automatically"));

    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      // Keep steady saved status
    }, 1000);
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function hasAnyUserInput(data) {
    return Boolean(
      data.name.trim() ||
        data.role.trim() ||
        data.about.trim() ||
        data.email.trim() ||
        data.linkedin.trim() ||
        data.github.trim() ||
        data.skills.length > 0 ||
        data.projects.length > 0
    );
  }

  function getActivePreviewData() {
    return hasAnyUserInput(state) ? state : SAMPLE_DATA;
  }

  function sanitizeUrl(url) {
    const trimmed = (url || "").trim();
    if (!trimmed || trimmed === "#") return "#";
    const lower = trimmed.toLowerCase();
    if (lower.startsWith("javascript:") || lower.startsWith("data:") || lower.startsWith("vbscript:")) {
      return "#";
    }
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    return `https://${trimmed}`;
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseTechList(techString) {
    return String(techString || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
  }

  // --------------------------------------------------------------------------
  // Sync Editor Inputs & Editor Lists
  // --------------------------------------------------------------------------

  function syncInputsFromState() {
    inputName.value = state.name;
    inputRole.value = state.role;
    inputAbout.value = state.about;
    inputEmail.value = state.email;
    inputLinkedin.value = state.linkedin;
    inputGithub.value = state.github;
    renderEditorSkills();
    renderEditorProjects();
  }

  function renderEditorSkills() {
    editorSkillsList.innerHTML = "";

    if (state.skills.length === 0) {
      const hint = document.createElement("p");
      hint.className = "editor-empty-hint";
      hint.textContent = "No skills added yet. Type a skill above and click + Add Skill.";
      editorSkillsList.appendChild(hint);
      return;
    }

    state.skills.forEach((skill, index) => {
      const pill = document.createElement("span");
      pill.className = "editor-skill-pill";

      const label = document.createElement("span");
      label.textContent = skill;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "pill-remove-btn";
      removeBtn.setAttribute("aria-label", `Remove ${skill}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        state.skills.splice(index, 1);
        saveState();
        renderEditorSkills();
        renderPreview();
      });

      pill.appendChild(label);
      pill.appendChild(removeBtn);
      editorSkillsList.appendChild(pill);
    });
  }

  function renderEditorProjects() {
    editorProjectsList.innerHTML = "";
    projectCount.textContent = String(state.projects.length);

    if (state.projects.length === 0) {
      const hint = document.createElement("p");
      hint.className = "editor-empty-hint";
      hint.textContent = "No projects added yet. Use the form on the left to add your projects.";
      editorProjectsList.appendChild(hint);
      return;
    }

    state.projects.forEach((project, index) => {
      const item = document.createElement("div");
      item.className = "added-project-item";

      const meta = document.createElement("div");
      meta.className = "added-project-meta";

      const title = document.createElement("h4");
      title.textContent = project.name;

      const tech = document.createElement("p");
      tech.textContent = project.tech ? `Tech: ${project.tech}` : "No tech tags listed";

      meta.appendChild(title);
      meta.appendChild(tech);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-delete-project";
      deleteBtn.textContent = "Delete";
      deleteBtn.setAttribute("aria-label", `Delete project ${project.name}`);
      deleteBtn.addEventListener("click", () => {
        state.projects.splice(index, 1);
        saveState();
        renderEditorProjects();
        renderPreview();
        showToast("Project removed.");
      });

      item.appendChild(meta);
      item.appendChild(deleteBtn);
      editorProjectsList.appendChild(item);
    });
  }

  // --------------------------------------------------------------------------
  // Render Live Preview
  // --------------------------------------------------------------------------

  function configureLinkButton(anchor, rawUrl, emptyLabel) {
    const clean = sanitizeUrl(rawUrl);
    if (clean === "#") {
      anchor.href = "#";
      anchor.classList.add("pf-btn-disabled");
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
      anchor.setAttribute("aria-disabled", "true");
      if (emptyLabel) anchor.title = emptyLabel;
    } else {
      anchor.href = clean;
      anchor.classList.remove("pf-btn-disabled");
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
      anchor.removeAttribute("aria-disabled");
      anchor.removeAttribute("title");
    }
  }

  function renderPreview() {
    const isSample = !hasAnyUserInput(state);
    const data = getActivePreviewData();

    if (sampleNotice) {
      sampleNotice.textContent = isSample
        ? "Showing sample portfolio (Rachita Basu) — type above to customize it with your own details!"
        : "Updating live from your details — ready to download anytime!";
    }

    const displayName = data.name.trim() || "Your Name";
    const displayRole = data.role.trim() || "Your Role / Title";
    const displayAbout =
      data.about.trim() ||
      "Write a short introduction in the 'Your About' box above to introduce yourself to recruiters and visitors.";

    previewBrand.textContent = displayName;
    previewName.textContent = displayName;
    previewRole.textContent = displayRole;
    previewFooterName.textContent = displayName;
    previewAboutText.textContent = displayAbout;

    configureLinkButton(previewGithubBtn, data.github, "Add your GitHub link above to enable this button");
    configureLinkButton(previewLinkedinBtn, data.linkedin, "Add your LinkedIn link above to enable this button");

    // Email
    const cleanEmail = data.email.trim();
    if (cleanEmail) {
      previewEmailLink.textContent = cleanEmail;
      previewEmailLink.href = `mailto:${cleanEmail}`;
    } else {
      previewEmailLink.textContent = "your.email@example.com (add your email above)";
      previewEmailLink.href = "#preview-contact";
    }

    // Skills
    previewSkillsWrap.innerHTML = "";
    if (data.skills.length === 0) {
      const empty = document.createElement("div");
      empty.className = "pf-empty-card";
      empty.textContent = "Your skills will appear here as pills once you add them in Step 2 above.";
      previewSkillsWrap.appendChild(empty);
    } else {
      data.skills.forEach((skill) => {
        const pill = document.createElement("span");
        pill.className = "pf-skill-pill";
        pill.textContent = skill;
        previewSkillsWrap.appendChild(pill);
      });
    }

    // Projects
    previewProjectsGrid.innerHTML = "";
    if (data.projects.length === 0) {
      const empty = document.createElement("div");
      empty.className = "pf-empty-card";
      empty.textContent = "Your projects will appear here as cards once you add them in Step 3 above.";
      previewProjectsGrid.appendChild(empty);
    } else {
      data.projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "pf-project-card";

        const accent = document.createElement("div");
        accent.className = "pf-project-accent";

        const body = document.createElement("div");
        body.className = "pf-project-body";

        const h3 = document.createElement("h3");
        h3.textContent = project.name || "Untitled Project";

        const desc = document.createElement("p");
        desc.className = "pf-project-desc";
        desc.textContent = project.description || "No project description provided.";

        body.appendChild(h3);
        body.appendChild(desc);

        const techItems = parseTechList(project.tech);
        if (techItems.length > 0) {
          const ul = document.createElement("ul");
          ul.className = "pf-tech-list";
          techItems.forEach((t) => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.appendChild(li);
          });
          body.appendChild(ul);
        }

        const actions = document.createElement("div");
        actions.className = "pf-project-actions";

        const demoBtn = document.createElement("a");
        demoBtn.className = "pf-btn pf-btn-purple pf-btn-sm";
        demoBtn.textContent = "Live Demo";
        configureLinkButton(demoBtn, project.demo, "No Live Demo link provided for this project");

        const ghBtn = document.createElement("a");
        ghBtn.className = "pf-btn pf-btn-outline-purple pf-btn-sm";
        ghBtn.textContent = "GitHub";
        configureLinkButton(ghBtn, project.github, "No GitHub link provided for this project");

        actions.appendChild(demoBtn);
        actions.appendChild(ghBtn);
        body.appendChild(actions);

        card.appendChild(accent);
        card.appendChild(body);
        previewProjectsGrid.appendChild(card);
      });
    }
  }

  // --------------------------------------------------------------------------
  // Standalone HTML Export ("Download My Portfolio")
  // --------------------------------------------------------------------------

  function buildStandaloneHtml(data) {
    const name = data.name.trim() || "My Portfolio";
    const role = data.role.trim() || "Portfolio";
    const about =
      data.about.trim() ||
      "Welcome to my personal portfolio website.";
    const email = data.email.trim();
    const githubUrl = sanitizeUrl(data.github);
    const linkedinUrl = sanitizeUrl(data.linkedin);
    const year = new Date().getFullYear();

    const skillsMarkup =
      data.skills.length > 0
        ? data.skills.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("\n          ")
        : `<p class="empty-note">Skills coming soon.</p>`;

    const projectsMarkup =
      data.projects.length > 0
        ? data.projects
            .map((proj) => {
              const techTags = parseTechList(proj.tech)
                .map((t) => `<li>${escapeHtml(t)}</li>`)
                .join("");
              const demoHref = sanitizeUrl(proj.demo);
              const ghHref = sanitizeUrl(proj.github);
              const demoAttrs =
                demoHref === "#"
                  ? `href="#" class="btn btn-purple btn-sm btn-disabled" aria-disabled="true"`
                  : `href="${escapeHtml(demoHref)}" class="btn btn-purple btn-sm" target="_blank" rel="noopener noreferrer"`;
              const ghAttrs =
                ghHref === "#"
                  ? `href="#" class="btn btn-outline-purple btn-sm btn-disabled" aria-disabled="true"`
                  : `href="${escapeHtml(ghHref)}" class="btn btn-outline-purple btn-sm" target="_blank" rel="noopener noreferrer"`;

              return `
          <article class="project-card">
            <div class="project-accent"></div>
            <div class="project-body">
              <h3>${escapeHtml(proj.name)}</h3>
              <p class="project-desc">${escapeHtml(proj.description)}</p>
              ${techTags ? `<ul class="tech-list">${techTags}</ul>` : ""}
              <div class="project-actions">
                <a ${demoAttrs}>Live Demo</a>
                <a ${ghAttrs}>GitHub</a>
              </div>
            </div>
          </article>`;
            })
            .join("\n")
        : `<p class="empty-note">Projects coming soon.</p>`;

    const githubBtnHtml =
      githubUrl === "#"
        ? `<a href="#" class="btn btn-light btn-disabled" aria-disabled="true">View GitHub</a>`
        : `<a href="${escapeHtml(githubUrl)}" class="btn btn-light" target="_blank" rel="noopener noreferrer">View GitHub</a>`;

    const linkedinBtnHtml =
      linkedinUrl === "#"
        ? `<a href="#" class="btn btn-outline-light btn-disabled" aria-disabled="true">View LinkedIn</a>`
        : `<a href="${escapeHtml(linkedinUrl)}" class="btn btn-outline-light" target="_blank" rel="noopener noreferrer">View LinkedIn</a>`;

    const emailHtml = email
      ? `<a href="mailto:${escapeHtml(email)}" class="email-link">${escapeHtml(email)}</a>`
      : `<span class="email-link">Contact via the form</span>`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(name)} | ${escapeHtml(role)}</title>
  <style>
    :root {
      --purple-900: #4c1d95;
      --purple-700: #6d28d9;
      --purple-600: #7c3aed;
      --purple-500: #9333ea;
      --purple-100: #f3e8ff;
      --purple-50: #faf5ff;
      --text: #1e1b4b;
      --muted: #4b5563;
      --border: #e9d5ff;
    }
    *, *::before, *::after { box-sizing: border-box; }
    [hidden] { display: none !important; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: var(--text);
      background: #ffffff;
      line-height: 1.6;
    }
    .container { width: min(1080px, 100% - 2rem); margin-inline: auto; }
    header.hero-header {
      background: linear-gradient(135deg, #4c1d95 0%, #6d28d9 52%, #9333ea 100%);
      color: #ffffff;
      padding: 1.5rem 0 4.5rem;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding-bottom: 2.75rem;
    }
    .brand { font-size: 1.15rem; font-weight: 800; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 1.35rem; }
    .nav-links a { color: rgba(255,255,255,0.9); text-decoration: none; font-weight: 500; }
    .nav-links a:hover { color: #ffffff; text-decoration: underline; }
    .pill {
      display: inline-block;
      padding: 0.35rem 0.9rem;
      border-radius: 999px;
      background: rgba(255,255,255,0.16);
      border: 1px solid rgba(255,255,255,0.28);
      font-size: 0.82rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    h1 { font-size: clamp(2.15rem, 5vw, 3.35rem); margin: 0 0 0.5rem; line-height: 1.15; }
    .role { font-size: clamp(1.1rem, 2.2vw, 1.4rem); color: #ede9fe; margin: 0 0 1.75rem; }
    .hero-buttons { display: flex; flex-wrap: wrap; gap: 0.85rem; }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.78rem 1.4rem;
      border-radius: 10px;
      font-size: 0.95rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }
    .btn-light { background: #ffffff; color: var(--purple-900); }
    .btn-outline-light { background: rgba(255,255,255,0.12); color: #ffffff; border: 1.5px solid rgba(255,255,255,0.55); }
    .btn-purple { border: none; background: linear-gradient(135deg, var(--purple-700), var(--purple-500)); color: #ffffff; }
    .btn-outline-purple { background: transparent; color: var(--purple-700); border: 1.5px solid #c4b5fd; }
    .btn-sm { padding: 0.58rem 1rem; font-size: 0.88rem; flex: 1; }
    .btn-full { width: 100%; }
    .btn-disabled { opacity: 0.55; pointer-events: none; }
    section { padding: 4rem 0; }
    section.alt { background: var(--purple-50); }
    .eyebrow {
      display: inline-block;
      color: var(--purple-700);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.35rem;
    }
    h2 { font-size: clamp(1.55rem, 3vw, 2.05rem); margin: 0 0 1.5rem; }
    .about-card {
      background: var(--purple-50);
      border: 1px solid var(--border);
      border-left: 5px solid var(--purple-600);
      border-radius: 12px;
      padding: 1.65rem;
    }
    .about-card p { margin: 0; font-size: 1.04rem; line-height: 1.78; color: #374151; white-space: pre-line; }
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .skill-pill {
      padding: 0.58rem 1.15rem;
      border-radius: 999px;
      background: #ffffff;
      border: 1.5px solid #d8b4fe;
      color: var(--purple-900);
      font-weight: 600;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 1.5rem;
    }
    .project-card {
      display: flex;
      flex-direction: column;
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 10px 28px rgba(76, 29, 149, 0.1);
    }
    .project-accent { height: 8px; background: linear-gradient(90deg, var(--purple-700), var(--purple-500)); }
    .project-body { display: flex; flex-direction: column; flex: 1; padding: 1.45rem; }
    .project-body h3 { margin: 0 0 0.65rem; font-size: 1.2rem; }
    .project-desc { color: var(--muted); font-size: 0.95rem; margin: 0 0 1.15rem; flex: 1; }
    .tech-list { display: flex; flex-wrap: wrap; gap: 0.45rem; list-style: none; padding: 0; margin: 0 0 1.25rem; }
    .tech-list li {
      padding: 0.26rem 0.68rem;
      border-radius: 999px;
      background: var(--purple-100);
      color: var(--purple-900);
      font-size: 0.78rem;
      font-weight: 600;
    }
    .project-actions { display: flex; gap: 0.65rem; }
    .contact-grid {
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
      gap: 1.85rem;
      align-items: start;
    }
    .email-box {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1rem 1.2rem;
    }
    .email-label {
      display: block;
      font-size: 0.78rem;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--purple-700);
      margin-bottom: 0.25rem;
    }
    .email-link { color: var(--text); font-weight: 600; text-decoration: none; word-break: break-word; }
    .contact-form {
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 1.5rem;
      box-shadow: 0 10px 28px rgba(76, 29, 149, 0.1);
    }
    .form-group { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1rem; }
    .form-group label { font-size: 0.9rem; font-weight: 600; }
    .form-group input, .form-group textarea {
      width: 100%;
      padding: 0.72rem 0.9rem;
      border: 1.5px solid #ddd6fe;
      border-radius: 8px;
      font: inherit;
    }
    .form-error { margin: 0.85rem 0 0; color: #dc2626; font-weight: 600; font-size: 0.9rem; }
    .form-thanks {
      margin-top: 1rem;
      padding: 0.95rem 1.05rem;
      border-radius: 8px;
      background: #ecfdf5;
      border: 1px solid #86efac;
      color: #166534;
    }
    footer {
      background: var(--purple-900);
      color: #ede9fe;
      text-align: center;
      padding: 1.4rem 0;
      font-size: 0.9rem;
    }
    footer p { margin: 0; }
    @media (max-width: 820px) { .contact-grid { grid-template-columns: 1fr; } }
    @media (max-width: 600px) { .hero-buttons, .project-actions { flex-direction: column; } }
  </style>
</head>
<body>
  <header class="hero-header">
    <div class="container">
      <nav>
        <span class="brand">${escapeHtml(name)}</span>
        <div class="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <span class="pill">Portfolio</span>
      <h1>${escapeHtml(name)}</h1>
      <p class="role">${escapeHtml(role)}</p>
      <div class="hero-buttons">
        ${githubBtnHtml}
        ${linkedinBtnHtml}
      </div>
    </div>
  </header>

  <main>
    <section id="about">
      <div class="container">
        <span class="eyebrow">Introduction</span>
        <h2>About Me</h2>
        <div class="about-card">
          <p>${escapeHtml(about)}</p>
        </div>
      </div>
    </section>

    <section id="skills" class="alt">
      <div class="container">
        <span class="eyebrow">Capabilities</span>
        <h2>Skills</h2>
        <div class="skills-wrap">
          ${skillsMarkup}
        </div>
      </div>
    </section>

    <section id="projects">
      <div class="container">
        <span class="eyebrow">Portfolio Work</span>
        <h2>Projects</h2>
        <div class="projects-grid">
          ${projectsMarkup}
        </div>
      </div>
    </section>

    <section id="contact" class="alt">
      <div class="container">
        <span class="eyebrow">Get In Touch</span>
        <h2>Contact</h2>
        <div class="contact-grid">
          <div>
            <h3>Let's Connect</h3>
            <p>Interested in working together or discussing a role? Reach out directly by email or send a message using the form.</p>
            <div class="email-box">
              <span class="email-label">Email</span>
              ${emailHtml}
            </div>
          </div>
          <form class="contact-form" id="contact-form" novalidate>
            <div class="form-group">
              <label for="c-name">Your Name</label>
              <input type="text" id="c-name" placeholder="Enter your name" required />
            </div>
            <div class="form-group">
              <label for="c-email">Your Email</label>
              <input type="email" id="c-email" placeholder="you@company.com" required />
            </div>
            <div class="form-group">
              <label for="c-msg">Message</label>
              <textarea id="c-msg" rows="4" placeholder="Write your message here..." required></textarea>
            </div>
            <button type="submit" class="btn btn-purple btn-full">Send Message</button>
            <p class="form-error" id="c-error" hidden></p>
            <div class="form-thanks" id="c-thanks" hidden>
              <strong>Thank you!</strong> Your message has been sent. I will get back to you soon.
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <p>&copy; ${year} ${escapeHtml(name)}.</p>
    </div>
  </footer>

  <script>
    (function () {
      var form = document.getElementById("contact-form");
      var err = document.getElementById("c-error");
      var thanks = document.getElementById("c-thanks");
      if (!form) return;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var n = document.getElementById("c-name").value.trim();
        var em = document.getElementById("c-email").value.trim();
        var m = document.getElementById("c-msg").value.trim();
        err.hidden = true;
        thanks.hidden = true;
        if (!n || !em || !m) {
          err.textContent = "Please fill in your name, email, and message.";
          err.hidden = false;
          return;
        }
        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)) {
          err.textContent = "Please enter a valid email address.";
          err.hidden = false;
          return;
        }
        form.reset();
        thanks.hidden = false;
      });
    })();
  </script>
</body>
</html>`;
  }

  function downloadPortfolioFile() {
    const data = getActivePreviewData();
    const html = buildStandaloneHtml(data);
    const slugBase = (data.name.trim() || "my-portfolio")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const filename = `${slugBase || "my"}-portfolio.html`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast(`Downloaded ${filename}! Ready to open or upload to GitHub Pages.`);
  }

  // --------------------------------------------------------------------------
  // Event Listeners
  // --------------------------------------------------------------------------

  function bindField(inputEl, key) {
    inputEl.addEventListener("input", () => {
      state[key] = inputEl.value;
      saveState();
      renderPreview();
    });
  }

  bindField(inputName, "name");
  bindField(inputRole, "role");
  bindField(inputAbout, "about");
  bindField(inputEmail, "email");
  bindField(inputLinkedin, "linkedin");
  bindField(inputGithub, "github");

  function handleAddSkill() {
    const raw = inputSkill.value.trim();
    if (!raw) return;

    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    let addedCount = 0;
    parts.forEach((skill) => {
      const exists = state.skills.some((s) => s.toLowerCase() === skill.toLowerCase());
      if (!exists) {
        state.skills.push(skill);
        addedCount += 1;
      }
    });

    inputSkill.value = "";
    inputSkill.focus();

    if (addedCount > 0) {
      saveState();
      renderEditorSkills();
      renderPreview();
    } else {
      showToast("That skill is already in your list.");
    }
  }

  addSkillBtn.addEventListener("click", handleAddSkill);
  inputSkill.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  });

  projectAdderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    projError.hidden = true;

    const name = projName.value.trim();
    const description = projDesc.value.trim();
    const tech = projTech.value.trim();
    const demo = projDemo.value.trim();
    const github = projGithub.value.trim();

    if (!name || !description) {
      projError.textContent = "Please enter at least a Project Name and Description.";
      projError.hidden = false;
      return;
    }

    state.projects.push({
      id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      description,
      tech,
      demo,
      github
    });

    projectAdderForm.reset();
    saveState();
    renderEditorProjects();
    renderPreview();
    showToast(`Added "${name}" to your portfolio!`);
  });

  loadSampleBtn.addEventListener("click", () => {
    state = {
      ...SAMPLE_DATA,
      skills: [...SAMPLE_DATA.skills],
      projects: SAMPLE_DATA.projects.map((p) => ({ ...p }))
    };
    saveState();
    syncInputsFromState();
    renderPreview();
    showToast("Sample portfolio loaded into inputs — feel free to edit anything!");
  });

  resetBtn.addEventListener("click", () => {
    state = createEmptyState();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    projectAdderForm.reset();
    projError.hidden = true;
    inputSkill.value = "";
    syncInputsFromState();
    renderPreview();
    showToast("All fields cleared! Start typing to build your own portfolio.");
  });

  downloadBtn.addEventListener("click", downloadPortfolioFile);

  // Live Preview Contact Form
  previewContactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    previewFormError.hidden = true;
    previewFormThanks.hidden = true;

    const nameVal = pfMsgName.value.trim();
    const emailVal = pfMsgEmail.value.trim();
    const bodyVal = pfMsgBody.value.trim();

    if (!nameVal || !emailVal || !bodyVal) {
      previewFormError.textContent = "Please fill in your name, email, and message.";
      previewFormError.hidden = false;
      return;
    }

    if (!isValidEmail(emailVal)) {
      previewFormError.textContent = "Please enter a valid email address.";
      previewFormError.hidden = false;
      return;
    }

    previewContactForm.reset();
    previewFormThanks.hidden = false;
  });

  // --------------------------------------------------------------------------
  // Initialize
  // --------------------------------------------------------------------------

  if (previewYear) {
    previewYear.textContent = String(new Date().getFullYear());
  }

  syncInputsFromState();
  renderPreview();
})();

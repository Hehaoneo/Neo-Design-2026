const languageStorageKey = "neo-design-2026-language";
let projectLang = localStorage.getItem(languageStorageKey) === "en" ? "en" : "zh";

const projectRoot = document.querySelector("#projectRoot");
const langButton = document.querySelector("[data-project-lang-toggle]");
const params = new URLSearchParams(window.location.search);
const currentId = params.get("id") || portfolioProjects[0].id;
const project = portfolioProjects.find((item) => item.id === currentId);

function imagePath(projectItem, index) {
  return `${projectItem.imageDir}/${String(index + 1).padStart(2, "0")}.jpg`;
}

function localize(projectItem, key) {
  if (projectLang === "en") {
    return projectItem[`${key}En`] || projectItem[key];
  }
  return projectItem[key];
}

function renderMissingProject() {
  const isEnglish = projectLang === "en";
  document.title = isEnglish ? "Project Not Found" : "项目未找到";
  projectRoot.innerHTML = `
    <section class="project-hero">
      <p class="eyebrow">Project not found</p>
      <h1>${isEnglish ? "Project not found" : "未找到对应项目"}</h1>
      <p class="hero-text">${isEnglish ? "Open a project from the portfolio homepage." : "请从首页作品集卡片进入项目详情。"}</p>
      <div class="hero-actions">
        <a class="button primary" href="./index.html#work">${isEnglish ? "Back to Portfolio" : "返回作品集"}</a>
      </div>
    </section>
  `;
}

function renderProject() {
  const isEnglish = projectLang === "en";
  const brand = document.querySelector("[data-project-brand]");
  const homeLink = document.querySelector("[data-project-home-link]");
  brand.textContent = isEnglish ? "Hao He Portfolio" : "何浩作品集";
  homeLink.textContent = isEnglish ? "Back to Home" : "返回首页";
  homeLink.setAttribute("aria-label", isEnglish ? "Back to portfolio homepage" : "返回作品集首页");
  document.documentElement.lang = isEnglish ? "en" : "zh-CN";
  langButton.textContent = isEnglish ? "中" : "EN";

  if (!project) {
    renderMissingProject();
    return;
  }

  const title = localize(project, "title");
  const type = localize(project, "type");
  const platform = localize(project, "platform");
  const summary = localize(project, "summary");
  const tags = projectLang === "en" ? project.tagsEn : project.tags;
  const facts = projectLang === "en" ? project.factsEn : project.facts;
  const detailPoints = projectLang === "en" ? project.detailPointsEn : project.detailPoints;

  document.title = isEnglish ? `${title} - Hao He Portfolio` : `${title} - 何浩作品集`;

  projectRoot.innerHTML = `
    <section class="project-hero">
      <div class="project-hero-copy">
        <p class="eyebrow">${type}</p>
        <h1>${title}</h1>
        <p class="hero-text">${summary}</p>
        <div class="tags project-tags">
          ${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </div>
      ${
        project.projectBackground || project.coreChallenge || project.resultMetrics || project.methodAssets
          ? `
      <div class="project-info-card">
        ${project.projectBackground ? `
        <div class="project-info-item">
          <h3>${projectLang === "en" ? "Project Background" : "背景介绍"}</h3>
          <p>${localize(project, "projectBackground")}</p>
        </div>
        ` : ""}
        ${project.coreChallenge ? `
        <div class="project-info-item">
          <h3>${projectLang === "en" ? "Core Challenge" : "核心问题"}</h3>
          <p>${localize(project, "coreChallenge")}</p>
        </div>
        ` : ""}
        ${project.resultMetrics ? `
        <div class="project-info-item">
          <h3>${projectLang === "en" ? "Result Metrics" : "结果指标"}</h3>
          <p>${localize(project, "resultMetrics")}</p>
        </div>
        ` : ""}
        ${project.methodAssets ? `
        <div class="project-info-item">
          <h3>${projectLang === "en" ? "Method Assets" : "方法沉淀"}</h3>
          <p>${localize(project, "methodAssets")}</p>
        </div>
        ` : ""}
      </div>
          `
          : `
      <div class="project-cover-card">
        <img src="${imagePath(project, 0)}" alt="${title} cover" />
      </div>
          `
      }
    </section>

    <section class="section project-gallery-section" id="gallery" aria-label="Project image gallery">
      <div class="section-heading">
        <p class="eyebrow">${projectLang === "en" ? "Design Project Summary" : "DESIGN PROJECT SUMMARY"}</p>
        <h2>${projectLang === "en" ? "Design Summary" : "设计总结"}</h2>
      </div>
      <div class="project-gallery">
        ${Array.from({ length: project.imageCount }, (_, index) => {
          const number = String(index + 1).padStart(2, "0");
          return `
            <figure class="project-image-frame">
              <img loading="lazy" src="${imagePath(project, index)}" alt="${title} image ${number}" />
              <figcaption>${title} / ${number}</figcaption>
            </figure>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

langButton.addEventListener("click", () => {
  projectLang = projectLang === "zh" ? "en" : "zh";
  localStorage.setItem(languageStorageKey, projectLang);
  renderProject();
});

renderProject();

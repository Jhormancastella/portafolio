import { getProfile, listRecords } from './modules/portfolio-data.js';
import { loadThemePreference, initTheme, matrixColor } from './modules/theme.js';
import { applyLang, initLanguage, currentLang } from './modules/language.js';
import { initMatrix } from './modules/matrix.js';
import { initCarousel } from './modules/carousel.js';
import { renderProfile, renderHeroImages, renderSkills, renderProjects, renderAboutTexts } from './modules/render.js';
import { initUI } from './modules/ui.js';
import { initScrollAnimations } from './modules/scroll-animations.js';

async function loadPortfolioData() {
  const grid = document.querySelector('.portfolio-grid');
  if (grid) {
    grid.innerHTML = `
      <div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-content"><div class="skeleton-text"></div><div class="skeleton-text skeleton-text-short"></div></div></div>
      <div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-content"><div class="skeleton-text"></div><div class="skeleton-text skeleton-text-short"></div></div></div>
      <div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-content"><div class="skeleton-text"></div><div class="skeleton-text skeleton-text-short"></div></div></div>
      <div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-content"><div class="skeleton-text"></div><div class="skeleton-text skeleton-text-short"></div></div></div>
    `;
  }

  try {
    const [profile, heroImages, skills, projects, aboutTexts] = await Promise.all([
      getProfile(),
      listRecords('hero_images', { activeOnly: true }),
      listRecords('skills', { activeOnly: true }),
      listRecords('projects', { activeOnly: true }),
      listRecords('about_texts', { activeOnly: true })
    ]);

    if (profile) renderProfile(profile);
    renderHeroImages(heroImages);
    renderSkills(skills);
    renderProjects(projects);
    renderAboutTexts(aboutTexts);

  } catch (err) {
    console.error('Error cargando datos de Firestore:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadThemePreference();
  loadPortfolioData();
  initMatrix(() => matrixColor);
  initTheme();
  initLanguage();
  initCarousel();
  initUI();
  initScrollAnimations();
  applyLang(currentLang);
});

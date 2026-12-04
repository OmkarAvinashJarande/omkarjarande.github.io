const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.topbar nav');
const stages = [...document.querySelectorAll('.visual-stage')];
let frameRequested = false;

function updateScenes() {
  const headerHeight = document.querySelector('.topbar').getBoundingClientRect().height + 10;

  stages.forEach((stage) => {
    const panel = stage.querySelector('.visual-panel');
    const rect = stage.getBoundingClientRect();
    const travel = Math.max(stage.offsetHeight - panel.offsetHeight - headerHeight, 1);
    const progress = Math.min(1, Math.max(0, (headerHeight - rect.top) / travel));
    stage.style.setProperty('--progress', progress.toFixed(3));
    const startScale = window.matchMedia('(max-width: 760px)').matches ? 1.1 : 1.12;
    stage.style.setProperty('--scene-scale', (startScale - progress * (startScale - 1)).toFixed(3));
  });
  frameRequested = false;
}

function requestSceneUpdate() {
  if (!frameRequested) {
    frameRequested = true;
    window.requestAnimationFrame(updateScenes);
  }
}

window.addEventListener('scroll', requestSceneUpdate, { passive: true });
window.addEventListener('resize', requestSceneUpdate);
window.addEventListener('load', requestSceneUpdate);
requestSceneUpdate();

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.textContent = 'Menu';
  });
});

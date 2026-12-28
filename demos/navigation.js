// App-owned current-location enhancement; native links need no controller.
// This never focuses a target or scrolls the page and is not part of bds.js.
export function enhanceSectionNavigation() {
  const links = [...document.querySelectorAll('[data-demo-navigation] a[href^="#"]')];
  const initial = links.find((link) => link.hasAttribute('aria-current'));
  const update = () => {
    const selected = location.hash ? links.find((link) => link.hash === location.hash) : initial;
    for (const link of links) {
      if (link === selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  window.addEventListener('hashchange', update);
  update();
}

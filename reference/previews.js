// Reference-only: let same-origin examples show their natural content height.
// This is not part of the application kit or required by any component.
for (const frame of document.querySelectorAll('iframe[data-auto-size]')) {
  let observer;
  const connect = () => {
    observer?.disconnect();
    try {
      const body = frame.contentDocument?.body;
      if (!body) return;
      const resize = () => {
        const height = Math.ceil(body.getBoundingClientRect().height) + 2;
        frame.style.height = `${Math.min(1600, Math.max(Number(frame.dataset.autoSize), height))}px`;
      };
      observer = new ResizeObserver(resize);
      observer.observe(body);
      resize();
    } catch {
      /* A user may navigate an example to another origin. */
    }
  };
  frame.addEventListener('load', connect);
  if (frame.contentDocument?.readyState === 'complete') connect();
}

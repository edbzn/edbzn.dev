// Swaps the placeholder of an embed (see src/markdown/embed-render.js) for its
// iframe, once the reader asks for it.
document.addEventListener('click', (event) => {
  const embed = event.target.closest?.('[data-embed-load]')?.closest('.embed');
  if (!embed) return;

  const { src, title, allow, sandbox } = embed.dataset;
  const iframe = document.createElement('iframe');
  iframe.title = title;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  if (allow) iframe.allow = allow;
  if (sandbox) iframe.setAttribute('sandbox', sandbox);
  iframe.src = src;
  embed.replaceChildren(iframe);
  // The focused button is gone: keep keyboard users where they were
  iframe.focus();
});

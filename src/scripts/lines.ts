/*
 * Reveal: parte los textos [data-lines] en las líneas que el navegador ya calculó, para que cada una
 * suba desde su propio borde al hacer scroll. El movimiento vive en global.css (.line); aquí solo se mide.
 * Sin JS, sin soporte de animation-timeline o con movimiento reducido, el texto queda completo y quieto.
 */
const canAnimate =
  CSS.supports('animation-timeline: view()') && matchMedia('(prefers-reduced-motion: no-preference)').matches;

function split(el: HTMLElement) {
  const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  el.textContent = text;
  const node = el.firstChild;
  if (!node) return;

  const lines: string[] = [];
  const range = document.createRange();
  let lastTop: number | undefined;
  for (const { 0: word, index } of text.matchAll(/\S+/g)) {
    range.setStart(node, index);
    range.setEnd(node, index + 1);
    const { top } = range.getBoundingClientRect();
    if (lastTop === undefined || Math.abs(top - lastTop) > 4) lines.push(word);
    else lines[lines.length - 1] += ` ${word}`;
    lastTop = top;
  }

  el.replaceChildren(
    ...lines.map((line) => {
      const outer = document.createElement('span');
      const inner = document.createElement('span');
      outer.className = 'line';
      // El espacio final conserva la separación entre palabras al copiar y para lectores de pantalla
      inner.textContent = `${line} `;
      outer.append(inner);
      return outer;
    }),
  );
}

if (canAnimate) {
  // Medir con Geist ya cargada: con la fuente del sistema los cortes de línea serían otros
  await document.fonts.ready;
  const widths = new WeakMap<Element, number>();
  const observer = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      if (widths.get(target) === contentRect.width) continue;
      widths.set(target, contentRect.width);
      split(target as HTMLElement);
    }
  });
  document.querySelectorAll<HTMLElement>('[data-lines]').forEach((el) => observer.observe(el));
}

export {};

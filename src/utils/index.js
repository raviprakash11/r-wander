export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const asset = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasFinePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion();
export const pad = (n) => String(n).padStart(2, '0');
export const viewProgress = (el) => clamp((innerHeight - el.getBoundingClientRect().top) / (innerHeight + el.offsetHeight));

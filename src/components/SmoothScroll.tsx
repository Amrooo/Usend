export function useLenis() {
  const scrollTo = (target: string | number | HTMLElement, _options?: any) => {
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el && 'scrollIntoView' in el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { scrollTo };
}

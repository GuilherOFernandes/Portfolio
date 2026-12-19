export function canAnimate(element: HTMLElement): boolean {
  return (
    typeof element.animate === 'function' &&
    element.ownerDocument.defaultView?.matchMedia?.('(prefers-reduced-motion: no-preference)')
      .matches === true
  );
}

export function animateHeight(element: HTMLElement, previousHeight: number): Animation | undefined {
  const height = element.getBoundingClientRect().height;
  if (Math.abs(previousHeight - height) < 1 || !canAnimate(element)) return;

  const clipPath = 'inset(-8px -8px 0)';
  return element.animate(
    [
      { height: `${previousHeight}px`, clipPath },
      { height: `${height}px`, clipPath },
    ],
    { duration: 320, easing: 'ease-in-out' },
  );
}

export function animateCollapse(element: HTMLElement): Animation {
  return element.animate(
    [
      { height: `${element.offsetHeight}px`, opacity: 1 },
      { opacity: 0, offset: 0.65 },
      { height: '0px', opacity: 0, marginBlockStart: '0px' },
    ],
    { duration: 400, easing: 'ease-in-out', fill: 'forwards' },
  );
}

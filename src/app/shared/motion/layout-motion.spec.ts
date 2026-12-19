import { animateCollapse, animateHeight, canAnimate } from './layout-motion';

describe('layout motion', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('respeita movimento reduzido mesmo quando a API de animação está disponível', () => {
    const element = document.createElement('div');
    const animate = vi.fn();
    Object.defineProperty(element, 'animate', { value: animate });
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false })),
    );

    expect(canAnimate(element)).toBe(false);
    expect(animateHeight(element, 100)).toBeUndefined();
    expect(animate).not.toHaveBeenCalled();
  });

  it('anima uma mudança de altura e ignora diferenças menores que um pixel', () => {
    const element = document.createElement('div');
    const animate = vi.fn();
    Object.defineProperty(element, 'animate', { value: animate });
    element.getBoundingClientRect = () => new DOMRect(0, 0, 300, 160);
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true })),
    );

    expect(animateHeight(element, 159.5)).toBeUndefined();
    expect(animate).not.toHaveBeenCalled();
    animateHeight(element, 100);
    expect(animate).toHaveBeenCalledOnce();
    expect(animate).toHaveBeenCalledWith(
      [expect.objectContaining({ height: '100px' }), expect.objectContaining({ height: '160px' })],
      expect.objectContaining({ duration: 320 }),
    );
  });

  it('recolhe a altura e a margem da etapa no reinício', () => {
    const element = document.createElement('div');
    const animate = vi.fn();
    Object.defineProperties(element, {
      animate: { value: animate },
      offsetHeight: { value: 180 },
    });

    animateCollapse(element);
    expect(animate).toHaveBeenCalledWith(
      [
        expect.objectContaining({ height: '180px', opacity: 1 }),
        expect.objectContaining({ opacity: 0 }),
        expect.objectContaining({ height: '0px', marginBlockStart: '0px' }),
      ],
      expect.objectContaining({ duration: 400 }),
    );
  });
});

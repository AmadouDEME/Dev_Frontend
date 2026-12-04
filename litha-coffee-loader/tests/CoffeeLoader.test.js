import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { CoffeeLoader, LITHA_TAG_NAME } from '../src/index.js';

describe('CoffeeLoader', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = '';
    document.body.style.overflow = '';
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
    document.body.style.overflow = '';
  });

  it('does not crash if stop() is called before start()', () => {
    const loader = new CoffeeLoader();
    expect(() => loader.stop()).not.toThrow();
    expect(document.querySelectorAll(LITHA_TAG_NAME)).toHaveLength(0);
  });

  it('creates a single modal even when start() is called twice', () => {
    const loader = new CoffeeLoader({ drink: 'espresso' });
    loader.start();
    loader.start({ drink: 'cappuccino' });

    const elements = document.querySelectorAll(LITHA_TAG_NAME);
    expect(elements).toHaveLength(1);

    const overlay = elements[0].shadowRoot.querySelector('.litha-overlay');
    expect(overlay.getAttribute('data-open')).toBe('true');
    expect(overlay.getAttribute('data-drink')).toBe('cappuccino');
    expect(document.body.style.overflow).toBe('hidden');

    loader.destroy();
    expect(document.body.style.overflow).toBe('');
  });

  it('clamps progress and auto-completes at 100%', () => {
    const onClose = vi.fn();
    const loader = new CoffeeLoader({ readyDelay: 300, onClose });
    loader.start({ determinate: true });

    const el = document.querySelector(LITHA_TAG_NAME);
    const bar = el.shadowRoot.querySelector('[role="progressbar"]');
    const overlay = el.shadowRoot.querySelector('.litha-overlay');

    loader.setProgress(-20);
    expect(bar.getAttribute('aria-valuenow')).toBe('0');

    loader.setProgress(55);
    expect(bar.getAttribute('aria-valuenow')).toBe('55');

    loader.setProgress(150);
    expect(bar.getAttribute('aria-valuenow')).toBe('100');
    expect(overlay.getAttribute('data-state')).toBe('ready');

    vi.advanceTimersByTime(320);
    expect(overlay.getAttribute('data-open')).toBe('false');
    expect(onClose).toHaveBeenCalledWith('complete');

    loader.destroy();
  });

  it('completes cleanly on stop() in indeterminate mode', () => {
    const loader = new CoffeeLoader({ readyDelay: 250 });
    loader.start();

    const el = document.querySelector(LITHA_TAG_NAME);
    const overlay = el.shadowRoot.querySelector('.litha-overlay');
    expect(overlay.getAttribute('data-mode')).toBe('indeterminate');
    expect(overlay.getAttribute('data-state')).toBe('brewing');

    loader.stop();
    expect(overlay.getAttribute('data-state')).toBe('ready');

    vi.advanceTimersByTime(260);
    expect(overlay.getAttribute('data-open')).toBe('false');

    loader.destroy();
  });

  it('exposes accessible dialog, live region, and reduced-motion attributes', () => {
    const loader = new CoffeeLoader({ reducedMotion: true });
    loader.start();

    const el = document.querySelector(LITHA_TAG_NAME);
    const dialog = el.shadowRoot.querySelector('[role="dialog"]');
    const liveRegion = el.shadowRoot.querySelector('[aria-live="polite"]');
    const overlay = el.shadowRoot.querySelector('.litha-overlay');

    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(liveRegion).not.toBeNull();
    expect(overlay.getAttribute('data-reduced-motion')).toBe('true');

    loader.destroy();
  });
});

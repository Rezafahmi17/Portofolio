import { useEffect, useRef, useState } from 'react';

/**
 * MaskTextReveal — Editorial clip-mask text reveal animation.
 *
 * Modes:
 * - "line"    : Single line/node clipped inside an overflow-hidden mask, sliding upward smoothly.
 * - "words"   : Splits string text by words; each word rises out of its own mask with stagger.
 * - "chars"   : Splits string text by characters (ideal for monumental display banners).
 * - "curtain" : Accent ink wipe sweeps across and reveals the text beneath it.
 *
 * Trigger:
 * - trigger="scroll" (default) observes viewport intersection once.
 * - trigger={boolean} controls visibility manually (great for synchronizing Hero after preloader).
 */
export default function MaskTextReveal({
  children,
  text,
  mode = 'line',
  delay = 0,
  stagger = 48,
  duration = 820,
  skew = 2.5,
  curtainColor = '#FF3B00',
  trigger = 'scroll',
  className = '',
  as: Component = 'span',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return undefined;
    }

    if (typeof trigger === 'boolean') {
      if (trigger) setShown(true);
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger]);

  const content = text ?? (typeof children === 'string' ? children : null);
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

  if (mode === 'curtain') {
    return (
      <Component
        ref={ref}
        className={`relative inline-block overflow-hidden align-bottom ${className}`}
      >
        <span
          className="inline-block"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18%, 0)',
            transition: `opacity ${Math.round(duration * 0.55)}ms ${ease} ${delay + 180}ms, transform ${duration}ms ${ease} ${delay + 120}ms`,
          }}
        >
          {children ?? content}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundColor: curtainColor,
            transformOrigin: shown ? 'right center' : 'left center',
            transform: shown ? 'scaleX(0)' : 'scaleX(1)',
            transition: `transform ${duration}ms ${ease} ${delay}ms`,
            opacity: shown ? 0.95 : 0,
            animation: shown
              ? `mask-curtain-sweep ${duration}ms ${ease} ${delay}ms forwards`
              : 'none',
          }}
        />
      </Component>
    );
  }

  if (mode === 'words' && typeof content === 'string') {
    const words = content.split(' ');
    return (
      <Component ref={ref} className={`inline ${className}`}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom"
            style={{ paddingBottom: '0.14em', marginBottom: '-0.14em' }}
          >
            <span
              className="inline-block will-change-transform"
              style={{
                transform: shown
                  ? 'translate3d(0, 0%, 0) rotate(0deg)'
                  : `translate3d(0, 114%, 0) rotate(${skew}deg)`,
                opacity: shown ? 1 : 0.01,
                transition: `transform ${duration}ms ${ease} ${delay + idx * stagger}ms, opacity ${Math.round(duration * 0.6)}ms ease ${delay + idx * stagger}ms`,
              }}
            >
              {word}
              {idx < words.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        ))}
      </Component>
    );
  }

  if (mode === 'chars' && typeof content === 'string') {
    const chars = Array.from(content);
    return (
      <Component ref={ref} className={`inline-flex justify-center overflow-hidden ${className}`}>
        {chars.map((ch, idx) => (
          <span
            key={`${ch}-${idx}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <span
              className="inline-block will-change-transform"
              style={{
                transform: shown
                  ? 'translate3d(0, 0%, 0)'
                  : 'translate3d(0, 108%, 0)',
                opacity: shown ? 1 : 0,
                transition: `transform ${duration}ms ${ease} ${delay + idx * stagger}ms, opacity ${Math.round(duration * 0.5)}ms ease ${delay + idx * stagger}ms`,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          </span>
        ))}
      </Component>
    );
  }

  // Default: mode="line"
  return (
    <Component
      ref={ref}
      className={`inline-block overflow-hidden align-bottom ${className}`}
      style={{ paddingBottom: '0.16em', marginBottom: '-0.16em' }}
    >
      <span
        className="inline-block will-change-transform"
        style={{
          transform: shown
            ? 'translate3d(0, 0%, 0) rotate(0deg)'
            : `translate3d(0, 112%, 0) rotate(${skew}deg)`,
          opacity: shown ? 1 : 0.01,
          transition: `transform ${duration}ms ${ease} ${delay}ms, opacity ${Math.round(duration * 0.55)}ms ease ${delay}ms`,
        }}
      >
        {children ?? content}
      </span>
    </Component>
  );
}

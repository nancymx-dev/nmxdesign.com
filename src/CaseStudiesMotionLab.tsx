import { useEffect, useRef } from 'react';
import { DialRoot, useDialKit } from 'dialkit';
import { animate } from 'motion';
import 'dialkit/styles.css';

// This panel is loaded only in the local preview when ?motion-lab is present.
export default function CaseStudiesMotionLab() {
  const replay = useRef<() => void>(() => {});
  const settings = useDialKit('Case study cards', {
    'Animation': { type: 'select', options: ['Current', 'Gentle lift', 'Paper tilt', 'Soft zoom'] },
    'Movement': [10, 2, 24, 1],
    'Duration': [0.3, 0.1, 0.8, 0.05],
    'Preview all': { type: 'action', label: 'Preview all cards' },
  }, { id: 'case-study-card-motion', onAction: () => replay.current() });

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.case-journal-card'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 700px)');
    const cleanups: Array<() => void> = [];
    let cancelled = false;
    const running = new Map<HTMLElement, { stop: () => void }>();

    const move = (card: HTMLElement, index: number, active: boolean) => {
      const baseRotation = compact.matches ? 0 : index % 2 === 0 ? -0.8 : 0.7;
      if (settings.Animation === 'Current' || reduceMotion.matches) return;
      const tilt = settings.Animation === 'Paper tilt';
      const zoom = settings.Animation === 'Soft zoom';
      running.get(card)?.stop();
      running.set(card, animate(card, {
        y: active ? -(tilt ? settings.Movement * 0.5 : zoom ? settings.Movement * 0.35 : settings.Movement) : 0,
        rotate: active ? (tilt ? (index % 2 === 0 ? 2 : -2) : 0) : baseRotation,
        scale: active && zoom ? 1 + settings.Movement / 400 : 1,
      }, { duration: settings.Duration, ease: 'easeOut' }));
    };

    cards.forEach((card, index) => {
      let hovering = false;
      let focused = false;
      if (settings.Animation !== 'Current' && !reduceMotion.matches) {
        card.style.transition = 'none';
        const baseRotation = compact.matches ? 0 : index % 2 === 0 ? -0.8 : 0.7;
        running.set(card, animate(card, { y: 0, rotate: baseRotation, scale: 1 }, { duration: 0 }));
      }
      const enter = (event: PointerEvent) => { if (event.pointerType === 'touch') return; hovering = true; move(card, index, true); };
      const leave = () => { hovering = false; move(card, index, focused); };
      const focus = () => { focused = true; move(card, index, true); };
      const blur = () => { focused = false; move(card, index, hovering); };
      card.addEventListener('pointerenter', enter);
      card.addEventListener('pointerleave', leave);
      card.addEventListener('focus', focus);
      card.addEventListener('blur', blur);
      cleanups.push(() => {
        card.removeEventListener('pointerenter', enter);
        card.removeEventListener('pointerleave', leave);
        card.removeEventListener('focus', focus);
        card.removeEventListener('blur', blur);
        card.style.removeProperty('transform');
        card.style.removeProperty('transition');
      });
    });

    replay.current = () => {
      if (reduceMotion.matches) return;
      if (settings.Animation === 'Current') {
        if (compact.matches) return;
        cards.forEach((card, index) => {
          const baseRotation = index % 2 === 0 ? -0.8 : 0.7;
          running.get(card)?.stop();
          running.set(card, animate(card, {
            y: [0, -3.5, 0],
            rotate: [baseRotation, 0, baseRotation],
            scale: [1, 1.025, 1],
          }, {
            duration: 0.3,
            ease: 'easeOut',
            delay: index * 0.12,
            onComplete: () => { if (!cancelled) card.style.removeProperty('transform'); },
          }));
        });
        return;
      }
      cards.forEach((card, index) => {
        window.setTimeout(() => {
          if (cancelled) return;
          move(card, index, true);
          window.setTimeout(() => { if (!cancelled) move(card, index, false); }, settings.Duration * 1000 + 250);
        }, index * 120);
      });
    };
    return () => { cancelled = true; running.forEach((animation) => animation.stop()); cleanups.forEach((cleanup) => cleanup()); replay.current = () => {}; };
  }, [settings.Animation, settings.Movement, settings.Duration]);

  return <DialRoot position="top-right" theme="light" defaultOpen />;
}

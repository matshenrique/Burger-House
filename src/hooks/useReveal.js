import { useEffect, useRef, useState } from 'react';

/**
 * useReveal
 * Hook simples de "aparecer ao rolar a tela" usando IntersectionObserver.
 * Retorna uma ref para anexar ao elemento e um boolean indicando se ele
 * já está visível na viewport (para disparar a animação de entrada).
 *
 * Respeita prefers-reduced-motion: se o usuário preferir menos animação,
 * o elemento já nasce visível, sem esperar o observer.
 */
export function useReveal(options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}

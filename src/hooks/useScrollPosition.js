import { useEffect, useState } from 'react';

/**
 * useScrollPosition
 * Retorna true quando a página foi rolada além do offset informado.
 * Usado pela Navbar (efeito ao rolar) e pelo botão "voltar ao topo".
 */
export function useScrollPosition(offset = 80) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > offset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset]);

  return scrolled;
}

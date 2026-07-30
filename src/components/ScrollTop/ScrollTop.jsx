import { FaArrowUp } from 'react-icons/fa';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './ScrollTop.css';

function ScrollTop() {
  const visible = useScrollPosition(500);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`scroll-top ${visible ? 'scroll-top--visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Voltar ao topo"
    >
      <FaArrowUp />
    </button>
  );
}

export default ScrollTop;

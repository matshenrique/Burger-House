import { FaWhatsapp } from 'react-icons/fa';
import { useReveal } from '../../hooks/useReveal';
import './CTA.css';

function CTA() {
  const [ref, visible] = useReveal();

  return (
    <section className="cta">
      <div className="cta__blob" aria-hidden="true" />
      <div className={`container cta__inner reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="cta__title">Está com fome?</h2>
        <p className="cta__text">
          Faça seu pedido agora pelo WhatsApp e receba seu hambúrguer quentinho
          em minutos.
        </p>
        <a
          href="https://wa.me/5500000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary cta__button"
        >
          <FaWhatsapp /> Peça pelo WhatsApp
        </a>
      </div>
    </section>
  );
}

export default CTA;

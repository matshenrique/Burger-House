import { FaArrowRight, FaChevronDown } from 'react-icons/fa';
import { useReveal } from '../../hooks/useReveal';
import './Hero.css';

function Hero() {
  const [textRef, textVisible] = useReveal();
  const [imageRef, imageVisible] = useReveal({ threshold: 0.1 });

  return (
    <section id="inicio" className="hero">
      {/* Elementos decorativos de fundo: gradientes e formas suaves */}
      <div className="hero__blob hero__blob--red" aria-hidden="true" />
      <div className="hero__blob hero__blob--amber" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />

      <div className="container hero__inner">
        <div
          ref={textRef}
          className={`hero__content reveal ${textVisible ? 'is-visible' : ''}`}
        >
          <span className="eyebrow">Chapa quente desde o primeiro pedido</span>
          <h1 className="hero__title">
            O Hambúrguer Artesanal que Vai Conquistar Seu Paladar 🍔
          </h1>
          <p className="hero__text">
            Pão brioche amanteigado, blend de carne 100% bovina moído na casa e
            ingredientes selecionados todos os dias. Sem atalhos, sem misério —
            só sabor de verdade, do jeito que um bom hambúrguer merece ser feito.
          </p>

          <div className="hero__actions">
            <a href="#cardapio" className="btn btn-primary">
              Fazer Pedido <FaArrowRight />
            </a>
            <a href="#cardapio" className="btn btn-secondary">
              Ver Cardápio
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <strong>4.9</strong>
              <span>avaliação média</span>
            </div>
            <div className="hero__stat-divider" aria-hidden="true" />
            <div className="hero__stat">
              <strong>20 min</strong>
              <span>tempo médio de entrega</span>
            </div>
            <div className="hero__stat-divider" aria-hidden="true" />
            <div className="hero__stat">
              <strong>+5 mil</strong>
              <span>pedidos entregues</span>
            </div>
          </div>
        </div>

        <div
          ref={imageRef}
          className={`hero__visual reveal ${imageVisible ? 'is-visible' : ''}`}
        >
          <div className="hero__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
              alt="Hambúrguer artesanal suculento com queijo derretido, alface e tomate"
              className="hero__image"
              loading="lazy"
            />
          </div>

          {/* Selo de qualidade — reforça o posicionamento artesanal */}
          <div className="hero__badge">
            <span>100%</span>
            <small>Artesanal</small>
          </div>
        </div>
      </div>

      <a href="#sobre" className="hero__scroll-hint" aria-label="Rolar para a próxima seção">
        <FaChevronDown />
      </a>
    </section>
  );
}

export default Hero;

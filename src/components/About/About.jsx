import { GiFruitBowl, GiChefToque, GiDeliveryDrone } from 'react-icons/gi';
import { useReveal } from '../../hooks/useReveal';
import './About.css';

const FEATURES = [
  {
    icon: <GiFruitBowl />,
    title: 'Ingredientes Frescos',
    description:
      'Selecionamos verduras, legumes e carnes todos os dias com fornecedores locais, garantindo frescor em cada mordida.',
  },
  {
    icon: <GiChefToque />,
    title: 'Produção Artesanal',
    description:
      'Pães, molhos e blends preparados na nossa cozinha, sem industrializados, com receitas desenvolvidas pelo nosso chef.',
  },
  {
    icon: <GiDeliveryDrone />,
    title: 'Entrega Rápida',
    description:
      'Logística própria e parceiros dedicados para o seu pedido chegar quentinho em até 30 minutos.',
  },
];

function About() {
  const [headingRef, headingVisible] = useReveal();

  return (
    <section id="sobre" className="about section">
      <div className="container">
        <div
          ref={headingRef}
          className={`about__heading reveal ${headingVisible ? 'is-visible' : ''}`}
        >
          <span className="eyebrow">Por que escolher a gente</span>
          <h2 className="section-title">
            Feito com <span>cuidado</span>, do início ao fim
          </h2>
          <p className="section-subtitle">
            Cada etapa do processo pensada para entregar uma experiência
            consistente: ingrediente bom, mão de obra dedicada e agilidade na
            entrega.
          </p>
        </div>

        <div className="about__grid">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description, index }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`about__card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="about__icon">{icon}</div>
      <h3 className="about__card-title">{title}</h3>
      <p className="about__card-text">{description}</p>
    </div>
  );
}

export default About;

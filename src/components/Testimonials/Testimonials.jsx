import { FaStar } from 'react-icons/fa';
import { useReveal } from '../../hooks/useReveal';
import './Testimonials.css';

const REVIEWS = [
  {
    id: 1,
    name: 'Marina Souza',
    photo: 'https://i.pravatar.cc/150?img=47',
    rating: 5,
    comment:
      'O melhor hambúrguer que já comi na cidade. O pão é macio, a carne suculenta e a entrega foi super rápida!',
  },
  {
    id: 2,
    name: 'Rafael Lima',
    photo: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
    comment:
      'Peço toda semana. Os ingredientes são frescos de verdade e dá pra sentir a diferença de um lanche artesanal.',
  },
  {
    id: 3,
    name: 'Camila Rocha',
    photo: 'https://i.pravatar.cc/150?img=32',
    rating: 4,
    comment:
      'Atendimento excelente e o Veggie Artesanal surpreendeu bastante. Virou meu pedido favorito das sextas.',
  },
];

function Testimonials() {
  const [headingRef, headingVisible] = useReveal();

  return (
    <section id="avaliacoes" className="testimonials section">
      <div className="container">
        <div
          ref={headingRef}
          className={`testimonials__heading reveal ${headingVisible ? 'is-visible' : ''}`}
        >
          <span className="eyebrow">Quem já provou</span>
          <h2 className="section-title">
            Avaliações dos <span>nossos clientes</span>
          </h2>
          <p className="section-subtitle">
            A opinião de quem já experimentou é o nosso melhor cardápio.
          </p>
        </div>

        <div className="testimonials__grid">
          {REVIEWS.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review, index }) {
  const [ref, visible] = useReveal();

  return (
    <figure
      ref={ref}
      className={`review-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="review-card__stars" aria-label={`${review.rating} de 5 estrelas`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className={i < review.rating ? 'is-filled' : 'is-empty'} />
        ))}
      </div>

      <blockquote className="review-card__comment">“{review.comment}”</blockquote>

      <figcaption className="review-card__author">
        <img src={review.photo} alt={`Foto de ${review.name}`} loading="lazy" />
        <span>{review.name}</span>
      </figcaption>
    </figure>
  );
}

export default Testimonials;

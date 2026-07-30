import { useState } from 'react';
import { FaPlus, FaCheck } from 'react-icons/fa';
import { useReveal } from '../../hooks/useReveal';
import './Menu.css';

const BURGERS = [
  {
    id: 1,
    name: 'Clássico da Casa',
    description: 'Blend 160g, queijo cheddar, alface, tomate e molho especial.',
    price: 'R$ 28,90',
    image:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 2,
    name: 'Bacon Explosion',
    description: 'Blend 180g, bacon crocante em dobro, cheddar e cebola caramelizada.',
    price: 'R$ 34,90',
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 3,
    name: 'Smash Duplo',
    description: 'Dois discos de carne smash, queijo prato derretido e picles.',
    price: 'R$ 32,90',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 4,
    name: 'BBQ Onion',
    description: 'Blend 160g, molho barbecue defumado, cebola crispy e cheddar.',
    price: 'R$ 33,90',
    image:
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 5,
    name: 'Veggie Artesanal',
    description: 'Hambúrguer de grão-de-bico, rúcula, tomate seco e maionese verde.',
    price: 'R$ 29,90',
    image:
      'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 6,
    name: 'Triple Cheese',
    description: 'Blend 160g, mix de três queijos e maionese trufada.',
    price: 'R$ 36,90',
    image:
      'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=500&q=80',
  },
];

function Menu() {
  const [headingRef, headingVisible] = useReveal();

  return (
    <section id="cardapio" className="menu section">
      <div className="container">
        <div
          ref={headingRef}
          className={`menu__heading reveal ${headingVisible ? 'is-visible' : ''}`}
        >
          <span className="eyebrow">Nosso cardápio</span>
          <h2 className="section-title">
            Escolha o seu <span>favorito</span>
          </h2>
          <p className="section-subtitle">
            Seis receitas exclusivas, montadas na hora com ingredientes frescos
            e muito sabor.
          </p>
        </div>

        <div className="menu__grid">
          {BURGERS.map((burger, index) => (
            <BurgerCard key={burger.id} burger={burger} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BurgerCard({ burger, index }) {
  const [ref, visible] = useReveal();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      ref={ref}
      className={`menu-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
    >
      <div className="menu-card__image-wrapper">
        <img
          src={burger.image}
          alt={`Hambúrguer ${burger.name}`}
          className="menu-card__image"
          loading="lazy"
        />
        <span className="menu-card__price">{burger.price}</span>
      </div>

      <div className="menu-card__body">
        <h3 className="menu-card__title">{burger.name}</h3>
        <p className="menu-card__text">{burger.description}</p>

        <button
          className={`btn menu-card__btn ${added ? 'menu-card__btn--added' : 'btn-primary'}`}
          onClick={handleAdd}
        >
          {added ? (
            <>
              <FaCheck /> Adicionado
            </>
          ) : (
            <>
              <FaPlus /> Adicionar
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default Menu;

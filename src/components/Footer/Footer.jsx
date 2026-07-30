import { GiHamburger } from 'react-icons/gi';
import { FaInstagram, FaFacebookF, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import './Footer.css';

const SOCIALS = [
  { icon: <FaInstagram />, label: 'Instagram', href: 'https://instagram.com' },
  { icon: <FaFacebookF />, label: 'Facebook', href: 'https://facebook.com' },
  { icon: <FaWhatsapp />, label: 'WhatsApp', href: 'https://wa.me/5500000000000' },
  { icon: <FaTiktok />, label: 'TikTok', href: 'https://tiktok.com' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#inicio" className="footer__logo">
          <GiHamburger aria-hidden="true" />
          <span>
            Burger<span className="footer__logo-accent">House</span>
          </span>
        </a>

        <ul className="footer__socials">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            </li>
          ))}
        </ul>

        <p className="footer__copy">
          © {year} Burger House. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

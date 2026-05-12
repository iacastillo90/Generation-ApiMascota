import { motion } from 'framer-motion';
import { Heart, Star, Smile } from 'lucide-react';

const Footer = () => {
  return (
    <>
      <style>{`
        .footer {
          background: var(--dark);
          color: white;
          padding: 4rem 1.5rem 2rem 1.5rem;
          margin-top: auto;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-brand h3 {
          font-size: 1.8rem;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .footer-brand p {
          color: #A0AAB2;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .footer-links h4 {
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          color: white;
        }

        .footer-links ul {
          list-style: none;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .footer-links a {
          color: #A0AAB2;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: var(--secondary);
        }

        .footer-social {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: all 0.3s ease;
        }

        .social-icon:hover {
          background: var(--primary);
          transform: translateY(-3px);
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .creator-text {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.1rem;
          font-weight: 500;
        }

        .heart-icon {
          color: var(--primary);
          animation: pulse 1.5s infinite;
        }

        .creator-name {
          color: var(--secondary);
          font-weight: 700;
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🐾 Petopia</h3>
            <p>
              El refugio digital perfecto para tus mascotas virtuales. 
              Cuídalos, aliméntalos y dales amor desde cualquier lugar del mundo.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon"><Star size={20} /></a>
              <a href="#" className="social-icon"><Smile size={20} /></a>
              <a href="#" className="social-icon"><Heart size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li><a href="/">Inicio</a></li>
              <li><a href="/pets">Mis Mascotas</a></li>
              <li><a href="#about">Sobre Nosotros</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Términos y Condiciones</a></li>
              <li><a href="#">Política de Privacidad</a></li>
              <li><a href="#">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Petopia API. Todos los derechos reservados.</p>
          <motion.div 
            className="creator-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Creado con <Heart size={20} className="heart-icon" fill="currentColor" /> por <span className="creator-name">Ivan Castillo</span>
          </motion.div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

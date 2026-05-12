import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container about-grid">
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img 
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=1200" 
            alt="Perros corriendo felices" 
            className="about-image"
          />
        </motion.div>

        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="title-badge" style={{ background: 'rgba(255, 107, 107, 0.1)', color: 'var(--primary)' }}>
            Sobre Nosotros
          </span>
          <h2>Pasión por el bienestar animal.</h2>
          <p>
            En Petopia, creemos que cada mascota virtual merece amor y atención. 
            Nuestra plataforma está diseñada para ofrecerte la experiencia más realista 
            y gratificante de cuidado animal en el mundo digital.
          </p>
          <p>
            Creado con tecnologías modernas, aseguramos un entorno rápido, hermoso 
            y fácil de usar para todos los amantes de los animales.
          </p>

          <div className="about-stats">
            <div className="stat-item">
              <h4>99%</h4>
              <p>Mascotas Felices</p>
            </div>
            <div className="stat-item">
              <h4>24/7</h4>
              <p>Amor Virtual</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

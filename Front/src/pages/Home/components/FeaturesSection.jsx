import { motion } from 'framer-motion';
import { Heart, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: <Heart size={32} color="#FF6B6B" />,
    title: "Cuidados",
    desc: "Mantén a tus mascotas felices y saludables con rutinas diarias.",
    color: "#FF6B6B"
  },
  {
    icon: <Shield size={32} color="#4ECDC4" />,
    title: "Seguridad",
    desc: "Un entorno virtual seguro y protegido para todos tus animales.",
    color: "#4ECDC4"
  },
  {
    icon: <Zap size={32} color="#FFE66D" />,
    title: "Energía",
    desc: "Juega con ellos para mantener sus niveles de energía al máximo.",
    color: "#FFE66D"
  }
];

const FeaturesSection = () => {
  return (
    <section className="section-padding features-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="title-badge">¿Por qué Petopia?</span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--dark)' }}>Todo lo que necesitas</h2>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon-wrapper" style={{ color: feature.color }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '150px',
                height: '150px',
                background: feature.color,
                opacity: 0.05,
                borderRadius: '50%',
                zIndex: -1
              }}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

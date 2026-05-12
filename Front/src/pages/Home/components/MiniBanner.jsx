import { motion } from 'framer-motion';

const MiniBanner = () => {
  return (
    <motion.section 
      className="mini-banner"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h3>🐾 Únete a más de 10,000 adoptantes felices</h3>
      <p>El mejor lugar para encontrar y cuidar a tus amigos virtuales.</p>
    </motion.section>
  );
};

export default MiniBanner;

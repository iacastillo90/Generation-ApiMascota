import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const CtaBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="container">
      <motion.div 
        className="cta-banner"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="cta-shape shape-1"></div>
        <div className="cta-shape shape-2"></div>
        
        <div className="cta-content">
          <h2>¿Listo para conocer a tu nuevo mejor amigo?</h2>
          <p>Miles de mascotas virtuales están esperando por alguien como tú. 
             Dales un hogar hoy y llena tu vida digital de alegría.</p>
          <button 
            className="btn-main" 
            style={{ margin: '0 auto' }}
            onClick={() => navigate('/pets')}
          >
            <Sparkles size={20} /> Adoptar Ahora
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default CtaBanner;

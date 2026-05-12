import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const carouselSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1920",
    title: "Amor Incondicional",
    subtitle: "Adopta a tu compañero perfecto hoy mismo."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=1920",
    title: "Misteriosos y Elegantes",
    subtitle: "Descubre el mundo a través de los ojos de un felino."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1552728089-5716928e1465?auto=format&fit=crop&q=80&w=1920",
    title: "Compañeros Exóticos",
    subtitle: "Una amistad colorida y llena de vida."
  }
];

const HeroCarousel = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));

  return (
    <section className="hero-carousel">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="slide-image-container"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src={carouselSlides[currentSlide].image} 
            alt={carouselSlides[currentSlide].title}
            className="slide-image"
          />
          <div className="slide-overlay"></div>
        </motion.div>
      </AnimatePresence>

      <div className="slide-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <span className="title-badge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white', backdropFilter: 'blur(10px)' }}>
              Bienvenido a Petopia
            </span>
            <h1 className="slide-title">{carouselSlides[currentSlide].title}</h1>
            <p className="slide-subtitle">{carouselSlides[currentSlide].subtitle}</p>
            <button 
              className="btn-main"
              onClick={() => navigate('/pets')}
            >
              Comenzar Aventura <ArrowRight size={20} />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      <button className="carousel-btn left" onClick={prevSlide}><ChevronLeft size={28} /></button>
      <button className="carousel-btn right" onClick={nextSlide}><ChevronRight size={28} /></button>
    </section>
  );
};

export default HeroCarousel;

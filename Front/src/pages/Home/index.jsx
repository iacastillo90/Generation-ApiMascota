import './Home.css';
import HeroCarousel from './components/HeroCarousel';
import MiniBanner from './components/MiniBanner';
import FeaturesSection from './components/FeaturesSection';
import AboutSection from './components/AboutSection';
import CtaBanner from './components/CtaBanner';

const Home = () => {
  return (
    <>
      <HeroCarousel />
      <MiniBanner />
      <FeaturesSection />
      <AboutSection />
      <CtaBanner />
    </>
  );
};

export default Home;

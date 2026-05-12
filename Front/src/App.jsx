import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './router/index';

const App = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1, paddingTop: '80px' }}>
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
};

export default App;

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import PropertyManagement from './pages/PropertyManagement';
import ServicedApartments from './pages/ServicedApartments';
import ElderlyCare from './pages/ElderlyCare';
import Investments from './pages/Investments';
import Legal from './pages/Legal';
import AdditionalServices from './pages/AdditionalServices';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    if (currentPath.includes('#')) {
      const hash = currentPath.split('#')[1];
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPath]);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const renderPage = () => {
    const basePath = currentPath.split('#')[0];

    switch (basePath) {
      case '/':
        return <Home onNavigate={handleNavigate} />;
      case '/property-management':
        return <PropertyManagement />;
      case '/serviced-apartments':
        return <ServicedApartments />;
      case '/elderly-care':
        return <ElderlyCare />;
      case '/investments':
        return <Investments />;
      case '/legal':
        return <Legal />;
      case '/services':
        return <AdditionalServices />;
      case '/about':
        return <About />;
      case '/contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main>
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;

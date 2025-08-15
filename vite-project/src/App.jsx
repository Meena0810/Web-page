import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavbarComponent from './Components/NavbarComponents';
import HeroSection from './Components/HeroSection';
import ContentSection from './Components/ContentSection';
import FAQSection from './Components/FaqComponent';
import Footer from './Components/Footer';

function App() {
  return (
    <>
      <NavbarComponent />

      <div id="services">
        <HeroSection />
      </div>

      <div id="about">
        <ContentSection />
      </div>

      <div id="contact">
        <FAQSection />
      </div>

      <div id="careers">
        <Footer />
      </div>
    </>
  );
}

export default App;

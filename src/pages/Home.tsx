import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowRight, Lightbulb, Target, Code } from 'lucide-react';
import './home.css';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Dynamic Image in public/hero.png copied directly from your agent's work */}
        <div className="hero-background-image" style={{ backgroundImage: 'url(/hero.png)' }}></div>
        <div className="hero-overlay"></div>
        
        {/* Vertical Light Flare - Vibe aesthetic */}
        <div className="flare-overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">
            You have a vision<br />
            We engineer the close
          </h1>
          <p className="hero-subtitle">
            High-ticket sales scripts ready in seconds, not hours.
          </p>
        </div>

        {/* Bottom Bar Elements matching the image exactly */}
        <div className="hero-bottom-left">
          <span>PROTOTYPE</span>
        </div>

        <div className="hero-bottom-center" onClick={() => {
          document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
        }} style={{ cursor: 'pointer' }}>
          <ChevronDown size={28} className="bounce-anim text-gray" color="#fff" />
        </div>

        <div className="hero-bottom-right">
          <span>POWERED BY <span className="brand-italic">tome.</span></span>
        </div>
      </section>

      {/* Feature / Info Section */}
      <section id="about-section" className="info-section">
        <div className="info-container max-w-7xl">
          <header className="info-header">
            <h2 className="info-title">
              The Science of <span className="highlight-orange">Closing</span>
            </h2>
            <p className="info-subtitle">
              We don't just generate scripts. We architect deep psychological sales funnels tailored to your exact prospect.
            </p>
          </header>

          <div className="features-grid">
            <div className="feature-card">
              <Lightbulb size={32} className="text-mint mb-4" />
              <h3>Behavioral Psychology</h3>
              <p>Diagnose prospects emotionally and logically to ethically guide them to a YES.</p>
            </div>
            <div className="feature-card">
              <Target size={32} className="text-orange mb-4" />
              <h3>Niche Tailored</h3>
              <p>Your scripts adapt to the unique vocabulary and pain points of your specific market.</p>
            </div>
            <div className="feature-card">
              <Code size={32} className="text-white mb-4" />
              <h3>Advanced Engineering</h3>
              <p>Powered by sophisticated AI models tuned precisely for high-ticket conversions.</p>
            </div>
          </div>

          <div className="cta-section">
            <h2>Ready to multiply your revenue?</h2>
            <button className="btn-primary-large" onClick={() => navigate('/agent')}>
              Initialize Sales Agent <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer relative">
        <div className="footer-content max-w-7xl">
          <div className="footer-brand">
            <h2>tome.</h2>
            <p className="handwritten">Built for World Class Engineers</p>
          </div>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

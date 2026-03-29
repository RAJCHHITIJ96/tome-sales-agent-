
import { useNavigate } from 'react-router-dom';
import { Lightbulb, Code, Target, ArrowRight } from 'lucide-react';
import './info.css';

export default function Info() {
  const navigate = useNavigate();

  return (
    <div className="info-page animate-fade-in">
      <div className="info-container max-w-7xl">
        <header className="info-header">
          <h1 className="info-title">
            The Science of <span className="highlight-orange">Closing</span>
          </h1>
          <p className="info-subtitle">
            We don't just generate scripts. We architect deep psychological sales funnels.
          </p>
        </header>

        <section className="features-grid">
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
        </section>

        <div className="cta-section">
          <h2>Ready to multiply your revenue?</h2>
          <button className="btn-primary-large" onClick={() => navigate('/agent')}>
            Initialize Sales Agent <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

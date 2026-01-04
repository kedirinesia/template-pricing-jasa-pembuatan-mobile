import { FaCheck, FaRocket } from 'react-icons/fa';
import '../styles/Pricing.css';

const Pricing = () => {
  const plans = [
    {
      name: 'MVP Package',
      price: 'Start 15 Juta',
      desc: 'Validasi ide bisnismu secepat mungkin.',
      features: [
        'Android or iOS (Hybrid)',
        'Standard UI Components',
        'User Authentication',
        'Database Integration',
        '3-5 Core Features',
        '1 Month Maintenance'
      ],
      highlight: false
    },
    {
      name: 'Startup Scale',
      price: 'Start 35 Juta',
      desc: 'Aplikasi profesional untuk pertumbuhan bisnis.',
      features: [
        'Android & iOS (Native/Flutter)',
        'Custom High-Fidelity Design',
        'Admin Dashboard (Web)',
        'Payment Gateway Integration',
        'Push Notifications',
        'API Integration',
        '3 Months Maintenance'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Custom Price',
      desc: 'Solusi kompleks dengan skalabilitas tinggi.',
      features: [
        'Full Native Development',
        'Advanced Security & Encryption',
        'Microservices Architecture',
        'AI/ML Features Integration',
        'Dedicated Project Manager',
        'Load Testing & QA',
        '1 Year SLA Support'
      ],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Investment</span>
          <h2>Development <span className="text-gradient">Packages</span></h2>
          <p>Transparent pricing tailored to your project stage.</p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card glass ${plan.highlight ? 'highlight' : ''}`}>
              {plan.highlight && (
                <div className="popular-badge">
                  <FaRocket /> Most Popular
                </div>
              )}
              <div className="card-header">
                <h3>{plan.name}</h3>
                <div className="price">{plan.price}</div>
                <p className="desc">{plan.desc}</p>
              </div>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}><FaCheck className="icon-check" /> {feature}</li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`}>
                Start Development
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

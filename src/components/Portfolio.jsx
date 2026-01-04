import '../styles/Portfolio.css';

const Portfolio = () => {
  const projects = [
    { 
      title: 'FinTech Wallet', 
      cat: 'Finance App', 
      color: 'linear-gradient(135deg, #10b981, #059669)' // Emerald
    },
    { 
      title: 'Food Delivery', 
      cat: 'On-Demand Service', 
      color: 'linear-gradient(135deg, #f59e0b, #d97706)' // Amber
    },
    { 
      title: 'Health Tracker', 
      cat: 'Health & Fitness', 
      color: 'linear-gradient(135deg, #ef4444, #b91c1c)' // Red
    },
    { 
      title: 'E-Learning', 
      cat: 'Education Platform', 
      color: 'linear-gradient(135deg, #3b82f6, #2563eb)' // Blue
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Case Studies</span>
          <h2>Featured <span className="text-gradient">Applications</span></h2>
          <p>See how we've helped businesses transform their digital presence.</p>
        </div>

        <div className="portfolio-grid">
          {projects.map((item, index) => (
            <div key={index} className="portfolio-card glass">
              <div className="mockup-container" style={{ background: item.color }}>
                {/* Simulated Phone UI */}
                <div className="mockup-ui">
                   <div className="ui-header"></div>
                   <div className="ui-body">
                      <div className="ui-block"></div>
                      <div className="ui-block"></div>
                   </div>
                </div>
              </div>
              <div className="portfolio-info">
                <h3>{item.title}</h3>
                <span>{item.cat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

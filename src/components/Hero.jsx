import { FaAndroid, FaApple, FaCode } from 'react-icons/fa';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge-pill glass">
            <span className="dot"></span>
            #1 Mobile Development Agency
          </div>
          <h1>
            Turn Your Idea Into <br />
            <span className="text-gradient">Millions of Downloads</span>
          </h1>
          <p>
            Specialized in high-performance iOS & Android applications. 
            We build scalable, secure, and beautiful mobile experiences using the latest tech stack.
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Book Consultation
            </a>
            <div className="tech-stack-icons">
              <FaApple title="iOS" />
              <FaAndroid title="Android" />
              <FaCode title="Cross Platform" />
            </div>
          </div>

          <div className="stats-row glass">
            <div>
              <h3>50+</h3>
              <span>Apps Live</span>
            </div>
            <div>
              <h3>4.9</h3>
              <span>Rating</span>
            </div>
            <div>
              <h3>1M+</h3>
              <span>Users</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <div className="phone-screen">
               {/* Abstract UI Inside Phone */}
               <div className="app-header">
                 <div className="app-avatar"></div>
                 <div className="app-bars">
                   <div className="bar short"></div>
                   <div className="bar"></div>
                 </div>
               </div>
               <div className="app-card-lg gradient-1"></div>
               <div className="app-row">
                 <div className="app-card-sm"></div>
                 <div className="app-card-sm"></div>
               </div>
               <div className="app-list">
                 <div className="list-item"></div>
                 <div className="list-item"></div>
                 <div className="list-item"></div>
               </div>
               <div className="floating-widget glass">
                 <span>Revenue</span>
                 <h4>$12,450</h4>
               </div>
            </div>
          </div>
          
          {/* Floating Elements around phone */}
          <div className="float-card glass card-1">
             <FaApple className="icon-apple" />
             <div>
               <strong>iOS Native</strong>
               <small>SwiftUI Ready</small>
             </div>
          </div>
          <div className="float-card glass card-2">
             <FaAndroid className="icon-android" />
             <div>
               <strong>Android</strong>
               <small>Kotlin / Jetpack</small>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { FaApple, FaAndroid, FaReact, FaMobileAlt, FaTools, FaRocket } from 'react-icons/fa';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaApple />,
      title: 'iOS Development',
      desc: 'Native iOS apps built with Swift & SwiftUI. High performance, secure, and ready for the App Store ecosystem.'
    },
    {
      icon: <FaAndroid />,
      title: 'Android Development',
      desc: 'Scalable Android apps using Kotlin or Java. Optimized for thousands of devices from Samsung to Pixel.'
    },
    {
      icon: <FaReact />,
      title: 'Cross-Platform',
      desc: 'Build once, run everywhere. React Native & Flutter solutions to save cost and time without compromising quality.'
    },
    {
      icon: <FaMobileAlt />,
      title: 'UI/UX Design',
      desc: 'User-centric design that converts. Wireframing, prototyping, and high-fidelity interfaces tailored for touch.'
    },
    {
      icon: <FaTools />,
      title: 'App Maintenance',
      desc: 'Regular updates, bug fixes, and performance monitoring to keep your app running smoothly 24/7.'
    },
    {
      icon: <FaRocket />,
      title: 'App Store Optimization',
      desc: 'Strategic ASO to improve visibility and organic downloads in the Play Store and App Store.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Our Expertise</span>
          <h2>Comprehensive <span className="text-gradient">Mobile Solutions</span></h2>
          <p>From concept to launch, we handle every stage of your mobile application lifecycle.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card glass">
              <div className="card-icon-wrapper">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

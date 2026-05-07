import { useState, useEffect } from 'react';
import { FaShapes } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="navbar is-transparent" style={{ 
      backgroundColor: 'rgba(5, 7, 10, 0.8)', 
      backdropFilter: 'blur(20px)', 
      borderBottom: '1px solid rgba(34, 211, 238, 0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0.5rem 2rem'
    }}>
      <div className="container is-fluid is-flex is-justify-content-between is-align-items-center">
        
        
        <div className="is-flex is-align-items-center">
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            style={{ marginRight: '1rem' }}
          >
            <FaShapes className="text-3xl" style={{ color: '#22d3ee', filter: 'drop-shadow(0 0 8px #22d3ee)' }} />
          </motion.div>

          <div className="is-hidden-mobile">
            <h1 className="title is-4 has-text-white italic tracking-tighter mb-0" style={{ letterSpacing: '-1px' }}>
              NEXUS<span style={{ color: '#22d3ee' }}>.GEOM</span>
            </h1>
            <div className="is-flex is-align-items-center gap-2">
              <span className="tag is-dark" style={{ fontSize: '8px', height: '15px', backgroundColor: 'rgba(34,211,238,0.1)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.3)' }}>
                CORE_v2.0
              </span>
              <motion.span 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                style={{ fontSize: '8px', color: '#22d3ee', fontWeight: 'bold', marginLeft: '8px' }}
              >
                ● SYSTEM_STABLE
              </motion.span>
            </div>
          </div>
        </div>

       
        <div className="is-hidden-touch" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)', padding: '0 2rem' }}>
          <div className="is-flex is-align-items-center gap-4">
             {[...Array(6)].map((_, i) => (
               <motion.div 
                key={i}
                animate={{ opacity: [0.2, 0.8, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                style={{ width: '4px', height: '4px', backgroundColor: '#22d3ee', borderRadius: '50%' }}
               />
             ))}
          </div>
        </div>

        
        <div className="has-text-right">
          <p className="font-mono is-size-6 has-text-white mb-0" style={{ letterSpacing: '2px', fontWeight: 'bold' }}>
            {time}
          </p>
          <p style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', fontWeight: 'bold' }} className="is-uppercase">
            Lat: 17.9486° N // Lon: 94.9137° W
          </p>
        </div>

      </div>
    </nav>
  );
}
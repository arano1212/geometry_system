import Navbar from './components/Navbar';
import FormulaCard from './components/FormulaCard';
import { geometryData } from './data/geometryData';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      
    
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -120, 0],
              x: [0, 30, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              backgroundColor: '#22d3ee',
              borderRadius: '50%',
              filter: 'blur(2px)',
              boxShadow: '0 0 10px #22d3ee'
            }}
          />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <section className="section">
          <div className="container has-text-centered mb-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="title is-1 has-text-white is-italic font-black tracking-tighter" style={{ fontSize: '5rem' }}>
                NEXUS<span style={{ color: '#22d3ee', textShadow: '0 0 20px rgba(34,211,238,0.5)' }}>.GEOM</span>
              </h1>
              <p className="subtitle is-6 has-text-grey-light is-uppercase tracking-[0.5em]">
                Advanced Visual Computation Core
              </p>
            </motion.div>
          </div>

          <div className="container">
            <div className="columns is-multiline">
              {geometryData.map(item => (
                <div key={item.id} className="column is-4-desktop is-6-tablet">
                  <FormulaCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
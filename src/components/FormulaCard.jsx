import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlockMath } from 'react-katex';
import ShapeCard from './ShapeCard';

export default function FormulaCard({ item }) {
  const [inputs, setInputs] = useState({});
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleInputChange = (id, value) => {
    setInputs(prev => ({ ...prev, [id]: parseFloat(value) || 0 }));
  };

  const result = item.calculate ? item.calculate(inputs) : "0.00";

  return (
    <motion.div 
      onMouseMove={handleMouseMove}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -12, scale: 1.02 }}
      className="card"
      style={{ 
        backgroundColor: '#0a0d14', 
        borderRadius: '32px', 
        border: '1px solid rgba(255,255,255,0.08)',
        overflow: 'hidden',
        position: 'relative',
        transition: 'all 0.3s ease',
        boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.6)' : 'none'
      }}
    >
      
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(34, 211, 238, 0.15), transparent 40%)`,
        opacity: isHovered ? 1 : 0,
        transition: 'opacity 0.5s ease',
        pointerEvents: 'none',
        zIndex: 1
      }} />

      <div className="card-content" style={{ zIndex: 2, position: 'relative' }}>
        
        <div className="is-flex is-justify-content-between is-align-items-start mb-5">
          <div>
            <span style={{ fontSize: '10px', color: '#22d3ee', fontWeight: '900', letterSpacing: '3px' }}>
              UNIT_0{item.id}
            </span>
            <h3 className="title is-4 has-text-white mb-0 italic" style={{ letterSpacing: '-1px' }}>
              {item.title}
            </h3>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className={`tag ${isHovered ? 'is-cyan' : 'is-dark'} is-rounded`} 
                 style={{ fontSize: '9px', border: '1px solid rgba(34,211,238,0.3)', background: 'transparent', color: '#22d3ee' }}>
              {isHovered ? '● LIVE_LINK' : '○ STANDBY'}
            </div>
          </div>
        </div>

        
        <div className="mb-5" style={{ position: 'relative', padding: '15px', background: 'rgba(255,255,255,0.01)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <ShapeCard shape={item.shape} />
          <div className="scan-line"></div>
        </div>

     
        <div className="field-container mb-5">
          {item.fields.map(field => (
            <div key={field.id} className="field mb-4">
              <label className="label has-text-grey-light is-size-7 is-uppercase" style={{ letterSpacing: '1px' }}>
                {field.label} <span style={{color: '#22d3ee', opacity: 0.5}}>//</span>
              </label>
              <div className="control">
                <input 
                  type="number" 
                  className="input nexus-input" 
                  style={{ 
                    background: 'rgba(0,0,0,0.4)', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    color: '#fff', 
                    borderRadius: '12px',
                    fontFamily: 'monospace'
                  }}
                  placeholder="0.00"
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>

        
        <div className="box mb-5" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', backdropFilter: 'blur(5px)' }}>
          <p style={{ fontSize: '9px', color: 'rgba(255,255,255,0.3)', fontWeight: 'bold' }} className="mb-2 uppercase">Core_Logic_Kernel</p>
          <BlockMath math={item.formula} />
        </div>

        
        <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="is-flex is-justify-content-between is-align-items-end">
            <div>
              <p className="is-size-7 is-uppercase has-text-grey-light mb-1" style={{ fontSize: '9px' }}>Total_Computed_Value</p>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={result}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="title is-2 has-text-white"
                  style={{ 
                    fontFamily: '"JetBrains Mono", monospace',
                    textShadow: result > 0 ? '0 0 20px rgba(34,211,238,0.5), 0 0 40px rgba(34,211,238,0.2)' : 'none',
                    color: result > 0 ? '#22d3ee' : '#fff'
                  }}
                >
                  {result}
                </motion.p>
              </AnimatePresence>
            </div>
            
            
            <div className="is-flex gap-1" style={{ height: '30px', alignItems: 'flex-end', marginBottom: '10px' }}>
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: isHovered ? [10, 25, 15, 20] : 10 }}
                  transition={{ repeat: Infinity, duration: 1 + i * 0.2 }}
                  style={{ width: '4px', background: '#22d3ee', borderRadius: '2px', opacity: 0.6 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
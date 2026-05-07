export default function ShapeCard({ shape }) {
  const baseStyle = "fill-white/5 stroke-cyan-400 stroke-[2] drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]";

  return (
    <div className="w-full h-32 flex items-center justify-center bg-white/5 rounded-2xl mb-4 border border-white/10 overflow-hidden relative">
      
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <svg viewBox="0 0 100 100" className="w-24 h-24 relative z-10">
        {shape === 'rectangle' && <rect x="15" y="30" width="70" height="40" rx="2" className={baseStyle} />}
        {shape === 'square' && <rect x="25" y="25" width="50" height="50" rx="2" className={baseStyle} />}
        {shape === 'circle' && <circle cx="50" cy="50" r="35" className={baseStyle} />}
        {shape === 'triangle' && <path d="M50 20 L85 80 L15 80 Z" className={baseStyle} />}
        {shape === 'trapezoid' && <path d="M30 25 L70 25 L90 75 L10 75 Z" className={baseStyle} />}
        {shape === 'diamond' && <path d="M50 15 L80 50 L50 85 L20 50 Z" className={baseStyle} />}
        {shape === 'ellipse' && <ellipse cx="50" cy="50" rx="40" ry="25" className={baseStyle} />}
        {shape === 'parallelogram' && <path d="M30 30 L90 30 L70 70 L10 70 Z" className={baseStyle} />}
        {shape === 'polygon' && <path d="M50 15 L85 40 L75 80 L25 80 L15 40 Z" className={baseStyle} />}
        
        {/* Figuras 3D con estilo PS5 */}
        {shape === 'cube' && (
          <g className={baseStyle}>
            <rect x="20" y="40" width="40" height="40" />
            <path d="M20 40 L40 20 L80 20 L80 60 L60 80 M40 20 L40 60 M40 20 L80 20" fill="none" />
          </g>
        )}
        {shape === 'cylinder' && (
          <g className={baseStyle}>
            <ellipse cx="50" cy="25" rx="30" ry="10" />
            <path d="M20 25 L20 75 A30 10 0 0 0 80 75 L80 25" />
            <ellipse cx="50" cy="75" rx="30" ry="10" fill="none" strokeDasharray="4" />
          </g>
        )}
        {shape === 'cone' && (
          <g className={baseStyle}>
            <path d="M50 15 L20 75 A30 10 0 0 0 80 75 Z" />
            <ellipse cx="50" cy="75" rx="30" ry="10" fill="none" strokeDasharray="4" />
          </g>
        )}
        {shape === 'sphere' && (
          <g className={baseStyle}>
            <circle cx="50" cy="50" r="35" />
            <ellipse cx="50" cy="50" rx="35" ry="12" fill="none" opacity="0.6" />
            <path d="M50 15 A12 35 0 0 1 50 85" fill="none" opacity="0.6" />
          </g>
        )}
        {shape === 'prism' && (
          <g className={baseStyle}>
            <rect x="15" y="45" width="50" height="35" />
            <path d="M15 45 L35 20 L85 20 L85 55 L65 80 M35 20 L35 55" fill="none" />
          </g>
        )}
        {shape === 'pyramid' && (
          <g className={baseStyle}>
            <path d="M50 15 L15 70 L60 85 L85 45 Z" />
            <line x1="50" y1="15" x2="60" y2="85" />
          </g>
        )}
      </svg>
    </div>
  );
}
import React from 'react';

const SplineBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Container with filter applied - monochrome cyan like images */}
      <div 
        className="absolute inset-0"
        style={{
          filter: 'grayscale(100%) sepia(100%) hue-rotate(140deg) saturate(1.5) brightness(0.7) contrast(1.1)',
          opacity: 0.85
        }}
      >
        {/* Embedded Spline iframe */}
        <iframe 
          src="https://my.spline.design/claritystream-s6PyqNIt1ujRqoEv6Cgu8zRQ/" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
            pointerEvents: 'none' // Prevents iframe from interfering with navigation interactions
          }}
        />
      </div>
      
      {/* Subtle dark overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30"
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
};

export default SplineBackground;
import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

interface DisplayProps {
  value: string;
  isError?: boolean;
}

const Display: React.FC<DisplayProps> = ({ value, isError = false }) => {
  const displayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate the display when the value changes
    if (displayRef.current) {
      anime({
        targets: displayRef.current,
        scale: [0.95, 1],
        opacity: [0.7, 1],
        duration: 300,
        easing: 'easeInOutQuad',
      });
    }
  }, [value]);

  return (
    <div 
      ref={displayRef} 
      className={`display ${isError ? 'error' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Calculator display shows ${isError ? 'error' : value}`}
    >
      {value}
    </div>
  );
};

export default Display;
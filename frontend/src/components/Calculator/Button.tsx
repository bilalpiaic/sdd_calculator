import React, { useRef } from 'react';
import anime from 'animejs';

interface ButtonProps {
  label: string;
  value: string;
  type: 'number' | 'operator' | 'function';
  onClick: (value: string) => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  value, 
  type, 
  onClick, 
  disabled = false 
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (!disabled) {
      // Trigger animation
      if (buttonRef.current) {
        anime({
          targets: buttonRef.current,
          scale: [1, 1.1, 1],
          duration: 150,
          easing: 'easeInOutQuad',
        });
      }
      
      onClick(value);
    }
  };

  const className = `button ${type}`;
  
  return (
    <button 
      ref={buttonRef}
      className={className}
      onClick={handleClick}
      disabled={disabled}
      aria-label={label}
    >
      {label}
    </button>
  );
};

export default Button;
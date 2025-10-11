import React from 'react';
import Button from './Button';

interface ButtonPanelProps {
  onButtonClick: (value: string) => void;
}

const ButtonPanel: React.FC<ButtonPanelProps> = ({ onButtonClick }) => {
  const buttons = [
    // Row 1
    { label: 'C', value: 'C', type: 'function' as const },
    { label: '←', value: 'BACKSPACE', type: 'function' as const },
    { label: '%', value: '%', type: 'function' as const },
    { label: '÷', value: '/', type: 'operator' as const },
    
    // Row 2
    { label: '7', value: '7', type: 'number' as const },
    { label: '8', value: '8', type: 'number' as const },
    { label: '9', value: '9', type: 'number' as const },
    { label: '×', value: '*', type: 'operator' as const },
    
    // Row 3
    { label: '4', value: '4', type: 'number' as const },
    { label: '5', value: '5', type: 'number' as const },
    { label: '6', value: '6', type: 'number' as const },
    { label: '-', value: '-', type: 'operator' as const },
    
    // Row 4
    { label: '1', value: '1', type: 'number' as const },
    { label: '2', value: '2', type: 'number' as const },
    { label: '3', value: '3', type: 'number' as const },
    { label: '+', value: '+', type: 'operator' as const },
    
    // Row 5
    { label: '0', value: '0', type: 'number' as const },
    { label: '.', value: '.', type: 'number' as const },
    { label: '=', value: '=', type: 'operator' as const },
  ];

  return (
    <div className="button-panel">
      {buttons.map((btn, index) => (
        <Button
          key={index}
          label={btn.label}
          value={btn.value}
          type={btn.type}
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
};

export default ButtonPanel;
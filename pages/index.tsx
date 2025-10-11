import React from 'react';
import Calculator from '../frontend/src/components/Calculator/Calculator';

const CalculatorPage: React.FC = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Simple Animated Calculator</h1>
      <Calculator 
        onCalculate={(result) => console.log('Calculation result:', result)}
        onError={(error) => console.error('Calculator error:', error)}
      />
    </div>
  );
};

export default CalculatorPage;
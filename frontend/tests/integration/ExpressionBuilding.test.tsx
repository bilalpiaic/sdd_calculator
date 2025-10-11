import { render, screen, fireEvent } from '@testing-library/react';
import Calculator from '@/src/components/Calculator/Calculator';
import '@testing-library/jest-dom';

// Mock animejs since we can't test actual animations in jsdom
jest.mock('animejs', () => ({
  __esModule: true,
  default: jest.fn(() => ({ 
    finished: Promise.resolve() 
  }))
}));

describe('Calculator Expression Building Tests - User Story 3', () => {
  test('Test expression building functionality in tests/integration/CalculatorComponent.test.tsx', () => {
    render(<Calculator />);
    
    // Enter a multi-operator expression: 5 + 3 * 2
    fireEvent.click(screen.getByText('5'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('3'));
    fireEvent.click(screen.getByText('*'));
    fireEvent.click(screen.getByText('2'));
    
    // Check if the expression is displayed above the result
    const expressionDisplay = screen.getByText('5 + 3 * 2');
    expect(expressionDisplay).toBeInTheDocument();
  });

  test('Test backspace functionality in tests/integration/CalculatorComponent.test.tsx', () => {
    render(<Calculator />);
    
    // Enter some numbers: 123
    fireEvent.click(screen.getByText('1'));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('3'));
    
    // Verify display shows 123
    expect(screen.getByText('123')).toBeInTheDocument();
    
    // Click backspace
    fireEvent.click(screen.getByText('←'));
    
    // Verify display now shows 12
    expect(screen.getByText('12')).toBeInTheDocument();
    
    // Click backspace again
    fireEvent.click(screen.getByText('←'));
    
    // Verify display now shows 1
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  test('Test expression display above result in tests/integration/CalculatorComponent.test.tsx', () => {
    render(<Calculator />);
    
    // Enter an expression: 10 - 4
    fireEvent.click(screen.getByText('1'));
    fireEvent.click(screen.getByText('0'));
    fireEvent.click(screen.getByText('-'));
    fireEvent.click(screen.getByText('4'));
    
    // Check if the expression is displayed above the result
    const expressionDisplay = screen.getByText('10 - 4');
    expect(expressionDisplay).toBeInTheDocument();
  });
});
import { render, screen, fireEvent } from '@testing-library/react';
import Calculator from '@/src/components/Calculator/Calculator';
import '@testing-library/jest-dom';

describe('Calculator Component - User Story 1', () => {
  test('Test case "2 + 2 = 4" in tests/integration/CalculatorComponent.test.tsx', () => {
    render(<Calculator />);
    
    // Simulate entering "2 + 2 ="
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('='));

    // Check that the result is "4"
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  test('Test clear button functionality in tests/integration/CalculatorComponent.test.tsx', () => {
    render(<Calculator />);
    
    // Enter some calculation to change the display
    fireEvent.click(screen.getByText('1'));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('3'));
    
    // Verify the display shows "123"
    expect(screen.getByText('123')).toBeInTheDocument();
    
    // Click the clear button
    fireEvent.click(screen.getByText('C'));
    
    // Verify the display resets to "0"
    expect(screen.getByText('0')).toBeInTheDocument();
  });
});
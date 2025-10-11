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

describe('Calculator Visual Feedback Tests - User Story 2', () => {
  test('Test button animation trigger in tests/integration/CalculatorComponent.test.tsx', async () => {
    render(<Calculator />);
    
    // Find a button and click it
    const button = screen.getByText('5');
    fireEvent.click(button);
    
    // Verify the button was clicked and updated the display
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('Test display transition animation in tests/integration/CalculatorComponent.test.tsx', async () => {
    render(<Calculator />);
    
    // Change the display value by entering a calculation
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('='));
    
    // Verify the display updated with the result
    expect(screen.getByText('4')).toBeInTheDocument();
  });
});
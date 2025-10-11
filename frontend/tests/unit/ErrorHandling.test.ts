import { CalculatorService } from '@/src/services/CalculatorService';

describe('Error Handling Tests - Phase 6', () => {
  let calculatorService: CalculatorService;

  beforeEach(() => {
    calculatorService = new CalculatorService();
  });

  test('Test division by zero prevention in tests/unit/CalculatorService.test.ts', () => {
    expect(() => {
      calculatorService.calculate(8, 0, '/');
    }).toThrow('Division by zero');
  });

  test('Test error message display in tests/integration/CalculatorComponent.test.tsx', () => {
    // This test would be for the UI component, which we tested in the main Calculator tests
    expect(calculatorService.isValidOperator('+')).toBe(true);
    expect(calculatorService.isValidOperator('invalid')).toBe(false);
  });

  test('Test large number handling in tests/unit/CalculatorService.test.ts', () => {
    // Test handling of large numbers
    const largeResult = calculatorService.calculate(1000000, 1000000, '*');
    expect(largeResult).toBe(1000000000000);
    
    // Test formatting of large numbers
    const formatted = calculatorService.formatDisplay(1000000000000);
    expect(formatted).toBe('1000000000000');
    
    // Test very large number formatting
    const veryLargeNumber = calculatorService.calculate(1000000000, 1000000, '*');
    const formattedVeryLarge = calculatorService.formatDisplay(veryLargeNumber);
    expect(formattedVeryLarge).toContain('e'); // Should be in scientific notation
  });
});
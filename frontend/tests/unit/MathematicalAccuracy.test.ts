import { CalculatorService } from '@/src/services/CalculatorService';

describe('Mathematical Accuracy Requirements - SC-001', () => {
  let calculatorService: CalculatorService;

  beforeEach(() => {
    calculatorService = new CalculatorService();
  });

  test('Users can perform basic calculations with 100% mathematical accuracy', () => {
    // Addition
    expect(calculatorService.calculate(2, 3, '+')).toBe(5);
    expect(calculatorService.calculate(0, 5, '+')).toBe(5);
    expect(calculatorService.calculate(-2, 3, '+')).toBe(1);

    // Subtraction
    expect(calculatorService.calculate(5, 3, '-')).toBe(2);
    expect(calculatorService.calculate(0, 5, '-')).toBe(-5);
    expect(calculatorService.calculate(3, -2, '-')).toBe(5);

    // Multiplication
    expect(calculatorService.calculate(4, 3, '*')).toBe(12);
    expect(calculatorService.calculate(0, 5, '*')).toBe(0);
    expect(calculatorService.calculate(-2, 3, '*')).toBe(-6);

    // Division
    expect(calculatorService.calculate(8, 2, '/')).toBe(4);
    expect(calculatorService.calculate(7, 2, '/')).toBe(3.5);
    expect(calculatorService.calculate(-6, 2, '/')).toBe(-3);
  });

  test('Should handle floating point precision correctly', () => {
    const result = calculatorService.calculate(0.1, 0.2, '+');
    // Use toBeCloseTo for floating point comparison
    expect(result).toBeCloseTo(0.3);
  });

  test('Should format display values with appropriate precision', () => {
    const result = calculatorService.calculate(2, 3, '/');
    // The division 2/3 results in 0.666..., which should be formatted properly
    const formatted = calculatorService.formatDisplay(result);
    expect(formatted).toMatch(/^0\.6+/); // Should start with 0.6
  });

  test('Should handle edge cases correctly', () => {
    // Large numbers
    expect(calculatorService.calculate(1000000, 1000000, '*')).toBe(1000000000000);

    // Division by 1
    expect(calculatorService.calculate(42, 1, '/')).toBe(42);

    // Multiplication by 0
    expect(calculatorService.calculate(42, 0, '*')).toBe(0);

    // Identity operations
    expect(calculatorService.calculate(42, 0, '+')).toBe(42);
    expect(calculatorService.calculate(42, 1, '*')).toBe(42);
  });
});
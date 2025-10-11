import { CalculatorService } from '@/src/services/CalculatorService';

describe('CalculatorService', () => {
  let calculatorService: CalculatorService;

  beforeEach(() => {
    calculatorService = new CalculatorService();
  });

  describe('calculate', () => {
    test('should add two numbers correctly', () => {
      const result = calculatorService.calculate(2, 3, '+');
      expect(result).toBe(5);
    });

    test('should subtract two numbers correctly', () => {
      const result = calculatorService.calculate(5, 3, '-');
      expect(result).toBe(2);
    });

    test('should multiply two numbers correctly', () => {
      const result = calculatorService.calculate(4, 3, '*');
      expect(result).toBe(12);
    });

    test('should divide two numbers correctly', () => {
      const result = calculatorService.calculate(8, 2, '/');
      expect(result).toBe(4);
    });

    test('should handle division by zero appropriately', () => {
      expect(() => {
        calculatorService.calculate(8, 0, '/');
      }).toThrow('Division by zero');
    });

    test('should handle decimal calculations correctly', () => {
      const result = calculatorService.calculate(0.1, 0.2, '+');
      expect(result).toBeCloseTo(0.3);
    });

    test('should throw error for invalid operator', () => {
      expect(() => {
        calculatorService.calculate(5, 3, '^' as any);
      }).toThrow('Invalid operator: ^');
    });
  });

  describe('formatDisplay', () => {
    test('should format whole numbers correctly', () => {
      expect(calculatorService.formatDisplay(42)).toBe('42');
    });

    test('should format decimal numbers correctly', () => {
      expect(calculatorService.formatDisplay(3.14159)).toBe('3.14159');
    });

    test('should handle floating point precision correctly', () => {
      const result = calculatorService.calculate(0.1, 0.2, '+');
      expect(calculatorService.formatDisplay(result)).toBe('0.3');
    });

    test('should format large numbers appropriately', () => {
      expect(calculatorService.formatDisplay(1000000000000)).toBe('1000000000000');
    });
  });

  describe('evaluateExpression', () => {
    test('should evaluate simple expression correctly', () => {
      const result = calculatorService.evaluateExpression('2 + 3');
      expect(result).toBe(5);
    });

    test('should throw error for invalid expressions', () => {
      expect(() => {
        calculatorService.evaluateExpression('2 +');
      }).toThrow();
    });
  });

  describe('isValidOperator', () => {
    test('should return true for valid operators', () => {
      expect(calculatorService.isValidOperator('+')).toBe(true);
      expect(calculatorService.isValidOperator('-')).toBe(true);
      expect(calculatorService.isValidOperator('*')).toBe(true);
      expect(calculatorService.isValidOperator('/')).toBe(true);
    });

    test('should return false for invalid operators', () => {
      expect(calculatorService.isValidOperator('^')).toBe(false);
      expect(calculatorService.isValidOperator('x')).toBe(false);
    });
  });
});
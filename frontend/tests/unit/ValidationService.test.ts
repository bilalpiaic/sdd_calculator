import { ValidationService } from '@/src/services/ValidationService';

describe('ValidationService', () => {
  let validationService: ValidationService;

  beforeEach(() => {
    validationService = new ValidationService();
  });

  describe('validateInput', () => {
    test('should return true for valid numbers', () => {
      expect(validationService.validateInput('123')).toBe(true);
      expect(validationService.validateInput('0')).toBe(true);
      expect(validationService.validateInput('-5')).toBe(true);
    });

    test('should return true for valid operators', () => {
      expect(validationService.validateInput('+')).toBe(true);
      expect(validationService.validateInput('-')).toBe(true);
      expect(validationService.validateInput('*')).toBe(true);
      expect(validationService.validateInput('/')).toBe(true);
    });

    test('should return true for special functions', () => {
      expect(validationService.validateInput('C')).toBe(true);
      expect(validationService.validateInput('=')).toBe(true);
    });

    test('should return true for decimal point', () => {
      expect(validationService.validateInput('.')).toBe(true);
    });

    test('should return false for invalid inputs', () => {
      expect(validationService.validateInput('abc')).toBe(false);
      expect(validationService.validateInput('')).toBe(false);
      expect(validationService.validateInput('!')).toBe(false);
    });
  });

  describe('isNumber', () => {
    test('should return true for numbers', () => {
      expect(validationService.isNumber('123')).toBe(true);
      expect(validationService.isNumber('0')).toBe(true);
      expect(validationService.isNumber('-5')).toBe(true);
    });

    test('should return false for non-numbers', () => {
      expect(validationService.isNumber('+')).toBe(false);
      expect(validationService.isNumber('abc')).toBe(false);
      expect(validationService.isNumber('.')).toBe(false);
    });
  });

  describe('isOperator', () => {
    test('should return true for valid operators', () => {
      expect(validationService.isOperator('+')).toBe(true);
      expect(validationService.isOperator('-')).toBe(true);
      expect(validationService.isOperator('*')).toBe(true);
      expect(validationService.isOperator('/')).toBe(true);
    });

    test('should return false for non-operators', () => {
      expect(validationService.isOperator('123')).toBe(false);
      expect(validationService.isOperator('C')).toBe(false);
    });
  });

  describe('isSpecialFunction', () => {
    test('should return true for special functions', () => {
      expect(validationService.isSpecialFunction('C')).toBe(true);
      expect(validationService.isSpecialFunction('CE')).toBe(true);
      expect(validationService.isSpecialFunction('=')).toBe(true);
      expect(validationService.isSpecialFunction('±')).toBe(true);
      expect(validationService.isSpecialFunction('%')).toBe(true);
    });

    test('should return false for non-special functions', () => {
      expect(validationService.isSpecialFunction('+')).toBe(false);
      expect(validationService.isSpecialFunction('123')).toBe(false);
    });
  });

  describe('isExpressionValid', () => {
    test('should return true for valid expressions', () => {
      expect(validationService.isExpressionValid(['2', '+', '3'])).toBe(true);
      expect(validationService.isExpressionValid(['5'])).toBe(true);
      expect(validationService.isExpressionValid([])).toBe(true);
    });

    test('should return false for invalid expressions', () => {
      expect(validationService.isExpressionValid(['2', '+'])).toBe(false); // incomplete
      expect(validationService.isExpressionValid(['+', '2'])).toBe(false); // starts with operator
      expect(validationService.isExpressionValid(['2', '+', '+', '3'])).toBe(false); // consecutive operators
    });
  });

  describe('wouldCauseDivisionByZero', () => {
    test('should return true when division by zero would occur', () => {
      expect(validationService.wouldCauseDivisionByZero(5, 0, '/')).toBe(true);
    });

    test('should return false when division by zero would not occur', () => {
      expect(validationService.wouldCauseDivisionByZero(5, 2, '/')).toBe(false);
      expect(validationService.wouldCauseDivisionByZero(5, 0, '*')).toBe(false);
    });
  });
});
export class ValidationService {
  /**
   * Validates user input
   * @param input The input to validate
   * @returns True if the input is valid, false otherwise
   */
  validateInput(input: string): boolean {
    if (typeof input !== 'string' || input.length === 0) {
      return false;
    }

    // Check if it's a valid number, operator, or special function
    return this.isNumber(input) || 
           this.isOperator(input) || 
           this.isSpecialFunction(input) ||
           this.isDecimalPoint(input);
  }

  /**
   * Validates number input for potential overflow
   * @param numStr The number string to validate
   * @returns True if the number is within acceptable range, false otherwise
   */
  isValidNumberForCalculation(numStr: string): boolean {
    const num = parseFloat(numStr);
    return isFinite(num) && !isNaN(num) && Math.abs(num) <= Number.MAX_SAFE_INTEGER;
  }

  /**
   * Checks if the value is a number
   * @param value The value to check
   * @returns True if the value is a number, false otherwise
   */
  isNumber(value: string): boolean {
    return /^-?\d+$/.test(value);
  }

  /**
   * Checks if the value is a decimal point
   * @param value The value to check
   * @returns True if the value is a decimal point, false otherwise
   */
  isDecimalPoint(value: string): boolean {
    return value === '.';
  }

  /**
   * Checks if the value is an operator
   * @param value The value to check
   * @returns True if the value is an operator, false otherwise
   */
  isOperator(value: string): boolean {
    return ['+', '-', '*', '/'].includes(value);
  }

  /**
   * Checks if the value is a special function (like clear, equals, etc.)
   * @param value The value to check
   * @returns True if the value is a special function, false otherwise
   */
  isSpecialFunction(value: string): boolean {
    return ['C', '=', 'CE', '±', '%'].includes(value);
  }

  /**
   * Validates an expression sequence to ensure it's syntactically valid
   * @param expressionTokens The expression tokens to validate
   * @returns True if the expression is valid, false otherwise
   */
  isExpressionValid(expressionTokens: string[]): boolean {
    if (expressionTokens.length === 0) {
      return true;
    }

    // Check that expression alternates between numbers and operators
    let expectingNumber = true;
    
    for (let i = 0; i < expressionTokens.length; i++) {
      const token = expressionTokens[i];
      
      // Check if the token is valid
      if (!this.validateInput(token)) {
        return false;
      }
      
      // Check if token type matches expected type
      if (expectingNumber) {
        if (!this.isNumber(token) && !this.isDecimalPoint(token) && token !== '.') {
          // Allow operators only if it's NOT the last token and next token is a number (for negative numbers)
          if (this.isOperator(token) && i < expressionTokens.length - 1 && this.isNumber(expressionTokens[i+1])) {
            continue; // This is likely a negative sign, so continue expecting a number
          }
          return false;
        }
      } else {
        if (!this.isOperator(token)) {
          return false;
        }
      }
      
      // After an operator, expect a number; after a number, expect an operator or end
      if (this.isOperator(token)) {
        expectingNumber = true;
      } else if (this.isNumber(token)) {
        expectingNumber = false;
      }
    }
    
    // If the last token is an operator, the expression is incomplete
    const lastToken = expressionTokens[expressionTokens.length - 1];
    if (this.isOperator(lastToken)) {
      return false;
    }
    
    return true;
  }

  /**
   * Validates if division by zero would occur
   * @param operand1 The first operand
   * @param operand2 The second operand
   * @param operator The operator
   * @returns True if the operation is safe, false if division by zero would occur
   */
  wouldCauseDivisionByZero(operand1: number, operand2: number, operator: string): boolean {
    if (operator === '/' && operand2 === 0) {
      return true;
    }
    return false;
  }
}
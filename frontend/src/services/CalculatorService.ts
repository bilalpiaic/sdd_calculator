import { Calculation, performCalculation } from '../models/Calculation';

export class CalculatorService {
  /**
   * Performs a calculation with two operands and an operator
   * @param operand1 The first operand
   * @param operand2 The second operand
   * @param operator The operator (+, -, *, /)
   * @returns The result of the calculation
   */
  calculate(operand1: number, operand2: number, operator: string): number {
    if (!this.isValidOperator(operator)) {
      throw new Error(`Invalid operator: ${operator}`);
    }

    // Use the Calculation model for the actual computation
    const calculation: Calculation = performCalculation(operand1, operand2, operator);
    return calculation.result;
  }

  /**
   * Evaluates a full expression string following operator precedence
   * @param expression The expression string to evaluate
   * @returns The result of the evaluation
   */
  evaluateExpression(expression: string): number {
    // Tokenize the expression
    const tokens = this.tokenizeExpression(expression);
    if (tokens.length === 0) {
      return 0;
    }

    // Parse the tokens into numbers and operators respecting precedence
    return this.parseAndEvaluate(tokens);
  }

  /**
   * Parses and evaluates tokens respecting operator precedence
   * @param tokens The tokens to parse and evaluate
   * @returns The result of the evaluation
   */
  private parseAndEvaluate(tokens: string[]): number {
    // Implementation of a basic expression evaluator with operator precedence
    // First, handle multiplication and division from left to right
    let tempTokens = [...tokens];
    
    // Handle * and / first (higher precedence)
    for (let i = 1; i < tempTokens.length; i += 2) {
      if (tempTokens[i] === '*' || tempTokens[i] === '/') {
        const left = parseFloat(tempTokens[i - 1]);
        const right = parseFloat(tempTokens[i + 1]);
        const result = tempTokens[i] === '*' ? left * right : left / right;
        
        // Replace the operation with its result
        tempTokens.splice(i - 1, 3, result.toString());
        i -= 2; // Adjust index since we removed 2 elements
      }
    }
    
    // Then handle + and - (lower precedence)
    while (tempTokens.length > 1) {
      const left = parseFloat(tempTokens[0]);
      const operator = tempTokens[1];
      const right = parseFloat(tempTokens[2]);
      let result: number;
      
      if (operator === '+') {
        result = left + right;
      } else if (operator === '-') {
        result = left - right;
      } else {
        throw new Error(`Unexpected operator: ${operator}`);
      }
      
      // Replace the operation with its result
      tempTokens.splice(0, 3, result.toString());
    }
    
    return parseFloat(tempTokens[0]);
  }

  /**
   * Formats a number for display
   * @param value The number to format
   * @returns The formatted string representation
   */
  formatDisplay(value: number): string {
    // Handle invalid numbers
    if (!isFinite(value)) {
      throw new Error('Invalid number for display');
    }
    
    // Handle floating point precision
    let result = parseFloat(value.toFixed(10)).toString();
    
    // Limit length to prevent overflow in display
    if (result.length > 12) {
      if (Math.abs(value) > 1e10 || Math.abs(value) < 1e-6) {
        result = value.toExponential(6);
      } else {
        result = parseFloat(value.toFixed(10 - Math.floor(Math.log10(Math.abs(value))))).toString();
      }
    }
    
    return result;
  }

  /**
   * Validates if the operator is one of the supported operators
   * @param operator The operator to validate
   * @returns True if the operator is valid, false otherwise
   */
  isValidOperator(operator: string): boolean {
    return ['+', '-', '*', '/'].includes(operator);
  }

  /**
   * Tokenizes an expression string into components
   * @param expression The expression string to tokenize
   * @returns Array of tokens (numbers and operators)
   */
  private tokenizeExpression(expression: string): string[] {
    // Simplified tokenization - in a real implementation, you'd need a proper parser
    // This just splits on spaces and other operators
    return expression.split(/\s+/).filter(token => token.length > 0);
  }
}
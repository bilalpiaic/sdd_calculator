export interface Calculation {
  operand1: number;
  operand2: number;
  operator: string;
  result: number;
  isValid: boolean;
}

export const performCalculation = (operand1: number, operand2: number, operator: string): Calculation => {
  let result: number;
  let isValid = true;

  switch (operator) {
    case '+':
      result = operand1 + operand2;
      break;
    case '-':
      result = operand1 - operand2;
      break;
    case '*':
      result = operand1 * operand2;
      break;
    case '/':
      if (operand2 === 0) {
        // Division by zero should be handled separately by validation
        throw new Error('Division by zero');
      }
      result = operand1 / operand2;
      break;
    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }

  // Handle floating point precision issues
  result = Math.round(result * 1000000) / 1000000;

  return {
    operand1,
    operand2,
    operator,
    result,
    isValid
  };
};
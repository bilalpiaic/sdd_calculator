export interface CalculatorState {
  displayValue: string;
  previousValue: number | null;
  operation: string | null;
  waitingForOperand: boolean;
  expression: string;
  error: string | null;
}

export const initialCalculatorState: CalculatorState = {
  displayValue: '0',
  previousValue: null,
  operation: null,
  waitingForOperand: false,
  expression: '',
  error: null,
};
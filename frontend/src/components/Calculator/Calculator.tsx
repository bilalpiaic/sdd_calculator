import { useState } from 'react';
import { CalculatorState, initialCalculatorState } from '../../models/CalculatorState';
import { CalculatorService } from '../../services/CalculatorService';
import { ValidationService } from '../../services/ValidationService';
import { Expression, createExpression, addTokenToExpression } from '../../models/Expression';
import Display from './Display';
import ButtonPanel from './ButtonPanel';
import '../../styles/calculator.css';

interface CalculatorProps {
  initialValue?: string;
  onCalculate?: (result: number) => void;
  onError?: (error: string) => void;
}

const calculatorService = new CalculatorService();
const validationService = new ValidationService();

const Calculator: React.FC<CalculatorProps> = ({ 
  initialValue = '0', 
  onCalculate, 
  onError 
}) => {
  const [state, setState] = useState<CalculatorState>(() => {
    // Initialize with an empty expression
    const initialExpression = createExpression([]);
    return { 
      ...initialCalculatorState, 
      displayValue: initialValue,
      expression: initialExpression.formattedString
    };
  });
  
  const handleButtonClick = (value: string) => {
    try {
      let newState = { ...state };
      // Convert the expression string to ExpressionTokens for the createExpression function
      const expressionTokens = state.expression.split(' ').filter(token => token.length > 0).map(token => {
        // Determine if it's a number or operator based on simple checks
        // This is a simplified approach - in a real app you might need a proper parser
        const isNumber = !isNaN(parseFloat(token)) && isFinite(parseFloat(token));
        return {
          type: isNumber ? 'number' as const : 'operator' as const,
          value: token
        };
      });
      let currentExpression = createExpression(expressionTokens);
      
      if (validationService.isNumber(value) || value === '.') {
        // Handle number input
        if (newState.waitingForOperand) {
          newState.displayValue = value === '.' ? '0.' : value;
          newState.waitingForOperand = false;
          
          // Add operator and new operand to expression
          if (newState.operation) {
            currentExpression = addTokenToExpression(currentExpression, { type: 'operator', value: newState.operation });
            currentExpression = addTokenToExpression(currentExpression, { type: 'number', value: newState.displayValue });
          }
        } else {
          if (value === '.' && newState.displayValue.includes('.')) {
            // Don't add multiple decimal points
            return;
          }
          newState.displayValue = newState.displayValue === '0' && value !== '.' 
            ? value 
            : newState.displayValue + value;
          
          // Update the last token in the expression
          if (currentExpression.tokens.length > 0 && currentExpression.tokens[currentExpression.tokens.length - 1].type === 'number') {
            const newTokens = [...currentExpression.tokens];
            newTokens[newTokens.length - 1].value = newState.displayValue;
            currentExpression = createExpression(newTokens);
          } else {
            currentExpression = addTokenToExpression(currentExpression, { type: 'number', value: newState.displayValue });
          }
        }
      } 
      else if (validationService.isOperator(value)) {
        // Handle operator input
        const inputValue = parseFloat(newState.displayValue);
        
        // Prevent invalid consecutive operators (e.g., "2 + + 3")
        if (newState.operation && newState.waitingForOperand) {
          // If we're waiting for an operand but getting another operator,
          // replace the current operator with the new one
          newState.operation = value;
          
          // Update the last token in the expression to the new operator
          if (currentExpression.tokens.length > 0) {
            const newTokens = [...currentExpression.tokens];
            if (newTokens[newTokens.length - 1].type === 'operator') {
              newTokens[newTokens.length - 1].value = value;
              currentExpression = createExpression(newTokens);
            }
          }
        } else {
          if (newState.previousValue === null) {
            newState.previousValue = inputValue;
            currentExpression = addTokenToExpression(currentExpression, { type: 'number', value: newState.displayValue.toString() });
          } else if (!newState.waitingForOperand) {
            // Perform the previous operation
            const result = calculatorService.calculate(
              newState.previousValue, 
              inputValue, 
              newState.operation!
            );
            
            newState.displayValue = calculatorService.formatDisplay(result);
            newState.previousValue = result;
            
            if (onCalculate) {
              onCalculate(result);
            }
          }
          
          newState.operation = value;
          newState.waitingForOperand = true;
          
          // Add the operator to the expression
          currentExpression = addTokenToExpression(currentExpression, { type: 'operator', value });
        }
      } 
      else if (value === '=') {
        // Handle equals
        if (newState.operation && newState.previousValue !== null) {
          const inputValue = parseFloat(newState.displayValue);
          
          if (validationService.wouldCauseDivisionByZero(
            newState.previousValue, 
            inputValue, 
            newState.operation
          )) {
            throw new Error('Division by zero');
          }
          
          const result = calculatorService.calculate(
            newState.previousValue, 
            inputValue, 
            newState.operation
          );
          
          newState.displayValue = calculatorService.formatDisplay(result);
          newState.previousValue = null;
          newState.operation = null;
          newState.waitingForOperand = true;
          
          if (onCalculate) {
            onCalculate(result);
          }
        }
      } 
      else if (value === 'C' || value === 'AC') {
        // Handle clear - reset to initial state with empty expression
        newState = { ...initialCalculatorState };
        currentExpression = createExpression([]);
      }
      else if (value === 'BACKSPACE') {
        // Handle backspace functionality
        if (newState.displayValue.length > 1) {
          // Remove last character from display value
          newState.displayValue = newState.displayValue.slice(0, -1);
          
          // Update the last token in the expression
          if (currentExpression.tokens.length > 0) {
            const newTokens = [...currentExpression.tokens];
            const lastToken = newTokens[newTokens.length - 1];
            
            if (lastToken.type === 'number') {
              const updatedValue = newState.displayValue;
              lastToken.value = updatedValue;
              currentExpression = createExpression(newTokens);
            }
          }
        } else {
          // If only one character, clear to "0"
          newState.displayValue = '0';
        }
      }
      
      // Update expression in the state
      newState.expression = currentExpression.formattedString;
      
      setState(newState);
    } catch (error: any) {
      const errorMessage = error.message || 'An error occurred';
      setState(prev => ({
        ...prev,
        displayValue: 'Error',
        expression: prev.expression,
        error: errorMessage
      }));
      
      if (onError) {
        onError(errorMessage);
      }
    }
  };

  return (
    <div className="calculator" role="main">
      <h2>Calculator</h2>
      {state.expression && (
        <div className="expression-display" aria-label="Expression being calculated">
          {state.expression}
        </div>
      )}
      <Display 
        value={state.displayValue} 
        isError={state.error !== null} 
      />
      <ButtonPanel onButtonClick={handleButtonClick} />
    </div>
  );
};

export default Calculator;
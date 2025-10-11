# Data Model: Simple Animated Calculator

## Entities

### CalculatorState
- **Purpose**: Represents the current state of the calculator
- **Fields**:
  - `displayValue`: string - The current value shown in the display
  - `previousValue`: number - The previously entered value for calculations
  - `operation`: string|null - The current operation (+, -, *, /, or null)
  - `waitingForOperand`: boolean - Whether the calculator is waiting for the next operand
  - `expression`: string - The full expression being built
  - `error`: string|null - Any error message to display

### Calculation
- **Purpose**: Represents a single mathematical operation
- **Fields**:
  - `operand1`: number - The first operand
  - `operand2`: number - The second operand  
  - `operator`: string - The operator (+, -, *, /)
  - `result`: number - The result of the operation
  - `isValid`: boolean - Whether the calculation is valid

### Expression
- **Purpose**: Represents the mathematical expression being built
- **Fields**:
  - `tokens`: Array<string> - Individual parts of the expression (numbers and operators)
  - `isValid`: boolean - Whether the expression is syntactically valid
  - `formattedString`: string - The expression formatted for display

## Relationships
- CalculatorState contains one Calculation (current operation)
- CalculatorState contains one Expression (current expression being built)

## Validation Rules
- CalculatorState.displayValue must be a valid number string or 'Error'
- Calculation operands must be finite numbers
- Calculation operator must be one of: '+', '-', '*', '/'
- Expression tokens must alternate between numbers and operators
- Division by zero must be prevented by validation

## State Transitions
- Initial state: displayValue = '0', previousValue = null, operation = null, waitingForOperand = false
- Number input: Updates displayValue, potentially replacing value if waitingForOperand
- Operator input: Stores current displayValue as previousValue, sets operation, sets waitingForOperand = true
- Equals input: Performs calculation, updates displayValue with result
- Clear input: Resets to initial state
- Error state: Prevents further input until cleared
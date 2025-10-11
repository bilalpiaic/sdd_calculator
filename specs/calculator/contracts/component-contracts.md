# Component Contracts: Simple Animated Calculator

## Calculator Component Interface

### Calculator.tsx
**Purpose**: Main calculator component that manages state and renders all subcomponents.

**Props**:
- `initialValue?: string` - Initial value for the calculator display (default: '0')
- `onCalculate?: (result: number) => void` - Callback when calculation is completed
- `onError?: (error: string) => void` - Callback when error occurs

**State**:
- `displayValue: string` - Current value shown in the display
- `previousValue: number | null` - Previous value for calculations
- `operation: string | null` - Current operation (+, -, *, /)
- `waitingForOperand: boolean` - Whether waiting for next operand

### Display.tsx
**Purpose**: Component that shows the current value/expression.

**Props**:
- `value: string` - Value to display
- `isError?: boolean` - Whether to show the display in error state

**Events**:
- None (passive display component)

### Button.tsx
**Purpose**: Individual calculator button with animation.

**Props**:
- `label: string` - Text to display on button
- `value: string` - Value associated with the button
- `type: 'number' | 'operator' | 'function'` - Type of button
- `onClick: (value: string) => void` - Handler when button is clicked
- `disabled?: boolean` - Whether button is disabled

**Events**:
- `onClick`: Emitted when button is clicked

### ButtonPanel.tsx
**Purpose**: Contains and arranges all calculator buttons.

**Props**:
- `onButtonClick: (value: string) => void` - Handler when any button is clicked

**Events**:
- `onButtonClick`: Emitted when any child button is clicked

## Service Contracts

### CalculatorService.ts
**Purpose**: Handles all mathematical calculations and operations.

**Methods**:
- `calculate(operand1: number, operand2: number, operator: string): number` - Performs calculation
- `formatDisplay(value: number): string` - Formats number for display
- `isValidExpression(expression: string): boolean` - Validates expression syntax
- `evaluateExpression(expression: string): number` - Evaluates full expression

**Error Handling**:
- DivisionByZeroError: Thrown when attempting division by zero
- InvalidOperationError: Thrown when operation is invalid

### ValidationService.ts
**Purpose**: Handles input validation and error checking.

**Methods**:
- `validateInput(input: string): boolean` - Validates user input
- `isOperator(value: string): boolean` - Checks if value is an operator
- `isNumber(value: string): boolean` - Checks if value is a number
- `isSpecialFunction(value: string): boolean` - Checks if value is special function (C, =, etc.)
- `isExpressionValid(expression: string[]): boolean` - Validates expression sequence
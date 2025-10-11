export interface ExpressionToken {
  type: 'number' | 'operator';
  value: string;
}

export interface Expression {
  tokens: ExpressionToken[];
  isValid: boolean;
  formattedString: string;
}

export const createExpression = (tokens: ExpressionToken[]): Expression => {
  const isValid = validateExpression(tokens);
  const formattedString = formatExpression(tokens);
  
  return {
    tokens,
    isValid,
    formattedString
  };
};

export const validateExpression = (tokens: ExpressionToken[]): boolean => {
  if (tokens.length === 0) return true;

  // Check that expression alternates between numbers and operators
  let expectingNumber = true;
  for (let i = 0; i < tokens.length; i++) {
    if (expectingNumber && tokens[i].type !== 'number') {
      return false;
    }
    if (!expectingNumber && tokens[i].type !== 'operator') {
      return false;
    }
    
    expectingNumber = !expectingNumber;
  }
  
  // If the last token is an operator, the expression is incomplete
  if (tokens.length > 0 && tokens[tokens.length - 1].type === 'operator') {
    return false;
  }
  
  return true;
};

export const formatExpression = (tokens: ExpressionToken[]): string => {
  return tokens.map(token => token.value).join(' ');
};

export const addTokenToExpression = (expression: Expression, token: ExpressionToken): Expression => {
  const newTokens = [...expression.tokens, token];
  return createExpression(newTokens);
};
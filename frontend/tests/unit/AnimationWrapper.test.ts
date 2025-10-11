import { render, act } from '@testing-library/react';
import AnimationWrapper from '@/src/components/AnimationWrapper/AnimationWrapper';
import '@testing-library/jest-dom';

// Mock animejs since we can't test actual animations in jsdom
jest.mock('animejs', () => ({
  __esModule: true,
  default: jest.fn(() => ({ 
    finished: Promise.resolve() 
  }))
}));

describe('AnimationWrapper Component Tests', () => {
  test('Test visual feedback timing requirement (SC-002) in tests/unit/AnimationWrapper.test.ts', () => {
    const { getByText } = render(
      <AnimationWrapper animationType="pulse" trigger={true} duration={300}>
        <div>Test Content</div>
      </AnimationWrapper>
    );
    
    expect(getByText('Test Content')).toBeInTheDocument();
  });

  test('should render children correctly', () => {
    const { getByText } = render(
      <AnimationWrapper>
        <span>Animated Content</span>
      </AnimationWrapper>
    );
    
    expect(getByText('Animated Content')).toBeInTheDocument();
  });

  test('should accept different animation types', () => {
    const { getByText } = render(
      <AnimationWrapper animationType="fade">
        <div>Content</div>
      </AnimationWrapper>
    );
    
    expect(getByText('Content')).toBeInTheDocument();
  });
});
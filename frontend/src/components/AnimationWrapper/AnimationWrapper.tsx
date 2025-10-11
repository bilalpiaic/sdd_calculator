import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

interface AnimationWrapperProps {
  children: React.ReactNode;
  animationType?: 'pulse' | 'fade' | 'scale' | 'slide';
  trigger?: boolean;
  duration?: number;
  delay?: number;
}

const AnimationWrapper: React.FC<AnimationWrapperProps> = ({ 
  children, 
  animationType = 'pulse',
  trigger = false,
  duration = 300,
  delay = 0
}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (trigger && elementRef.current) {
      // Define animation based on type
      let animationParams: anime.AnimeParams = {
        targets: elementRef.current,
        duration: duration,
        delay: delay,
        easing: 'easeInOutQuad'
      };

      switch (animationType) {
        case 'pulse':
          animationParams.scale = [1.1, 1];
          break;
        case 'fade':
          animationParams.opacity = [0.5, 1];
          break;
        case 'scale':
          animationParams.scale = [0.95, 1];
          break;
        case 'slide':
          animationParams.translateY = [-5, 0];
          break;
        default:
          animationParams.scale = [1.1, 1];
      }

      anime(animationParams);
    }
  }, [trigger, animationType, duration, delay]);

  return (
    <div ref={elementRef}>
      {children}
    </div>
  );
};

export default AnimationWrapper;
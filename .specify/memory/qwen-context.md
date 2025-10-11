# Qwen Agent Context: Calculator Project

## Project Overview
This document provides context for the Qwen AI agent working on the Simple Animated Calculator project.

## Technology Stack

### Frontend Framework
- **Next.js 14+**: React-based framework for building the calculator application
- **React 18+**: Component-based UI library with hooks for state management
- **TypeScript 5+**: Type-safe JavaScript for enhanced development experience

### Animation
- **Anime.js**: Lightweight animation library for smooth, subtle UI transitions and feedback

### Styling
- **CSS Modules**: Scoped styling to prevent CSS conflicts
- **Responsive Design**: Using CSS Grid and Flexbox for cross-device compatibility

### Testing
- **Jest**: Testing framework for unit and integration tests
- **React Testing Library**: For component testing
- **Coverage Requirement**: Minimum 90% test coverage across all calculator functionality

### Development Environment
- **Node.js 18+**: Runtime environment
- **npm 9+**: Package manager
- **UV Environment**: Secure, isolated development environment following security best practices

## Architecture Patterns

### Component Structure
- Calculator component as main container
- Separate Display, Button, and ButtonPanel components
- AnimationWrapper component for handling UI transitions
- Model layer for business logic (CalculatorState, Calculation, Expression)

### State Management
- React hooks (useState, useEffect, useReducer) for local component state
- Component props for passing data and callbacks between components

### Service Layer
- CalculatorService: Handles mathematical calculations
- ValidationService: Handles input validation and error detection

## Key Requirements
- Mathematical accuracy is paramount, with 100% correctness required for all calculations
- All functions must be TDD implemented with tests written before implementation
- Input validation must prevent errors like division by zero
- Visual feedback should use subtle animations that enhance UX without being distracting
- Must support responsive design for desktop, tablet, and mobile devices
- All operations must respond within 100ms

## Development Workflow
- Test-driven development approach (write tests first)
- Focus on simplicity first, then additional features
- Code reviews required for all pull requests
- Maintain 90%+ test coverage for mathematical operations
- Follow accessibility best practices for inclusive design
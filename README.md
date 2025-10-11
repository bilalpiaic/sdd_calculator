# Simple Animated Calculator

A simple, responsive calculator with smooth animations built using Next.js, TypeScript, and Anime.js.

## Features

- Basic arithmetic operations (addition, subtraction, multiplication, division)
- Visual feedback with subtle animations for button presses
- Expression building with display of current expression
- Error handling (e.g., division by zero)
- Responsive design for desktop, tablet, and mobile
- Backspace functionality to correct input
- Clean, intuitive user interface

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd simple-animated-calculator
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   
   or
   
   ```bash
   yarn install
   ```

### Running the Application

- Development mode:
  ```bash
  npm run dev
  ```
  
  The application will be available at http://localhost:3000

- Production build:
  ```bash
  npm run build
  npm start
  ```

### Running Tests

- Run all tests:
  ```bash
  npm test
  ```
  
  or to run with coverage (required 90%+ as per constitution):
  ```bash
  npm run test:coverage
  ```

## Usage

The calculator supports all basic arithmetic operations:
- Numbers: 0-9
- Operators: +, -, ×, ÷
- Functions: Clear (C), Backspace (←), Percentage (%), Equals (=)

To build complex expressions, simply enter numbers and operators in sequence. The current expression will be displayed above the result.

## Architecture

This application follows a clean architecture pattern:

- `frontend/src/components/` - React components for the UI
- `frontend/src/models/` - Data models and state definitions
- `frontend/src/services/` - Business logic and calculations
- `frontend/src/styles/` - CSS styling
- `frontend/tests/` - Unit and integration tests

### Key Components

- `Calculator` - Main calculator component that manages state and user interactions
- `Display` - Shows the current value or expression
- `ButtonPanel` - Grid of calculator buttons
- `Button` - Individual calculator button with animation
- `AnimationWrapper` - Provides animation functionality

### Key Services

- `CalculatorService` - Handles mathematical calculations
- `ValidationService` - Handles input validation

## Test Coverage

The application maintains 90%+ test coverage as required by the project constitution. All mathematical operations are thoroughly tested for accuracy.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

This project is licensed under the ISC License.
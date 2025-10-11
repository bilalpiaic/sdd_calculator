# Quickstart Guide: Simple Animated Calculator

## Prerequisites

- Node.js version 18.0 or higher
- npm version 9.0 or higher (or yarn)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd [repository-name]
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open the calculator**
   - Open your browser and navigate to `http://localhost:3000`
   - The calculator will be displayed and ready to use

## Development Commands

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm test` - Run unit tests
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Run code linter
- `npm run format` - Format code with Prettier

## Project Structure

```
frontend/
├── src/
│   ├── components/     # React components
│   │   ├── Calculator/
│   │   └── AnimationWrapper/
│   ├── models/         # Data models
│   ├── services/       # Business logic
│   ├── styles/         # CSS modules
│   └── pages/          # Page components
├── tests/             # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── public/            # Static assets
└── package.json       # Dependencies and scripts
```

## Running Tests

- To run all tests: `npm test`
- To run tests in watch mode: `npm test -- --watch`
- To run tests with coverage: `npm run test:coverage`

The calculator implementation must maintain at least 90% test coverage as specified in the constitution.

## Building for Production

1. Create a production build:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## Environment Configuration

The calculator application uses standard Next.js environment handling. For local development, you can create a `.env.local` file in the root directory with any environment-specific configurations.

## Key Features

- Basic arithmetic operations (addition, subtraction, multiplication, division)
- Subtle animations for button presses and result transitions
- Input validation and error handling (e.g., division by zero)
- Responsive design for desktop, tablet, and mobile devices
- Clear display of current expression and result

## Troubleshooting

- If the development server fails to start, ensure you have Node.js 18+ installed
- If animations don't work, check that Anime.js is properly loaded
- For mathematical calculation issues, verify the CalculatorService implementation
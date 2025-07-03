# winnie-automate

End-to-end testing automation framework for the Winnie platform using Cucumber.js and Playwright.

## Installation

```bash
npm install
npx playwright install
```

## Running Tests

```bash
# Run all test
npm test

# Run all test with headed browser for debugging
npm run test:debug

# Run single test feature
npm run test:feature --feature=_Input_feature_name_here

# Run single test feature with debug mode
npm run test:feature:debug --feature=_Input_feature_name_here


```

## Project Structure

```
src/
├── features/     # Cucumber feature files
├── steps/        # Step definitions
└── support/      # Test support files
```

## License

This project is licensed under the Veerachai69 License.
# Google Apps Script with Test-Driven Development (TDD)

A complete example project demonstrating how to develop Google Apps Script applications using Test-Driven Development practices.

## What is Google Apps Script?

Google Apps Script is a JavaScript-based platform that allows you to extend and automate Google Workspace applications (Sheets, Docs, Gmail, etc.). It runs in Google's cloud, not on your local machine, which traditionally made TDD challenging. This project shows how to overcome that limitation.

## Project Overview

This project demonstrates:
- Local development of Google Apps Script using Clasp (Command Line Apps Script Projects)
- Unit testing with Jest
- TDD workflow for Google Apps Script
- Separating testable business logic from Google API interactions
- Deploying tested code to Google Apps Script

## Prerequisites

- Node.js (v14 or higher)
- npm
- A Google account
- Basic understanding of JavaScript and TDD principles

## Project Structure

```
googlescript-tdd/
├── src/
│   ├── appsscript.json      # Google Apps Script manifest
│   ├── Code.js              # Main script file (entry points)
│   └── Utils.js             # Utility functions (testable business logic)
├── tests/
│   └── Utils.test.js        # Jest unit tests
├── package.json             # Node.js dependencies
├── jest.config.js           # Jest configuration
├── .clasp.json              # Clasp configuration
├── .claspignore             # Files to ignore when pushing to Google
└── README.md                # This file
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Authenticate with Google (One-time setup)

Enable the Apps Script API:
1. Visit https://script.google.com/home/usersettings
2. Turn ON "Google Apps Script API"

Login via Clasp:
```bash
npx clasp login
```

This will open a browser window for Google authentication.

### 3. Create a New Google Apps Script Project

```bash
npx clasp create --type standalone --title "TDD Example Project"
```

This creates a new Apps Script project and updates `.clasp.json` with the script ID.

Alternatively, to link to an existing project:
```bash
npx clasp clone <your-script-id>
```

### 4. Push Code to Google Apps Script

```bash
npm run push
```

This uploads files from the `src/` directory to Google Apps Script.

## Running Tests

### Run all tests once:
```bash
npm test
```

### Run tests in watch mode (re-runs on file changes):
```bash
npm run test:watch
```

### Run tests with coverage report:
```bash
npm run test:coverage
```

Expected output:
```
PASS  tests/Utils.test.js
  isValidEmail
    ✓ should return true for valid email addresses
    ✓ should return false for invalid email addresses
    ✓ should return false for non-string inputs
    ✓ should return false for empty string
  formatDate
    ✓ should format date as YYYY-MM-DD
    ✓ should pad single digit months and days with zeros
    ✓ should handle end of year dates
    ✓ should throw error for invalid date
  calculateSum
    ✓ should return sum of positive numbers
    ✓ should return sum of negative numbers
    ✓ should return sum of mixed positive and negative numbers
    ✓ should return 0 for empty array
    ✓ should handle decimal numbers
    ✓ should throw error for non-array input
    ✓ should throw error for array with non-numeric values
  toTitleCase
    ✓ should convert lowercase string to title case
    ✓ should convert uppercase string to title case
    ✓ should handle mixed case strings
    ✓ should handle single word
    ✓ should return empty string for invalid inputs
    ✓ should handle strings with multiple spaces

Test Suites: 1 passed, 1 total
Tests:       21 passed, 21 total
```

## TDD Workflow

### The Red-Green-Refactor Cycle

1. **RED**: Write a failing test
   ```javascript
   // tests/Utils.test.js
   test('should validate phone numbers', () => {
     expect(isValidPhoneNumber('555-1234')).toBe(true);
   });
   ```

2. **GREEN**: Write minimal code to make it pass
   ```javascript
   // src/Utils.js
   function isValidPhoneNumber(phone) {
     return /^\d{3}-\d{4}$/.test(phone);
   }
   ```

3. **REFACTOR**: Improve code while keeping tests green
   ```javascript
   function isValidPhoneNumber(phone) {
     if (!phone || typeof phone !== 'string') return false;
     const phoneRegex = /^\d{3}-\d{4}$/;
     return phoneRegex.test(phone);
   }
   ```

### Practical Example

Let's add a new function using TDD:

#### Step 1: Write the test first (tests/Utils.test.js)
```javascript
describe('truncateText', () => {
  test('should truncate text longer than max length', () => {
    expect(truncateText('Hello World', 5)).toBe('Hello...');
  });

  test('should not truncate text shorter than max length', () => {
    expect(truncateText('Hi', 5)).toBe('Hi');
  });
});
```

#### Step 2: Run the test (it will fail)
```bash
npm test
```

#### Step 3: Implement the function (src/Utils.js)
```javascript
function truncateText(text, maxLength) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Don't forget to export it
module.exports = {
  // ... existing exports
  truncateText
};
```

#### Step 4: Run tests again (should pass)
```bash
npm test
```

#### Step 5: Push to Google Apps Script
```bash
npm run push
```

## Working with Google Apps Script

### Opening Your Script in the Web Editor

```bash
npm run open
```

This opens your script in the Google Apps Script web editor.

### Testing in the Apps Script Environment

While unit tests run locally, you may want to test Google-specific APIs:

1. Open the script in the web editor (`npm run open`)
2. Select a function from the dropdown (e.g., `processSheetData`)
3. Click the "Run" button
4. View logs: View → Logs or Cmd/Ctrl + Enter

### Key Principles for TDD with Google Apps Script

1. **Separate Business Logic from Google APIs**
   - Keep pure functions in files like `Utils.js` (fully testable)
   - Put Google API calls in files like `Code.js` (integration points)

2. **Use Dependency Injection**
   ```javascript
   // Instead of this:
   function sendEmail(recipient, message) {
     GmailApp.sendEmail(recipient, 'Subject', message);
   }

   // Do this:
   function buildEmailData(recipient, message) {
     if (!isValidEmail(recipient)) throw new Error('Invalid email');
     return {
       to: recipient,
       subject: 'Subject',
       body: message
     };
   }
   // Then test buildEmailData() with Jest, call GmailApp in Code.js
   ```

3. **Export for Testing**
   ```javascript
   if (typeof module !== 'undefined' && module.exports) {
     module.exports = { isValidEmail, formatDate };
   }
   ```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate coverage report |
| `npm run push` | Push local code to Google Apps Script |
| `npm run pull` | Pull latest code from Google Apps Script |
| `npm run open` | Open script in web editor |
| `npx clasp logs` | View execution logs |

## Troubleshooting

### Tests pass locally but code fails in Apps Script
- Remember that Apps Script uses V8 runtime, not Node.js
- Avoid Node.js-specific APIs (fs, path, etc.)
- Test in the Apps Script editor after pushing

### "User has not enabled the Apps Script API"
- Visit https://script.google.com/home/usersettings
- Enable "Google Apps Script API"
- Run `npx clasp login` again

### Changes not appearing in Apps Script
- Make sure you ran `npm run push`
- Check that files are in the `src/` directory
- Verify `.claspignore` isn't blocking your files

## Next Steps

1. **Add More Tests**: Practice TDD by adding new functions with tests first
2. **Mock Google APIs**: Use Jest mocks to test functions that interact with Google services
3. **Add Triggers**: Set up time-based or event-based triggers in the Apps Script editor
4. **Create Add-ons**: Extend this pattern to build Google Workspace Add-ons
5. **CI/CD**: Integrate Jest tests into your CI pipeline (GitHub Actions, etc.)

## Additional Resources

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Clasp Documentation](https://github.com/google/clasp)
- [Jest Documentation](https://jestjs.io/)
- [Apps Script Samples](https://developers.google.com/apps-script/samples)

## License

MIT

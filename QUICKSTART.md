# Quick Start Guide

## Initial Setup (First Time Only)

```bash
# 1. Install dependencies
npm install

# 2. Enable Apps Script API
# Visit: https://script.google.com/home/usersettings
# Toggle ON: "Google Apps Script API"

# 3. Login to Google
npx clasp login

# 4. Create new Apps Script project
npx clasp create --type standalone --title "My TDD Project"

# 5. Push code to Google
npm run push
```

## Daily TDD Workflow

### Adding a New Feature

```bash
# 1. Write a failing test
# Edit: tests/Utils.test.js
# Add your test case

# 2. Run tests (watch mode)
npm run test:watch
# Tests will fail (RED phase)

# 3. Implement the function
# Edit: src/Utils.js
# Write minimal code to pass

# 4. Tests auto-run and pass (GREEN phase)

# 5. Refactor if needed (REFACTOR phase)
# Tests keep passing

# 6. Push to Google Apps Script
npm run push
```

### Example: Adding a Phone Validator

```javascript
// Step 1: tests/Utils.test.js
describe('isValidPhone', () => {
  test('should validate US phone format', () => {
    expect(isValidPhone('(555) 123-4567')).toBe(true);
    expect(isValidPhone('555-123-4567')).toBe(true);
    expect(isValidPhone('invalid')).toBe(false);
  });
});

// Step 2: Run npm test (FAILS - RED)

// Step 3: src/Utils.js
function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  const phoneRegex = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
  return phoneRegex.test(phone);
}

// Export it
module.exports = {
  // ... existing exports
  isValidPhone
};

// Step 4: Tests pass (GREEN)

// Step 5: npm run push
```

## Testing Commands

```bash
# Run all tests once
npm test

# Watch mode (auto-rerun on changes)
npm run test:watch

# With coverage report
npm run test:coverage

# Run specific test file
npx jest tests/Utils.test.js

# Run tests matching pattern
npx jest -t "isValidEmail"
```

## Google Apps Script Commands

```bash
# Push local code to Google
npm run push

# Pull Google code to local
npm run pull

# Open in web editor
npm run open

# View execution logs
npx clasp logs

# Deploy new version
npm run deploy
```

## Testing in Google Apps Script

After pushing code, you can test it in the Google environment:

1. Open in editor: `npm run open`
2. Select function from dropdown (e.g., `processSheetData`)
3. Click "Run" button
4. Check logs: View → Logs

## Project Structure Explained

```
src/
├── Utils.js         # Pure functions (100% tested with Jest)
│                    # No Google APIs, fully testable
│
└── Code.js          # Google API integration layer
                     # Calls Utils.js functions
                     # Uses SpreadsheetApp, GmailApp, etc.

tests/
└── Utils.test.js    # Jest tests for Utils.js
```

## Key Principles

1. **Business Logic → Utils.js** (testable)
   - Data validation
   - Calculations
   - Formatting
   - String manipulation

2. **Google APIs → Code.js** (integration)
   - SpreadsheetApp calls
   - GmailApp calls
   - DriveApp calls
   - Triggers and menus

3. **Always Test First**
   - Write test before implementation
   - See it fail (RED)
   - Make it pass (GREEN)
   - Improve code (REFACTOR)

## Common Patterns

### Pattern 1: Extracting Testable Logic

```javascript
// ❌ Hard to test (Google API coupled)
function processSpreadsheet() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = sheet.getRange('A1:A10').getValues();
  return data.filter(row => row[0].includes('@'));
}

// ✅ Easy to test (separated concerns)
// src/Utils.js
function filterEmails(data) {
  return data.filter(row =>
    row[0] && typeof row[0] === 'string' && row[0].includes('@')
  );
}

// src/Code.js
function processSpreadsheet() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = sheet.getRange('A1:A10').getValues();
  return filterEmails(data); // Testable function
}
```

### Pattern 2: Dependency Injection

```javascript
// ❌ Hard to test
function sendWelcomeEmail(email) {
  const message = `Welcome ${email}!`;
  GmailApp.sendEmail(email, 'Welcome', message);
}

// ✅ Easy to test
// src/Utils.js
function buildWelcomeMessage(email) {
  if (!isValidEmail(email)) {
    throw new Error('Invalid email');
  }
  return {
    to: email,
    subject: 'Welcome',
    body: `Welcome ${email}!`
  };
}

// src/Code.js
function sendWelcomeEmail(email) {
  const emailData = buildWelcomeMessage(email);
  GmailApp.sendEmail(emailData.to, emailData.subject, emailData.body);
}
```

## Troubleshooting

### Tests Not Running
```bash
# Clear Jest cache
npx jest --clearCache
npm test
```

### Code Not Updating in Google
```bash
# Ensure you're pushing
npm run push

# Check .claspignore isn't blocking files
cat .claspignore
```

### Import/Export Errors
```bash
# Make sure you have the conditional export:
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { yourFunction };
}
```

## Next Steps

1. Add your own functions following the TDD pattern
2. Expand test coverage to 100%
3. Connect to a real Google Sheet or Gmail
4. Set up GitHub Actions for CI/CD
5. Create custom menus and triggers

Happy testing!

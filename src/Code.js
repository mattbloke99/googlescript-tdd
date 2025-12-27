/**
 * Main Google Apps Script file
 * This demonstrates how to use the utility functions in a real Apps Script context
 */

/**
 * Example function that processes data from a Google Sheet
 * This would typically be called from a custom menu or trigger
 */
function processSheetData() {
  // This is a placeholder that demonstrates how you might use the utility functions
  // In a real script, you would interact with SpreadsheetApp, GmailApp, etc.

  const sampleEmails = [
    'user@example.com',
    'invalid-email',
    'another@valid.com'
  ];

  const validEmails = sampleEmails.filter(email => isValidEmail(email));

  Logger.log('Valid emails: ' + validEmails.join(', '));
  return validEmails;
}

/**
 * Example function that creates a custom menu in Google Sheets
 * This demonstrates a typical Apps Script entry point
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Custom Tools')
    .addItem('Process Data', 'processSheetData')
    .addToUi();
}

/**
 * Example function that sends formatted emails
 * @param {string[]} recipients - Array of email addresses
 * @param {string} subject - Email subject
 * @param {string} message - Email message
 */
function sendFormattedEmails(recipients, subject, message) {
  const validRecipients = recipients.filter(email => isValidEmail(email));

  if (validRecipients.length === 0) {
    throw new Error('No valid email addresses provided');
  }

  const formattedDate = formatDate(new Date());
  const formattedSubject = toTitleCase(subject);
  const finalMessage = `${message}\n\nSent on: ${formattedDate}`;

  // In a real script, you would use GmailApp.sendEmail here
  Logger.log(`Would send email to: ${validRecipients.join(', ')}`);
  Logger.log(`Subject: ${formattedSubject}`);
  Logger.log(`Message: ${finalMessage}`);

  return {
    sent: validRecipients.length,
    recipients: validRecipients
  };
}

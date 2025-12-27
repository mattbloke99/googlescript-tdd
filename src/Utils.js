/**
 * Utility functions for Google Apps Script
 * These functions are designed to be testable using TDD
 */

/**
 * Validates an email address
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Formats a date as YYYY-MM-DD
 * @param {Date} date - Date object to format
 * @returns {string} - Formatted date string
 */
function formatDate(date) {
  if (!(date instanceof Date) || isNaN(date)) {
    throw new Error('Invalid date provided');
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Calculates the sum of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} - Sum of all numbers
 */
function calculateSum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new Error('Input must be an array');
  }

  if (numbers.length === 0) {
    return 0;
  }

  return numbers.reduce((sum, num) => {
    if (typeof num !== 'number' || isNaN(num)) {
      throw new Error('All elements must be valid numbers');
    }
    return sum + num;
  }, 0);
}

/**
 * Converts a string to title case
 * @param {string} text - Text to convert
 * @returns {string} - Title cased text
 */
function toTitleCase(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }

  return text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isValidEmail,
    formatDate,
    calculateSum,
    toTitleCase
  };
}

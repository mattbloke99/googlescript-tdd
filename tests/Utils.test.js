/**
 * Unit tests for Utils.js
 * This demonstrates TDD approach for Google Apps Script
 */

const {
  isValidEmail,
  formatDate,
  calculateSum,
  toTitleCase
} = require('../src/Utils.js');

describe('isValidEmail', () => {
  test('should return true for valid email addresses', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('test.user@domain.co.uk')).toBe(true);
    expect(isValidEmail('name+tag@company.org')).toBe(true);
  });

  test('should return false for invalid email addresses', () => {
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('@example.com')).toBe(false);
    expect(isValidEmail('user@')).toBe(false);
    expect(isValidEmail('user @example.com')).toBe(false);
  });

  test('should return false for non-string inputs', () => {
    expect(isValidEmail(null)).toBe(false);
    expect(isValidEmail(undefined)).toBe(false);
    expect(isValidEmail(123)).toBe(false);
    expect(isValidEmail({})).toBe(false);
  });

  test('should return false for empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });
});

describe('formatDate', () => {
  test('should format date as YYYY-MM-DD', () => {
    const date = new Date('2024-03-15');
    expect(formatDate(date)).toBe('2024-03-15');
  });

  test('should pad single digit months and days with zeros', () => {
    const date = new Date('2024-01-05');
    expect(formatDate(date)).toBe('2024-01-05');
  });

  test('should handle end of year dates', () => {
    const date = new Date('2023-12-31');
    expect(formatDate(date)).toBe('2023-12-31');
  });

  test('should throw error for invalid date', () => {
    expect(() => formatDate(new Date('invalid'))).toThrow('Invalid date provided');
    expect(() => formatDate('not a date')).toThrow('Invalid date provided');
    expect(() => formatDate(null)).toThrow('Invalid date provided');
  });
});

describe('calculateSum', () => {
  test('should return sum of positive numbers', () => {
    expect(calculateSum([1, 2, 3, 4, 5])).toBe(15);
    expect(calculateSum([10, 20, 30])).toBe(60);
  });

  test('should return sum of negative numbers', () => {
    expect(calculateSum([-1, -2, -3])).toBe(-6);
  });

  test('should return sum of mixed positive and negative numbers', () => {
    expect(calculateSum([10, -5, 3, -2])).toBe(6);
  });

  test('should return 0 for empty array', () => {
    expect(calculateSum([])).toBe(0);
  });

  test('should handle decimal numbers', () => {
    expect(calculateSum([1.5, 2.5, 3.0])).toBe(7);
  });

  test('should throw error for non-array input', () => {
    expect(() => calculateSum('not an array')).toThrow('Input must be an array');
    expect(() => calculateSum(123)).toThrow('Input must be an array');
    expect(() => calculateSum(null)).toThrow('Input must be an array');
  });

  test('should throw error for array with non-numeric values', () => {
    expect(() => calculateSum([1, 2, 'three'])).toThrow('All elements must be valid numbers');
    expect(() => calculateSum([1, null, 3])).toThrow('All elements must be valid numbers');
    expect(() => calculateSum([1, NaN, 3])).toThrow('All elements must be valid numbers');
  });
});

describe('toTitleCase', () => {
  test('should convert lowercase string to title case', () => {
    expect(toTitleCase('hello world')).toBe('Hello World');
    expect(toTitleCase('the quick brown fox')).toBe('The Quick Brown Fox');
  });

  test('should convert uppercase string to title case', () => {
    expect(toTitleCase('HELLO WORLD')).toBe('Hello World');
  });

  test('should handle mixed case strings', () => {
    expect(toTitleCase('hElLo WoRlD')).toBe('Hello World');
  });

  test('should handle single word', () => {
    expect(toTitleCase('hello')).toBe('Hello');
    expect(toTitleCase('HELLO')).toBe('Hello');
  });

  test('should return empty string for invalid inputs', () => {
    expect(toTitleCase('')).toBe('');
    expect(toTitleCase(null)).toBe('');
    expect(toTitleCase(undefined)).toBe('');
    expect(toTitleCase(123)).toBe('');
  });

  test('should handle strings with multiple spaces', () => {
    expect(toTitleCase('hello  world')).toBe('Hello  World');
  });
});

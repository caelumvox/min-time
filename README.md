# MIN_TIME Function Tests

This project contains comprehensive unit tests for the `MIN_TIME` Google Apps Script function.

## Setup

1. Install dependencies:
```bash
npm install
```

## Running Tests

- Run all tests: `npm test`
- Run tests in watch mode: `npm run test:watch`
- Run tests with coverage: `npm run test:coverage`

## Test Coverage

The test suite covers:

### Valid Time Formats
- String formats:
  - `seconds.milliseconds` format (e.g., "45.123")
  - `minutes:seconds.milliseconds` format (e.g., "1:45.123")
  - Times without milliseconds
- Number formats:
  - `seconds.milliseconds` as numbers (e.g., 45.123)
  - Integer seconds (e.g., 45)
- Mixed string and number inputs in the same range
- Zero values and large numbers

### 2D Array Handling
- Single row, single column, and multi-dimensional arrays
- Single cell inputs

### Edge Cases
- Very close time values for precision testing
- Identical times
- Leading zeros in milliseconds
- Very small decimal numbers

### Invalid Input Handling
- Invalid time formats
- Empty strings and whitespace
- Non-string and non-number values (null, undefined, boolean)
- Negative numbers
- Invalid characters
- Multiple colons or decimal points
- Empty arrays

### Real-world Scenarios
- Typical race times
- Mixed sprint and longer duration times
- Google Sheets-like data with mixed content types
- Spreadsheets with both string and number time formats

## Function Usage

The `MIN_TIME` function accepts a 2D array of cell values (strings or numbers) and returns the original value of the cell containing the minimum time.

```javascript
// Example usage with mixed string and number inputs
const result = MIN_TIME([
  ['1:23.456', 85.123],      // String and number formats
  [82.789, '1:24.001']       // Number and string formats
]);
// Returns: '82.789' (the number 82.789 converted to string)
```

### Supported Input Types
- **Strings**: `"45.123"`, `"1:30.456"`, `"60"`
- **Numbers**: `45.123`, `90`, `0.5`
- **Mixed**: Arrays can contain both strings and numbers

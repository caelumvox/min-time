
/**
 * 
 * This function is a Google Apps Script custom function that
 * takes a range of cells of text or number values as input and returns the minimum time value.
 * The time values can be:
 * - String format: [second].[millisecond] or [minute]:[second].[millisecond]
 * - Number format: [seconds].[milliseconds] (e.g., 45.123 represents 45.123 seconds)
 * 
 * The function will iterate through the range of cells as a 2d array,
 * convert the value into seconds.milliseconds, and whichever value in the
 * 2d array is the smallest, return the original text/number value of the cell.
 */
function MIN_TIME(cellRange) {
  // Initialize variables to track the minimum time and its original text value
  let minTime = Infinity;
  let minTimeText = '';

  // Iterate through the 2D array of cell values
  for (let i = 0; i < cellRange.length; i++) {
    for (let j = 0; j < cellRange[i].length; j++) {
      const cellValue = cellRange[i][j];
      
      // Handle both string and number inputs
      let timeString = '';
      let originalValue = cellValue;
      
      if (typeof cellValue === 'string' && cellValue.trim() !== '') {
        timeString = cellValue.trim();
      } else if (typeof cellValue === 'number' && cellValue >= 0) {
        timeString = cellValue.toString();
        originalValue = cellValue.toString(); // Store as string for consistent return
      } else {
        // Skip invalid types (null, undefined, negative numbers, empty strings, etc.)
        continue;
      }
      
      // Use regex to match and extract time components
      // Matches either [minute]:[second].[millisecond] or [second].[millisecond]
      const timeRegex = /^(?:(\d+):)?(\d+)(?:\.(\d+))?$/;
      const match = timeString.match(timeRegex);
      
      if (match) {
        // Extract components from regex groups
        const minutes = match[1] ? parseInt(match[1], 10) : 0;
        const seconds = parseInt(match[2], 10);
        // Handle milliseconds as a proper decimal fraction
        const millisecondsStr = match[3] || '0';
        const milliseconds = parseFloat('0.' + millisecondsStr);
        
        // Convert to total seconds.milliseconds
        const totalSeconds = minutes * 60 + seconds + milliseconds;
        
        // Update minimum time if the current totalSeconds is less
        if (totalSeconds < minTime) {
          minTime = totalSeconds;
          minTimeText = originalValue;
        }
      }
      // If regex doesn't match, skip this cell (invalid format)
    }
  }

  // Return the original text value of the minimum time found
  return minTimeText;
}

// Export the function for testing (Node.js environment)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MIN_TIME };
}
const { MIN_TIME } = require('../src/min_time.js');

describe('MIN_TIME Function Tests', () => {
  
  describe('Valid Time Formats', () => {
    
    test('should handle seconds.milliseconds format', () => {
      const input = [['45.123', '30.456', '60.789']];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should handle minutes:seconds.milliseconds format', () => {
      const input = [['1:45.123', '2:30.456', '1:20.789']];
      expect(MIN_TIME(input)).toBe('1:20.789');
    });

    test('should handle mixed formats in same range', () => {
      const input = [['1:45.123', '30.456', '2:30.789']];
      expect(MIN_TIME(input)).toBe('30.456'); // 30.456 seconds < 1:45.123 (105.123 seconds)
    });

    test('should handle seconds without milliseconds', () => {
      const input = [['45', '30', '60']];
      expect(MIN_TIME(input)).toBe('30');
    });

    test('should handle minutes:seconds without milliseconds', () => {
      const input = [['1:45', '2:30', '1:20']];
      expect(MIN_TIME(input)).toBe('1:20');
    });

    test('should handle zero values', () => {
      const input = [['0.000', '1.000', '0.500']];
      expect(MIN_TIME(input)).toBe('0.000');
    });

    test('should handle large numbers', () => {
      const input = [['999:59.999', '1000:00.000', '999:58.999']];
      expect(MIN_TIME(input)).toBe('999:58.999');
    });
  });

  describe('Number Input Handling', () => {
    
    test('should handle number inputs in seconds.milliseconds format', () => {
      const input = [[45.123, 30.456, 60.789]];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should handle mixed string and number inputs', () => {
      const input = [['1:45.123', 30.456, '2:30.789']];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should handle integer number inputs (no decimal)', () => {
      const input = [[45, 30, 60]];
      expect(MIN_TIME(input)).toBe('30');
    });

    test('should handle zero as number', () => {
      const input = [[0, 1.0, 0.5]];
      expect(MIN_TIME(input)).toBe('0');
    });

    test('should handle large number inputs', () => {
      const input = [[999.999, 1000.0, 999.5]];
      expect(MIN_TIME(input)).toBe('999.5');
    });

    test('should skip negative numbers', () => {
      const input = [[-30.456, 45.123, -1.5]];
      expect(MIN_TIME(input)).toBe('45.123');
    });

    test('should handle very small decimal numbers', () => {
      const input = [[0.001, 0.002, 0.0005]];
      expect(MIN_TIME(input)).toBe('0.0005');
    });
  });

  describe('2D Array Handling', () => {
    
    test('should handle single row', () => {
      const input = [['1:45.123', '30.456', '2:30.789']];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should handle single column', () => {
      const input = [['1:45.123'], ['30.456'], ['2:30.789']];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should handle multiple rows and columns', () => {
      const input = [
        ['1:45.123', '30.456'],
        ['2:30.789', '15.000'],
        ['45.999', '1:00.000']
      ];
      expect(MIN_TIME(input)).toBe('15.000');
    });

    test('should handle single cell', () => {
      const input = [['42.500']];
      expect(MIN_TIME(input)).toBe('42.500');
    });
  });

  describe('Edge Cases and Precision', () => {
    
    test('should handle very close time values', () => {
      const input = [['30.001', '30.002', '30.000']];
      expect(MIN_TIME(input)).toBe('30.000');
    });

    test('should handle single digit milliseconds', () => {
      const input = [['30.1', '30.01', '30.001']];
      expect(MIN_TIME(input)).toBe('30.001');
    });

    test('should handle leading zeros in milliseconds', () => {
      const input = [['30.100', '30.010', '30.001']];
      expect(MIN_TIME(input)).toBe('30.001');
    });

    test('should handle identical times', () => {
      const input = [['30.500', '30.500', '30.500']];
      expect(MIN_TIME(input)).toBe('30.500');
    });
  });

  describe('Invalid Input Handling', () => {
    
    test('should skip invalid time formats', () => {
      const input = [['invalid', '30.456', 'bad:format:here']];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should skip empty strings', () => {
      const input = [['', '30.456', '   ']];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should skip non-string and non-number values', () => {
      const input = [[null, '30.456', undefined, true]];
      expect(MIN_TIME(input)).toBe('30.456');
    });

    test('should skip negative numbers', () => {
      const input = [['-30.456', '45.123', '-1:30.000']];
      expect(MIN_TIME(input)).toBe('45.123');
    });

    test('should skip times with invalid characters', () => {
      const input = [['30.45a', '45.123', '1:30.00b']];
      expect(MIN_TIME(input)).toBe('45.123');
    });

    test('should skip times with multiple colons', () => {
      const input = [['1:30:45.123', '45.123', '2:30.456']];
      expect(MIN_TIME(input)).toBe('45.123');
    });

    test('should skip times with multiple decimal points', () => {
      const input = [['30.45.123', '45.123', '1:30.456']];
      expect(MIN_TIME(input)).toBe('45.123');
    });

    test('should return empty string when no valid times found', () => {
      const input = [['invalid', '', null, 'bad:format:here']];
      expect(MIN_TIME(input)).toBe('');
    });

    test('should handle empty array', () => {
      const input = [];
      expect(MIN_TIME(input)).toBe('');
    });

    test('should handle array with empty rows', () => {
      const input = [[], [], []];
      expect(MIN_TIME(input)).toBe('');
    });
  });

  describe('Whitespace Handling', () => {
    
    test('should trim whitespace from valid times', () => {
      const input = [['  30.456  ', ' 45.123 ', '1:20.789']];
      expect(MIN_TIME(input)).toBe('  30.456  '); // Returns original text with whitespace
    });

    test('should handle tabs and newlines', () => {
      const input = [['\t30.456\n', '45.123', '1:20.789']];
      expect(MIN_TIME(input)).toBe('\t30.456\n');
    });
  });

  describe('Boundary Cases', () => {
    
    test('should handle maximum reasonable time values', () => {
      const input = [['999:59.999', '1000:00.000']];
      expect(MIN_TIME(input)).toBe('999:59.999');
    });

    test('should handle zero minutes and seconds', () => {
      const input = [['0:00.001', '0:00.002', '0:00.000']];
      expect(MIN_TIME(input)).toBe('0:00.000');
    });

    test('should handle milliseconds only', () => {
      const input = [['0.999', '0.001', '0.500']];
      expect(MIN_TIME(input)).toBe('0.001');
    });
  });

  describe('Real-world Scenarios', () => {
    
    test('should handle typical race times', () => {
      const input = [
        ['1:23.456', '1:25.123', '1:22.789'],
        ['1:24.001', '1:21.999', '1:26.500']
      ];
      expect(MIN_TIME(input)).toBe('1:21.999');
    });

    test('should handle mixed sprint and longer times', () => {
      const input = [['9.99', '10.01', '2:15.678', '45.123']];
      expect(MIN_TIME(input)).toBe('9.99');
    });

    test('should handle Google Sheets-like data with mixed content', () => {
      const input = [
        ['Time', '1:23.456', 'Best'],
        ['', '1:25.123', ''],
        ['Result:', '1:22.789', 'Personal Best']
      ];
      expect(MIN_TIME(input)).toBe('1:22.789');
    });

    test('should handle Google Sheets with mixed strings and numbers', () => {
      const input = [
        ['Time', 83.456, 'Best'],
        [null, '1:25.123', ''],
        ['Result:', 82.789, 'Personal Best']
      ];
      expect(MIN_TIME(input)).toBe('82.789');
    });

    test('should handle spreadsheet with number and text time formats', () => {
      const input = [
        [45.123, '1:30.456', 30.789],
        ['2:15.000', 25.5, '1:45.999']
      ];
      expect(MIN_TIME(input)).toBe('25.5');
    });
  });
});

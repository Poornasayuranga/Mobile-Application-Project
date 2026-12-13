import { formatCompactNumber, formatNumber, pluralize } from '../format';

describe('format utils', () => {
  it.each([
    [950, '950'],
    [21_919_000, '21.9M'],
    [1_430_000_000, '1.43B'],
    [5_400, '5.4K'],
    [123_456_789, '123M'],
  ])('formatCompactNumber(%p) -> %p', (input, expected) => {
    expect(formatCompactNumber(input)).toBe(expected);
  });

  it('adds thousands separators', () => {
    expect(formatNumber(21919000)).toBe('21,919,000');
    expect(formatNumber(999)).toBe('999');
  });

  it('pluralizes', () => {
    expect(pluralize(1, 'country', 'countries')).toBe('1 country');
    expect(pluralize(23, 'country', 'countries')).toBe('23 countries');
  });
});

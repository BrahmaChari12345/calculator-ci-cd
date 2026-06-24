const { add, subtract, multiply, divide } = require('./calculator');

describe('Calculator Tests', () => {
  test('addition works', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('subtraction works', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('multiplication works', () => {
    expect(multiply(4, 5)).toBe(20);
  });

  test('division works', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('division by zero throws error', () => {
    expect(() => divide(5, 0)).toThrow();
  });
});
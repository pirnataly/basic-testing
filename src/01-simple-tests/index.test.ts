import { Action, simpleCalculator } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 100, b: 100, action: Action.Add })).toBe(200);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 100, b: 10, action: Action.Subtract })).toBe(
      90,
    );
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 100, b: 10, action: Action.Multiply })).toBe(
      1000,
    );
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 100, b: 10, action: Action.Divide })).toBe(10);
  });

  test('should exponentiate two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 3, action: Action.Exponentiate })).toBe(
      8,
    );
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 20, b: 3, action: null })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(simpleCalculator({ a: '2', b: 3, action: Action.Add })).toBeNull();
  });
});

import { Action, simpleCalculator } from '../01-simple-tests';

describe('simpleCalculator', () => {
  const testCases = [
    { a: 100, b: 100, action: Action.Add, expected: 200 },
    { a: 100, b: 10, action: Action.Subtract, expected: 90 },
    { a: 100, b: 10, action: Action.Multiply, expected: 1000 },
    { a: 100, b: 10, action: Action.Divide, expected: 10 },
    { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
    { a: 20, b: 3, action: null, expected: null },
    { a: '2', b: 30, action: Action.Add, expected: null },
  ];
  it.each(testCases)(
    `it should work correctly`,
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});

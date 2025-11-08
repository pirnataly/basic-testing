import {
  MyAwesomeError,
  rejectCustomError,
  resolveValue,
  throwCustomError,
  throwError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    await expect(resolveValue('foo')).resolves.toBe('foo');
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const res = () => throwError('foo');
    expect(res).toThrow('foo');
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow(MyAwesomeError);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    expect.assertions(1);
    return await rejectCustomError().catch((error) =>
      expect(error.message).toMatch('This is my awesome custom error!'),
    );
  });
});

import { doStuffByInterval, doStuffByTimeout } from './index';
import { readFileAsynchronously } from './index';
import * as path from 'path';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';

describe('doStuffByTimeout', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(global, 'setTimeout');
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    expect.assertions(2);
    const myCallback = () => {
      console.log('foo');
    };
    doStuffByTimeout(myCallback, 1000);
    expect(setTimeout).toHaveBeenCalledTimes(1);
    expect(setTimeout).toHaveBeenLastCalledWith(myCallback, 1000);
  });

  test('should call callback only after timeout', () => {
    expect.assertions(2);
    const callback = jest.fn();
    doStuffByTimeout(callback, 2000);
    expect(callback).not.toHaveBeenCalled();
    jest.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(global, 'setInterval');
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const callback = jest.fn();
    doStuffByInterval(callback, 2000);
    expect(setInterval).toHaveBeenCalledTimes(1);
    expect(setInterval).toHaveBeenLastCalledWith(callback, 2000);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();
    doStuffByInterval(callback, 1000);
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(3000);
    expect(callback).toHaveBeenCalledTimes(4);
  });
});

jest.mock('path', () => {
  const originalModule = jest.requireActual<typeof import('path')>('path');
  return {
    ...originalModule,
    join: jest.fn(() => '/fake/path'),
  };
});

jest.mock('fs', () => ({
  existsSync: jest.fn(),
}));

jest.mock('fs/promises', () => ({
  readFile: jest.fn(),
}));

describe('readFileAsynchronously', () => {
  let joinSpy: jest.SpyInstance;
  beforeEach(() => {
    jest.clearAllMocks();
    joinSpy = jest.spyOn(path, 'join').mockReturnValue('/fake/path');
  });

  afterEach(() => {
    joinSpy.mockRestore();
  });

  test('should call join with pathToFile', async () => {
    (existsSync as unknown as jest.Mock).mockReturnValue(false);
    await readFileAsynchronously('file.txt');
    expect(path.join).toHaveBeenCalledWith(__dirname, 'file.txt');
    expect(existsSync).toHaveBeenCalledWith('/fake/path');
  });

  test('should return null if file does not exist', async () => {
    (existsSync as unknown as jest.Mock).mockReturnValue(false);

    const result = await readFileAsynchronously('file.txt');

    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    const fakeContent = 'How dare you?';
    (existsSync as unknown as jest.Mock).mockReturnValue(true);
    (readFile as unknown as jest.Mock).mockResolvedValue(
      Buffer.from(fakeContent),
    );

    const result = await readFileAsynchronously('file.txt');

    expect(result).toBe(fakeContent);
    expect(readFile).toHaveBeenCalledWith('/fake/path');
  });
});

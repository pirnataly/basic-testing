import axios from 'axios';
import { throttledGetDataFromApi } from './index';
import { DebouncedFunc } from 'lodash';

jest.mock('axios');

type ThrottledFn<T> = (path: string) => Promise<T>;

jest.mock('lodash', () => {
  const original = jest.requireActual('lodash');
  return {
    ...original,
    throttle: <T>(func: ThrottledFn<T>): DebouncedFunc<ThrottledFn<T>> => {
      const f = func as DebouncedFunc<ThrottledFn<T>>;
      f.cancel = jest.fn();
      f.flush = jest.fn();
      return f;
    },
  };
});

describe('throttledGetDataFromApi', () => {
  const mockAxiosGet = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
    (axios.create as jest.Mock).mockImplementation(() => ({
      get: mockAxiosGet,
    }));
  });

  test('should create instance with provided base url', async () => {
    mockAxiosGet.mockResolvedValue({ data: {} });
    await throttledGetDataFromApi('/posts');
    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const path = '/todos/3';
    mockAxiosGet.mockResolvedValue({ data: {} });
    await throttledGetDataFromApi(path);
    expect(mockAxiosGet).toHaveBeenCalledWith(path);
  });

  test('should return response data', async () => {
    const responseData = { id: 3, title: 'TestData' };
    mockAxiosGet.mockResolvedValue({ data: responseData });
    const result = await throttledGetDataFromApi('/posts/3');
    expect(mockAxiosGet).toHaveBeenCalledWith('/posts/3');
    expect(result).toEqual(responseData);
  });
});

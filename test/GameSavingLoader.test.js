import GameSavingLoader from '../src/js/GameSavingLoader';
import GameSaving from '../src/js/GameSaving';
import reader from '../src/js/reader';
import json from '../src/js/parser';

jest.mock('../src/js/reader');
jest.mock('../src/js/parser');

describe('GameSavingLoader (async/await)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should load and parse game saving correctly', async () => {
    const mockBuffer = new ArrayBuffer(10);
    const mockJsonString = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';

    reader.mockResolvedValue(mockBuffer);
    json.mockResolvedValue(mockJsonString);

    const result = await GameSavingLoader.load();

    expect(reader).toHaveBeenCalledTimes(1);
    expect(json).toHaveBeenCalledWith(mockBuffer);
    expect(result).toBeInstanceOf(GameSaving);
    expect(result.id).toBe(9);
    expect(result.created).toBe(1546300800);
    expect(result.userInfo).toEqual({
      id: 1,
      name: 'Hitman',
      level: 10,
      points: 2000,
    });
  });

  test('should reject with error when read() fails', async () => {
    const error = new Error('Read error');
    reader.mockRejectedValue(error);

    await expect(GameSavingLoader.load()).rejects.toThrow('Failed to load game saving: Read error');
  });

  test('should reject with error when json() fails', async () => {
    const mockBuffer = new ArrayBuffer(10);
    const error = new Error('Parse error');

    reader.mockResolvedValue(mockBuffer);
    json.mockRejectedValue(error);

    await expect(GameSavingLoader.load()).rejects.toThrow('Failed to load game saving: Parse error');
  });

  test('should reject with error when JSON.parse fails', async () => {
    const mockBuffer = new ArrayBuffer(10);
    const invalidJsonString = 'invalid json';

    reader.mockResolvedValue(mockBuffer);
    json.mockResolvedValue(invalidJsonString);

    await expect(GameSavingLoader.load()).rejects.toThrow('Failed to load game saving');
  });
});

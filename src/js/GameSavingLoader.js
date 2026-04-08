import read from './reader';
import json from './parser';
import GameSaving from './GameSaving';

export default class GameSavingLoader {
  static async load() {
    try {
      const buffer = await read();
      const jsonString = await json(buffer);
      const data = JSON.parse(jsonString);
      return new GameSaving(data);
    } catch (error) {
      throw new Error(`Failed to load game saving: ${error.message}`);
    }
  }
}

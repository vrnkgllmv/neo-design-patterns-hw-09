import * as fs from 'fs';
import * as path from 'path';
import { UserData } from '../data/UserData';

export class JsonIterator implements Iterable<UserData> {
  private filepath: string;

  constructor(filepath: string = 'users.json') {
    this.filepath = filepath;
  }

  *[Symbol.iterator](): Iterator<UserData> {
    const absolutePath = path.resolve(this.filepath);
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }

    const content = fs.readFileSync(absolutePath, 'utf8');
    const users: UserData[] = JSON.parse(content);

    for (const user of users) {
      yield user;
    }
  }
}

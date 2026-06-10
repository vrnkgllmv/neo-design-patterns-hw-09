import * as fs from 'fs';
import * as path from 'path';
import { UserData } from '../data/UserData';

export class CsvIterator implements Iterable<UserData> {
  private filepath: string;

  constructor(filepath: string = 'users.csv') {
    this.filepath = filepath;
  }

  *[Symbol.iterator](): Iterator<UserData> {
    const absolutePath = path.resolve(this.filepath);
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }

    const content = fs.readFileSync(absolutePath, 'utf8');
    const lines = content.split(/\r?\n/);
    const header = lines[0];

    if (!header) {
      return;
    }

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) {
        continue;
      }

      const parts = line.split(',');
      if (parts.length >= 4) {
        yield {
          id: Number(parts[0]),
          name: parts[1],
          email: parts[2],
          phone: parts[3]
        };
      }
    }
  }
}

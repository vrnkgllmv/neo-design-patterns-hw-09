import * as fs from 'fs';
import * as path from 'path';
import { UserData } from '../data/UserData';

export class XmlIterator implements Iterable<UserData> {
  private filepath: string;

  constructor(filepath: string = 'users.xml') {
    this.filepath = filepath;
  }

  *[Symbol.iterator](): Iterator<UserData> {
    const absolutePath = path.resolve(this.filepath);
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }

    const content = fs.readFileSync(absolutePath, 'utf8');

    // Match each <user>...</user> block, handling potential multiline content
    const userRegex = /<user>([\s\S]*?)<\/user>/g;
    let match;

    const unescapeXml = (value: string): string => {
      return value
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'");
    };

    while ((match = userRegex.exec(content)) !== null) {
      const userBlock = match[1];

      const idMatch = /<id>([\s\S]*?)<\/id>/.exec(userBlock);
      const nameMatch = /<name>([\s\S]*?)<\/name>/.exec(userBlock);
      const emailMatch = /<email>([\s\S]*?)<\/email>/.exec(userBlock);
      const phoneMatch = /<phone>([\s\S]*?)<\/phone>/.exec(userBlock);

      if (idMatch && nameMatch && emailMatch && phoneMatch) {
        yield {
          id: Number(idMatch[1].trim()),
          name: unescapeXml(nameMatch[1].trim()),
          email: unescapeXml(emailMatch[1].trim()),
          phone: unescapeXml(phoneMatch[1].trim())
        };
      }
    }
  }
}

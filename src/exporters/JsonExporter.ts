import { DataExporter } from './DataExporter';
import * as fs from 'fs/promises';

export class JsonExporter extends DataExporter {
  /**
   * Formats the user data into a JSON string with 2 spaces indentation.
   */
  protected render(): void {
    this.result = JSON.stringify(this.users, null, 2);
  }

  /**
   * Saves the JSON string to users.json.
   */
  protected async save(): Promise<void> {
    await fs.writeFile('users.json', this.result, 'utf8');
  }
}

import { DataExporter } from './DataExporter';
import * as fs from 'fs/promises';

export class CsvExporter extends DataExporter {
  /**
   * Formats the user data into CSV format.
   */
  protected render(): void {
    const header = 'id,name,email,phone';
    const rows = this.users.map(user => `${user.id},${user.name},${user.email},${user.phone}`);
    this.result = [header, ...rows].join('\n');
  }

  /**
   * Saves the CSV string to users.csv.
   */
  protected async save(): Promise<void> {
    await fs.writeFile('users.csv', this.result, 'utf8');
  }
}

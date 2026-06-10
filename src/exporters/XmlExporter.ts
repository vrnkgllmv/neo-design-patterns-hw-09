import { DataExporter } from './DataExporter';
import * as fs from 'fs/promises';

export class XmlExporter extends DataExporter {
  /**
   * Formats the user data into XML format.
   */
  protected render(): void {
    const escapeXml = (value: string | number): string => {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
    };

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<users>\n';
    for (const user of this.users) {
      xml += '  <user>\n';
      xml += `    <id>${escapeXml(user.id)}</id>\n`;
      xml += `    <name>${escapeXml(user.name)}</name>\n`;
      xml += `    <email>${escapeXml(user.email)}</email>\n`;
      xml += `    <phone>${escapeXml(user.phone)}</phone>\n`;
      xml += '  </user>\n';
    }
    xml += '</users>';
    
    this.result = xml;
  }

  /**
   * Overridden hook: appends comments with generation date to the XML.
   */
  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  /**
   * Saves the XML string to users.xml.
   */
  protected async save(): Promise<void> {
    await fs.writeFile('users.xml', this.result, 'utf8');
  }
}

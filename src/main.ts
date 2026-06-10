import { CsvExporter } from './exporters/CsvExporter';
import { JsonExporter } from './exporters/JsonExporter';
import { XmlExporter } from './exporters/XmlExporter';

const exporters = [
    new CsvExporter(),
    new JsonExporter(),
    new XmlExporter()
];

(async () => {
    try {
        console.log('Початок експорту даних користувачів...');
        await Promise.all(exporters.map(exporter => exporter.export()));
        console.log('Експорт успішно завершено! Створено файли: users.csv, users.json, users.xml');
    } catch (error) {
        console.error('Помилка під час експорту:', error);
        process.exit(1);
    }
})();

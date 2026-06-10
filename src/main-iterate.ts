import { CsvIterator } from './iterators/CsvIterator';
import { JsonIterator } from './iterators/JsonIterator';
import { XmlIterator } from './iterators/XmlIterator';

console.log('=== ДЕМОНСТРАЦІЯ РОБОТИ ІТЕРАТОРІВ ===\n');

// 1. CSV Iterator
console.log('--- Зчитування та ітерація по CSV (users.csv) ---');
try {
  const csvIterator = new CsvIterator('users.csv');
  for (const user of csvIterator) {
    console.log(`[CSV] ID: ${user.id} | Name: ${user.name} | Email: ${user.email} | Phone: ${user.phone}`);
  }
} catch (error: any) {
  console.error('Помилка при ітерації CSV:', error.message);
}

// 2. JSON Iterator
console.log('\n--- Зчитування та ітерація по JSON (users.json) ---');
try {
  const jsonIterator = new JsonIterator('users.json');
  for (const user of jsonIterator) {
    console.log(`[JSON] ID: ${user.id} | Name: ${user.name} | Email: ${user.email} | Phone: ${user.phone}`);
  }
} catch (error: any) {
  console.error('Помилка при ітерації JSON:', error.message);
}

// 3. XML Iterator
console.log('\n--- Зчитування та ітерація по XML (users.xml) ---');
try {
  const xmlIterator = new XmlIterator('users.xml');
  for (const user of xmlIterator) {
    console.log(`[XML] ID: ${user.id} | Name: ${user.name} | Email: ${user.email} | Phone: ${user.phone}`);
  }
} catch (error: any) {
  console.error('Помилка при ітерації XML:', error.message);
}

console.log('\n=== ДЕМОНСТРАЦІЮ ЗАВЕРШЕНО ===');

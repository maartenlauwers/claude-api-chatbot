import Database from 'better-sqlite3';
import fs from 'fs';
import readline from 'readline';

const db = new Database('products_db.db');
db.exec('DROP TABLE IF EXISTS products');
db.exec('CREATE TABLE IF NOT EXISTS products (article_id INTEGER PRIMARY KEY, product_code INTEGER, name TEXT, type TEXT, color TEXT)');

const insert = db.prepare('INSERT INTO products (article_id, product_code, name, type, color) VALUES (?, ?, ?, ?, ?)');

const rl = readline.createInterface({ input: fs.createReadStream('articles.csv') });
let isFirst = true;

db.transaction(() => {
  rl.on('line', (line) => {
    if (isFirst) { isFirst = false; return; } // skip header
    const [article_id, product_code, name, _c1, type, _c2, _c3, _c4, _c5, color] = line.split(',');
    console.log(article_id, product_code, name, type, color)
    insert.run(Number(article_id), Number(product_code), name, type, color);
    if (Number(article_id) > 504113011) {
        rl.close();
    }
  });
})();
import * as SQLite from 'expo-sqlite';

export async function getDbConnection() {
  const db = await SQLite.openDatabaseAsync('store.db');
  return db;
}

export async function dropCategoryAndProductTables() {
  const query = `
    DROP TABLE IF EXISTS categories;
    DROP TABLE IF EXISTS products;
  `;

  const db = await SQLite.openDatabaseAsync('store.db');

  try {
    await db.execAsync(query);
    console.log('Tables categories and products removed successfully!');
  } catch (error) {
    console.error('Error dropping tables:', error);
  }

  await db.closeAsync();
}

export async function createTables() {
  const query = `CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL
  );
  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product INTEGER NOT NULL,
    quantity INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS productHistory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productCode TEXT NOT NULL,
    productDescription TEXT NOT NULL,
    productCategory TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    pricePaid REAL NOT NULL,
    purchaseDate TEXT NOT NULL
  ); `;
  let db = await getDbConnection();
  await db.execAsync(query);
  await db.closeAsync();
}

export async function listProducts() {
  const db = await getDbConnection();
  const rows = await db.getAllAsync('SELECT * FROM products');
  await db.closeAsync();
  return rows;
}

export async function insertProduct(product) {
  const db = await getDbConnection();
  const result = await db.runAsync(
    'INSERT INTO products (code, category, description, price) VALUES (?, ?, ?, ?)',
    [product.code, product.category, product.description, product.price]
  );
  await db.closeAsync();
  return result.changes === 1;
}

export async function updateProduct(product) {
  const db = await getDbConnection();
  const result = await db.runAsync(
    'UPDATE products SET code = ?, category = ?, description = ?, price = ? WHERE id = ?',
    [product.code, product.category, product.description, product.price, product.id]
  );
  await db.closeAsync();
  return result.changes === 1;
}

export async function deleteProduct(id) {
  const db = await getDbConnection();
  const result = await db.runAsync('DELETE FROM products WHERE id = ?', id);
  await db.closeAsync();
  return result.changes === 1;
}

export async function deleteAllProducts() {
  const db = await getDbConnection();
  const result = await db.runAsync('DELETE FROM products');
  await db.closeAsync();
  return result.changes === 1;
}

export async function deleteAllCategories() {
  const db = await getDbConnection();
  const result = await db.runAsync('DELETE FROM categories');
  await db.closeAsync();
  return result.changes === 1;
}

export async function filterProducts(category = null) {
  let result = [];
  const db = await getDbConnection();
  let rows;
  if (category == null) {
    rows = await db.getAllAsync('SELECT * FROM products WHERE id NOT IN (SELECT product FROM cart) LIMIT 10');
  } else {
    rows = await db.getAllAsync('SELECT * FROM products WHERE id NOT IN (SELECT product FROM cart) AND category = ? LIMIT 10', [category]);
  }
  await db.closeAsync();
  for (const row of rows) {
    let obj = {
      id: row.id,
      code: row.code,
      category: row.category,
      description: row.description,
      price: row.price
    };
    result.push(obj);
  }
  console.log(result);
  return result;
}

export async function listCategories() {
  let result = [];
  const db = await getDbConnection();
  const rows = await db.getAllAsync('SELECT * FROM categories');
  await db.closeAsync();
  for (const row of rows) {
    let obj = {
      id: row.id,
      name: row.name
    };
    result.push(obj);
  }
  return result;
}

export async function insertCategory(name) {
  const db = await getDbConnection();
  const result = await db.runAsync('INSERT INTO categories (name) VALUES (?)', name);
  await db.closeAsync();
  return result.changes === 1;
}

export async function addToCart(id, quantity) {
  const db = await getDbConnection();
  const result = await db.runAsync('INSERT INTO cart (product, quantity) VALUES (?, ?)', [id, quantity]);
  await db.closeAsync();
  return result.changes === 1;
}

export async function listCart() {
  let result = [];
  const db = await getDbConnection();
  const query = 'SELECT c.id, c.product, p.description, p.price, c.quantity from cart c inner join products p on c.product = p.id';
  const rows = await db.getAllAsync(query);
  await db.closeAsync();
  for (const row of rows) {
    let obj = {
      id: row.id,
      product: row.product,
      description: row.description,
      price: row.price,
      quantity: row.quantity
    };
    result.push(obj);
  }
  return result;
}

export async function updateCartQty(id, qty) {
  const db = await getDbConnection();
  const result = await db.runAsync(
    'UPDATE cart SET quantity = ? WHERE id = ?',
    [qty, id]
  );
  await db.closeAsync();
  return result.changes === 1;
}

export async function removeFromCart(id) {
  const db = await getDbConnection();
  const result = await db.runAsync('DELETE FROM cart WHERE id = ?', id);
  await db.closeAsync();
  return result.changes === 1;
}

export async function insertHistory() {
  const db = await getDbConnection();
  await db.runAsync(`
    INSERT INTO productHistory (productCode, productDescription, productCategory, quantity, pricePaid, purchaseDate)
    SELECT p.code, p.description, p.category, c.quantity, p.price, datetime('now')
    FROM cart c
    JOIN products p ON p.id = c.product
  `);
  await db.closeAsync();
}

export async function clearCart() {
  const db = await getDbConnection();
  const result = await db.runAsync('DELETE FROM cart');
  await db.closeAsync();
  return result.changes === 1;
}

export async function listHistory() {
  let result = [];
  const db = await getDbConnection();
  const query = 'SELECT * from productHistory';
  const rows = await db.getAllAsync(query);
  await db.closeAsync();
  for (const row of rows) {
    let obj = {
      id: row.id,
      productCode: row.productCode,
      productDescription: row.productDescription,
      productCategory: row.productCategory,
      quantity: row.quantity,
      pricePaid: row.pricePaid,
      purchaseDate: row.purchaseDate
    };
    result.push(obj);
  }
  return result;
}

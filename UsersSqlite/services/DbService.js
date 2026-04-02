import * as SQLite from 'expo-sqlite';

export async function getDbConnection() {
    const db = await SQLite.openDatabaseAsync('users.db');
    return db;
}

export async function createTable() {
    const query = `CREATE TABLE IF NOT EXISTS users
        (
            code text not null primary key,
            name text not null,
            email text not null,
            password text not null
        )`;
    var db = await getDbConnection();
    await db.execAsync(query);
    await db.closeAsync();
}

export async function getAllUsers() {
    var result = [];
    var db = await getDbConnection();
    const rows = await db.getAllAsync('SELECT * FROM users');
    await db.closeAsync();

    for (const row of rows) {
        let obj = {
            code: row.code,
            name: row.name,
            email: row.email,
            password: row.password
        };
        result.push(obj);
    }

    return result;
}

export async function getUser(code) {
    var result = null;
    var db = await getDbConnection();
    let query = 'SELECT * FROM users where code = ?';
    const rows = await db.getAllAsync(query, [code]);
    await db.closeAsync();

    for (const row of rows) {
        let obj = {
            code: row.code,
            name: row.name,
            email: row.email,
            password: row.password
        };
        result = obj;
    }

    return result;
}

export async function addUser(user) {
    let db = await getDbConnection();
    let query = 'insert into users (code, name, email, password) values (?,?,?,?)';
    const result = await db.runAsync(query, [user.code, user.name, user.email, user.password]);
    await db.closeAsync();
    return result.changes == 1;
}

export async function updateUser(user) {
    let db = await getDbConnection();
    let query = 'update users set name=?, email=?, password=? where code=?';
    const result = await db.runAsync(query, [user.name, user.email, user.password, user.code]);
    await db.closeAsync();
    return result.changes == 1;
}

export async function deleteUser(code) {
    let db = await getDbConnection();
    let query = 'delete from users where code=?';
    const result = await db.runAsync(query, code);
    await db.closeAsync();
    return result.changes == 1;
}

export async function getLastCode() {
    var db = await getDbConnection();
    const rows = await db.getAllAsync('SELECT code FROM users ORDER BY code DESC LIMIT 1');
    await db.closeAsync();

    if (rows.length === 0) {
        return 0;
    }
    return parseInt(rows[0].code, 10);
}

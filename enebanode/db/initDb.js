const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "database.sqlite");
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      platform TEXT NOT NULL,
      region TEXT NOT NULL,
      price REAL NOT NULL,
      old_price REAL,
      image TEXT NOT NULL,
      cashback REAL
    )
  `);

    db.run(`DELETE FROM games`);

    const stmt = db.prepare(`
    INSERT INTO games (title, platform, region, price, old_price, image, cashback)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

    stmt.run("FIFA 23", "PC", "GLOBAL", 29.99, 59.99, `https://cdn.cloudflare.steamstatic.com/steam/apps/1811260/header.jpg`, 3.5);
    stmt.run("FIFA 23", "Xbox", "EUROPE", 34.99, 59.99, "https://cdn.cloudflare.steamstatic.com/steam/apps/1811260/header.jpg  ", 4.0);

    stmt.run("Red Dead Redemption 2", "PC", "GLOBAL", 19.99, 59.99, "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg ", 2.5);
    stmt.run("Red Dead Redemption 2", "Xbox", "EUROPE", 24.99, 59.99, "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg ", 3.0);

    stmt.run("Split Fiction", "PC", "GLOBAL", 40.93, 49.99, "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg?t=1763484567 ", 4.5);
    stmt.run("Split Fiction", "Nintendo Switch", "EUROPE", 36.25, null, "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg?t=1763484567", 3.99);

    stmt.finalize();
});

db.close();

console.log("Database initialized successfully");

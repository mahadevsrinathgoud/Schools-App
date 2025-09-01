// lib/db.js
// import mysql from "mysql2/promise";

// export const db = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
// });



import mysql from "mysql2/promise";

async function initDB() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS schools (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name TEXT NOT NULL,
        address TEXT,
        city TEXT,
        state TEXT,
        contact VARCHAR(15),
        image TEXT,
        email_id TEXT
      );
    `);
    console.log("✅ Schools table is ready");
  } catch (err) {
    console.error("❌ Error creating table:", err);
  }
}

// Use a connection pool to avoid top-level await and improve reliability in Next.js
export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "schooldb",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Ensure the table exists. Fire-and-forget init (no top-level await).
initDB().catch((e) => console.error(e));

// lib/db.js
// import mysql from "mysql2/promise";

// export const db = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
// });



import mysql from "mysql2/promise";

export const db = await mysql.createConnection({
  host: "localhost",   // your MySQL host
  user: "root",        // your MySQL user
  password: "",        // your MySQL password
  database: "schooldb" // your database name
});


// Run table creation once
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

initDB();

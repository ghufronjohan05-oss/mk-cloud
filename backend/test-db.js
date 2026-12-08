
require("dotenv").config();
const { Client } = require("pg");

async function testConnection() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 30000,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    const result = await client.query(
      "SELECT current_database(), current_user"
    );
    console.log("Koneksi PostgreSQL berhasil!");
    console.log("Database:", result.rows[0].current_database);
    console.log("Role:", result.rows[0].current_user);
  } catch (error) {
    console.error("Koneksi gagal.");
    console.error("Kode error:", error.code || "-");
    console.error("Pesan:", error.message);
  } finally {
    await client.end().catch(() => {});
  }
}

testConnection();

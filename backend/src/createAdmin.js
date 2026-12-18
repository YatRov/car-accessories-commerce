require("dotenv").config();
const bcrypt = require("bcrypt");
const pool = require("./config/db");

async function main() {
  const [username, email, password] = process.argv.slice(2);

  const hash = await bcrypt.hash(password, 10);

  await pool.execute(
    "INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
    [username, email.toLowerCase(), hash]
  );

  console.log("Admin utworzony");
  process.exit(0);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
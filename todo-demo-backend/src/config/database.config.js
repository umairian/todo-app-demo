const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USERNAME,
  database: process.env.DB_NAME,
  dialect: "postgres",
};

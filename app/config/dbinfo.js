const sql = require("mssql");

const config = {
  server: "(localdb)\\MSSQLLocalDB", // your SQL Server instance
  database: "jokesdb", // your database name
  options: {
    trustedConnection: true, // enables Windows Authentication
    trustServerCertificate: true, // required for local dev
  },
};

sql
  .connect(config)
  .then(() => console.log("Connected via Windows Authentication"))
  .catch((err) => console.error("Connection error:", err));

module.exports = sql;

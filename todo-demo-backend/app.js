const express = require("express");
const config = require("./src/config");
const errorHandlingMiddleware = require("./src/middleware/error-handling.middleware");
const cors = require("cors");
const router = require("./src/routes");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
    methods: "*",
    allowedHeaders: "*",
  })
);

app.use("/api", router);

app.use(errorHandlingMiddleware);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});


const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please choose a different port.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});

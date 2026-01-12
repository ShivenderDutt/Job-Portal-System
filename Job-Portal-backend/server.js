const express = require("express");
const cors = require("cors");
require("dotenv").config();



// Debugging: Check if environment variables are loaded
if (!process.env.MONGO_URI) {
  console.error("FATAL ERROR: MONGO_URI is not defined. Check your .env file.");
  process.exit(1);
}

const connectDB = require("./config/db");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to DB first
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`Error: Port ${PORT} is already in use. Stop the other server or change PORT in .env`);
      process.exit(1);
    }
  });
};

startServer();

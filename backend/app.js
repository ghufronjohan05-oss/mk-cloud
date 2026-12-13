
const express = require("express");
const cors = require("cors");

const app = express();

// Import routing
const taskRoutes = require("./routes/taskRoutes");
const serverRoutes = require("./routes/serverRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Halaman utama API
app.get("/", (req, res) => {
  res.send("IoT Server Monitoring Dashboard API");
});

// Routing API
app.use("/tasks", taskRoutes);
app.use("/servers", serverRoutes);

// Menjalankan server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server berjalan pada port ${PORT}`);
});


const express = require("express");
const router = express.Router();

const serverController = require("../controllers/serverController");

// Statistik server
router.get("/stats", serverController.getServerStats);

// Mengambil semua server
router.get("/", serverController.getAllServers);

// Menambahkan server
router.post("/", serverController.createServer);

// Mengubah server
router.put("/:id", serverController.updateServer);

// Menghapus server
router.delete("/:id", serverController.deleteServer);

module.exports = router;

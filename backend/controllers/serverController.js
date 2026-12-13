const prisma = require("../prisma");

// Mengambil semua data server
exports.getAllServers = async (req, res) => {
  try {
    const servers = await prisma.server.findMany({
      orderBy: { id: "desc" },
    });

    res.json(servers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mengambil statistik server
exports.getServerStats = async (req, res) => {
  try {
    const total = await prisma.server.count();
    const running = await prisma.server.count({
      where: { status: "Running" },
    });
    const stopped = await prisma.server.count({
      where: { status: "Stopped" },
    });
    const maintenance = await prisma.server.count({
      where: { status: "Maintenance" },
    });

    res.json({ total, running, stopped, maintenance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Menambahkan server
exports.createServer = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Title wajib diisi",
      });
    }

    const server = await prisma.server.create({
      data: {
        title: title.trim(),
        description,
        status: status || "Running",
      },
    });

    res.status(201).json(server);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mengubah server
exports.updateServer = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, description, status } = req.body;

    const server = await prisma.server.update({
      where: { id },
      data: { title, description, status },
    });

    res.json(server);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Server tidak ditemukan",
      });
    }

    res.status(500).json({ message: error.message });
  }
};

// Menghapus server
exports.deleteServer = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.server.delete({
      where: { id },
    });

    res.json({ message: "Server berhasil dihapus" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Server tidak ditemukan",
      });
    }

    res.status(500).json({ message: error.message });
  }
};

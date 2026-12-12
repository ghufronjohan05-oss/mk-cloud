const prisma = require("../prisma");

// GET: Menampilkan semua task
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: "desc" },
    });

    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data task" });
  }
};

// GET: Menampilkan task berdasarkan ID
exports.getTaskById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID tidak valid" });
    }

    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil task" });
  }
};

// POST: Membuat task baru
exports.createTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title wajib diisi" });
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description || null,
        completed: completed ?? false,
      },
    });

    res.status(201).json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal membuat task" });
  }
};

// PUT: Memperbarui task
exports.updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, description, completed } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID tidak valid" });
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && { description }),
        ...(completed !== undefined && { completed }),
      },
    });

    res.json(task);
  } catch (error) {
    console.error(error);

    if (error.code === "P2025") {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.status(500).json({ message: "Gagal memperbarui task" });
  }
};

// DELETE: Menghapus task
exports.deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID tidak valid" });
    }

    await prisma.task.delete({
      where: { id },
    });

    res.json({ message: "Task berhasil dihapus" });
  } catch (error) {
    console.error(error);

    if (error.code === "P2025") {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.status(500).json({ message: "Gagal menghapus task" });
  }
};

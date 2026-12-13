import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://mk-cloud-production-c42ddda7.up.railway.app/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchTasks = async () => {
    try {
      setError('')
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Gagal mengambil data')
      const data = await response.json()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const addTask = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, completed: false }),
      })

      if (!response.ok) throw new Error('Gagal menambahkan task')

      setTitle('')
      setDescription('')
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      })

      if (!response.ok) throw new Error('Gagal memperbarui task')
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const deleteTask = async (id) => {
    if (!window.confirm('Yakin ingin menghapus task ini?')) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Gagal menghapus task')
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Task Management</h1>
        <p>Kelola aktivitas dan tugasmu dengan mudah.</p>
      </header>

      <section className="form-card">
        <h2>Tambah Task Baru</h2>
        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Judul task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Deskripsi task"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">+ Tambah Task</button>
        </form>
      </section>

      <section className="task-section">
        <h2>Daftar Task ({tasks.length})</h2>

        {error && <p className="error">{error}</p>}
        {loading && <p>Memuat data...</p>}

        {!loading && !error && tasks.length === 0 && (
          <p>Belum ada task.</p>
        )}

        {tasks.map((task) => (
          <article className="task-card" key={task.id}>
            <div>
              <h3 className={task.completed ? 'completed' : ''}>
                {task.title}
              </h3>
              <p>{task.description || 'Tidak ada deskripsi'}</p>
              <span className={task.completed ? 'status done' : 'status'}>
                {task.completed ? 'Selesai' : 'Belum selesai'}
              </span>
            </div>

            <div className="actions">
              <button onClick={() => toggleTask(task)}>
                {task.completed ? 'Batalkan' : 'Selesaikan'}
              </button>
              <button className="delete" onClick={() => deleteTask(task.id)}>
                Hapus
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App

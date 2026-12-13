
import { useEffect, useState } from 'react'
import api from './services/api'
import './App.css'

function App() {
  const [servers, setServers] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('Running')
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchServers = async () => {
    try {
      setError('')
      const response = await api.get('/servers')
      setServers(response.data)
    } catch (err) {
      setError('Gagal mengambil data server. Periksa koneksi API.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServers()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('Nama server harus diisi!')
      return
    }

    const data = { title, description, status }

    try {
      if (editId) {
        await api.put(`/servers/${editId}`, data)
      } else {
        await api.post('/servers', data)
      }

      setTitle('')
      setDescription('')
      setStatus('Running')
      setEditId(null)
      fetchServers()
    } catch (err) {
      alert('Gagal menyimpan data server.')
      console.error(err)
    }
  }

  const handleEdit = (server) => {
    setEditId(server.id)
    setTitle(server.title)
    setDescription(server.description || '')
    setStatus(server.status)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus server ini?')) return

    try {
      await api.delete(`/servers/${id}`)
      fetchServers()
    } catch (err) {
      alert('Gagal menghapus data server.')
      console.error(err)
    }
  }

  const counts = {
    total: servers.length,
    running: servers.filter(s => s.status === 'Running').length,
    stopped: servers.filter(s => s.status === 'Stopped').length,
    maintenance: servers.filter(s => s.status === 'Maintenance').length,
  }

  return (
    <div className="dashboard">
      <header className="top-header">
        <h2>IoT Server Monitoring Dashboard</h2>
      </header>

      <div className="dashboard-layout">
        <aside className="sidebar">
          <h3>Menu</h3>
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#server-list">Servers</a>
          <a href="#add-server">Add Server</a>
        </aside>

        <main className="main-content" id="dashboard">
          <h1>Dashboard Management Server</h1>

          <section className="stats-grid">
            <div className="stat-card">
              <h3>Total Server</h3>
              <p>{counts.total}</p>
            </div>
            <div className="stat-card running">
              <h3>Running</h3>
              <p>{counts.running}</p>
            </div>
            <div className="stat-card stopped">
              <h3>Stopped</h3>
              <p>{counts.stopped}</p>
            </div>
            <div className="stat-card maintenance">
              <h3>Maintenance</h3>
              <p>{counts.maintenance}</p>
            </div>
          </section>

          <section className="panel" id="add-server">
            <h2>{editId ? 'Edit Server' : 'Tambah Task'}</h2>

            <form onSubmit={handleSubmit} className="server-form">
              <label>Title</label>
              <input
                type="text"
                placeholder="Masukkan nama server"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Description</label>
              <textarea
                placeholder="Masukkan deskripsi server"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <label>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Running">Running</option>
                <option value="Stopped">Stopped</option>
                <option value="Maintenance">Maintenance</option>
              </select>

              <div className="form-actions">
                <button type="submit" className="save-button">
                  {editId ? 'Update' : 'Save'}
                </button>

                {editId && (
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => {
                      setEditId(null)
                      setTitle('')
                      setDescription('')
                      setStatus('Running')
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="panel" id="server-list">
            <h2>Task List</h2>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
              <p>Memuat data server...</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {servers.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="empty-message">
                          Belum ada data server.
                        </td>
                      </tr>
                    ) : (
                      servers.map((server) => (
                        <tr key={server.id}>
                          <td>{server.id}</td>
                          <td>{server.title}</td>
                          <td>{server.description || '-'}</td>
                          <td>
                            <span className={`status ${server.status.toLowerCase()}`}>
                              {server.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="edit-button"
                              onClick={() => handleEdit(server)}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-button"
                              onClick={() => handleDelete(server.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}

export default App

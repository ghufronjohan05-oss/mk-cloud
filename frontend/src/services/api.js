import axios from 'axios'

const api = axios.create({
  baseURL: 'https://mk-cloud-production-c42ddda7.up.railway.app',
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api

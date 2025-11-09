import axios from 'axios'

const http = axios.create({ baseURL: import.meta.env.VITE_API_BASE || '/api/', timeout: 8000 })
http.interceptors.response.use((resp)=>resp.data,(err)=>{throw err})
export default http

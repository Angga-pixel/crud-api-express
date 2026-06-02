// File: server.js

// 1. Import module http bawaan Node.js
const http = require('http')

// 2. Tentukan port (biar fleksibel kalau deploy)
const PORT = 3000

// 3. Membuat server
const server = http.createServer((req, res) => {

  // 4. Set header response
  res.writeHead(200, { 'Content-Type': 'text/plain' })

  // 5. Kirim response ke client
  res.end('Hello World! Server Node.js pertamaku berjalan!')
})

// 6. Menjalankan server
server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})
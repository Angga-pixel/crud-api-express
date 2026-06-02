const express = require('express')

const app = express()

const PORT = 3000
app.use(express.json())

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()// WAJIB HUKUMNYA
})

app.get('/', (req, res) => {
    res.send('hallo server berjalan')
})


app.get('/api/info', (req, res) => {
    res.json({
        nama : 'Server Express',
        versi : '1.0.0',
        status : 'aktif'
    })
})

// error handling
app.use((req, res) => {
    res.status(404).json({
        message : 'Route tidak ditemukan'
    })
})

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`)
})
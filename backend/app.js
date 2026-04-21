import express from 'express'
import db from './config/db.js'
const app = express()
import cors from 'cors'
import dotenv from 'dotenv'
const port = process.env.port || 5000
import router from './routes/auth.route.js'

dotenv.config()
app.use(cors())
app.use(express.json())
app.use('/api/v2/',router)

app.listen(port, () => {
    console.log(`we are runnning at ${port}`)
})
import express from 'express'
import dotenv from 'dotenv'
import colors from 'colors'
import connectDB from './config/db.js'
import userRoutes from './routes/userRoutes.js'
import listingRoutes from './routes/listingRoutes.js'
import matchRoutes from './routes/matchRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import messageRoutes from './routes/messageRoutes.js'

dotenv.config()

connectDB()

const app = express()

app.use(express.json())


const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
  res.json({ message: 'API running' })
})

app.use('/api/users', userRoutes)
app.use('/api/listings', listingRoutes)
app.use('/api/matches', matchRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/messages', messageRoutes)

// 404 Handler
app.use((req, res, next) => {
  res.status(404)
  next(new Error(`Not found - ${req.originalUrl}`))
})

// Error Handler
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500
  res.status(statusCode)
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  })
}

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold)
})
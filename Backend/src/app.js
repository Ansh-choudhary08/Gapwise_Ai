const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const multer = require("multer")

const app = express()

const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean)

if (process.env.FRONTEND_URL) {
  const normalizedFrontendUrl = process.env.FRONTEND_URL.trim().replace(/\/+$/, "")
  if (normalizedFrontendUrl && !allowedOrigins.includes(normalizedFrontendUrl)) {
    allowedOrigins.push(normalizedFrontendUrl)
  }
}

app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: (origin, callback) => {
    const normalizedOrigin = origin ? origin.replace(/\/+$/, "") : origin
    if (!normalizedOrigin || allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true)
    }
    return callback(new Error("Not allowed by CORS"))
  },
  credentials: true,
  optionsSuccessStatus: 200
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ message: "Resume file size must be 5MB or less." })
    }
    return res.status(400).json({ message: err.message })
  }
  if (err) {
    const status = err.status || 500
    return res.status(status).json({ message: err.message || "Internal server error" })
  }
  next()
})

module.exports = app
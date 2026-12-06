const mongoose = require("mongoose")

async function connectToDB() {
    if (!process.env.MONGO_URI) {
        console.error("MONGO_URI is not defined in environment variables")
        process.exit(1)
    }

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`Connected to Database (${mongoose.connection.name})`)
    } catch (err) {
        console.error("Database connection failed:", err.message)
        process.exit(1)
    }
}

module.exports = connectToDB
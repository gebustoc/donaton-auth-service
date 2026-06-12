const express = require("express")
const app = express()

app.use(express.json())

const recommendationRoutes = require("./routes/auth")
app.use("/auth",recommendationRoutes)
const PORT = process.env.PORT||3000

app.listen(
    PORT,()=>{
        console.log(`Authentication Service Running on ${PORT}`)
    }
)

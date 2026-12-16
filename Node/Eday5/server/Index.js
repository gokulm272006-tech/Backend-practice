import express from "express"
import dotenv from "dotenv"
import cors from "cors"


dotenv.config()

app.use(cors())
app.use(express.json())

const app= express()

const port = process.env.PORT || 3000

app.listen(port,()=>{
    console.log(` server running on http://localhost${port}`)
})
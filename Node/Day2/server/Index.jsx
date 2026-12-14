import http from 'http'


const app =http()

const port= dotenv || 3000

app.listen(port,()=>{
    console.log(`running${port}`)
})
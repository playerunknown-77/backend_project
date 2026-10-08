import express from "express";
import dotenv from "dotenv";
dotenv.config({
    path:"./.env"
});


const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/instagram', (req, res) => {
  res.send('This is instagram!')
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})

import express from 'express';

import { router } from './routes';

const app = express();
app.use(express.json())
app.use("/teste", router)

const PORT = 3000;

app.get("/", (req, res) => {
    return res.send("Servidor em funcionameto")
})

app.listen(PORT, () => {
    console.log(`servidor em funcionamento em: http://localhost:${PORT}`)
})
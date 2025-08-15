import { Router } from "express";

const router = Router();

router.get("/ping", (req, res) => {
    return res.json({ mess: "teste ping" })
})

export { router }
import express from "express"

const app = express()
const port = Number(process.env.WEB_PORT || 3001)

app.get("/", (_req, res) => {
  res.send("oo-backend-python web shell")
})

app.listen(port, () => {
  console.log(`[web] listening on http://localhost:${port}`)
})

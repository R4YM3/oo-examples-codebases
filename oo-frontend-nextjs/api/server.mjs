import express from "express"

const app = express()
const port = Number(process.env.API_PORT || 4000)

app.get("/api/health", (_req, res) => {
  res.json({ service: "api", status: "ok", cache: "redis-optional" })
})

app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`)
})

import express from "express"

const app = express()
const port = Number(process.env.WEB_PORT || 3000)

app.get("/", (_req, res) => {
  res.send("oo-frontend-nextjs web is running")
})

app.get("/health", (_req, res) => {
  res.json({ service: "web", status: "ok" })
})

app.listen(port, () => {
  console.log(`[web] listening on http://localhost:${port}`)
})

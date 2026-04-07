console.log("[logs] tailing local logs (demo stream)")
setInterval(() => {
  console.log(`[logs] ${new Date().toISOString()} web/api healthy`)
}, 7000)

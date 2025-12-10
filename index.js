const express = require('express')
const app = express()
const port = 3000

const medicineRoute=require('./routes/medicine-routes')
const userRoute=require('./routes/user-routes')

// parse application/x-www-form-urlencoded
app.use(express.urlencoded())

// parse application/json
app.use(express.json())

app.use("/api/v1/medicine",medicineRoute)
app.use("/api/v1/user",userRoute)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

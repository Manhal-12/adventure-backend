const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()
const productRouter = require("./router/productRoutes")
const customerRouter = require("./router/customerRouter")
const orderRouter = require("./router/orderRouter")
const cors = require("cors")

const app = express()
app.use(express.json())
app.use(cors())
const PORT = process.env.Port || 3000

mongoose.connect('mongodb+srv://farhanosmanaalin_db_user:vMZYaNbKMLCLwbLU@cluster01.ey5fkmc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster01')
  .then(() => console.log("connected"))
  .catch(err => console.error(err));



app.use(productRouter)
app.use(customerRouter)
app.use(orderRouter)

app.use("/allImage", express.static("document"))






app.listen(PORT, () => console.log(`server is running on port ${PORT}`))
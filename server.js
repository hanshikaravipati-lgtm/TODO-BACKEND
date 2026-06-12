import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err))

const todoSchema = new mongoose.Schema({
  task: String,
})

const todoModel = mongoose.model("Todo", todoSchema)

app.post("/todos/add", async (req, res) => {
  const todo = await todoModel.create(req.body)
  res.json(todo)
})

app.get("/todos", async (req, res) => {
  const todos = await todoModel.find()
  res.json(todos)
})

app.delete("/todos/delete/:id", async (req, res) => {
  await todoModel.findByIdAndDelete(req.params.id)
  res.json({ message: "Todo deleted successfully" })
})

const PORT = process.env.PORT || 8081

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
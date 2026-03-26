const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("src/uploads"));

mongoose.connect("mongodb://127.0.0.1:27017/taskschool");


const routes = require("./routes");
app.use(routes);

app.listen(3000, () => console.log("Servidor rodando"));
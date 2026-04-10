const express = require("express");
const app = express();

app.use(express.static("public"));
app.use(express.json());

let todos = [];

app.get("/todos", (req, res) => res.json(todos));

app.post("/add", (req, res) => {
    todos.push(req.body.task);
    res.json({ message: "Added" });
});

app.listen(3000, () => console.log("Server running"));
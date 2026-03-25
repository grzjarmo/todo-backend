const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const FILE = "todos.json";

function loadTodos() {
  try { return JSON.parse(fs.readFileSync(FILE, "utf8")); }
  catch { return []; }
}

function saveTodos(todos) {
  fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

app.get("/todos", (req, res) => res.json(loadTodos()));

app.post("/todos", (req, res) => {
  const todos = loadTodos();
  todos.push(req.body);
  saveTodos(todos);
  res.json({ message: "Added!" });
});

app.delete("/todos/:index", (req, res) => {
  const todos = loadTodos();
  const i = parseInt(req.params.index);
  if (i >= 0 && i < todos.length) {
    todos.splice(i, 1);
    saveTodos(todos);
    res.json({ message: "Deleted!" });
  } else {
    res.status(400).json({ message: "Invalid index" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
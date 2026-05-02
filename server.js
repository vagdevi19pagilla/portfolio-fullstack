const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolio", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const projectSchema = new mongoose.Schema({
    title: String,
    description: String
});

const Project = mongoose.model("Project", projectSchema);

// API Routes

// GET Projects
app.get("/api/projects", async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
});

// POST Project
app.post("/api/projects", async (req, res) => {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
});

// Serve HTML
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start Server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
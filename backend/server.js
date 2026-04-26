const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

console.log("Starting server...");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection (FIXED - no deprecated options)
mongoose.connect("mongodb://127.0.0.1:27017/ticketDB")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

// ✅ Schema & Model
const ticketSchema = new mongoose.Schema({
    name: String,
    source: String,
    destination: String,
    date: String
});

const Ticket = mongoose.model("Ticket", ticketSchema);

// ✅ Routes

// Test route
app.get("/", (req, res) => {
    res.send("🚀 Server is working!");
});

// Book ticket
app.post("/book", async (req, res) => {
    try {
        const ticket = new Ticket(req.body);
        await ticket.save();
        res.send("✅ Ticket Booked Successfully");
    } catch (error) {
        res.status(500).send("❌ Error booking ticket");
    }
});

// Get all tickets
app.get("/tickets", async (req, res) => {
    try {
        const tickets = await Ticket.find();
        res.json(tickets);
    } catch (error) {
        res.status(500).send("❌ Error fetching tickets");
    }
});

// Delete ticket (BONUS feature ⭐)
app.delete("/delete/:id", async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.send("🗑️ Ticket Deleted");
    } catch (error) {
        res.status(500).send("❌ Error deleting ticket");
    }
});

// Server start
app.listen(5000, () => {
    console.log("🔥 Server running on port 5000");
});
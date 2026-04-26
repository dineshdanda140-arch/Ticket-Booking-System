const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    name: String,
    source: String,
    destination: String,
    date: String
});

module.exports = mongoose.model("Ticket", ticketSchema);
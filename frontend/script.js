const form = document.getElementById("bookingForm");
const ticketDiv = document.getElementById("tickets");

// Book ticket
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        source: document.getElementById("source").value,
        destination: document.getElementById("destination").value,
        date: document.getElementById("date").value
    };

    await fetch("http://localhost:5000/book", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    alert("Ticket Booked!");
    loadTickets();
});

// Load tickets
async function loadTickets() {
    const res = await fetch("http://localhost:5000/tickets");
    const tickets = await res.json();

    ticketDiv.innerHTML = "";

    tickets.forEach(t => {
        ticketDiv.innerHTML += `
            <div class="ticket">
                <p><b>${t.name}</b></p>
                <p>${t.source} ➝ ${t.destination}</p>
                <p>${t.date}</p>
            </div>
        `;
    });
}

// Load on start
loadTickets();
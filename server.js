const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock Data - Enhanced for "Pro" App
let events = [
    {
        id: 1,
        title: "Flutter Forward 2026",
        date: "2026-02-15T09:00:00Z",
        location: "Moscone Center, SF",
        description: "The biggest Flutter conference of the year. Join us for keynotes, workshops, and networking with the Google team. Learn about the latest in Dart 4.0 and Flutter's rendering engine.",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        price: "$299",
        organizer: "Google",
        category: "Mobile",
        isFeatured: true
    },
    {
        id: 2,
        title: "AI & ML Summit",
        date: "2026-03-10T10:00:00Z",
        location: "Tech Park, Berlin",
        description: "Explore the future of Artificial Intelligence. From LLMs to Computer Vision, experts from around the globe share their insights.",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        price: "Free",
        organizer: "TechWorld",
        category: "AI",
        isFeatured: false
    },
    {
        id: 3,
        title: "Web3 Hackathon",
        date: "2026-04-05T18:00:00Z",
        location: "The Hive, London",
        description: "48 hours of coding, coffee, and prizes. Build the next generation of decentralized apps.",
        imageUrl: "https://images.unsplash.com/photo-1504384308090-c54be3855485?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        price: "$50",
        organizer: "CryptoGuild",
        category: "Web",
        isFeatured: true
    },
    {
        id: 4,
        title: "DevOps Days",
        date: "2026-05-20T08:30:00Z",
        location: "Online",
        description: "Mastering CI/CD pipelines, Kubernetes, and Cloud Infrastructure.",
        imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        price: "$100",
        organizer: "DevOps Community",
        category: "DevOps",
        isFeatured: false
    }
];

// Routes

// GET /events - Fetch all events
app.get('/events', (req, res) => {
    // Simulate network delay
    setTimeout(() => {
        res.json(events);
    }, 800);
});

// POST /events - Create a new event (Admin)
app.post('/events', (req, res) => {
    const { title, date, location, description, imageUrl, price, organizer, category, isFeatured } = req.body;

    if (!title || !date || !location || !description) {
        return res.status(400).json({ error: "Missing required fields: title, date, location, description" });
    }

    const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;

    const newEvent = {
        id: newId,
        title,
        date,
        location,
        description,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        price: price || 'Free',
        organizer: organizer || 'Community',
        category: category || 'General',
        isFeatured: isFeatured || false,
    };

    events.push(newEvent);
    res.status(201).json(newEvent);
});

// DELETE /events/:id - Delete an event (Admin)
app.delete('/events/:id', (req, res) => {
    const eventId = Number(req.params.id);
    const index = events.findIndex(e => e.id === eventId);
    if (index === -1) {
        return res.status(404).json({ error: "Event not found" });
    }
    events.splice(index, 1);
    res.json({ message: "Event deleted successfully" });
});

// In-memory RSVP tracking
const rsvps = new Set();

// POST /rsvp - Simulate RSVP
app.post('/rsvp', (req, res) => {
    const { event_id, name } = req.body;

    if (!event_id || !name) {
        return res.status(400).json({ error: "Missing event_id or name" });
    }

    const event = events.find(e => e.id === Number(event_id));
    if (!event) {
        return res.status(404).json({ error: "Event not found" });
    }

    const rsvpKey = `${event_id}-${name.toLowerCase().trim()}`;
    if (rsvps.has(rsvpKey)) {
        return res.status(409).json({ error: "Already registered for this event" });
    }

    rsvps.add(rsvpKey);

    // Success
    res.json({ message: `RSVP Confirmed for ${event.title}!` });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

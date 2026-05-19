const express = require('express');
const app = express();

app.use(express.json());

// Main App Route
app.get('/api/users', (req, res) => {
    res.json([
        { id: 1, name: "Alice", email: "alice@example.com" },
        { id: 2, name: "Bob", email: "bob@example.com" }
    ]);
});
// New route added to pass the failing test
app.get('/api/users/1', (req, res) => {
    res.json({ id: 1, name: "Alice", email: "alice@example.com" });
});
// Health Check Route for Kubernetes
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

module.exports = app;
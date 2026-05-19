const app = require('./app');
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`User Service running locally on port ${PORT}`);
});
import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.json({
        message: 'Hello,  from container!',
        service: 'hello-node',
        pod: process.env.POD_NAME || 'unknown',
        timestamp: new Date().toISOString()
    });
});

app.get('/readyz', (req, res) => {
    res.status(200).send('ready');
});

app.get('/healthz', (req, res) => {
    res.status(200).send('OK');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

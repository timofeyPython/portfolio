import express from 'express';
import amqplib from 'amqplib';

export function serverR() {
    const app = express();
    app.use(express.json());

    const QUEUE = 'tasks';
    let ch; // канал

    async function init() {
    const conn = await amqplib.connect('amqp://localhost');
    ch = await conn.createChannel();
    await ch.assertQueue(QUEUE, { durable: true });

    // HTTP endpoint только после готовности RabbitMQ
    app.post('/task', (req, res) => {
        const payload = req.body ?? {};
        ch.sendToQueue(QUEUE, Buffer.from(JSON.stringify(payload)), { persistent: true });
        res.status(202).json({ ok: true });
    });

    app.listen(3000, () => console.log('HTTP на :3000'));
    }

    init().catch(err => {
        console.error('Ошибка инициализации RabbitMQ:', err);
        process.exit(1);
    });
}
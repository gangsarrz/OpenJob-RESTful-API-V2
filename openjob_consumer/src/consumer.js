require('dotenv').config();
const amqp = require('amqplib');
const ApplicationService = require('./services/applicationService');
const MailSender = require('./services/mailSender');
const Listener = require('./listener');

const QUEUE_NAME = 'job:applications';

const getRabbitMqUrl = () => {
    if (process.env.RABBITMQ_HOST) {
        const host = process.env.RABBITMQ_HOST;
        const port = process.env.RABBITMQ_PORT || 5672;
        const user = process.env.RABBITMQ_USER;
        const password = process.env.RABBITMQ_PASSWORD;

        if (user && password) {
            return `amqp://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}`;
        }
        return `amqp://${host}:${port}`;
    }

    return process.env.RABBITMQ_SERVER || 'amqp://localhost';
};

const init = async () => {
    const applicationService = new ApplicationService();
    const mailSender = new MailSender();
    const listener = new Listener(applicationService, mailSender);

    const connection = await amqp.connect(getRabbitMqUrl());
    connection.on('error', (err) => {
        console.error('RabbitMQ Connection Error:', err.message);
    });

    const channel = await connection.createChannel();
    await channel.assertQueue(QUEUE_NAME, {
        durable: true,
    });

    channel.prefetch(1);
    console.log(`Consumer berjalan dan mendengarkan queue "${QUEUE_NAME}"...`);

    channel.consume(
        QUEUE_NAME,
        async (msg) => {
            if (!msg) return;
            try {
                await listener.listen(msg);
                channel.ack(msg);
            } catch (err) {
                console.error('Gagal memproses pesan RabbitMQ:', err.message);
                channel.nack(msg, false, false);
            }
        },
        { noAck: false },
    );
};

init().catch((err) => {
    console.error('Gagal menjalankan consumer:', err.message);
    process.exit(1);
});

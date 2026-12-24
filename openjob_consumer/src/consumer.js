require('dotenv').config();
const amqp = require('amqplib');
const MailSender = require('./services/mailSender');
const Listener = require('./listener');

const QUEUE_NAME = 'job:applications';

const init = async () => {
    const mailSender = new MailSender();
    const listener = new Listener(mailSender);

    const connection = await amqp.connect(process.env.RABBITMQ_SERVER || 'amqp://localhost');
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
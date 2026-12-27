const amqp = require('amqplib');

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

const sendMessage = async (queue, message) => {
    const connection = await amqp.connect(getRabbitMqUrl());
    connection.on('error', (err) => {
        console.error('RabbitMQ Connection Error:', err.message);
    });

    const channel = await connection.createChannel();

    await channel.assertQueue(queue, {
        durable: true,
    });

    channel.sendToQueue(queue, Buffer.from(message), {
        persistent: true,
    });

    setTimeout(async () => {
        try {
            await channel.close();
            await connection.close();
        } catch (err) {
            console.error('Error closing RabbitMQ connection:', err.message);
        }
    }, 1000);
};

module.exports = { sendMessage };

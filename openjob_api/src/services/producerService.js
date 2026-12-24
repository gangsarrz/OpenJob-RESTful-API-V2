const amqp = require('amqplib');

const sendMessage = async (queue, message) => {
    const connection = await amqp.connect(process.env.RABBITMQ_SERVER || 'amqp://localhost');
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

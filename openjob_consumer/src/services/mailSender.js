const nodemailer = require('nodemailer');

class MailSender {
    constructor() {
        const port = Number(process.env.SMTP_PORT) || 2525;

        this._transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port,
            secure: port === 465,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        });
    }

    sendEmail(targetEmail, { subject, text, html }) {
        const message = {
            from: process.env.SMTP_FROM || 'OpenJob API <no-reply@openjob.local>',
            to: targetEmail,
            subject,
            text,
            html,
        };

        return this._transporter.sendMail(message);
    }
}

module.exports = MailSender;
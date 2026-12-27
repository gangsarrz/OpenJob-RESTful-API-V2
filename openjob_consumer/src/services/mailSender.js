const nodemailer = require('nodemailer');

class MailSender {
    constructor() {
        const host = process.env.MAIL_HOST || process.env.SMTP_HOST;
        const port = Number(process.env.MAIL_PORT || process.env.SMTP_PORT) || 2525;
        const user = process.env.MAIL_USER || process.env.SMTP_USER;
        const pass = process.env.MAIL_PASSWORD || process.env.SMTP_PASSWORD;

        this._transporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: {
                user,
                pass,
            },
        });
    }

    sendEmail(targetEmail, { subject, text, html }) {
        const message = {
            from: process.env.MAIL_FROM || process.env.SMTP_FROM || 'OpenJob API <no-reply@openjob.local>',
            to: targetEmail,
            subject,
            text,
            html,
        };

        return this._transporter.sendMail(message);
    }
}

module.exports = MailSender;

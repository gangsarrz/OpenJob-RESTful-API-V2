const escapeHtml = (value = '') => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

class Listener {
    constructor(mailSender) {
        this._mailSender = mailSender;
        this.listen = this.listen.bind(this);
    }

    async listen(message) {
        const payload = JSON.parse(message.content.toString());
        const {
            targetEmail,
            applicationId,
            jobTitle,
            companyName,
            applicantName,
            applicantEmail,
            status,
        } = payload;

        if (!targetEmail) {
            throw new Error('targetEmail tidak ditemukan pada pesan RabbitMQ');
        }

        const subject = `Lamaran Baru: ${jobTitle} - ${companyName}`;
        const text = [
            'Ada lamaran pekerjaan baru masuk:',
            `ID Lamaran : ${applicationId}`,
            `Posisi     : ${jobTitle}`,
            `Perusahaan : ${companyName}`,
            `Pelamar    : ${applicantName} (${applicantEmail})`,
            `Status     : ${status}`,
        ].join('\n');

        const html = `
            <h3>Lamaran Pekerjaan Baru</h3>
            <ul>
                <li><strong>ID Lamaran:</strong> ${escapeHtml(applicationId)}</li>
                <li><strong>Posisi:</strong> ${escapeHtml(jobTitle)}</li>
                <li><strong>Perusahaan:</strong> ${escapeHtml(companyName)}</li>
                <li><strong>Pelamar:</strong> ${escapeHtml(applicantName)} (${escapeHtml(applicantEmail)})</li>
                <li><strong>Status:</strong> ${escapeHtml(status)}</li>
            </ul>
        `;

        const result = await this._mailSender.sendEmail(targetEmail, { subject, text, html });
        console.log(`Email notifikasi terkirim ke ${targetEmail} (messageId: ${result.messageId})`);
    }
}

module.exports = Listener;
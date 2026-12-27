const escapeHtml = (value = '') => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

class Listener {
    constructor(applicationService, mailSender) {
        this._applicationService = applicationService;
        this._mailSender = mailSender;
        this.listen = this.listen.bind(this);
    }

    async listen(message) {
        const payload = JSON.parse(message.content.toString());
        const applicationId = payload.application_id || payload.applicationId;

        if (!applicationId) {
            throw new Error('application_id tidak ditemukan pada pesan RabbitMQ');
        }

        const data = await this._applicationService.getApplicationNotificationData(applicationId);

        if (!data.owner_email) {
            throw new Error(`Email pemilik lowongan tidak ditemukan untuk lamaran ${applicationId}`);
        }

        const appliedAt = new Date(data.applied_at).toISOString();
        const subject = `Lamaran Baru: ${data.job_title} - ${data.company_name}`;
        const text = [
            'Ada lamaran pekerjaan baru masuk untuk lowongan Anda:',
            `ID Lamaran      : ${data.application_id}`,
            `Posisi          : ${data.job_title}`,
            `Perusahaan      : ${data.company_name}`,
            `Nama Pelamar    : ${data.applicant_name}`,
            `Email Pelamar   : ${data.applicant_email}`,
            `Tanggal Lamaran : ${appliedAt}`,
            `Status          : ${data.status}`,
        ].join('\n');

        const html = `
            <h3>Lamaran Pekerjaan Baru</h3>
            <p>Halo ${escapeHtml(data.owner_name || 'Pemilik Lowongan')}, ada kandidat baru yang melamar pekerjaan Anda:</p>
            <ul>
                <li><strong>ID Lamaran:</strong> ${escapeHtml(data.application_id)}</li>
                <li><strong>Posisi:</strong> ${escapeHtml(data.job_title)}</li>
                <li><strong>Perusahaan:</strong> ${escapeHtml(data.company_name)}</li>
                <li><strong>Nama Pelamar:</strong> ${escapeHtml(data.applicant_name)}</li>
                <li><strong>Email Pelamar:</strong> ${escapeHtml(data.applicant_email)}</li>
                <li><strong>Tanggal Lamaran:</strong> ${escapeHtml(appliedAt)}</li>
                <li><strong>Status:</strong> ${escapeHtml(data.status)}</li>
            </ul>
        `;

        const result = await this._mailSender.sendEmail(data.owner_email, { subject, text, html });
        console.log(`Email notifikasi terkirim ke pemilik lowongan ${data.owner_email} (messageId: ${result.messageId})`);
    }
}

module.exports = Listener;

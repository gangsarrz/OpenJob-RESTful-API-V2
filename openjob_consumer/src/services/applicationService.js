const { Pool } = require('pg');

class ApplicationService {
    constructor() {
        this._pool = new Pool();
    }

    async getApplicationNotificationData(applicationId) {
        const query = {
            text: `
                SELECT
                    a.id AS application_id,
                    a.status,
                    a.created_at AS applied_at,
                    applicant.name AS applicant_name,
                    applicant.email AS applicant_email,
                    j.title AS job_title,
                    c.name AS company_name,
                    owner.name AS owner_name,
                    owner.email AS owner_email
                FROM applications a
                JOIN users applicant ON a.user_id = applicant.id
                JOIN jobs j ON a.job_id = j.id
                JOIN companies c ON j.company_id = c.id
                LEFT JOIN users owner ON j.user_id = owner.id
                WHERE a.id = $1
            `,
            values: [applicationId],
        };

        const result = await this._pool.query(query);
        if (!result.rows.length) {
            throw new Error(`Lamaran dengan id ${applicationId} tidak ditemukan`);
        }

        return result.rows[0];
    }
}

module.exports = ApplicationService;

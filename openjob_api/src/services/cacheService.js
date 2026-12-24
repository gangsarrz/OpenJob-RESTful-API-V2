const redis = require('redis');

const DEFAULT_EXPIRATION = 3600; // 1 jam (dalam detik)

class CacheService {
    constructor() {
        this._client = redis.createClient({
            socket: {
                host: process.env.REDIS_HOST || 'localhost',
                port: Number(process.env.REDIS_PORT) || 6379,
            },
        });

        this._client.on('error', (error) => {
            console.error('Redis Client Error:', error.message);
        });

        this._client.on('end', () => {
            this._connectPromise = null;
        });

        this._connectPromise = null;
    }

    async _ensureConnected() {
        if (this._client.isOpen) {
            if (this._connectPromise) {
                await this._connectPromise;
            }
            return;
        }

        if (!this._connectPromise) {
            this._connectPromise = this._client.connect().catch((error) => {
                this._connectPromise = null;
                throw error;
            });
        }

        await this._connectPromise;
    }

    async set(key, value, expirationInSecond = DEFAULT_EXPIRATION) {
        try {
            await this._ensureConnected();
            await this._client.set(key, JSON.stringify(value), {
                EX: expirationInSecond,
            });
        } catch (error) {
            console.error(`Redis SET error (${key}):`, error.message);
        }
    }

    async get(key) {
        try {
            await this._ensureConnected();
            const result = await this._client.get(key);
            if (result === null) {
                return null;
            }
            return JSON.parse(result);
        } catch (error) {
            console.error(`Redis GET error (${key}):`, error.message);
            return null;
        }
    }

    async delete(...keys) {
        const validKeys = keys.flat().filter(Boolean);
        if (!validKeys.length) {
            return;
        }

        try {
            await this._ensureConnected();
            await this._client.del(validKeys);
        } catch (error) {
            console.error(`Redis DEL error (${validKeys.join(', ')}):`, error.message);
        }
    }
}

module.exports = new CacheService();
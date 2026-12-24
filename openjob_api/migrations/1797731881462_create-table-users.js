exports.up = (pgm) => {
    pgm.createTable('users', {
        id: { type: 'VARCHAR(50)', primaryKey: true },
        name: { type: 'VARCHAR(100)', notNull: true },
        email: { type: 'VARCHAR(150)', notNull: true, unique: true },
        password: { type: 'TEXT', notNull: true },
        role: { type: 'VARCHAR(30)', notNull: true, default: 'user' },
        created_at: {
            type: 'TIMESTAMPTZ',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
    });
};

exports.down = (pgm) => {
    pgm.dropTable('users');
};
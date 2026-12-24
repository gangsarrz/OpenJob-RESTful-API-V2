exports.up = (pgm) => {
    pgm.addColumns('companies', {
        updated_at: {
            type: 'TIMESTAMPTZ',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
    });
};

exports.down = (pgm) => {
    pgm.dropColumns('companies', ['updated_at']);
};
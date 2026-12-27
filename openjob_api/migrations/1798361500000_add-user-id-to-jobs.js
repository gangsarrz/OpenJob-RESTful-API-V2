exports.up = (pgm) => {
    pgm.addColumns('jobs', {
        user_id: {
            type: 'VARCHAR(50)',
            references: 'users',
            onDelete: 'SET NULL',
        },
    });
};

exports.down = (pgm) => {
    pgm.dropColumns('jobs', ['user_id']);
};

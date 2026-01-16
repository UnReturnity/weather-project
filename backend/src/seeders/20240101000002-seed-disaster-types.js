export const up = async (queryInterface, Sequelize) => {
  await queryInterface.bulkInsert('disaster_types', [
    {
      name: 'Banjir',
      description: 'Bencana banjir yang terjadi akibat luapan air',
      icon: null,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      name: 'Gempa Bumi',
      description: 'Gempa bumi yang disebabkan oleh pergeseran lempeng tektonik',
      icon: null,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      name: 'Tanah Longsor',
      description: 'Tanah longsor yang terjadi di daerah perbukitan',
      icon: null,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      name: 'Kebakaran',
      description: 'Kebakaran hutan atau pemukiman',
      icon: null,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      name: 'Angin Topan',
      description: 'Angin kencang atau badai',
      icon: null,
      created_at: new Date(),
      updated_at: new Date(),
    },
  ]);
};

export const down = async (queryInterface) => {
  await queryInterface.bulkDelete('disaster_types', null, {});
};


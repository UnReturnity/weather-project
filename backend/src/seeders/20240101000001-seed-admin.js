import bcrypt from 'bcrypt';

export const up = async (queryInterface, Sequelize) => {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  await queryInterface.bulkInsert('users', [
    {
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
      subscription: 'premium',
      saldo: 0,
      weather_quota: 999999,
      created_at: new Date(),
      updated_at: new Date(),
    },
  ]);
};

export const down = async (queryInterface) => {
  await queryInterface.bulkDelete('users', { username: 'admin' });
};


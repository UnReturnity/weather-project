import User from './User.js';
import DisasterType from './DisasterType.js';
import Report from './Report.js';
import Transaction from './Transaction.js';

// Define associations
User.hasMany(Report, { foreignKey: 'userId', as: 'reports' });
Report.belongsTo(User, { foreignKey: 'userId', as: 'user' });

DisasterType.hasMany(Report, { foreignKey: 'disasterTypeId', as: 'reports' });
Report.belongsTo(DisasterType, { foreignKey: 'disasterTypeId', as: 'disasterType' });

User.hasMany(Transaction, { foreignKey: 'userId', as: 'transactions' });
Transaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export { User, DisasterType, Report, Transaction };


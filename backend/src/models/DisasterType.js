import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const DisasterType = sequelize.define(
  'DisasterType',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    icon: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: 'disaster_types',
    timestamps: true,
    underscored: true,
  }
);

export default DisasterType;


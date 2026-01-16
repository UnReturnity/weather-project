import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Report = sequelize.define(
  'Report',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'user_id',
      references: {
        model: 'users',
        key: 'id',
      },
    },
    disasterTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'disaster_type_id',
      references: {
        model: 'disaster_types',
        key: 'id',
      },
    },
    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: 'reports',
    timestamps: true,
    underscored: true,
  }
);

export default Report;


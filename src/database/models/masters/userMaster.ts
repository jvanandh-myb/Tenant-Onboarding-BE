import { DataTypes } from 'sequelize';
import Database from '../..';

const UserMaster = Database.getConnection().define(
  'UserMaster',
  {
    ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    USERNAME: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    EMAIL: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    PASSWORD: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: 'USERMASTER',
  }
);

  // UserMaster.sync({ force: true });

export default UserMaster;

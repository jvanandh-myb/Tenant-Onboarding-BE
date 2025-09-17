import { Sequelize, DataTypes } from 'sequelize';
import Database from '../..';

const TenantDatabases = Database.getConnection().define(
	'TenantDatabases',
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
			allowNull: false,
		},
		tenant_id: {
			type: DataTypes.UUID,
			allowNull: false,
		},
		engine: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		db_host: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		db_port: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
		db_name: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		db_user: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		db_password: {
			type: DataTypes.TEXT, 
			allowNull: true,
		},
		vault_ref: {
			type: DataTypes.TEXT, // reference to external secret storage
			allowNull: true,
		},
		created_at: {
			type: DataTypes.DATE,
			defaultValue: DataTypes.NOW,
		},
		updated_at: {
			type: DataTypes.DATE,
			defaultValue: DataTypes.NOW,
		},
	},
	{
		timestamps: false, // we are handling created_at & updated_at manually
		tableName: 'tenant_databases',
	},
);
// TenantDatabases.sync({ alter: true });
export default TenantDatabases;

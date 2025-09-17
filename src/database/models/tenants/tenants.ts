import { Sequelize, DataTypes } from 'sequelize';
import Database from '../..';

const Tenants = Database.getConnection().define(
	'Tenants',
	{
		id: {
			type: DataTypes.UUID,
			defaultValue: DataTypes.UUIDV4,
			primaryKey: true,
			allowNull: false,
		},
		name: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		slug: {
			type: DataTypes.TEXT,
			allowNull: false,
			unique: true,
		},
		domain_name: {
			type: DataTypes.TEXT,
			allowNull: false,
			unique: true,
		},
		owner_email: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		status: {
			type: DataTypes.ENUM('pending', 'active', 'suspended', 'deleted'),
			allowNull: false,
		},
		region: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
		settings: {
			type: DataTypes.JSONB,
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
		timestamps: false, // since you’re handling created_at & updated_at manually
		tableName: 'tenants',
	},
);
// Tenants.sync({ alter: true });
export default Tenants;

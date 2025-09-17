import { Sequelize, DataTypes, Dialect } from 'sequelize';
import Database from '../..';

const ModuleGroupingParent = Database.getConnection().define(
	'ModuleGroupingParent',
	{
		ID: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
			allowNull: false,
		},
		OUID: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
		MODULEPARENTNAME: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		MODULEPARENTDESC: {
			type: DataTypes.STRING(500),
			allowNull: true,
		},
		ROUTE: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		ACTIVE: {
			type: DataTypes.BOOLEAN,
			defaultValue: true,
		},
		REVEAL: {
			type: DataTypes.BOOLEAN,
			defaultValue: true,
		},
		SEQUENCE: {
			type: DataTypes.INTEGER,
			defaultValue: 0,
		},
		TYPE: {
			type: DataTypes.TEXT,
			allowNull: true,
		},
	},
	{
		timestamps: true,
		tableName: 'MODULEGROUPINGPARENT',
	},
);

// ModuleGroupingParent.sync({ force: true })

export default ModuleGroupingParent;

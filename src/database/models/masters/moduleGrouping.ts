import { Sequelize, DataTypes, Dialect } from 'sequelize';
import Database from '../..';

const ModuleGroupingMaster = Database.getConnection().define(
	'ModuleGroupingMaster',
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
		MODULEGROUPNAME: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		MODULEGROUPDESC: {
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
		PARENT: {
			type: DataTypes.INTEGER,
			defaultValue: 0,
		},
	},
	{
		timestamps: true,
		tableName: 'MODULEGROUPINGMASTER',
	},
);

// ModuleGroupingMaster.sync({ force: true })

export default ModuleGroupingMaster;

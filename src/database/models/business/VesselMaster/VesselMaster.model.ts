import Database from '../../..';
const { DataTypes } = require('sequelize');

const VesselMaster = Database.getConnection().define(
	'VesselMaster',
	{
		V_CODE: {
			type: DataTypes.DECIMAL(9, 18),
			primaryKey: true,
			autoIncrement: true,
			allowNull: false,
		},
		V_NAME: {
			type: DataTypes.STRING(100),
			allowNull: true,
		},
		V_SOURCE: {
			type: DataTypes.STRING(150),
			allowNull: true,
		},
		V_SUBSOURCE: {
			type: DataTypes.STRING(150),
			allowNull: true,
		},
		V_ITEM_CODE: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_TYPE: {
			type: DataTypes.STRING(150),
			allowNull: true,
		},
		V_ORIGIN: {
			type: DataTypes.STRING(150),
			allowNull: true,
		},
		V_DATE_OF_ENTRY: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		V_WEIGHT: {
			type: DataTypes.DECIMAL(9, 18),
			allowNull: true,
		},
		V_STATUS: {
			type: DataTypes.DECIMAL(9, 1),
			allowNull: true,
		},
		V_ACTIVE: {
			type: DataTypes.STRING(10),
			allowNull: true,
		},
		V_FINISH_DATE: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		V_USER: {
			type: DataTypes.STRING(150),
			allowNull: true,
		},
		V_DATE: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		V_SITE_CODE: {
			type: DataTypes.STRING(20),
			allowNull: true,
		},
		V_HATCH2: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_HATCH1: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_HATCH3: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_HATCH4: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_HATCH5: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_OTHER: {
			type: DataTypes.DECIMAL(9, 10),
			allowNull: true,
		},
		V_SUB_LOCATION: {
			type: DataTypes.STRING(50),
			allowNull: true,
		},
		V_PARTY_CODE: {
			type: DataTypes.STRING(50),
			allowNull: true,
		},
		V_VesselName: {
			type: DataTypes.DECIMAL(9, 18),
			allowNull: true,
		},
		TFlag: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
		SiteCode: {
			type: DataTypes.STRING(10),
			allowNull: true,
		},
	},
	{
		tableName: 'VESSEL_MASTER',
		timestamps: false, // Disable timestamps if they are not in the table
	},
);

export default VesselMaster;

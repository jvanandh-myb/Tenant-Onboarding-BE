import { NextFunction, Request, Response, Router } from 'express';
import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import ApiError from '../../../abstractions/ApiError';
import logger from '../../../lib/logger';
import BaseApi from '../../BaseApi';
import { v4 as uuidv4 } from 'uuid';
import Tenants from '../../../database/models/tenants/tenants';
import { Op, Sequelize } from 'sequelize';
import TenantDatabases from '../../../database/models/tenants/tenantDatabase';
import Database from '../../../database';

/**
 * Tenant Controller
 */
export default class TenantController extends BaseApi {
	constructor() {
		super();
	}

	/**
	 * Register tenant routes
	 */
	public register(): Router {
		this.router.post('/onboard', this.createTenant.bind(this));
		this.router.get('/retrive', this.fetchTenants.bind(this));

		//this.router.post('/validateCred', this.validateTenantCredentials.bind(this));
		return this.router;
	}
	/**
	 * Create a new tenant
	 */
	public async createTenant(req: Request, res: Response, next: NextFunction) {
		try {
			const {
				name,
				slug,
				domain_name,
				owner_email,
				region,
				settings,
			} = req.body;

			logger.info(
				`createTenant API invoked with payload: ${JSON.stringify(req.body)}`,
			);

			if (!slug || !domain_name || !owner_email) {
				logger.error('Missing required fields for tenant creation');
				throw new ApiError(
					'Missing required fields',
					StatusCodes.BAD_REQUEST,
					res,
				);
			}

			const existingTenant = await Tenants.findOne({
				where: {
					[Op.or]: [
						{ slug },
						{ domain_name },
					],
				},
			});
			if (existingTenant) {
				logger.error('Tenant with same slug or domain already exists');
				throw new ApiError(
					'Tenant with same slug or domain already exists',
					StatusCodes.CONFLICT,
					res,
				);
			}

			const newTenant = await Tenants.create({
				id: uuidv4(),
				name,
				slug,
				domain_name,
				owner_email,
				status: 'active',
				region,
				settings,
				created_at: new Date(),
				updated_at: new Date(),
			});

			res.locals.data = {
				message: 'Tenant created successfully',
				tenant: newTenant,
			};
			const { db_name, db_password, db_user } = await this.createTenantDatabase(slug);
			const tenant_id = newTenant.get('id') as string;
			await TenantDatabases.create({
				id: uuidv4(),
				tenant_id: tenant_id,
				engine: 'postgres',
				db_host: process.env.DB_IP || 'localhost',
				db_port: Number(process.env.DB_PORT) || 5432,
				db_name: db_name,
				db_user: db_user,
				db_password: db_password,
				vault_ref: null,
				created_at: new Date(),
				updated_at: new Date()
			})
			super.send(res, StatusCodes.CREATED);
		} catch (err: any) {
			logger.error(
				`Error in createTenant: ${err.message}\n${err.stack}`,
			);
			throw new ApiError(
				ReasonPhrases.BAD_REQUEST,
				StatusCodes.BAD_REQUEST,
				res,
			);
		}
	}

	private async createTenantDatabase(slug: string) {
		try {
			const safeSlug = slug.replace(/[^a-zA-Z0-9_]/g, '');
			const tenantDBName = `tenant_${safeSlug}`;
			const tenantDBUser = `user_${safeSlug}`;
			const tenantDBPassword = uuidv4();

			await Database.getConnection().query(`CREATE DATABASE "${tenantDBName}";`);
			await Database.getConnection().query(`CREATE USER "${tenantDBUser}" WITH PASSWORD '${tenantDBPassword}';`);
			await Database.getConnection().query(`GRANT ALL PRIVILEGES ON DATABASE "${tenantDBName}" TO "${tenantDBUser}";`);

			const { exec } = require('child_process');
			const templateDb = process.env.DB_TEMPLATE || 'dev_template';
			await new Promise<void>((resolve, reject) => {
				const cmd = `pg_dump --schema-only -U ${process.env.DB_USER} -h ${process.env.DB_IP} -p ${process.env.DB_PORT || 5432} ${templateDb} | psql -U ${process.env.DB_USER} -h ${process.env.DB_IP} -p ${process.env.DB_PORT || 5432} ${tenantDBName}`;
				exec(cmd, { env: { ...process.env, PGPASSWORD: process.env.DB_PASSWORD } }, (err, stdout, stderr) => {
					if (err) {
						console.error('Schema copy failed:', stderr);
						throw err;
					}
					console.log(`Schema copied successfully from ${templateDb} → ${tenantDBName}`);
					resolve();
				});
			});

			const tenantSequelize = new Sequelize(
				tenantDBName,
				process.env.DB_USER!,
				process.env.DB_PASSWORD!,
				{
					host: process.env.DB_IP,
					port: Number(process.env.DB_PORT) || 5432,
					dialect: "postgres",
					logging: false,
				}
			);

			await tenantSequelize.query(`
      INSERT INTO "USERMASTER" 
      ("ID", "NAME", "EMAILID", "PASSWORD", "ACTIVE", "ISAD", "createdAt", "updatedAt", "OTP", "OTP_EXPIRY", "OTP_ATTEMPTS", "IS_OTP_VERIFIED", "LAST_OTP_SENT", "IS_MFA_ENABLED", "PASSWORD_RESET_OTP", "PASSWORD_RESET_EXPIRY", "PASSWORD_RESET_ATTEMPTS", "LAST_PASSWORD_RESET_OTP_SENT")
      VALUES
      (2, 'Tax validator', 'taxvalidator@tolaram.com', '$2a$10$vPxwvNvdizozoXgYzjWQfe/MnBIRmBGn71PuZI1f3ozta71LUttla', true, true, NOW(), NOW(), NULL, NULL, 0, false, NULL, true, NULL, NULL, 0, NULL),
      (5, 'Vendor Manager', 'vendormanager@tolaram.com', '$2a$10$vPxwvNvdizozoXgYzjWQfe/MnBIRmBGn71PuZI1f3ozta71LUttla', true, true, NOW(), NOW(), NULL, NULL, 0, false, NULL, true, NULL, NULL, 0, NULL),
      (10, 'L1 Approver', 'approverl1@tolaram.com', '$2a$10$vPxwvNvdizozoXgYzjWQfe/MnBIRmBGn71PuZI1f3ozta71LUttla', true, true, NOW(), NOW(), NULL, NULL, 0, false, NULL, true, NULL, NULL, 0, NULL);
    `);

			await tenantSequelize.close();

			console.log(`Database ${tenantDBName} and user ${tenantDBUser} created successfully with password ${tenantDBPassword}.`);
			return {
				db_name: tenantDBName,
				db_user: tenantDBUser,
				db_password: tenantDBPassword,
			};
		} catch (error) {
			console.error('Error creating tenant database:', error);
			throw error;
		}
	}

	// public async validateTenantCredentials(req: Request, res: Response, next: NextFunction) {
	// 	try {
	// 		const { host, port, dbName, dbUser, dbPassword } = req.body;
	// 		console.log('Validating credentials for:', { host, port, dbName, dbUser });
	// 		const connection = new Sequelize(dbName, dbUser, dbPassword, {
	// 			host,
	// 			port,
	// 			dialect: "postgres",
	// 			logging: false,
	// 		});

	// 		await connection.authenticate(); // ✅ validate credentials
	// 		await connection.close();

	// 		return res.status(StatusCodes.OK).json({
	// 			success: true,
	// 			message: "Credentials are valid",
	// 		});
	// 	} catch (err: any) {
	// 		console.error("Invalid credentials:", err.message);
	// 		return res.status(StatusCodes.UNAUTHORIZED).json({
	// 			success: false,
	// 			message: "Invalid credentials",
	// 			error: err.message,
	// 		});
	// 	}
	// }

	public async fetchTenants(req: Request, res: Response, next: NextFunction) {
		try {
			const tenants = await Tenants.findAll();
			res.status(200).json({ tenants });
		} catch (error) {
			console.error('Error fetching tenants:', error);
			throw error
		}
	}
}

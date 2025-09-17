import { Dialect } from 'sequelize';

interface IEnvironment {
	port: number;
	secretKey: string;
	applyEncryption: boolean;
	dbUser: string;
	dbPassword: string;
	dbDatabase: string;
	dbIp: string;
	dbPort: number;
	dbDialect?: Dialect;
	applicationUri?: string;
	getCurrentEnvironment(): string;
	setEnvironment(env: string): void;
	isProductionEnvironment(): boolean;
	isDevEnvironment(): boolean;
	isTestEnvironment(): boolean;
	isStagingEnvironment(): boolean;
}

export default IEnvironment;

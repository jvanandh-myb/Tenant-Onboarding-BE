enum Environments {
	LOCAL = 'local',
	PRODUCTION = 'production',
	TEST = 'test',
	UAT = 'uat',
}

enum EnvironmentFile {
	LOCAL = '.env.local',
	PRODUCTION = '.env.prod',
	TEST = '.env.qas',
	UAT = '.env.uat',
}

export { Environments, EnvironmentFile };

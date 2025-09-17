import { Router } from 'express';

import ModuleInfoController from './components/master/modules/modules.controller';
import OuInfoController from './components/master/ous/ous.controller';
import RolesInfoController from './components/master/roles/roles.controller';
import UserInfoController from './components/master/users/users.controller';
import SystemStatusController from './components/system-status/system-status.controller';


/**
/**
 * Here, you can register routes by instantiating the controller.
 *
 */
export default function registerRoutes(): Router {
	const router = Router();

	const systemStatusController: SystemStatusController =
		new SystemStatusController();
	const userInfoController: UserInfoController = new UserInfoController();
	const ouInfoController: OuInfoController = new OuInfoController();
	const rolesInfoController: RolesInfoController = new RolesInfoController();
	const moduleInfoController: ModuleInfoController =
		new ModuleInfoController();
	

	router.use('/api/status', systemStatusController.register());
	router.use('/api/user', userInfoController.register());
	router.use('/api/ou', ouInfoController.register());
	router.use('/api/roles', rolesInfoController.register());
	router.use('/api/modules', moduleInfoController.register());
	

	return router;
}

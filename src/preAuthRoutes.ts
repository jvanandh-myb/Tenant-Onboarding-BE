import { Router } from 'express';
import AuthController from './components/master/auth/auth.controller';
import TenantController from './components/tenant/controller/registerTenant';
/**
 * Here, you can register routes by instantiating the controller.
 *
 */
export default function preAuthRoutes(): Router {
	const router = Router();

	const authController: AuthController = new AuthController();
	const tenantController: TenantController = new TenantController();

	router.use('/auth', authController.register());
	router.use('/tenant',tenantController.register());
	return router;
}

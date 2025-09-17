import { NextFunction, Request, Response, Router } from 'express';
import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';
import ApiError from '../../../abstractions/ApiError';
import UserMaster from '../../../database/models/masters/userMaster';
import Environment from '../../../environments/environment';
import hash from '../../../lib/hash';
import logger from '../../../lib/logger';
import BaseApi from '../../BaseApi';

/**
 * Auth Controller
 */
export default class AuthController extends BaseApi {
	constructor() {
		super();
	}

	public register(): Router {
		//this.router.post('/signup', this.signupUser.bind(this)); // can remove later
		this.router.post('/login', this.loginUser.bind(this));
		return this.router;
	}

	/**
	 * Signup User (temporary - to be removed later)
	 */
	// public async signupUser(req: Request, res: Response, next: NextFunction) {
	// 	try {
	// 		const { USERNAME, EMAIL, PASSWORD } = req.body;
	// 		logger.info('signupUser API invoked, EMAIL:', EMAIL);

	// 		// check existing user
	// 		const existingUser = await UserMaster.findOne({ where: { EMAIL } });
	// 		if (existingUser) {
	// 			throw new ApiError(
	// 				'User already exists with this email',
	// 				StatusCodes.BAD_REQUEST,
	// 				res,
	// 			);
	// 		}

	// 		const hashedPassword = await hash.hash(PASSWORD);

	// 		// create user
	// 		const user = await UserMaster.create({
	// 			USERNAME,
	// 			EMAIL,
	// 			PASSWORD: hashedPassword,
	// 		});

	// 		res.locals.data = {
	// 			message: 'User created successfully',
	// 			user: JSON.parse(JSON.stringify(user)),
	// 		};
	// 		super.send(res);
	// 	} catch (err: any) {
	// 		logger.error(`Error in signupUser: ${err.message}\n${err.stack}`);
	// 		throw new ApiError(
	// 			ReasonPhrases.BAD_REQUEST,
	// 			StatusCodes.BAD_REQUEST,
	// 			res,
	// 		);
	// 	}
	// }


	public async loginUser(req: Request, res: Response, next: NextFunction) {
		try {
			const { EMAIL, PASSWORD } = req.body;
			logger.info('loginUser API invoked, EMAIL:', EMAIL);

			const User = await UserMaster.findOne({ where: { EMAIL } });
			const userInfo = JSON.parse(JSON.stringify(User));

			if (!userInfo?.ID) {
				logger.error('Error in loginUser: Incorrect Email/Password');
				throw new ApiError(
					'Incorrect Email/Password',
					StatusCodes.BAD_REQUEST,
					res,
				);
			}

			const isMatch = await hash.compareHash(
				PASSWORD,
				userInfo.PASSWORD,
			);
			if (!isMatch) {
				logger.error('Error in loginUser: Incorrect Email/Password');
				throw new ApiError(
					'Incorrect Email/Password',
					StatusCodes.BAD_REQUEST,
					res,
				);
			}

			const env = new Environment();
			const token = jwt.sign(
				{
					USERID: userInfo.ID,
					EMAIL,
				},
				env.secretKey,
				{ expiresIn: '24h' },
			);

			// Step 4: Prepare response
			res.locals.data = {
				message: 'Login Successful',
				userInfo,
				token,
			};
			super.send(res);
		} catch (err: any) {
			logger.error(`Error in loginUser: ${err.message}\n${err.stack}`);
			throw new ApiError(
				ReasonPhrases.BAD_REQUEST,
				StatusCodes.BAD_REQUEST,
				res,
			);
		}
	}
}

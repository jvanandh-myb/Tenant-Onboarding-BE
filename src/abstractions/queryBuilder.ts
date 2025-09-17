import { StatusCodes } from 'http-status-codes';
import Database from '../database';
import logger from '../lib/logger';
import ApiError from './ApiError';

export const dataFormmSubmittedGrtThan10 = async () => {
	try {
		const sequelize = Database.getConnection();

		const FORMMSUBMITTEDDATEGRT10 = await sequelize.query(`
        SELECT *
FROM "TRADEFINANCE" t
JOIN "PROCUREMENT" p ON t."PROCUREMENTID" = p."ID"
WHERE (t."FORMMSUBMITTED" IS NULL OR t."FORMMSUBMITTED" = false)
  AND p."PFIDATE" IS NOT NULL
  AND p."PFIDATE" < now () - INTERVAL '10 Days'; 
    `);
		return FORMMSUBMITTEDDATEGRT10[0];
	} catch (error) {
		console.log('error: ', error);
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dataFormmRegisteredGrt12 = async () => {
	try {
		const sequelize = Database.getConnection();

		const FORMMREGISTEREDDATEGRT12 = await sequelize.query(`
        SELECT *
FROM "TRADEFINANCE" t
JOIN "PROCUREMENT" p ON t."PROCUREMENTID" = p."ID"
WHERE (t."FORMMREGISTERED" IS NULL OR t."FORMMREGISTERED" = false)
  AND p."PFIDATE" IS NOT NULL
  AND p."PFIDATE" < now () - INTERVAL '12 Days';  
    `);
		return FORMMREGISTEREDDATEGRT12[0];
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dataLcClosure = async () => {
	try {
		const sequelize = Database.getConnection();

		const LCCLOSURE = await sequelize.query(`
    select * from "SHIPMENT" s join "LCONE" l on S."PROCUREMENTID" = l."PROCUREMENTID"  join "PROCUREMENT" p on s."PROCUREMENTID" = p."ID" 
     where s."FURTHERSHIPMENTS" = 'false' and l."LCCLOSUREREQUESTSENTTOBANK" = 'false'
    `);

		return LCCLOSURE[0];
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dataLcOngoing = async () => {
	try {
		const sequelize = Database.getConnection();

		const LCONGOING = await sequelize.query(`
            SELECT *
            FROM "LCONE" l
            JOIN "PROCUREMENT" p ON l."PROCUREMENTID" = p."ID"
            WHERE l."LCDATE" IS NULL
            AND p."PFIDATE" IS NOT NULL;

            `);

		return LCONGOING[0];
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dataLcOngoingGrtThan20 = async () => {
	try {
		const sequelize = Database.getConnection();

		const LCONGOINGGRTTHAN20 = await sequelize.query(`
        SELECT *
FROM "LCONE" l
JOIN "PROCUREMENT" p ON l."PROCUREMENTID" = p."ID"
WHERE l."LCDATE" IS NULL
  AND p."PFIDATE" < (CURRENT_DATE - INTERVAL '20 days');
 
    `);

		return LCONGOINGGRTTHAN20[0];
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dataOrgDocsGrtThan20 = async () => {
	try {
		const sequelize = Database.getConnection();

		const orgDocsGrtThan20: any = await sequelize.query(`
        	select * from "PROCUREMENT" p join "SHIPMENT" s on p."ID" = s."PROCUREMENTID" where s."ORIGINALDOCSRECEIVED" = false and s."BLDATE" < NOW() - INTERVAL '20 Days';
	     
    `);

		return orgDocsGrtThan20[0];
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dataPaarPending = async () => {
	try {
		const sequelize = Database.getConnection();

		const paarPending: any = await sequelize.query(`
        SELECT
        *
    FROM 
        "SHIPMENT" s 
    JOIN 
        "PROCUREMENT" p ON s."PROCUREMENTID" = p."ID" AND s."APPLIEDFORPAAR" = true
 
    AND s."PAARRECEIVED" = false
        `);

		return paarPending[0];
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countLcClosure = async () => {
	try {
		const sequelize = Database.getConnection();

		const lcClousreCount: any = await sequelize.query(`
     select count(*) from "SHIPMENT" s join "LCONE" l on S."PROCUREMENTID" = l."PROCUREMENTID" join "PROCUREMENT" p on s."PROCUREMENTID" = p."ID" 
    where s."FURTHERSHIPMENTS" = 'false' and l."LCCLOSUREREQUESTSENTTOBANK" = 'false'
    `);

		const lcClousreCon = parseInt(lcClousreCount[0][0]?.count);
		console.log('returned from func lcClousreCount: ', lcClousreCon);
		return lcClousreCon;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countPaar = async () => {
	try {
		const sequelize = Database.getConnection();

		const paarCount: any = await sequelize.query(`
        SELECT
        count(*)
    FROM 
        "SHIPMENT" s 
    JOIN 
        "PROCUREMENT" p ON s."PROCUREMENTID" = p."ID" AND s."APPLIEDFORPAAR" = true AND s."PAARRECEIVED" = false
        `);
		paarCount[0][0]?.count;
		const paarCon = parseInt(paarCount[0][0]?.count);
		console.log('returned from func paarCon: ', paarCon);
		return paarCon;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countLcOngoingGrt20 = async () => {
	try {
		const sequelize = Database.getConnection();

		const lcOngoingCountLess: any = await sequelize.query(`
        SELECT count(*)
FROM "LCONE" l
JOIN "PROCUREMENT" p ON l."PROCUREMENTID" = p."ID"
WHERE l."LCDATE" IS NULL
  AND p."PFIDATE" < (CURRENT_DATE - INTERVAL '20 days');
 
       
        `);

		const lcOngoingLess20Con = parseInt(
			lcOngoingCountLess[1]?.rows[0]?.count,
		);
		console.log('returned from func lcOngoingCon: ', lcOngoingLess20Con);
		return lcOngoingLess20Con;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countLcOngoing = async () => {
	try {
		const sequelize = Database.getConnection();

		const lcOngoingCount: any = await sequelize.query(`
     SELECT count(*)
FROM "LCONE" l
JOIN "PROCUREMENT" p ON l."PROCUREMENTID" = p."ID"
WHERE l."LCDATE" IS NULL
  AND p."PFIDATE" IS NOT NULL;


        `);

		const lcOngoingCon = parseInt(lcOngoingCount[0][0]?.count);
		console.log('returned from func lcOngoingCon: ', lcOngoingCon);
		return lcOngoingCon;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countFormmRegisGrtThan12 = async () => {
	try {
		const sequelize = Database.getConnection();

		const formMRegisterLessThan12Count: any = await sequelize.query(`
        SELECT count(*)
FROM "TRADEFINANCE" t
JOIN "PROCUREMENT" p ON t."PROCUREMENTID" = p."ID"
WHERE (t."FORMMREGISTERED" IS NULL OR t."FORMMREGISTERED" = false)
  AND p."PFIDATE" IS NOT NULL
  AND p."PFIDATE" < now () - INTERVAL '12 Days';
        `);

		const formRegLessThan12Con = parseInt(
			formMRegisterLessThan12Count[0][0]?.count,
		);
		console.log(
			'returned from func formRegLessThan12Con: ',
			formRegLessThan12Con,
		);
		return formRegLessThan12Con;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countFormmSubmGrtThan10 = async () => {
	try {
		const sequelize = Database.getConnection();

		const formMSubmLessThan10Count: any = await sequelize.query(`
         SELECT count(*)
FROM "TRADEFINANCE" t
JOIN "PROCUREMENT" p ON t."PROCUREMENTID" = p."ID"
WHERE (t."FORMMSUBMITTED" IS NULL OR t."FORMMSUBMITTED" = false)
  AND p."PFIDATE" IS NOT NULL
  AND p."PFIDATE" < now () - INTERVAL '10 Days'; 
    `);

		const formSubLessThan10Con = parseInt(
			formMSubmLessThan10Count[0][0]?.count,
		);
		console.log(
			'returned from func formSubLessThan10Con: ',
			formSubLessThan10Con,
		);
		return formSubLessThan10Con;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const countOrgDocsGrtThan20 = async () => {
	try {
		const sequelize = Database.getConnection();

		const orgDocsGrtThan20: any = await sequelize.query(`
        	select count(*) from "PROCUREMENT" p join "SHIPMENT" s on p."ID" = s."PROCUREMENTID" where s."ORIGINALDOCSRECEIVED" = false and s."BLDATE" < NOW() - INTERVAL '20 Days';
	     
    `);

		const orgDocsGrtThan20Con = parseInt(orgDocsGrtThan20[0][0]?.count);
		console.log(
			'returned from func orgDocsGrtThan20: ',
			orgDocsGrtThan20Con,
		);
		return orgDocsGrtThan20Con;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const containerInPort = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataContainerPorts: any = await sequelize.query(`
				select count(*) as containercount from "PROCUREMENT" p join "CONTAINERS" c on p."ID" = c."PROCUREMENTID" where "ORDERSTATUS" = 'Port' and c."CONTAINERNO" is not null

				`);
		const dataConversion = parseInt(
			dataContainerPorts[0][0]?.containercount,
		);

		return dataConversion ? dataConversion : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const containerinportOver9Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const datacontainerPorts9: any = await sequelize.query(`
				SELECT count(*) as ninedayscontainer
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Port'
  AND s."EXPETAPORT" > now() - INTERVAL '9 days';
				`);
		const dataninecontConversion = parseInt(
			datacontainerPorts9[0][0]?.ninedayscontainer,
		);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataninecontConversion,
		);

		return dataninecontConversion ? dataninecontConversion : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const containerinportOver20Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const datacontainerPorts20: any = await sequelize.query(`
				SELECT count(*) as twentydayscontainer
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Port'
  AND s."EXPETAPORT" > now() - INTERVAL '20 days';
				`);
		const datatwentycontConversion = parseInt(
			datacontainerPorts20[0][0]?.twentydayscontainer,
		);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			datatwentycontConversion,
		);

		return datatwentycontConversion ? datatwentycontConversion : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const expcontainerinport5Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataexpContainerinport5days: any = await sequelize.query(`
				SELECT count(*) as expfivedayscontainer
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Sea'
  AND s."EXPETAPORT" <= now() + INTERVAL '5 days';
				`);
		const dataexpContainerIn5Days = parseInt(
			dataexpContainerinport5days[0][0]?.expfivedayscontainer,
		);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataexpContainerIn5Days,
		);

		return dataexpContainerIn5Days ? dataexpContainerIn5Days : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const expcontainerinport10Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataexpContainerinport10days: any = await sequelize.query(`
				SELECT count(*) as exptendayscontainer
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Sea'
  AND s."EXPETAPORT" <= now() + INTERVAL '10 days' and s."EXPETAPORT" > now() + INTERVAL '5 days';
				`);
		const dataexpContainerIn10Days = parseInt(
			dataexpContainerinport10days[0][0]?.exptendayscontainer,
		);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataexpContainerIn10Days,
		);

		return dataexpContainerIn10Days ? dataexpContainerIn10Days : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const expcontainerinport15Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataexpContainerinport15days: any = await sequelize.query(`
				SELECT count(*) as expfifteendayscontainer
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Sea'
  AND s."EXPETAPORT" <= now() + INTERVAL '15 days' and s."EXPETAPORT" > now() + INTERVAL '10 days';
				`);
		const dataexpContainerIn15Days = parseInt(
			dataexpContainerinport15days[0][0]?.expfifteendayscontainer,
		);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataexpContainerIn15Days,
		);

		return dataexpContainerIn15Days ? dataexpContainerIn15Days : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const dutyAmountPaid = async () => {
	try {
		const sequelize = Database.getConnection();
		const datadutyAmountPaid: any = await sequelize.query(`
		 SELECT 
  			SUM(c."DUTYAMOUNT") AS TotalDutyAmount 
			FROM 
  			"CLEARANCE" c 
			WHERE 
  			c."DUTYAMOUNT" IS NOT NULL;
		
		`);
		const datadutyAmtPaid = parseInt(
			datadutyAmountPaid[0][0]?.totaldutyamount,
		);
		console.log(
			'🚀 ~ dutyAmountPaid ~ datadutyAmountPaid:',
			datadutyAmountPaid,
		);

		return datadutyAmtPaid ? datadutyAmtPaid : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const demurrageOnTruck = async () => {
	try {
		const sequelize = Database.getConnection();
		const datademurrageOnTruck: any = await sequelize.query(`
				SELECT 
  					SUM(c."DEMURRAGEONTRUCK") AS totaldemurragedruck 
					FROM 
  					"CLEARANCE" c 
					WHERE 
  					c."DEMURRAGEONTRUCK" IS NOT NULL;
				`);
		const datademurrageTruck = parseInt(
			datademurrageOnTruck[0][0]?.totaldemurragedruck,
		);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			datademurrageTruck,
		);

		return datademurrageTruck ? datademurrageTruck : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const shippingdemurrage = async () => {
	try {
		const sequelize = Database.getConnection();
		const datashippingLineDemurrage: any = await sequelize.query(`
				  SELECT SUM(c."SHIPPINGLINEDEMMURAGE") AS shippinglinedemmurage FROM "CLEARANCE" c;
				`);
		console.log(
			'🚀 ~ shippingdemurrage ~ datashippingLineDemurrage:',
			datashippingLineDemurrage,
		);
		const dataShipping = parseInt(
			datashippingLineDemurrage[0][0]?.shippinglinedemmurage,
		);
		console.log('🚀 ~ containerInPort ~ datashippingLineDemurrage:', dataShipping);

		return dataShipping ? dataShipping : 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const assessmentPendingCount = async () => {
	try {
		const sequelize = Database.getConnection();
		const assessmentPendingData: any = await sequelize.query(`
				select count(*) as count from "PROCUREMENT" p join "CLEARANCE" c on p."ID" = c."PROCUREMENTID" where "DUTYASSESSMENT" = false
				`);
			const assessmentData = parseInt(assessmentPendingData[0][0]?.count)
		return assessmentData
			? assessmentData
			: 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const originalDocumentsCount = async () => {
	try {
		const sequelize = Database.getConnection();
		const originalDocs: any = await sequelize.query(`
				select count(*) as count from "PROCUREMENT" p join "LCONE" l on p."ID" = l."PROCUREMENTID" where "SCANNEDDOCSRECEIVED" = false
				`);
		console.log("🚀 ~ dataOriginalDocs ~ originalDocs:", originalDocs)
		const originalData = parseInt(originalDocs[0][0]?.count)

		return originalData
			? originalData
			: 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const closingContainerCount = async () => {
	try {
		const sequelize = Database.getConnection();
		const closingContainersCount: any = await sequelize.query(`
				SELECT count(*) as count
				FROM 
				"PROCUREMENT" p 
				JOIN 
				"CLEARANCE" c 
				ON 
				p."ID" = c."PROCUREMENTID" 
				AND (c."DUTYRECEIPT" = '' OR c."DUTYRECEIPT" IS NULL) AND p."ORDERSTATUS" = 'Port';
				`);
		console.log("🚀 ~ closingContainersCount ~ closingContainersCount:", closingContainersCount)
		const ClosingContainerData = parseInt(closingContainersCount[0][0]?.count)
		console.log("🚀 ~ closingContainerCount ~ originalData:", ClosingContainerData)

		return ClosingContainerData
			? ClosingContainerData
			: 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dutyReceiptAwaitedCount = async () => {
	try {
		const sequelize = Database.getConnection();
		const dutyReciptAwaitedCount: any = await sequelize.query(`
				select count(*) as count from "PROCUREMENT" p join "SHIPMENT" s on p."ID" = s."PROCUREMENTID" join "CLEARANCE" c on p."ID" = c."PROCUREMENTID" where p."ORDERSTATUS" = 'Port' and s."APPLIEDFORPAAR" = true and c."DUTYASSESSMENT" = 'false';
				`);
		const dutyreceiptAwaitedCountData = parseInt(dutyReciptAwaitedCount[0][0]?.count)

		return dutyreceiptAwaitedCountData
			? dutyreceiptAwaitedCountData
			: 0;
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataContainerInPort = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataContainerPorts: any = await sequelize.query(`
				select * from "PROCUREMENT" p join "CONTAINERS" c on p."ID" = c."PROCUREMENTID" where "ORDERSTATUS" = 'Port' and c."CONTAINERNO" is not null
				`);
		console.log(
			'🚀 ~ dataContainerInPort ~ dataContainerPorts:',
			dataContainerPorts,
		);

		return dataContainerPorts.length > 1
			? dataContainerPorts[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

export const datacontainerInportOver9Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const datacontainerPorts9: any = await sequelize.query(`
				SELECT *
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Port'
  AND s."EXPETAPORT" > now() - INTERVAL '9 days';
				`);
		console.log(
			'🚀 ~ datacontainerInportOver9Days ~ datacontainerPorts9:',
			datacontainerPorts9[0],
		);
		return datacontainerPorts9.length > 1
			? datacontainerPorts9[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const datacontainerInportOver20Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const datacontainerPorts20: any = await sequelize.query(`
				SELECT *
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Port'
  AND s."EXPETAPORT" > now() - INTERVAL '20 days';
				`);

		return datacontainerPorts20.length > 1
			? datacontainerPorts20[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataexpcontainerInPort5Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataAllexpContainerinport5days: any = await sequelize.query(`
				SELECT *
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Sea'
  AND s."EXPETAPORT" <= now() + INTERVAL '5 days';
				`);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataAllexpContainerinport5days,
		);

		return dataAllexpContainerinport5days.length > 1
			? dataAllexpContainerinport5days[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataexpcontainerInPort10Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataallexpContainerinport10days: any = await sequelize.query(`
				SELECT *
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Sea'
  AND s."EXPETAPORT" <= now() + INTERVAL '10 days' and s."EXPETAPORT" > now() + INTERVAL '5 days';
				`);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataallexpContainerinport10days,
		);

		return dataallexpContainerinport10days.length > 1
			? dataallexpContainerinport10days[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataexpcontainerInPort15Days = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataallexpContainerinport15days: any = await sequelize.query(`
				SELECT *
FROM "PROCUREMENT" p
JOIN "SHIPMENT" s ON p."ID" = s."PROCUREMENTID"
WHERE p."ORDERSTATUS" = 'Sea'
  AND s."EXPETAPORT" <= now() + INTERVAL '15 days' and s."EXPETAPORT" > now() + INTERVAL '10 days';
				`);
		return dataallexpContainerinport15days.length > 1
			? dataallexpContainerinport15days[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const datadutyAmountPaid = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataalldutyAmountPaid: any = await sequelize.query(`
				select * from "PROCUREMENT" p join "CLEARANCE" c on p."ID" = c."PROCUREMENTID" where c."DUTYAMOUNT" is not null;
				`);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataalldutyAmountPaid,
		);

		return dataalldutyAmountPaid.length > 1
			? dataalldutyAmountPaid[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const datademurrageOnTruck = async () => {
	try {
		const sequelize = Database.getConnection();
		const dataalldemurrageOnTruck: any = await sequelize.query(`
				 SELECT 
  					SUM(c."DEMURRAGEONTRUCK") AS TotalDutyAmount 
					FROM 
  					"CLEARANCE" c 
					WHERE 
  					c."DEMURRAGEONTRUCK" IS NOT NULL;
				`);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			dataalldemurrageOnTruck,
		);

		return dataalldemurrageOnTruck.length > 1
			? dataalldemurrageOnTruck[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataShippingDemurrage = async () => {
	try {
		const sequelize = Database.getConnection();
		const datashippingLineDemurrage: any = await sequelize.query(`
				SELECT *
FROM "PROCUREMENT" p join "CLEARANCE" c on p."ID" = c."PROCUREMENTID"
WHERE c."SHIPPINGLINEDEMMURAGE" IS NOT NULL;
				`);
		console.log(
			'🚀 ~ containerInPort ~ dataConversion:',
			datashippingLineDemurrage,
		);

		return datashippingLineDemurrage.length > 1
			? datashippingLineDemurrage[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataAssessmentPending = async () => {
	try {
		const sequelize = Database.getConnection();
		const assessmentPending: any = await sequelize.query(`
				select * from "PROCUREMENT" p join "CLEARANCE" c on p."ID" = c."PROCUREMENTID" where "DUTYASSESSMENT" = false
				`);

		return assessmentPending.length > 1
			? assessmentPending[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataOriginalDocs = async () => {
	try {
		const sequelize = Database.getConnection();
		const originalDocs: any = await sequelize.query(`
				select * from "PROCUREMENT" p join "LCONE" l on p."ID" = l."PROCUREMENTID" where "SCANNEDDOCSRECEIVED" = false
				`);
		console.log("🚀 ~ dataOriginalDocs ~ originalDocs:", originalDocs)

		return originalDocs.length > 1
			? originalDocs[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const dataclosingContainersDocs = async () => {
	try {
		const sequelize = Database.getConnection();
		const closingContianers: any = await sequelize.query(`
								SELECT *
				FROM 
				"PROCUREMENT" p 
				JOIN 
				"CLEARANCE" c 
				ON 
				p."ID" = c."PROCUREMENTID"
				AND (c."DUTYRECEIPT" = '' OR c."DUTYRECEIPT" IS NULL) AND p."ORDERSTATUS" = 'Port';

				`);
		console.log("dataclosingContainersDocs ~ dataclosingContainersDocs:", closingContianers)

		return closingContianers.length > 1
			? closingContianers[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const datadutyReceiptAwaited = async () => {
	try {
		const sequelize = Database.getConnection();
		const dutyReceipt: any = await sequelize.query(`
				select * from "PROCUREMENT" p join "SHIPMENT" s on p."ID" = s."PROCUREMENTID" join "CLEARANCE" c on p."ID" = c."PROCUREMENTID" where p."ORDERSTATUS" = 'Port' and s."APPLIEDFORPAAR" = true and c."DUTYASSESSMENT" = false;
				`);
		console.log("datadutyReceiptAwaited ~ datadutyReceiptAwaited:", dutyReceipt)

		return dutyReceipt.length > 1
			? dutyReceipt[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const datablinPort = async () => {
	try {
		const sequelize = Database.getConnection();
		const blInPort: any = await sequelize.query(`
				select * from "PROCUREMENT" p where p."ORDERSTATUS" = 'Port'
				`);
		console.log("datadutyReceiptAwaited ~ datadutyReceiptAwaited:", blInPort)

		return blInPort.length > 1
			? blInPort[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};
export const deleteData = async () => {
	try {
		const sequelize = Database.getConnection();
		const blInPort: any = await sequelize.query(`
				select * from "PROCUREMENT" p where p."ORDERSTATUS" = 'Port'
				`);
		console.log("datadutyReceiptAwaited ~ datadutyReceiptAwaited:", blInPort)

		return blInPort.length > 1
			? blInPort[0]
			: 'No Data';
	} catch (error) {
		logger.error(
			`Error in while retriveing data: ${error.message}\n${error.stack}`,
		);
		throw new ApiError(error.message, StatusCodes.BAD_REQUEST, error);
	}
};

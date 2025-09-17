import OilCommercial from '../../../database/models/business/VesselMaster/VesselMaster.model';

class VesselController {
	static monitorVesselTable(io) {
		OilCommercial.addHook('afterUpdate', (vessel: any, options) => {
			if (vessel.FOBUSDMT > 100) {
				io.emit('TAT_ALERT', {
					message: `TAT exceeded for Vessel ID: ${vessel.ID}`,
					vesselId: vessel.ID,
					TAT: vessel.FOBUSDMT,
				});
			}
		});
	}
}

export default VesselController;

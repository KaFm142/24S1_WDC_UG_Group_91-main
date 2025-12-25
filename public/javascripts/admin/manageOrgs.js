
import { restCall } from "../utils.js";


const vueinst = new Vue({
	el: "#app",
	data: {
		organisations: [],
		selectedOrg: null,
	},
	methods: {
		async loadOrganisations() {
			try {
				this.organisations = await restCall("/api/allOrganisations");
			} catch (error) {
				throw error;
			}
		},


		async modifyOrg(orgID) {
			try {
				await restCall(`/api/orgs/${orgID}/modify`, 'POST');
				window.location.href = "/manager";
			} catch (error) {
				throw error;
			}
		},

		async deleteOrg(orgID) {
			try {
				await restCall(`/api/orgs/${orgID}/delete`).then(await this.loadOrganisations());
				await this.loadOrganisations();
			} catch (error) {
				throw error;
			}
		}

	},
	created() {
		this.loadOrganisations();
	},

});
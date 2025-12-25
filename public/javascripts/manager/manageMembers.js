
import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		orgID: "",
		members: [],
	},
	methods: {
		async loadMembers() {
			if (this.orgID === "") {
				var orgid = await restCall(`/api/getOrg`);
				this.orgID = orgid[0].organisation_id;
			}
			this.members = await restCall(`api/organisations/${this.orgID}/members`);
		},
		async delMember(username) {
			await restCall(`/manager/api/organisations/${this.orgID}/delMember/${username}`);
			await this.loadMembers();
		}
	},
	created() {
		this.loadMembers();
	}
});
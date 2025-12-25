
import { restCall } from "../utils.js";

const userStatus = [
	"unjoined", "joined", "manager"
];

const notifStatus = [
	"mute", "p", "e", "pne"
];

const vueinst = new Vue({
	el: "#app",
	data: {
		orgID: "",
		events: [],
	},
	methods: {
		async loadEvents() {
			if (this.orgID === "") {
				var orgid = await restCall(`/api/getOrg`);
				this.orgID = orgid[0].organisation_id;
			}
			this.events = await restCall(`api/organisations/${this.orgID}/events`);
		},
		async delEvent(eventID) {
			await restCall(`/manager/api/organisations/${this.orgID}/delEvent/${eventID}`);
			await this.loadEvents();
		},
		convertDatetime(jsondate) {
			var date = new Date(jsondate);
			return (date);
		}
	},
	created() {
		this.loadEvents();
	}
});
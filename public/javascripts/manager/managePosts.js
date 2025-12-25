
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
		posts: [],
	},
	methods: {
		async loadPosts() {
			if (this.orgID === "") {
				var orgid = await restCall(`/api/getOrg`);
				this.orgID = orgid[0].organisation_id;
			}
			this.posts = await restCall(`api/organisations/${this.orgID}/posts`);
		},
		async delPost(postID) {
			await restCall(`/manager/api/organisations/${this.orgID}/delPost/${postID}`);
			await this.loadPosts();
		},
		convertDatetime(jsondate) {
			var date = new Date(jsondate);
			return (date);
		}
	},
	created() {
		this.loadPosts();
	}
});
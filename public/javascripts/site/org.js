
import { restCall } from "../utils.js";

const userStat = [
	"unjoined", "joined", "manager"
];

const notifStat = [
	"mute", "p", "e", "pne"
];

const vueinst = new Vue({
	el: "#app",
	data: {
		orgID: "",
		org: [],
		headerURL: "",
		pfpURL: "",
		events: [],
		posts: [],
		userStatus: userStat[2], //figure this out
		notifStatus: notifStat[0]
	},
	methods: {
		async loadOrgID() {
			var id = await restCall(`/api/getOrg`);
			this.orgID = id[0].organisation_id;
		},
		async loadOrg() {
			var orgTemp = await restCall(`/api/org/${this.orgID}`);
			this.org = orgTemp[0];
		},
		async loadEvents() {
			this.events = await restCall(`/manager/api/organisations/${this.orgID}/events?limit=5`);
		},
		async loadPosts() {
			this.posts = await restCall(`/manager/api/organisations/${this.orgID}/posts`);
		},
		async loadImages() {
			this.headerURL = `../../images/orgs/headers/${this.orgID}.png`;
			this.pfpURL = `../../images/orgs/profiles/${this.orgID}.png`;
			for (let i = 0; i < this.events.length; i++) {
				this.events[i].imageURL = `../../images/events/${this.events[i].event_id}.png`;
			}
			for (let j = 0; j < this.posts.length; j++) {
				this.posts[j].imageURL = `../../images/posts/${this.posts[j].post_id}.png`;
			}
		},
		async checkUser() {
			var userRole = await restCall(`/api/userRole`);
			if (userRole != "user")
				this.userStatus = userStat[2];
			else {
				this.userStatus = userStat[0];
			}
		},
		async loadPage() {
			await this.loadOrgID();
			this.loadOrg();
			this.checkUser();
			await this.loadEvents();
			await this.loadPosts();
			this.loadImages();
		},
		convertDatetime(jsondate) {
			var date = new Date(jsondate);
			return (date);
		},
		formatDate(dateString) {
			const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
			return new Date(dateString).toLocaleDateString(undefined, options);
		}
	},
	created() {
		this.loadPage();
	}
});
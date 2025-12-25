
import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		username: "",
		orgID: "",
		orgName: "",
		orgDes: "",
		headerURL: "",
		pfpURL: ""
	},
	methods: {
		async loadOrg() {
			var id = await restCall(`/api/getOrg`);
			this.orgID = id[0].organisation_id;
			var org = await restCall(`/api/org/${this.orgID}`);
			this.orgName = org[0].name;
			this.orgDes = org[0].description;
		},
		async loadImages() {
			this.headerURL = `../../images/orgs/headers/${this.orgID}.png`;
			this.pfpURL = `../../images/orgs/profiles/${this.orgID}.png`;
		},
		async loadPage() {
			this.username = await restCall(`/api/username`);
			await this.loadOrg();
			this.loadImages();
			await restCall('/manager/clearTempImgs');
		},
		headerUpload() {
			document.getElementById("headerUpload").click();
		},
		logoUpload() {
			document.getElementById("imgUpload").click();
		},
		async sendHeader() {
			this.headerURL = "";
			try {
				const formData = new FormData();
				var picture = document.getElementById("headerUpload").files[0];
				formData.append('picture', picture);
				await fetch(`/manager/imageUpload/new`, {
					method: 'POST',
					body: formData
				});
				await restCall(`/manager/imageUpload/tempHeader`);
			} catch (error) {
				throw error;
			} finally {
				this.headerURL = `../../images/temp/${this.username}Header.png?t=` + new Date().getTime();
			}
		},
		async sendLogo() {
			this.pfpURL = "";
			try {
				const formData = new FormData();
				var picture = document.getElementById("imgUpload").files[0];
				formData.append('picture', picture);
				await fetch(`/manager/imageUpload/new`, {
					method: 'POST',
					body: formData
				});
				await restCall(`/manager/imageUpload/tempLogo`);
			} catch (error) {
				throw error;
			} finally {
				this.pfpURL = `../../images/temp/${this.username}Logo.png?t=` + new Date().getTime();
			}
		},
		async uploadImage() {
			await restCall(`/manager/imageUpload/moveOrg?id=${this.orgID}`);
		},
		async updateOrg() {
			try {
				var returnObj = {
					"oID": this.orgID,
					"oName": this.orgName,
					"oDes": this.orgDes
				};
				await restCall(`org/update`, 'POST', returnObj);
				await this.uploadImage();
			} finally {
				window.location.href = `/manager`;
			}
		},
		async discard() {
			try {
				await restCall('/manager/clearTempImgs').then();
			} finally {
				window.location.href = `/manager`;
			}
		},
	},
	created() {
		this.loadPage();
	}
});
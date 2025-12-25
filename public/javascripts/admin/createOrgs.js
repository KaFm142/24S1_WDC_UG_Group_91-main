
import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		username: "",
		orgName: "",
		orgDes: "",
		headerURL: "",
		pfpURL: ""
	},
	methods: {
		async getUsername() {
			this.username = await restCall(`/api/username`);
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
		async discard() {
			try {
				await restCall('/manager/clearTempImgs');
			} finally {
				window.location.href = `/admin`;
			}
		},
		async uploadImage() {
			await restCall(`/manager/imageUpload/moveOrg?id=new`);
		},
		async backToAdmin() {
			window.location.href = `/admin`;
		},
		async createOrg() {
			try {
				let payload = {
					name: this.orgName,
					description: this.orgDes,
				};
				await restCall('/api/orgs/new', 'POST', payload);
				await this.uploadImage();
			} finally {
				window.location.href = `/admin`;
			}
		},
	},
	created() {
		this.getUsername();
	}
});
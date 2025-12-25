
import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		username: "",
		postID: "",
		orgID: "",
		orgName: "",
		imageURL: "",
		title: "",
		content: "",
		status: "",
		uiMessage: ""
	},
	methods: {
		getID() {
			let queryStr = window.location.search;
			let urlParams = new URLSearchParams(queryStr);
			this.postID = urlParams.get('id');
		},
		async loadPost() {
			if (!(this.postID === "new" || this.postID === null)) {
				var tempPost = await restCall(`post/get/${this.postID}`);
				var post = tempPost[0];
				this.orgID = post.organisation_id;
				this.title = post.title;
				this.content = post.text;
				this.status = post.status;
			}
			else {
				var tempID = await restCall(`/api/getOrg`);
				this.orgID = tempID[0].organisation_id;
				this.status = "private";
			}
			var tempOrg = await restCall(`/api/org/${this.orgID}`);
			this.orgName = tempOrg[0].name;
			this.username = await restCall(`/api/username`);
		},
		async loadImage() {
			this.imageURL = `../../images/posts/${this.postID}.png`;
		},
		async loadPage() {
			this.getID();
			await this.loadPost();
			this.loadImage();
			await restCall('/manager/clearTempImgs');
		},
		fileUpload() {
			console.log("file uplaod");
			document.getElementById("imgUpload").click();
		},
		async sendImage() {
			console.log("send Image");
			this.imageURL = "";
			try {
				this.imageURL = "";
				const formData = new FormData();
				var picture = document.getElementById("imgUpload").files[0];
				formData.append('picture', picture);
				await fetch(`/manager/imageUpload/new`, {
					method: 'POST',
					body: formData
				});
			} catch (error) {
				throw error;
			} finally {
				this.imageURL = `../../images/temp/${this.username}.png?t=` + new Date().getTime();
			}
		},
		async uploadImage() {
			if (!(this.postID === "new" || this.postID === null))
				await restCall(`/manager/imageUpload/movePost?id=${this.postID}`);
			else
				await restCall(`/manager/imageUpload/movePost?id=new&orgID=${this.orgID}`);
		},
		async delPost() {
			if (!(this.postID === "new" || this.postID === null)) {
				await restCall(`/manager/api/organisations/${this.orgID}/delPost/${this.postID}`);
			}
			restCall('/manager/clearTempImgs');
			window.location.href = `/manager/posts`;
		},
		async uploadPost() {
			var returnObj = {
				"oOrg": this.orgID,
				"oOrgName": this.orgName,
				"oTitle": this.title,
				"oContent": this.content,
				"oStatus": this.status
			};
			await restCall(`post/new`, 'POST', returnObj);
			restCall(`/manager/email/newPost`, 'POST', returnObj);
			await this.uploadImage();
		},
		async newPost() {
			try {
				await this.uploadPost();
			} finally {
				window.location.href = `/manager/posts`;
			}
		},
		async updatePost() {
			var returnObj = {
				"oID": this.postID,
				"oTitle": this.title,
				"oContent": this.content,
				"oStatus": this.status
			};
			await restCall(`post/update`, 'POST', returnObj).then(this.uiMessage = "Post Updated.");
			await this.uploadImage();
		},
		statusChange() {
			var ddstatus = document.getElementById("drop");
			ddstatus = ddstatus.value;
			this.status = ddstatus;
		},
		convertDatetime(jsondate) {
			var date = new Date(jsondate);
			return (date);
		}
	},
	created() {
		this.loadPage();
	}
});
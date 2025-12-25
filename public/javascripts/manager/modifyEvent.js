
import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		username: "",
		eventID: "",
		orgID: "",
		orgName: "",
		imageURL: "",
		name: "",
		datetime: "",
		datetimeLocal: "",
		location: "",
		summary: "",
		description: "",
		status: "",
		uiMessage: ""
	},
	methods: {
		getID() {
			let queryStr = window.location.search;
			let urlParams = new URLSearchParams(queryStr);
			this.eventID = urlParams.get('id');
		},
		async loadEvent() {
			if (!(this.eventID === "new" || this.eventID === null)) {
				var tempEvent = await restCall(`event/get/${this.eventID}`);
				var event = tempEvent[0];
				this.orgID = event.organisation_id;
				this.name = event.name;
				this.datetime = event.datetime;
				this.convertDatetime(this.datetime);
				this.location = event.location;
				this.summary = event.summary;
				this.description = event.description;
				this.status = event.status;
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
		loadImage() {
			this.imageURL = `../../images/events/${this.eventID}.png`;
		},
		async loadPage() {
			this.getID();
			await this.loadEvent();
			this.loadImage();
			await restCall('/manager/clearTempImgs');
		},
		fileUpload() {
			document.getElementById("imgUpload").click();
		},
		async sendImage() {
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
			if (!(this.eventID === "new" || this.eventID === null))
				await restCall(`/manager/imageUpload/moveEvent?id=${this.eventID}`);
			else
				await restCall(`/manager/imageUpload/moveEvent?id=new&orgID=${this.orgID}`);
		},
		async delEvent() {
			if (!(this.eventID === "new" || this.eventID === null)) {
				await restCall(`/manager/api/organisations/${this.orgID}/delEvent/${this.eventID}`);
			}
			restCall('/manager/clearTempImgs');
			window.location.href = `/manager/events`;
		},
		async uploadEvent() {
			this.convertBackDatetime(this.datetimeLocal);
			var returnObj = {
				"oID": this.eventID,
				"oOrg": this.orgID,
				"oOrgName": this.orgName,
				"oName": this.name,
				"oDate": this.datetime,
				"oLocation": this.location,
				"oSummary": this.summary,
				"oDescription": this.description,
				"oStatus": this.status
			};
			await restCall(`event/new`, 'POST', returnObj);
			restCall(`/manager/email/newEvent`, 'POST', returnObj);
			await this.uploadImage();
		},
		async newEvent() {
			try {
				await this.uploadEvent();
			} finally {
				window.location.href = `/manager/events`
			}
		},
		async updateEvent() {
			this.convertBackDatetime(this.datetimeLocal);
			var returnObj = {
				"oID": this.eventID,
				"oName": this.name,
				"oDate": this.datetime,
				"oLocation": this.location,
				"oSummary": this.summary,
				"oDescription": this.description,
				"oStatus": this.status
			};
			await restCall(`event/update`, 'POST', returnObj).then(this.uiMessage = "Post Updated.");;
			await this.uploadImage();
		},
		statusChange() {
			var ddstatus = document.getElementById("drop");
			ddstatus = ddstatus.value;
			this.status = ddstatus;
		},
		convertDatetime(jsondate) {
			console.log(jsondate);
			var date = new Date(jsondate);
			date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
			this.datetimeLocal = date.toISOString().substring(0, 16);
		},
		convertBackDatetime(jsondate) {
			var date = new Date(jsondate);
			var month = `${date.getUTCMonth() + 1}`;
			if (month < 10)
				month = "0" + month;
			var day = `${date.getUTCDate()}`;
			if (day < 10)
				day = "0" + day;
			var hours = `${date.getUTCHours()}`;
			if (hours < 10)
				hours = "0" + hours;
			var minutes = `${date.getUTCMinutes()}`;
			if (minutes < 10)
				minutes = "0" + minutes;
			var newdate = `${date.getUTCFullYear()}-${month}-${day}T${hours}:${minutes}`;
			this.datetime = newdate;
		},
	},
	created() {
		this.loadPage();
	}
});
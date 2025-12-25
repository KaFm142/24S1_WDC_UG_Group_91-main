
import { restCall } from "../utils.js";

var vueinst = new Vue({
	el: "#app",
	data: {
		username: '',
		password: '',
		email: '',
		firstName: '',
		lastName: '',
		rtPassword: '',
	},
	methods: {
		async login() {
			try {
				let payload = {
					username: this.username,
					password: this.password
				};
				let res = await restCall('/auth/login', 'POST', payload);
				if (res.role == 'user') {
					window.location.href = "/";
				}
				else if (res.role == 'manager') {
					window.location.href = "/manager";
				}
				else if (res.role == 'admin') {
					window.location.href = "/admin";
				}
				else {
					alert("Incorrect username or password");
				}
			} catch (error) {
				alert("Incorrect username or password");
			}
		},

		async register() {
			try {
				if (this.password !== this.rtPassword) {
					alert("Passwords do not match!");
					return;
				}

				let payload = {
					username: this.username,
					password: this.password,
					email: this.email,
					firstName: this.firstName,
					lastName: this.lastName,
				};

				let res = await restCall('/auth/register', 'POST', payload);
				window.location.href = "/login";
			}
			catch (error) {
				alert("Username already exist.");
			}

		},
	}
});

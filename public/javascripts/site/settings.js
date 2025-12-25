// settings.js

import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		user: {
			username: '',
			email: '',
			firstName: '',
			lastName: '',
			role_id: '',
			password: ''
		},
		profilePicture: null
	},
	created() {
		this.fetchUserSettings();
	},
	methods: {
		async fetchUserSettings() {
			try {
				const settings = await restCall('/api/settings');
				if (settings && settings.username) {
					this.user.username = settings.username;
					this.user.email = settings.email;
					this.user.firstName = settings.first_name;
					this.user.lastName = settings.last_name
					this.user.role_id = settings.role_id;
					this.user.password = settings.password;

				}
			} catch (error) {
				throw error;
			}
		},
		

		async updateUser() {
			try {
				const updateData = {
					newUsername: this.user.username,
					first_name: this.user.firstName,
					last_name: this.user.lastName,
					email: this.user.email,
					role_id: this.user.role_id,
					password: this.user.password,
				};
				await restCall(`/api/users/${this.user.username}`, 'PUT', updateData);
				alert('User updated successfully!');
				this.fetchUserSettings(); // Refresh user settings after update
			} catch (error) {
				throw error;
			}
		},
		handleFileUpload(event) {
			this.profilePicture = event.target.files[0];
			this.uploadProfilePicture();
		},
		async uploadProfilePicture() {
			try {
				const formData = new FormData();
				formData.append('profilePicture', this.profilePicture);
				await fetch(`/api/users/${this.user.username}/upload`, {
					method: 'POST',
					body: formData
				});
				alert('Profile picture uploaded successfully!');
				window.location.reload();
			} catch (error) {
				throw error;
			}
		},
		triggerFileUpload() {
			document.getElementById('upload-picture').click();
		},
		landing() {
			window.location.href = `http://localhost:8080`;
		}

	},



});

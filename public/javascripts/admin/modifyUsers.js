
import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		user: {
			username: '',
			email: '',
			first_name: '',
			last_name: '',
			role_id: '',
			password: '',
			selectedOrganization: '',
		},
		organizations: [],
		isLoaded: true,
		profilePicture: null
	},
	created() {
		// Extract username from the URL and store it in the data
		const pathParts = window.location.pathname.split('/');
		const username = pathParts[pathParts.length - 1];
		this.user.username = username;
		this.fetchUserData(username);
		this.fetchOrganizations();
	},
	computed: {
		isManagerRole() {
			return this.user.role_id === '2';
		}
	},
	methods: {
		async fetchUserData(username) {
			try {
				const userData = await restCall(`/api/users/${username}`);
				if (userData) {
					this.user.username = userData.username;
					this.user.email = userData.email;
					this.user.first_name = userData.first_name;
					this.user.last_name = userData.last_name;
					this.user.password = userData.password;
					this.user.role_id = userData.role_id;
				}
			} catch (error) {
				throw error;
			}
		},
		async fetchOrganizations() {
			try {
				const orgs = await restCall('/api/allOrganisations');
				if (orgs) {
					this.organizations = orgs;
				}
			} catch (error) {
				throw error;
			}
		},


		async saveChanges(username) {
			this.isLoaded = false;
			try {
				const currentUserData = await restCall(`/api/users/${this.user.username}`);
				const updateData = {
					username: this.user.username,
					first_name: this.user.first_name,
					last_name: this.user.last_name,
					email: this.user.email,
					role_id: this.user.role_id,
					password: this.user.password
				};

				if (currentUserData.role_id !== '2' && this.user.role_id === '2') {
					await restCall(`/api/users/${this.user.username}`, 'POST');
					await restCall('/api/users', 'POST', updateData);
					await restCall(`/api/addManagerToOrg/${this.user.selectedOrganization}/${this.user.username}`, 'POST');

				} else {
					await restCall(`/api/users/${this.user.username}`, 'PUT', updateData); // Update existing user
				}

				await new Promise(resolve => setTimeout(resolve, 1000));
				this.isLoaded = true;
				window.location.href = `/admin/users`;
			} catch (error) {
				throw error;
			}
		},


		triggerFileUpload() {
			document.getElementById('upload-picture').click();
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
		}
	}
});

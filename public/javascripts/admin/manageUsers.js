

import { restCall } from "../utils.js";

const vueinst = new Vue({
	el: "#app",
	data: {
		allUsers: [], // Store all users
		users: [], // Displayed users
		roleFilter: 'all' // Default to display all users
	},
	methods: {
		filterUsers() {
			if (this.roleFilter === 'all') {
				this.users = this.allUsers;
			} else {
				// Convert roleFilter to string before comparison
				const roleFilterString = this.roleFilter.toString();
				this.users = this.allUsers.filter(user => user.role_id.toString() === roleFilterString);
			}
		},
		async loadUsers() {
			try {
				this.allUsers = await restCall('/api/users');
				this.filterUsers(); // Initially load all users
			} catch (error) {
				throw error;
			}
		},
		async deleteUser(username) {
			try {
				await restCall(`/api/users/${username}`, 'POST');
				await this.loadUsers();
			} catch (error) {
				throw error;
			}
		},

		modifyUser(userId) {
			window.location.href = `/admin/modify?id=${userId}`;
		},

	},
	created() {
		this.loadUsers();
	},
});

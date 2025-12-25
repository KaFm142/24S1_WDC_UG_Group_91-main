var header = Vue.component(
	'page-header', {
	data: function () {
		return {
			logoLink: '/',
		};
	},
	async created() {
		await this.checkUser();
	},
	methods: {
		async checkUser() {
			try {
				const response = await fetch('/api/userRole');
				const data = await response.json();
				switch (data) {
					case 'manager':
						this.logoLink = '/manager';
						break;
					case 'admin':
						this.logoLink = '/admin';
						break;
					default:
						this.logoLink = '/';
				}
			} catch (error) {
				throw error;
			}
		}
	},
	template: `<header id="header">
	<div class="headerLeft">
		<a :href="logoLink">
        	<img id="logo" src="../../images/site/logo.png" alt="logo">
        </a>
		<a :href="logoLink">
			<h3 id="logoName">Vollies</h3>
		</a>
	</div>
	<div class="headerRight">
		<a href="/contact-us">Contact us</a>
		<a href="/settings">My account</a>
		<a href="/login"><i class="fa-solid fa-right-from-bracket fa-2x"></i></a>
	</div>
</header>`
}
);

export default header;
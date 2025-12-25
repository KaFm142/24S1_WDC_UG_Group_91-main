var backButton = Vue.component(
	'back-button', {
	template: `<div><button class="buttons" style="color:black !important" @click="goBack">Go Back</button></div>`,
	methods: {
		goBack() {
			window.history.back();
		}
	}
}
);
export default backButton;

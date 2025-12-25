// contactUs.js
import { restCall } from "../utils.js";

var vueinst = new Vue({
    el: "#app",
    data: {
        name: '',
        email: '',
        message: '',
    },
    methods: {
        async contactUs() {
            try {
                let payload = {
                    name: this.name,
                    email: this.email,
                    message: this.message
                };
                let response = await restCall('/api/contact-us', 'POST', payload);  // Ensure correct API path

                console.log('Response status:', response.status);
                if (response.message) {
                    alert("Your message has been submitted successfully");
                    window.location.reload(); // Reload the page
                } else {
                    throw new Error(`Failed to submit the message: ${response.error}`);
                }
            } catch (error) {
                console.error('Error occurred:', error);
                alert('An error occurred: ' + error.message);
            }
        }
    },
});

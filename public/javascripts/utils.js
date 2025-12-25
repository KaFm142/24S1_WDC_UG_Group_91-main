/*
Helper function to make REST API calls using the fetch API.

url - The URL of the API endpoint
method (optional) - The HTTP method
data (optional) - Optional data to send with the request. This should be an object that will be JSON-stringified

Usage:
 import { restCall } from "./utils.js"

*/

function restCall(url, method = 'GET', data = null) {
	return new Promise((resolve, reject) => {
		let payload = {
			method: method,
			headers: {
				'Content-Type': 'application/json',
			}
		};
		if (data) {
			payload.body = JSON.stringify(data);
		}

		fetch(url, payload)
			.then(response => {
				if (!response.ok) {
					throw new Error('Network response was not ok');
				}
				// return response.json();
				// Check for content type to decide how to parse response
				const contentType = response.headers.get('content-type');
                if (contentType && contentType.includes('application/json')) {
                    return response.json();
                } else {
                    return response.text();
                }
			})
			.then(data => resolve(data))
			.catch(error => reject(error));
	});
}

export { restCall };

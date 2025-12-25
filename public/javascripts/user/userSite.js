
import { restCall } from "../utils.js";

var vueinst = new Vue({
	el: "#app",
	data: {
		// Organisation
		organisations: [],
		allOrganisations: [],
		selectedOrganisation: { organisation_id: '', name: '', description: '', imageUrl: '', backgroundUrl: '' },
		// Event
		events: [],
		allEvents: [],
		selectedEvent: {
			name: '', summary: '', description: '', datetime: '', location: '', imageUrl: '',
		},
		sortedEvents: [],
		RSVPevents: [],
		// Post
		posts: [],
		// Organisation Event, Post
		orgEvents: [],
		orgPosts: [],
		// Control Variable
		showAll: null,
		isLoaded: false,
		orgID: null,
		eventID: null,
		joined: false,
		RSVP: false,
		notification: 0,
	},
	methods: {

		// Load Required Data, The web dont appear until all data is loaded
		async loadData() {
			await this.loadOrganisations();
			await this.loadEvents();
			await this.loadPosts();
			this.isLoaded = true;
		},

		// Load Organisation(s), if the url has parameter, load that organisation page
		async loadOrganisations() {
			const urlParams = new URLSearchParams(window.location.search);
			const orgID = urlParams.get('id');
			await this.loadAllOrganisations();
			if (orgID) {
				this.loadOrganisationByID(orgID);
				this.loadOrgEvents(orgID);
				this.loadOrgPosts(orgID);
			}
		},

		// Load All Organisations, adding imageURL to organisation
		async loadAllOrganisations() {
			const response = await restCall('api/allOrganisations');
			this.allOrganisations = response.map(org => ({
				...org,
				imageUrl: `../../images/orgs/profiles/${org.organisation_id}.png`
			}));
			this.organisations = await restCall('api/organisations');
			this.organisations = this.organisations.map(organisations => ({
				...organisations,
				imageUrl: `../../images/orgs/profiles/${organisations.organisation_id}.png`
			}));
		},

		// Load selected organisation
		async loadOrganisationByID(orgID) {
			const orgData = await restCall(`api/orgs/${orgID}`);
			this.selectedOrganisation = {
				...orgData[0],
				imageUrl: `../../images/orgs/profiles/${orgData[0].organisation_id}.png`,
				backgroundUrl: `../../images/orgs/headers/${orgData[0].organisation_id}.png`
				// backgroundUrl: `../../images/orgs/headers/image.png`
			};
			document.documentElement.style.setProperty('--org-background-image', `url("${this.selectedOrganisation.backgroundUrl}")`);
			this.hasJoinedOrganization(orgID);
			await this.loadNotificationStatus();
		},

		// Check if user has joined selected
		async hasJoinedOrganization(orgID) {
			if (orgID != undefined) this.orgID = orgID;
			const foundOrg = this.organisations.find(org => {
				return org.organisation_id === Number(this.orgID);
			});
			if (foundOrg) { this.joined = true; }
			else { this.joined = false; }
		},

		// Check if user has RSVP selected event
		async hasJoinedEvent(eventID) {
			if (eventID != undefined) this.eventID = eventID;

			const foundEvents = this.RSVPevents.find(events => {
				return events.eventID === Number(this.eventID);
			});
			if (foundEvents) { this.RSVP = true; }
			else { this.RSVP = false; }
		},

		// Load events of selected organisation
		async loadOrgEvents(orgID) {
			try {
				const response = await restCall(`api/orgs/${orgID}/events`);
				this.orgEvents = response;
				this.orgEvents = this.sortedAllEvents(this.orgEvents);

			} catch (error) {
				console.error('Error loading org events:', error);
			}
		},

		// Load posts of selected organisation
		async loadOrgPosts(orgID) {
			try {
				const response = await restCall(`api/orgs/${orgID}/posts`);
				this.orgPosts = response;
				this.orgPosts = this.sortedAllPosts(this.orgPosts);
			} catch (error) {
				console.error('Error loading org events:', error);
			}
		},

		// Load events and sorted
		async loadEvents() {
			const urlParams = new URLSearchParams(window.location.search);
			const eventID = urlParams.get('id');
			await this.loadAllEvents();
			if (eventID) {
				await this.loadEventById(eventID);
			}
			this.allEvents = this.sortedAllEvents(this.allEvents);
		},

		// Load all events
		async loadAllEvents() {
			this.allEvents = await restCall('api/allEvents');
			for (const org of this.organisations) {
				const orgID = org.organisation_id;
				try {
					const response = await restCall(`api/orgs/${orgID}/events`);
					this.events = this.events.concat(response);
				} catch (error) {
					console.error(`Error loading events for organisation ${orgID}:`, error);
				}
			}
			this.RSVPevents = await restCall('api/events');
			this.RSVPevents = this.sortedAllEvents(this.RSVPevents);
		},

		// Load specific event
		async loadEventById(eventID) {
			const eventData = await restCall(`api/events/${eventID}`);
			this.selectedEvent = {
				...eventData[0],
				imageUrl: `../../images/events/${eventID}.png`
			};
			this.hasJoinedEvent(eventID)
		},

		// Load Posts
		async loadPosts() {
			for (const org of this.organisations) {
				const orgID = org.organisation_id;
				try {
					const response = await restCall(`api/orgs/${orgID}/posts`);
					this.posts = this.posts.concat(response);
				} catch (error) {
					console.error(`Error loading events for organisation ${orgID}:`, error);
				}
			}
		},

		async loadNotificationStatus() {
			try {
				const response = await restCall(`/api/organisation_records/${this.orgID}`);
				console.log("load:", response);
				if (response) {
					this.notification = response;
				} else {
					this.notification = 0;
				}
				console.log("load after: ", this.notification);

			} catch (error) {
				console.error('Error loading notification status:', error);
			}
		},

		// Update Notification Status
		async updateNotification() {
			try {
				let post = false;
				let event = false;
				console.log("saved:", this.notification);
				if (this.notification === "1") {
					post = true;
					event = true;
				} else if (this.notification === "2") {
					event = true;
				} else if (this.notification === "3") {
					post = true;
				}
				await restCall(`/api/organisation_records/${this.orgID}`, 'PUT', { postN: post, eventN: event });
				console.log('Notification preference updated:', response);
			} catch (error) {
				console.error('Error updating notification preference:', error);
			}
		},

		// Format date
		formatDate(dateString) {
			const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
			return new Date(dateString).toLocaleDateString(undefined, options);
		},

		// Open organisation page
		linkOrganisation(organisation_id) {
			window.location.href = `http://localhost:8080/organisation?id=${organisation_id}`;
		},

		// Open event page
		linkEvent(eventID) {
			window.location.href = `http://localhost:8080/event?id=${eventID}`;
		},

		// Display all events or organisation
		displayAll(id) {
			window.location.href = `http://localhost:8080/displayAll?showAll=${id}`;
		},

		// Sorted events
		sortedAllEvents(eventList) {
			return eventList.map(event => ({
				type: 'event',
				title: event.name,
				date: event.datetime,
				location: event.location,
				description: event.description,
				imageUrl: `../../images/events/${event.event_id}.png`,
				orgID: event.organisation_id,
				eventID: event.event_id
			})).sort((a, b) => new Date(b.datetime) - new Date(a.datetime));
		},

		// Sorted posts
		sortedAllPosts(postList) {
			return postList.map(post => ({
				type: 'post',
				title: post.title,
				date: post.timestamp,
				location: '',
				description: post.text,
				imageUrl: `../../images/posts/${post.post_id}.png` || '',
				orgID: post.organisation_id
			})).sort((a, b) => new Date(b.datetime) - new Date(a.datetime));
		},

		// Make change in Organisation membership
		changeOrg() {
			const orgID = this.selectedOrganisation.organisation_id;
			restCall(`api/join/${orgID}`, 'POST');
			this.joined = !this.joined;
		},

		// Make change in RSVP
		changeEvent() {
			const eventID = this.selectedEvent.event_id;
			restCall(`api/rsvp/${eventID}`, 'POST');
			this.RSVP = !this.RSVP;
		},

	},
	computed: {
		// Sorted posts and events for newsfeed
		sortedData() {
			const mappedEvents = this.events.map(event => ({
				type: 'event',
				title: event.name,
				date: event.datetime,
				location: event.location,
				description: event.description,
				imageUrl: `../../images/events/${event.event_id}.png`,
				orgID: event.organisation_id,
				eventID: event.event_id
			}));
			const mappedPosts = this.posts.map(post => ({
				type: 'post',
				title: post.title,
				date: post.timestamp,
				location: '',
				description: post.text,
				imageUrl: `../../images/posts/${post.post_id}.png`,
				orgID: post.organisation_id
			}));
			return [...mappedEvents, ...mappedPosts].sort((b, a) => new Date(a.date) - new Date(b.date));
		}
	},
	created() {
		// Initial run when load user page
		this.loadData();
		const urlParams = new URLSearchParams(window.location.search);
		this.showAll = urlParams.get('showAll') === '1';
	},
});

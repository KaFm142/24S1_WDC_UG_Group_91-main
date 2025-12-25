const nodemailer = require('nodemailer');
require('dotenv').config();

function send_mail(from, to, subject, text) {
	const transporter = nodemailer.createTransport({
		service: "gmail",
		host: "smtp.gmail.com",
		port: 465,
		secure: true,
		auth: {
			user: "vollies91@gmail.com",
			pass: "osat yhqj ssyb pmif",
		},
	});
	const mailOptions = {
		from: from,
		to: to,
		subject: subject,
		text: text,
	};

	return new Promise((resolve, reject) => {
		transporter.sendMail(mailOptions, (error, info) => {
			if (error) {
				reject(error);
			} else {
				resolve(info);
			}
		});
	});
}

module.exports = send_mail;

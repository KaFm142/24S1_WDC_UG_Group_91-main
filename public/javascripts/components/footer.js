var footer = Vue.component(
	'page-footer', {
	template: `<footer>
    <div id="footer">
		<div class="footchild" id="f1">
			<img src="../../images/site/logo.png" alt="logo">
		</div>
		<div class="footchild" id="f2">
			<h3>Stay connected with us!</h3>
			<div id="footin">
				<ul>
					<li><a href="mailto:">vollies91@gmail.com</a></li>
					<li>Address: The University of Adelaide</li>
				</ul>
				<ul>
					<li>+56 123 123</li>
					<li>Social Media:
						<a href="https://www.facebook.com/" class="social-media"><i class="fa-brands fa-facebook fa-2xl"></i></a>
            			<a href="https://www.twitter.com/" class="social-media"><i class="fa-brands fa-twitter fa-2xl"></i></a>
            			<a href="https://www.instagram.com/" class="social-media"><i class="fa-brands fa-instagram fa-2xl"></i></a>
        			</li>
				</ul>
			</div>
		</div>
		<div class="footchild" id="f4">
			<h3 id="copyright">&copy; Vollies 2024</h3>
		</div>
	</div>
</footer>`
}
);
export default footer;
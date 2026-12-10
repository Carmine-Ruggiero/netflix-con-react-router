import { Component } from 'react';

const LINKS = [
	'Audio and Subtitles', 'Audio Description', 'Help Center', 'Gift Cards',
	'Media Center', 'Investor Relations', 'Jobs', 'Terms of Use',
	'Privacy', 'Legal Notices', 'Cookie Preferences', 'Corporate Information',
	'Contact us',
];

class MyFooter extends Component {
	render() {
		return (
			<footer className="footer-netflix">
				<div className="footer-grid">
					{LINKS.map((l) => (
						<a key={l} href="#">{l}</a>
					))}
				</div>
				<button type="button" className="footer-code">Service Code</button>
				<small>Netflix</small>
			</footer>
		);
	}
}

export default MyFooter;

import { Component } from 'react';

class MyNavbar extends Component {
	state = { query: '' };

	handleKeyDown = (e) => {
		if (e.key === 'Enter') this.props.onSearch(this.state.query.trim());
	};

	render() {
		return (
			<nav className="nav-netflix">
				<span href="#" className="logo">NETFLIX</span>
				<a href="#">Home</a>
				<a href="#" className="active">TV Shows</a>
				<a href="#">Movies</a>
				<a href="#">Recently Added</a>
				<a href="#">My List</a>

				<div className="nav-right">
					<input
						type="text"
						className="nav-search"
						placeholder="Cerca e premi Invio"
						value={this.state.query}
						onChange={(e) => this.setState({ query: e.target.value })}
						onKeyDown={this.handleKeyDown}
					/>
					<span className="nav-kids">KIDS</span>
					<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-label="Notifiche">
						<path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zm.995-14.901a1 1 0 1 0-1.99 0A5.002 5.002 0 0 0 3 6c0 1.098-.5 6-2 7h14c-1.5-1-2-5.902-2-7 0-2.42-1.72-4.44-4.005-4.901z" />
					</svg>
					<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-label="Profilo">
						<path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
					</svg>
				</div>
			</nav>
		);
	}
}

export default MyNavbar;

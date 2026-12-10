import { Component } from 'react';

class Stars extends Component {
	render() {
		const rate = Number(this.props.rate) || 0;
		return (
			<span className="stars" aria-label={`Voto ${rate} su 5`}>
				{[1, 2, 3, 4, 5].map((n) => (
					<span key={n}>{n <= rate ? '★' : '☆'}</span>
				))}
			</span>
		);
	}
}

export default Stars;

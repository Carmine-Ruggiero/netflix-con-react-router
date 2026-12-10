import { Component } from 'react';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { omdbUrl, checkOmdb } from '../api/omdb.js';

class Gallery extends Component {
	state = { movies: [], isLoading: false, fetchError: null };
	controller = null;

	getList = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, fetchError: null });

		try {
			if (!import.meta.env.VITE_OMDB_KEY)
				throw new Error('Manca la API key: crea il file .env con VITE_OMDB_KEY=...');

			const response = await fetch(omdbUrl({ s: this.props.saga }), { signal });
			if (!response.ok) {
				const text = await response.text();
				throw new Error(`HTTP ${response.status}: ${text}`);
			}
			const data = checkOmdb(await response.json());
			const movies = data.Search.filter((m) => m.Poster !== 'N/A').slice(0, 6);
			this.setState({ movies });
		} catch (err) {
			if (err.name !== 'AbortError')
				this.setState({ fetchError: err.message, movies: [] });
		} finally {
			if (!signal.aborted) this.setState({ isLoading: false });
		}
	};

	componentDidMount() {
		this.getList();
	}

	componentDidUpdate(prevProps) {
		if (prevProps.saga !== this.props.saga) this.getList();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { movies, isLoading, fetchError } = this.state;
		const lg = this.props.large ? 4 : 2;

		return (
			<section className="gallery mb-4">
				<h4 className="gallery-title">{this.props.title}</h4>

				{isLoading && (
					<div className="gallery-status">
						<Spinner animation="border" variant="light" size="sm" />
					</div>
				)}
				{fetchError && <Alert variant="danger">{fetchError}</Alert>}

				<Row className="g-2">
					{movies.map((m) => (
						<Col key={m.imdbID} xs={6} md={4} lg={lg}>
							<img
								src={m.Poster}
								alt={m.Title}
								className="poster"
								role="button"
								tabIndex={0}
								onClick={() => this.props.onSelect?.(m)}
								onKeyDown={(e) => e.key === 'Enter' && this.props.onSelect?.(m)}
							/>
						</Col>
					))}
				</Row>
			</section>
		);
	}
}

export default Gallery;

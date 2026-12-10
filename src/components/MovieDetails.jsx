import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Spinner, Alert, Badge } from 'react-bootstrap';
import { omdbUrl, checkOmdb } from '../api/omdb.js';

const MovieDetails = () => {
	const { movieId } = useParams(); // Legge :movieId dall'URL
	const [movie, setMovie] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [fetchError, setFetchError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const getDetails = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				const response = await fetch(omdbUrl({ i: movieId, plot: 'full' }), {
					signal: controller.signal,
				});
				if (!response.ok) {
					throw new Error(`HTTP ${response.status}`);
				}
				const data = checkOmdb(await response.json());
				setMovie(data);
			} catch (err) {
				if (err.name !== 'AbortError') {
					setFetchError(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		getDetails();

		return () => controller.abort();
	}, [movieId]);

	return (
		<Container className="page text-white py-4">
			<Link to="/" className="btn btn-outline-secondary btn-sm mb-4">
				← Torna alla Home
			</Link>

			{isLoading && (
				<div className="text-center my-5">
					<Spinner animation="border" variant="light" />
				</div>
			)}

			{fetchError && <Alert variant="danger">{fetchError}</Alert>}

			{movie && !isLoading && (
				<Row className="g-4 align-items-start">
					<Col xs={12} md={4}>
						<img
							src={movie.Poster}
							alt={movie.Title}
							className="img-fluid rounded shadow"
						/>
					</Col>
					<Col xs={12} md={8}>
						<h1 className="mb-2">{movie.Title}</h1>
						<div className="mb-3 d-flex gap-2 flex-wrap">
							<Badge bg="secondary">{movie.Year}</Badge>
							<Badge bg="secondary">{movie.Runtime}</Badge>
							<Badge bg="warning" text="dark">
								IMDb {movie.imdbRating}
							</Badge>
						</div>
						<p className="text-secondary mb-2">
							<strong>Genere:</strong> {movie.Genre}
						</p>
						<p className="text-secondary mb-2">
							<strong>Regia:</strong> {movie.Director}
						</p>
						<p className="text-secondary mb-4">
							<strong>Cast:</strong> {movie.Actors}
						</p>
						<h5>Trama</h5>
						<p>{movie.Plot}</p>
					</Col>
				</Row>
			)}
		</Container>
	);
};

export default MovieDetails;
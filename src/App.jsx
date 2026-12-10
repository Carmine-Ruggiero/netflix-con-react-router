import { Component } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Container, Dropdown } from 'react-bootstrap';
import MyNavbar from './components/MyNavbar.jsx';
import Gallery from './components/Gallery.jsx';
import MyFooter from './components/MyFooter.jsx';
import MovieDetails from './components/MovieDetails.jsx'; // <-- Importa il tuo componente dettagli
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const SAGAS = [
	{ title: 'Harry Potter', saga: 'harry potter' },
	{ title: 'Avengers', saga: 'avengers' },
	{ title: 'Star Wars', saga: 'star wars' },
];

class App extends Component {
	state = { genre: 'all', search: '', large: false };

	render() {
		const { genre, search, large } = this.state;
		const visible = genre === 'all' ? SAGAS : SAGAS.filter((s) => s.saga === genre);
		const genreLabel = genre === 'all' ? 'Genres' : SAGAS.find((s) => s.saga === genre).title;

		return (
			<BrowserRouter>
				{/* Sempre visibile in alto */}
				<MyNavbar onSearch={(search) => this.setState({ search })} />

				{/* Qui dentro cambiano le pagine in base all'URL */}
				<Routes>
					{/* ROTTA 1: La tua Home Page attuale */}
					<Route
						path="/"
						element={
							<Container fluid className="page">
								<div className="page-header">
									<h2>TV Shows</h2>

									<Dropdown>
										<Dropdown.Toggle variant="outline-secondary" size="sm" className="genres-btn">
											{genreLabel}
										</Dropdown.Toggle>
										<Dropdown.Menu variant="dark">
											<Dropdown.Item onClick={() => this.setState({ genre: 'all', search: '' })}>
												Tutte
											</Dropdown.Item>
											{SAGAS.map((s) => (
												<Dropdown.Item
													key={s.saga}
													onClick={() => this.setState({ genre: s.saga, search: '' })}
												>
													{s.title}
												</Dropdown.Item>
											))}
										</Dropdown.Menu>
									</Dropdown>

									<div className="view-toggle">
										<button
											type="button"
											className={!large ? 'on' : ''}
											onClick={() => this.setState({ large: false })}
											aria-label="Locandine piccole"
										>
											<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
												<path d="M1 1h4v4H1zm5 0h4v4H6zm5 0h4v4h-4zM1 6h4v4H1zm5 0h4v4H6zm5 0h4v4h-4zM1 11h4v4H1zm5 0h4v4H6zm5 0h4v4h-4z" />
											</svg>
										</button>
										<button
											type="button"
											className={large ? 'on' : ''}
											onClick={() => this.setState({ large: true })}
											aria-label="Locandine grandi"
										>
											<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
												<path d="M1 1h6v6H1zm8 0h6v6H9zM1 9h6v6H1zm8 0h6v6H9z" />
											</svg>
										</button>
									</div>
								</div>

								{search ? (
									<>
										<button
											type="button"
											className="back-link"
											onClick={() => this.setState({ search: '' })}
										>
											Torna alle saghe
										</button>
										<Gallery title={`Risultati per "${search}"`} saga={search} large={large} />
									</>
								) : (
									visible.map((s) => (
										<Gallery key={s.saga} title={s.title} saga={s.saga} large={large} />
									))
								)}
							</Container>
						}
					/>

					{/* ROTTA 2: La tua rotta dinamica per i dettagli del film */}
					<Route path="/movie-details/:movieId" element={<MovieDetails />} />
				</Routes>

				{/* Sempre visibile in basso */}
				<MyFooter />
			</BrowserRouter>
		);
	}
}

export default App;
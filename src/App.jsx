import { Component } from 'react';
import { Container, Dropdown } from 'react-bootstrap';
import MyNavbar from './components/MyNavbar.jsx';
import Gallery from './components/Gallery.jsx';
import MyFooter from './components/MyFooter.jsx';
import MovieModal from './components/MovieModal.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const SAGAS = [
	{ title: 'Harry Potter', saga: 'harry potter' },
	{ title: 'Avengers', saga: 'avengers' },
	{ title: 'Star Wars', saga: 'star wars' },
];

class App extends Component {
	state = { genre: 'all', search: '', large: false, selectedMovie: null };

	openMovie = (movie) => this.setState({ selectedMovie: movie });
	closeMovie = () => this.setState({ selectedMovie: null });

	render() {
		const { genre, search, large, selectedMovie } = this.state;
		const visible = genre === 'all' ? SAGAS : SAGAS.filter((s) => s.saga === genre);
		const genreLabel = genre === 'all' ? 'Genres' : SAGAS.find((s) => s.saga === genre).title;

		return (
			<>
				<MyNavbar onSearch={(search) => this.setState({ search })} />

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
							<Gallery title={`Risultati per "${search}"`} saga={search} large={large} onSelect={this.openMovie} />
						</>
					) : (
						visible.map((s) => (
							<Gallery key={s.saga} title={s.title} saga={s.saga} large={large} onSelect={this.openMovie} />
						))
					)}
				</Container>

				<MyFooter />

				{selectedMovie && (
					<MovieModal
						key={selectedMovie.imdbID}
						movie={selectedMovie}
						onHide={this.closeMovie}
					/>
				)}
			</>
		);
	}
}

export default App;

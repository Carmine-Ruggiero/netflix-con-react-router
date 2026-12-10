import { Component } from 'react';
import { Modal, Form, Button, Spinner, Alert } from 'react-bootstrap';
import Stars from './Stars.jsx';
import { getComments, postComment, deleteComment } from '../api/comments.js';

class MovieModal extends Component {
	state = {
		comments: [],
		isLoading: false,
		fetchError: null,
		text: '',
		rate: '1',
		isSending: false,
	};
	controller = null;

	loadComments = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, fetchError: null });

		try {
			const comments = await getComments(this.props.movie.imdbID, signal);
			this.setState({ comments });
		} catch (err) {
			if (err.name !== 'AbortError') this.setState({ fetchError: err.message });
		} finally {
			if (!signal.aborted) this.setState({ isLoading: false });
		}
	};

	handleSubmit = async (e) => {
		e.preventDefault();
		const { text, rate } = this.state;
		if (!text.trim()) return;

		this.setState({ isSending: true, fetchError: null });

		try {
			await postComment({
				comment: text.trim(),
				rate,
				elementId: this.props.movie.imdbID,
			});
			this.setState({ text: '', rate: '1' });
			await this.loadComments();
		} catch (err) {
			this.setState({ fetchError: err.message });
		} finally {
			this.setState({ isSending: false });
		}
	};

	handleDelete = async (commentId) => {
		this.setState({ fetchError: null });
		try {
			await deleteComment(commentId);
			this.setState(({ comments }) => ({
				comments: comments.filter((c) => c._id !== commentId),
			}));
		} catch (err) {
			this.setState({ fetchError: err.message });
		}
	};

	componentDidMount() {
		this.loadComments();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { movie, onHide } = this.props;
		const { comments, isLoading, fetchError, text, rate, isSending } = this.state;

		return (
			<Modal show onHide={onHide} centered>
				<Modal.Header closeButton>
					<Modal.Title>
						{movie.Title}{' '}
						<small className="text-secondary fs-6 fw-normal">({movie.Year})</small>
					</Modal.Title>
				</Modal.Header>

				<Modal.Body>
					{fetchError && <Alert variant="danger">{fetchError}</Alert>}

					<div className="comments-list">
						{isLoading && comments.length === 0 && (
							<Spinner animation="border" size="sm" />
						)}
						{!isLoading && !fetchError && comments.length === 0 && (
							<p className="text-secondary mb-0">
								Nessuna recensione: scrivi la prima.
							</p>
						)}
						{comments.map((c) => (
							<div key={c._id} className="comment-item">
								<div>
									<Stars rate={c.rate} />
									<div>{c.comment}</div>
									<small className="text-secondary">{c.author}</small>
								</div>
								<Button
									variant="outline-danger"
									size="sm"
									className="comment-delete"
									aria-label="Elimina recensione"
									onClick={() => this.handleDelete(c._id)}
								>
									<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
										<path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
										<path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3h11V2h-11v1z" />
									</svg>
								</Button>
							</div>
						))}
					</div>

					<h6 className="review-heading">Aggiungi una recensione</h6>
					<Form onSubmit={this.handleSubmit}>
						<Form.Control
							as="textarea"
							rows={3}
							placeholder="Cosa ne pensi?"
							value={text}
							onChange={(e) => this.setState({ text: e.target.value })}
							required
							className="mb-2"
						/>
						<div className="d-flex gap-2">
							<Form.Select
								value={rate}
								onChange={(e) => this.setState({ rate: e.target.value })}
								aria-label="Voto"
							>
								{[1, 2, 3, 4, 5].map((n) => (
									<option key={n} value={n}>
										Voto {n}
									</option>
								))}
							</Form.Select>
							<Button type="submit" variant="danger" disabled={isSending}>
								Invia
							</Button>
						</div>
					</Form>
				</Modal.Body>
			</Modal>
		);
	}
}

export default MovieModal;

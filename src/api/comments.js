const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/';

const request = async (url, options = {}) => {
	const token = import.meta.env.VITE_STRIVE_TOKEN;
	if (!token)
		throw new Error('Manca il token: aggiungi VITE_STRIVE_TOKEN nel file .env e riavvia Vite');

	const response = await fetch(url, {
		...options,
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
			...options.headers,
		},
	});

	const text = await response.text();
	if (!response.ok) throw new Error(`HTTP ${response.status}: ${text}`);

	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
};

export const getComments = async (elementId, signal) => {
	const data = await request(COMMENTS_URL + elementId, { signal });
	return Array.isArray(data) ? data : [];
};

export const postComment = ({ comment, rate, elementId }) =>
	request(COMMENTS_URL, {
		method: 'POST',
		body: JSON.stringify({ comment, rate: String(rate), elementId }),
	});

export const deleteComment = (commentId) =>
	request(COMMENTS_URL + commentId, { method: 'DELETE' });

const OMDB_URL = 'https://www.omdbapi.com/';

export const omdbUrl = (params) =>
	`${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params })}`;

// OMDb risponde 200 anche quando non trova nulla: l'errore è nel campo Response
export const checkOmdb = (data) => {
	if (data.Response === 'False') throw new Error(data.Error);
	return data;
};

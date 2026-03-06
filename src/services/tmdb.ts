import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';

// Instancia de axios configurada para conectarse a TMDB
// Aseguramos que la API Key se envíe como Bearer Token o query param según requerimiento de TMDB.
// Aquí usamos querystring asumiendo el uso estándar de v3.
const tmdbClient = axios.create({
    baseURL: TMDB_BASE_URL,
    params: {
        api_key: TMDB_API_KEY,
        language: 'es-ES', // Solicitamos datos en español
    },
});

/**
 * Obtiene las películas populares directamente desde TMDB
 */
export const getPopularMovies = async () => {
    // Las llamadas usan async/await obligatoriamente
    const response = await tmdbClient.get('/movie/popular');
    return response.data;
};

/**
 * Busca películas por título en TMDB
 * @param query Texto de búsqueda
 */
export const searchMovies = async (query: string) => {
    const response = await tmdbClient.get('/search/movie', {
        params: {
            query,
        },
    });
    return response.data;
};

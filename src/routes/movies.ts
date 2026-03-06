import { Router, Request, Response } from 'express';
import { getPopularMovies, searchMovies } from '../services/tmdb';

const router = Router();

// Endpoint proxy para obtener películas populares
// Este endpoint oculta la lógica de TMDB al frontend
router.get('/popular', async (req: Request, res: Response) => {
    try {
        const data = await getPopularMovies();
        res.status(200).json(data);
    } catch (error: any) {
        console.error('Error en /popular:', error.message);
        res.status(500).json({
            error: 'Error interno del servidor proxy',
            details: error.message
        });
    }
});

// Endpoint proxy para buscar películas por título
router.get('/search', async (req: Request, res: Response) => {
    const query = req.query.q as string;

    if (!query) {
        return res.status(400).json({ error: 'El parámetro de búsqueda "q" es obligatorio.' });
    }

    try {
        const data = await searchMovies(query);
        res.status(200).json(data);
    } catch (error: any) {
        console.error('Error en /search:', error.message);
        res.status(500).json({
            error: 'Error interno del servidor proxy',
            details: error.message
        });
    }
});

export default router;

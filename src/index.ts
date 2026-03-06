import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import movieRoutes from './routes/movies';

// Carga las variables de entorno desde el archivo .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware de Seguridad y CORS
// Configurado estrictamente para que solo el api-frontend (Puerto 3000) pueda consumir la API
app.use(cors({
    origin: 'http://localhost:3000', // El único origen permitido
    methods: ['GET'],                // Solo necesitamos GET para esta aplicación
    credentials: true
}));

// Middleware para parsear JSON
app.use(express.json());

// Registro de las rutas de nuestro microservicio (Proxy TMDB)
app.use('/api/movies', movieRoutes);

// Endpoint de prueba (Healthcheck de la API)
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: '🚀 [api-backend] corriendo y listo para recibir peticiones',
        timestamp: new Date().toISOString()
    });
});

// Inicialización del servidor backend
app.listen(PORT, () => {
    console.log(`✅ [api-backend] Servidor backend escuchando en http://localhost:${PORT}`);
    if (!process.env.TMDB_API_KEY) {
        console.warn('⚠️  ADVERTENCIA: TMDB_API_KEY no está configurada en el archivo .env');
    }
});

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import productsRouter from './routes/products.routes.js';
import cartsRouter from './routes/carts.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.static(path.join(__dirname, '../public')));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

app.get('/', (req, res) => {
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    res.sendFile(path.join(__dirname, '../public/index.html'));
  } else {
    res.json({
      message: 'API REST para gestión de productos y carritos',
      endpoints: {
        products: '/api/products',
        carts: '/api/carts'
      }
    });
  }
});

app.use('*', (req, res) => {
  res.status(404).json({ status: 'error', message: 'Ruta no encontrada' });
});

export default app;


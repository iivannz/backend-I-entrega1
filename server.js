import app from './src/app.js';

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📦 Endpoints disponibles:`);
  console.log(`   - GET    /api/products`);
  console.log(`   - GET    /api/products/:pid`);
  console.log(`   - POST   /api/products`);
  console.log(`   - PUT    /api/products/:pid`);
  console.log(`   - DELETE /api/products/:pid`);
  console.log(`   - POST   /api/carts`);
  console.log(`   - GET    /api/carts/:cid`);
  console.log(`   - POST   /api/carts/:cid/product/:pid`);
});


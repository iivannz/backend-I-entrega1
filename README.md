# Backend I - Entrega 1

API REST para gestión de productos y carritos de compra desarrollada con Node.js y Express.

## 📋 Descripción

Servidor backend que proporciona endpoints para gestionar productos y carritos de compra. La persistencia de datos se realiza mediante archivos JSON (`products.json` y `carts.json`).

## 🚀 Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor:**
   ```bash
   npm start
   ```
   
   O en modo desarrollo con auto-reload:
   ```bash
   npm run dev
   ```

El servidor estará disponible en `http://localhost:8080`

## 📡 Endpoints

### Productos (`/api/products`)

- **GET /** - Lista todos los productos
- **GET /:pid** - Obtiene un producto por su ID
- **POST /** - Crea un nuevo producto
- **PUT /:pid** - Actualiza un producto existente
- **DELETE /:pid** - Elimina un producto

### Carritos (`/api/carts`)

- **POST /** - Crea un nuevo carrito
- **GET /:cid** - Obtiene los productos de un carrito
- **POST /:cid/product/:pid** - Agrega un producto al carrito

## 📦 Estructura del Proyecto

```
backend-I-entrega1/
├── src/
│   ├── managers/
│   │   ├── ProductManager.js    # Gestión de productos
│   │   └── CartManager.js      # Gestión de carritos
│   ├── routes/
│   │   ├── products.routes.js   # Rutas de productos
│   │   └── carts.routes.js      # Rutas de carritos
│   └── app.js                   # Configuración de Express
├── products.json                 # Persistencia de productos
├── carts.json                    # Persistencia de carritos
├── server.js                     # Punto de entrada
└── package.json
```

## 🔧 Ejemplos de Uso

### Crear un producto

```bash
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "title": "Hamburguesa Clásica",
  "description": "Hamburguesa con carne, lechuga, tomate y queso",
  "code": "HAMB001",
  "price": 1500,
  "status": true,
  "stock": 50,
  "category": "Hamburguesas",
  "thumbnails": ["/images/hamburguesa.jpg"]
}
```

### Crear un carrito

```bash
POST http://localhost:8080/api/carts
```

### Agregar producto al carrito

```bash
POST http://localhost:8080/api/carts/1/product/1
```

## 📝 Notas

- Los IDs se generan automáticamente y son únicos
- Los archivos JSON se crean automáticamente al iniciar el servidor
- El código de producto debe ser único
- Al agregar un producto que ya existe en el carrito, se incrementa su cantidad

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **File System (fs)** - Persistencia en archivos JSON


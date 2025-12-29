import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class ProductManager {
  constructor() {
    this.path = path.join(__dirname, '../../products.json');
    this.products = [];
    this.loadProducts();
  }

  loadProducts() {
    try {
      if (fs.existsSync(this.path)) {
        const data = fs.readFileSync(this.path, 'utf-8');
        this.products = JSON.parse(data);
      } else {
        this.products = [];
        this.saveProducts();
      }
    } catch (error) {
      console.error('Error cargando productos:', error);
      this.products = [];
    }
  }

  saveProducts() {
    try {
      fs.writeFileSync(this.path, JSON.stringify(this.products, null, 2));
    } catch (error) {
      console.error('Error guardando productos:', error);
      throw error;
    }
  }

  generateId() {
    if (this.products.length === 0) {
      return 1;
    }
    const maxId = Math.max(...this.products.map(p => p.id));
    return maxId + 1;
  }

  getProducts() {
    return this.products;
  }

  getProductById(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) {
      throw new Error(`Producto con id ${id} no encontrado`);
    }
    return product;
  }

  addProduct(productData) {
    const { title, description, code, price, status = true, stock, category, thumbnails = [] } = productData;

    if (!title || !description || !code || price === undefined || stock === undefined || !category) {
      throw new Error('Faltan campos obligatorios');
    }

    if (this.products.some(p => p.code === code)) {
      throw new Error(`El código ${code} ya existe`);
    }

    const newProduct = {
      id: this.generateId(),
      title,
      description,
      code,
      price: Number(price),
      status: Boolean(status),
      stock: Number(stock),
      category,
      thumbnails: Array.isArray(thumbnails) ? thumbnails : []
    };

    this.products.push(newProduct);
    this.saveProducts();
    return newProduct;
  }

  updateProduct(id, updateData) {
    const productIndex = this.products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      throw new Error(`Producto con id ${id} no encontrado`);
    }

    const { id: _, ...dataToUpdate } = updateData;

    this.products[productIndex] = {
      ...this.products[productIndex],
      ...dataToUpdate
    };

    this.saveProducts();
    return this.products[productIndex];
  }

  deleteProduct(id) {
    const productIndex = this.products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
      throw new Error(`Producto con id ${id} no encontrado`);
    }

    const deletedProduct = this.products.splice(productIndex, 1)[0];
    this.saveProducts();
    return deletedProduct;
  }
}

export default ProductManager;


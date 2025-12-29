import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class CartManager {
  constructor() {
    this.path = path.join(__dirname, '../../carts.json');
    this.carts = [];
    this.loadCarts();
  }

  loadCarts() {
    try {
      if (fs.existsSync(this.path)) {
        const data = fs.readFileSync(this.path, 'utf-8');
        this.carts = JSON.parse(data);
      } else {
        this.carts = [];
        this.saveCarts();
      }
    } catch (error) {
      console.error('Error cargando carritos:', error);
      this.carts = [];
    }
  }

  saveCarts() {
    try {
      fs.writeFileSync(this.path, JSON.stringify(this.carts, null, 2));
    } catch (error) {
      console.error('Error guardando carritos:', error);
      throw error;
    }
  }

  generateId() {
    if (this.carts.length === 0) {
      return 1;
    }
    const maxId = Math.max(...this.carts.map(c => c.id));
    return maxId + 1;
  }

  createCart() {
    const newCart = {
      id: this.generateId(),
      products: []
    };

    this.carts.push(newCart);
    this.saveCarts();
    return newCart;
  }

  getCartById(id) {
    const cart = this.carts.find(c => c.id === id);
    if (!cart) {
      throw new Error(`Carrito con id ${id} no encontrado`);
    }
    return cart;
  }

  addProductToCart(cartId, productId) {
    const cart = this.getCartById(cartId);
    
    const existingProductIndex = cart.products.findIndex(
      p => p.product === productId
    );

    if (existingProductIndex !== -1) {
      cart.products[existingProductIndex].quantity += 1;
    } else {
      cart.products.push({
        product: productId,
        quantity: 1
      });
    }

    this.saveCarts();
    return cart;
  }
}

export default CartManager;


import express from 'express';
import CartManager from '../managers/CartManager.js';
import ProductManager from '../managers/ProductManager.js';

const router = express.Router();
const cartManager = new CartManager();
const productManager = new ProductManager();

// POST crear carrito
router.post('/', (req, res) => {
  try {
    const newCart = cartManager.createCart();
    res.status(201).json({ status: 'success', payload: newCart });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// GET carrito por id
router.get('/:cid', (req, res) => {
  try {
    const cid = parseInt(req.params.cid);
    if (isNaN(cid)) {
      return res.status(400).json({ status: 'error', message: 'ID de carrito inválido' });
    }

    const cart = cartManager.getCartById(cid);
    res.json({ status: 'success', payload: cart });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
});

// POST agregar producto al carrito
router.post('/:cid/product/:pid', (req, res) => {
  try {
    const cid = parseInt(req.params.cid);
    const pid = parseInt(req.params.pid);

    if (isNaN(cid) || isNaN(pid)) {
      return res.status(400).json({ status: 'error', message: 'IDs inválidos' });
    }

    productManager.getProductById(pid);

    const updatedCart = cartManager.addProductToCart(cid, pid);
    res.json({ status: 'success', payload: updatedCart });
  } catch (error) {
    if (error.message.includes('no encontrado')) {
      res.status(404).json({ status: 'error', message: error.message });
    } else {
      res.status(500).json({ status: 'error', message: error.message });
    }
  }
});

export default router;


import express from 'express';
import ProductManager from '../managers/ProductManager.js';

const router = express.Router();
const productManager = new ProductManager();

// GET todos los productos
router.get('/', (req, res) => {
  try {
    const products = productManager.getProducts();
    res.json({ status: 'success', payload: products });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// GET producto por id
router.get('/:pid', (req, res) => {
  try {
    const pid = parseInt(req.params.pid);
    if (isNaN(pid)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido' });
    }

    const product = productManager.getProductById(pid);
    res.json({ status: 'success', payload: product });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
});

// POST nuevo producto
router.post('/', (req, res) => {
  try {
    const productData = req.body;
    const newProduct = productManager.addProduct(productData);
    res.status(201).json({ status: 'success', payload: newProduct });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
});

// PUT actualizar producto
router.put('/:pid', (req, res) => {
  try {
    const pid = parseInt(req.params.pid);
    if (isNaN(pid)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido' });
    }

    const updateData = req.body;
    const updatedProduct = productManager.updateProduct(pid, updateData);
    res.json({ status: 'success', payload: updatedProduct });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
});

// DELETE producto
router.delete('/:pid', (req, res) => {
  try {
    const pid = parseInt(req.params.pid);
    if (isNaN(pid)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido' });
    }

    const deletedProduct = productManager.deleteProduct(pid);
    res.json({ status: 'success', payload: deletedProduct });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
});

export default router;


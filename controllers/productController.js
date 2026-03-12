const products = require('../data/products');

exports.getProducts = (req, res) => {
  if (!products.length) {
    return res.status(404).json({ message: "No products available" });
  }
  res.json(products);
};

exports.addProduct = (req, res) => {
  const { name, price, stock, categoryId } = req.body;

  if (!name || !price || !stock || !categoryId) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (price <= 0) {
    return res.status(400).json({ message: "Price must be greater than 0" });
  }

  if (stock < 0) {
    return res.status(400).json({ message: "Stock cannot be negative" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    stock,
    categoryId
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {

  const id = parseInt(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, stock } = req.body;

  product.name = name || product.name;
  product.price = price || product.price;
  product.stock = stock || product.stock;

  res.json(product);
};

exports.deleteProduct = (req, res) => {

  const id = parseInt(req.params.id);

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);

  res.json({ message: "Product deleted successfully" });
};
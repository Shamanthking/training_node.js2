const categories = require('../data/categories');

exports.getCategories = (req, res) => {
  if (!categories.length) {
    return res.status(404).json({ message: "No categories found" });
  }
  res.json(categories);
};

exports.addCategory = (req, res) => {

  const { categoryName } = req.body;

  if (!categoryName || categoryName.trim() === "") {
    return res.status(400).json({ message: "Category name is required" });
  }

  const exists = categories.find(
    c => c.categoryName.toLowerCase() === categoryName.toLowerCase()
  );

  if (exists) {
    return res.status(409).json({ message: "Category already exists" });
  }

  const newCategory = {
    id: categories.length + 1,
    categoryName
  };

  categories.push(newCategory);

  res.status(201).json(newCategory);
};
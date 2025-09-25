const Category = require('../models/categoryModel');
const asyncHandler = require('express-async-handler');

const createCategory = asyncHandler(async (req, res) => {
  const { name, parent } = req.body;

  let parentId = null;

  if (parent) {
    // Buscar categoría padre por nombre
    const foundParent = await Category.findOne({ name: parent });
    if (!foundParent) {
      res.status(400);
      throw new Error(`Parent category '${parent}' not found`);
    }
    parentId = foundParent._id;
  }

  const category = await Category.create({
    name,
    parent: parentId
  });

  res.status(201).json(category);
});


// Obtener todas las categorías en árbol
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find();
  res.status(200).json(categories);
});

// Actualizar categoría
const updateCategory = asyncHandler(async (req, res) => {
  const { name, parent } = req.body;
  const updated = await Category.findByIdAndUpdate(
    req.params.id,
    { name, parent: parent || null },
    { new: true }
  );
  res.status(200).json(updated);
});

// Eliminar categoría
const deleteCategory = asyncHandler(async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.status(200).json({ id: req.params.id });
});

module.exports = { createCategory, getCategories, updateCategory, deleteCategory };
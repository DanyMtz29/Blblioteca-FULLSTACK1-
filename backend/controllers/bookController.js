const Book = require('../models/bookModel');
const asyncHandler = require('express-async-handler');
const Category = require('../models/categoryModel');

const createBook = asyncHandler(async (req, res) => {
  
    let {
        title, author, editorial, year, language, format, tags, category, featured
    } = req.body;

    // Convertir año a número
    year = parseInt(year);

    // Convertir tags string a array (si es que vienen como "realismo mágico, Colombia")
    if (typeof tags === 'string') {
        tags = tags.split(',').map(tag => tag.trim());
    }

    // Buscar categoría por nombre
    // Buscar múltiples categorías por nombre (separadas por coma o como array)
    let categoryNames = category;
    if (typeof categoryNames === 'string') {
    categoryNames = categoryNames.split(',').map(c => c.trim());
    }

    const foundCategories = await Category.find({ name: { $in: categoryNames } });
    if (foundCategories.length === 0) {
    res.status(400);
    throw new Error(`No matching categories found for: ${categoryNames.join(', ')}`);
    }
    if( !featured ){
      featured = false;
    }
    const book = await Book.create({
        title,
        author,
        editorial,
        year,
        language,
        format,
        tags,
        categories: foundCategories.map(c => c._id),
        featured
    });

    res.status(201).json(book);
});

// Obtener todos los libros
const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find().populate('categories');
  res.status(200).json(books);
});


const getFilteredBooks = asyncHandler(async (req, res) => {
    const query = {};
    const { categories, year, editorial, author, language, format, tag } = req.query;

    if (categories) {
        let categoryNames = categories;
        if (typeof categoryNames === 'string') {
        categoryNames = categoryNames.split(',').map(c => c.trim());
        }

        const foundCategories = await Category.find({ name: { $in: categoryNames } });
        if (!foundCategories || foundCategories.length === 0) {
        res.status(400);
        throw new Error(`No matching categories found for: ${categoryNames.join(', ')}`);
        }

        const categoryIds = foundCategories.map(cat => cat._id);
        query.categories = { $all: categoryIds };
    }

    if (year) query.year = year;
    if (editorial) query.editorial = editorial;
    if (author) query.author = author;
    if (language) query.language = language;
    if (format) query.format = format;
    if (tag) query.tags = tag;

    const books = await Book.find(query).populate('categories');
    res.status(200).json(books);
});

// Actualizar libro
const updateBook = asyncHandler(async (req, res) => {
  const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updated);
});

// Eliminar libro
const deleteBook = asyncHandler(async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.status(200).json({ id: req.params.id });
});

module.exports = { createBook, getBooks, getFilteredBooks, updateBook, deleteBook };

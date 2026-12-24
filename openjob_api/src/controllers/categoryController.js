const categoryService = require('../services/categoryService');

const create = async (req, res, next) => {
  try {
    const id = await categoryService.addCategory(req.body);
    return res.status(201).json({
      status: 'success',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

const getAll = async (req, res, next) => {
  try {
    const categories = await categoryService.getCategories();
    return res.status(200).json({
      status: 'success',
      data: { categories },
    });
  } catch (err) {
    return next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: category,
    });
  } catch (err) {
    return next(err);
  }
};

const update = async (req, res, next) => {
  try {
    await categoryService.editCategoryById(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      message: 'Category berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await categoryService.deleteCategoryById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Category berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { create, getAll, getById, update, remove };
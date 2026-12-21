const companyService = require('../services/companyService');

const create = async (req, res, next) => {
  try {
    const id = await companyService.addCompany(req.body);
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
    const companies = await companyService.getCompanies();
    return res.status(200).json({
      status: 'success',
      data: { companies },
    });
  } catch (err) {
    return next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const company = await companyService.getCompanyById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: company,
    });
  } catch (err) {
    return next(err);
  }
};

const update = async (req, res, next) => {
  try {
    await companyService.editCompanyById(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      message: 'Company berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await companyService.deleteCompanyById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Company berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { create, getAll, getById, update, remove };
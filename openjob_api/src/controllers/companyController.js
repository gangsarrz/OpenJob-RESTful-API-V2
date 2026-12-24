const companyService = require('../services/companyService');
const cacheService = require('../services/cacheService');

const create = async (req, res, next) => {
  try {
    const id = await companyService.addCompany(req.body);
    await cacheService.delete(`company:${id}`);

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
    const { id } = req.params;
    const cacheKey = `company:${id}`;

    const cachedCompany = await cacheService.get(cacheKey);
    if (cachedCompany) {
      res.set('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: cachedCompany,
      });
    }

    const company = await companyService.getCompanyById(id);
    await cacheService.set(cacheKey, company);

    res.set('X-Data-Source', 'database');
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
    const { id } = req.params;
    await companyService.editCompanyById(id, req.body);
    await cacheService.delete(`company:${id}`);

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
    const { id } = req.params;
    await companyService.deleteCompanyById(id);
    await cacheService.delete(`company:${id}`);

    return res.status(200).json({
      status: 'success',
      message: 'Company berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { create, getAll, getById, update, remove };
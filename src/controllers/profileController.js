const userService = require('../services/userService');
const applicationService = require('../services/applicationService');
const bookmarkService = require('../services/bookmarkService');

const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};

const getApplications = async (req, res, next) => {
  try {
    const applications = await applicationService.getApplicationsByUserId(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: { applications },
    });
  } catch (err) {
    return next(err);
  }
};

const getBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await bookmarkService.getBookmarksByUserId(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: { bookmarks },
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { getProfile, getApplications, getBookmarks };
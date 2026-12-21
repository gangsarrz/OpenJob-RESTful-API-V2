const bookmarkService = require('../services/bookmarkService');
const jobService = require('../services/jobService');

const create = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { id: userId } = req.user;

    await jobService.getJobById(jobId);
    const id = await bookmarkService.addBookmark({ userId, jobId });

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
    const bookmarks = await bookmarkService.getBookmarksByUserId(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: { bookmarks },
    });
  } catch (err) {
    return next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const { jobId, bookmarkId } = req.params;
    const bookmark = await bookmarkService.getBookmarkById({
      bookmarkId,
      jobId,
      userId: req.user.id,
    });

    return res.status(200).json({
      status: 'success',
      data: bookmark,
    });
  } catch (err) {
    return next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await bookmarkService.deleteBookmark({
      userId: req.user.id,
      jobId: req.params.jobId,
    });

    return res.status(200).json({
      status: 'success',
      message: 'Bookmark berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { create, getAll, getById, remove };
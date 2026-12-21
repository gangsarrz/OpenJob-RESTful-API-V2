const userService = require('../services/userService');
const authService = require('../services/authService');
const tokenManager = require('../utils/tokenManager');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const id = await userService.verifyUserCredential(email, password);

    const accessToken = tokenManager.generateAccessToken({ id });
    const refreshToken = tokenManager.generateRefreshToken({ id });

    await authService.addRefreshToken(refreshToken);

    return res.status(200).json({
      status: 'success',
      data: { accessToken, refreshToken },
    });
  } catch (err) {
    return next(err);
  }
};

const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    await authService.verifyRefreshToken(refreshToken);
    const { id } = tokenManager.verifyRefreshToken(refreshToken);

    const accessToken = tokenManager.generateAccessToken({ id });

    return res.status(200).json({
      status: 'success',
      data: { accessToken },
    });
  } catch (err) {
    return next(err);
  }
};

const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    await authService.verifyRefreshToken(refreshToken);
    await authService.deleteRefreshToken(refreshToken);

    return res.status(200).json({
      status: 'success',
      message: 'Refresh token berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { login, refresh, logout };
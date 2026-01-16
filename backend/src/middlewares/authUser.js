import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export const authUser = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'Token tidak ditemukan',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.userId);

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'User tidak ditemukan',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        status: 'error',
        message: 'Token tidak valid',
      });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 'error',
        message: 'Token telah kadaluarsa',
      });
    }
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

export const authAdmin = async (req, res, next) => {
  try {
    await authUser(req, res, () => {
      if (req.user.role !== 'admin') {
        return res.status(403).json({
          status: 'error',
          message: 'Akses ditolak. Hanya admin yang dapat mengakses.',
        });
      }
      next();
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};


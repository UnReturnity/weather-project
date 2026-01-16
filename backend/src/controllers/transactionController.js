import { Transaction, User } from '../models/index.js';
import { Op } from 'sequelize';
import sequelize from '../config/db.js';

export const getAllTransactions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const type = req.query.type;

    const where = {};

    // If user is not admin, only show their own transactions
    if (req.user.role !== 'admin') {
      where.userId = req.user.id;
    }

    if (type) {
      where.type = type;
    }

    const { count, rows } = await Transaction.findAndCountAll({
      where,
      limit,
      offset,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    res.json({
      status: 'success',
      data: {
        transactions: rows,
        pagination: {
          page,
          limit,
          total: count,
          totalPages: Math.ceil(count / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const topUp = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Jumlah top up harus lebih dari 0',
      });
    }

    const transaction = await sequelize.transaction();

    try {
      const user = await User.findByPk(req.user.id, { transaction });
      
      // Update saldo
      await user.increment('saldo', { by: amount, transaction });

      // Create transaction record
      const transactionRecord = await Transaction.create(
        {
          userId: user.id,
          type: 'topup',
          amount,
        },
        { transaction }
      );

      await transaction.commit();

      const updatedUser = await User.findByPk(req.user.id);

      res.status(201).json({
        status: 'success',
        data: {
          transaction: transactionRecord,
          user: {
            id: updatedUser.id,
            saldo: updatedUser.saldo,
          },
        },
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    next(error);
  }
};

export const upgradePremium = async (req, res, next) => {
  try {
    const premiumPrice = parseInt(process.env.PREMIUM_PRICE) || 50000;

    const transaction = await sequelize.transaction();

    try {
      const user = await User.findByPk(req.user.id, { transaction });

      if (user.subscription === 'premium') {
        await transaction.rollback();
        return res.status(400).json({
          status: 'error',
          message: 'Anda sudah memiliki akun premium',
        });
      }

      if (user.saldo < premiumPrice) {
        await transaction.rollback();
        return res.status(400).json({
          status: 'error',
          message: 'Saldo tidak cukup',
          required: premiumPrice,
          current_saldo: user.saldo,
        });
      }

      // Update subscription and saldo
      await user.update(
        {
          subscription: 'premium',
          saldo: user.saldo - premiumPrice,
          weather_quota: 999999, // Unlimited for premium
        },
        { transaction }
      );

      // Create transaction record
      const transactionRecord = await Transaction.create(
        {
          userId: user.id,
          type: 'upgrade',
          amount: premiumPrice,
        },
        { transaction }
      );

      await transaction.commit();

      const updatedUser = await User.findByPk(req.user.id);

      res.status(200).json({
        status: 'success',
        data: {
          transaction: transactionRecord,
          user: {
            id: updatedUser.id,
            subscription: updatedUser.subscription,
            saldo: updatedUser.saldo,
            weather_quota: updatedUser.weather_quota,
          },
        },
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    next(error);
  }
};


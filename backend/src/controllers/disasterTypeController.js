import { DisasterType } from '../models/index.js';
import { Op } from 'sequelize';

export const getAllDisasterTypes = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const where = search
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { count, rows } = await DisasterType.findAndCountAll({
      where,
      limit,
      offset,
      order: [['created_at', 'DESC']],
    });

    res.json({
      status: 'success',
      data: {
        disaster_types: rows,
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

export const getDisasterTypeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const disasterType = await DisasterType.findByPk(id);

    if (!disasterType) {
      return res.status(404).json({
        status: 'error',
        message: 'Tipe bencana tidak ditemukan',
      });
    }

    res.json({
      status: 'success',
      data: { disaster_type: disasterType },
    });
  } catch (error) {
    next(error);
  }
};

export const createDisasterType = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const icon = req.file ? `/static/icons/${req.file.filename}` : null;

    if (!name) {
      return res.status(400).json({
        status: 'error',
        message: 'Nama tipe bencana harus diisi',
      });
    }

    const disasterType = await DisasterType.create({
      name,
      description,
      icon,
    });

    res.status(201).json({
      status: 'success',
      data: { disaster_type: disasterType },
    });
  } catch (error) {
    next(error);
  }
};

export const updateDisasterType = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const disasterType = await DisasterType.findByPk(id);
    if (!disasterType) {
      return res.status(404).json({
        status: 'error',
        message: 'Tipe bencana tidak ditemukan',
      });
    }

    const updateData = { name, description };
    if (req.file) {
      updateData.icon = `/static/icons/${req.file.filename}`;
    }

    await disasterType.update(updateData);

    // Reload to get updated data
    await disasterType.reload();

    res.json({
      status: 'success',
      data: { disaster_type: disasterType },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDisasterType = async (req, res, next) => {
  try {
    const { id } = req.params;
    const disasterType = await DisasterType.findByPk(id);

    if (!disasterType) {
      return res.status(404).json({
        status: 'error',
        message: 'Tipe bencana tidak ditemukan',
      });
    }

    await disasterType.destroy();

    res.json({
      status: 'success',
      message: 'Tipe bencana berhasil dihapus',
    });
  } catch (error) {
    next(error);
  }
};


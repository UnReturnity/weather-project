import { Report, DisasterType, User } from '../models/index.js';
import { Op } from 'sequelize';

export const getAllReports = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';
    const disasterTypeId = req.query.disaster_type_id;

    const where = {};
    if (search) {
      where[Op.or] = [
        { location: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }
    if (disasterTypeId) {
      where.disasterTypeId = disasterTypeId;
    }

    // If user is not admin, only show their own reports
    if (req.user.role !== 'admin') {
      where.userId = req.user.id;
    }

    const { count, rows } = await Report.findAndCountAll({
      where,
      limit,
      offset,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username'],
        },
        {
          model: DisasterType,
          as: 'disasterType',
          attributes: ['id', 'name', 'icon'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    res.json({
      status: 'success',
      data: {
        reports: rows,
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

export const getReportById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await Report.findByPk(id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username'],
        },
        {
          model: DisasterType,
          as: 'disasterType',
        },
      ],
    });

    if (!report) {
      return res.status(404).json({
        status: 'error',
        message: 'Laporan tidak ditemukan',
      });
    }

    // Check if user can access this report
    if (req.user.role !== 'admin' && report.userId !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Akses ditolak',
      });
    }

    res.json({
      status: 'success',
      data: { report },
    });
  } catch (error) {
    next(error);
  }
};

export const createReport = async (req, res, next) => {
  try {
    const { disaster_type_id, location, description } = req.body;
    const image = req.file ? `/static/reports/${req.file.filename}` : null;

    if (!disaster_type_id || !location) {
      return res.status(400).json({
        status: 'error',
        message: 'Tipe bencana dan lokasi harus diisi',
      });
    }

    // Verify disaster type exists
    const disasterType = await DisasterType.findByPk(disaster_type_id);
    if (!disasterType) {
      return res.status(404).json({
        status: 'error',
        message: 'Tipe bencana tidak ditemukan',
      });
    }

    const report = await Report.create({
      userId: req.user.id,
      disasterTypeId: disaster_type_id,
      location,
      description,
      image,
    });

    const reportWithRelations = await Report.findByPk(report.id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username'],
        },
        {
          model: DisasterType,
          as: 'disasterType',
        },
      ],
    });

    res.status(201).json({
      status: 'success',
      data: { report: reportWithRelations },
    });
  } catch (error) {
    next(error);
  }
};

export const updateReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { disaster_type_id, location, description } = req.body;

    const report = await Report.findByPk(id);
    if (!report) {
      return res.status(404).json({
        status: 'error',
        message: 'Laporan tidak ditemukan',
      });
    }

    // Check if user can update this report
    if (req.user.role !== 'admin' && report.userId !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Akses ditolak',
      });
    }

    const updateData = { disaster_type_id, location, description };
    if (req.file) {
      updateData.image = `/static/reports/${req.file.filename}`;
    }

    await report.update(updateData);

    const updatedReport = await Report.findByPk(id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username'],
        },
        {
          model: DisasterType,
          as: 'disasterType',
        },
      ],
    });

    res.json({
      status: 'success',
      data: { report: updatedReport },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteReport = async (req, res, next) => {
  try {
    const { id } = req.params;
    const report = await Report.findByPk(id);

    if (!report) {
      return res.status(404).json({
        status: 'error',
        message: 'Laporan tidak ditemukan',
      });
    }

    // Check if user can delete this report
    if (req.user.role !== 'admin' && report.userId !== req.user.id) {
      return res.status(403).json({
        status: 'error',
        message: 'Akses ditolak',
      });
    }

    await report.destroy();

    res.json({
      status: 'success',
      message: 'Laporan berhasil dihapus',
    });
  } catch (error) {
    next(error);
  }
};


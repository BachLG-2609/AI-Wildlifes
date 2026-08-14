import * as parkModel from "../models/parkModel.js";

const getAllSafariTypes = async (req, res) => {
  try {
    const safariTypes = await parkModel.getAllSafariTypes();

    return res.status(200).json({
      success: true,
      message: "Safari types retrieved successfully",
      data: safariTypes,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

const getParkSafaris = async (req, res) => {
  try {
    const safaris = await parkModel.getParkSafaris(req.params.parkId);

    return res.status(200).json({
      success: true,
      message: "Park safaris retrieved successfully",
      data: safaris,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

const createParkSafari = async (req, res) => {
  try {
    if (!req.body.safari_id) {
      return res.status(400).json({
        success: false,
        message: "safari_id is required",
        data: null,
      });
    }

    const safari = await parkModel.createParkSafari(
      req.params.parkId,
      req.body,
    );

    return res.status(201).json({
      success: true,
      message: "Safari added to park successfully",
      data: safari,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

const deleteParkSafari = async (req, res) => {
  try {
    const deleted = await parkModel.deleteParkSafari(
      req.params.parkId,
      req.params.safariId,
    );

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Park safari not found",
        data: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Safari removed from park successfully",
      data: null,
    });
  } catch (error) {
    return sendError(res, error);
  }
};

export {
  getAllSafariTypes,
  getParkSafaris,
  createParkSafari,
  deleteParkSafari,
};

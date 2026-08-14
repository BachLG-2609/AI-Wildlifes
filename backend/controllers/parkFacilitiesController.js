import ParkFacility from "../models/parkFacilitiesModel.js";

// GET /api/park-facilities
export const getAllFacilities = (req, res) => {
  ParkFacility.getAllFacilities((err, results) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json(results);
  });
};

// GET /api/park-facilities/:id
export const getFacilityById = (req, res) => {
  ParkFacility.getFacilityById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });

    if (results.length === 0)
      return res.status(404).json({
        message: "Facility not found",
      });

    res.json(results[0]);
  });
};

// GET /api/parks/:parkId/facilities
export const getFacilitiesByParkId = (req, res) => {
  ParkFacility.getFacilitiesByParkId(req.params.parkId, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json(results);
  });
};

// POST
export const createFacility = (req, res) => {
  ParkFacility.createFacility(req.body, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });

    res.status(201).json({
      message: "Facility created successfully",
      id: result.insertId,
    });
  });
};

// PUT
export const updateFacility = (req, res) => {
  ParkFacility.updateFacility(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json({
      message: "Facility updated successfully",
    });
  });
};

// DELETE
export const deleteFacility = (req, res) => {
  ParkFacility.deleteFacility(req.params.id, (err) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json({
      message: "Facility deleted successfully",
    });
  });
};

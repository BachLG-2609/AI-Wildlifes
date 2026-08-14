import db from "../config/db.js";

// Lấy tất cả tiện ích
const getAllFacilities = (callback) => {
  const sql = `
    SELECT
      pf.*,
      np.park_name
    FROM park_facilities pf
    JOIN national_parks np
      ON pf.park_id = np.id
    ORDER BY np.park_name, pf.facility_name
  `;

  db.query(sql, callback);
};

// Lấy tiện ích theo ID
const getFacilityById = (id, callback) => {
  const sql = `
    SELECT *
    FROM park_facilities
    WHERE id = ?
  `;

  db.query(sql, [id], callback);
};

// Lấy tất cả tiện ích của một công viên
const getFacilitiesByParkId = (parkId, callback) => {
  const sql = `
    SELECT *
    FROM park_facilities
    WHERE park_id = ?
    ORDER BY facility_name
  `;

  db.query(sql, [parkId], callback);
};

// Thêm tiện ích
const createFacility = (facility, callback) => {
  const sql = `
    INSERT INTO park_facilities
    (park_id, facility_name, description, available)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      facility.park_id,
      facility.facility_name,
      facility.description,
      facility.available,
    ],
    callback,
  );
};

// Cập nhật tiện ích
const updateFacility = (id, facility, callback) => {
  const sql = `
    UPDATE park_facilities
    SET
      facility_name = ?,
      description = ?,
      available = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [facility.facility_name, facility.description, facility.available, id],
    callback,
  );
};

// Xóa tiện ích
const deleteFacility = (id, callback) => {
  const sql = `
    DELETE FROM park_facilities
    WHERE id = ?
  `;

  db.query(sql, [id], callback);
};

export default {
  getAllFacilities,
  getFacilityById,
  getFacilitiesByParkId,
  createFacility,
  updateFacility,
  deleteFacility,
};

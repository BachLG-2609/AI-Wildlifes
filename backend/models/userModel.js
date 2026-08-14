import { promisePool } from "../config/db.js";
import crypto from "crypto";

export const User = {
  // =========================
  // CREATE USER
  // =========================

  async create(data) {
    const id = crypto.randomUUID();

    const sql = `
        INSERT INTO users
        (
            id,
            role_id,
            username,
            email,
            password_hash,
            first_name,
            last_name,
            avatar,
            phone,
            country
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await promisePool.execute(sql, [
      id,
      // Default role = User
      data.role_id || 2,
      data.username,
      data.email.toLowerCase(),
      data.passwordHash,
      data.first_name || null,
      data.last_name || null,
      data.avatar || null,
      data.phone || null,
      data.country || null,
    ]);

    // Lấy lại user kèm role

    const [rows] = await promisePool.execute(
      `
      SELECT
          u.*,
          r.role_name
      FROM users u
      JOIN roles r
          ON u.role_id = r.id
      WHERE u.id = ?
      `,
      [id],
    );
    return rows[0];
  },
  // =========================
  // FIND ALL USER
  // =========================
  async findAll() {
    const [rows] = await promisePool.execute(`
    SELECT
      u.*,
      r.role_name
    FROM users u
    JOIN roles r
      ON u.role_id = r.id
    ORDER BY u.created_at DESC
  `);

    return rows;
  },

  // =========================
  // FIND USER BY EMAIL
  // =========================

  async findByEmail(email) {
    const [rows] = await promisePool.execute(
      `
      SELECT
          u.*,
          r.role_name
      FROM users u
      JOIN roles r
          ON u.role_id = r.id
      WHERE u.email = ?
      `,
      [email.toLowerCase()],
    );
    return rows[0] || null;
  },

  // =========================
  // FIND USER BY ID
  // =========================

  async findById(id) {
    const [rows] = await promisePool.execute(
      `
      SELECT
          u.*,
          r.role_name
      FROM users u
      JOIN roles r
          ON u.role_id = r.id
      WHERE u.id = ?
      `,
      [id],
    );
    return rows[0] || null;
  },

  // =========================
  // UPDATE USER BY ID
  // =========================

  async updateById(id, updates) {
    const allowedFields = [
      "first_name",
      "last_name",
      "email",
      "avatar",
      "phone",
      "country",
    ];
    const fields = [];
    const values = [];
    Object.keys(updates)
      .filter((key) => allowedFields.includes(key))
      .forEach((key) => {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      });
    if (fields.length === 0) {
      return this.findById(id);
    }
    values.push(id);
    await promisePool.execute(
      `
      UPDATE users
      SET ${fields.join(", ")}
      WHERE id = ?
      `,
      values,
    );
    return this.findById(id);
  },

  // =========================
  // DELETE USER BY ID
  // =========================

  async deleteById(id) {
    const [result] = await promisePool.execute(
      `
    DELETE FROM users
    WHERE id = ?
    `,
      [id],
    );

    return result.affectedRows > 0;
  },

  // =========================
  // UPDATE PASSWORD
  // =========================

  async updatePassword(id, passwordHash) {
    await promisePool.execute(
      `
    UPDATE users
    SET password_hash = ?
    WHERE id = ?
    `,
      [passwordHash, id],
    );

    return this.findById(id);
  },

  // =========================
  // UPDATE ROLE
  // =========================

  async updateRole(id, role_id) {
    await promisePool.execute(
      `
    UPDATE users
    SET role_id = ?
    WHERE id = ?
    `,
      [role_id, id],
    );

    return this.findById(id);
  },

  // =========================
  // UPDATE LAST LOGIN
  // =========================

  async updateLastLogin(id) {
    await promisePool.execute(
      `
    UPDATE users
    SET last_login = NOW()
    WHERE id = ?
    `,
      [id],
    );
  },
};

// =========================
// REMOVE PASSWORD BEFORE RESPONSE
// =========================

export function toPublicUser(user) {
  if (!user) return null;
  const { password_hash, ...publicUser } = user;
  return publicUser;
}

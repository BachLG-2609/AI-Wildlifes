import { promisePool } from "../config/db.js";

export async function getRecommendedParks() {
  const [rows] = await promisePool.execute(`
    
        SELECT
            np.*,
            pc.climate_type,
            pc.season,
            pc.best_visit

        FROM national_parks np

        LEFT JOIN park_climate pc

        ON np.id = pc.park_id

        WHERE pc.best_visit = TRUE

    `);

  return rows;
}

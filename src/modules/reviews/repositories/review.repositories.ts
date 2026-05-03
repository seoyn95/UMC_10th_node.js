import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../../db.config.js";

export const checkStoreExists = async (storeId: number): Promise<boolean> => {
  const conn = await pool.getConnection();
  try {
    const [store] = await pool.query<RowDataPacket[]>(
      `SELECT EXISTS(SELECT 1 FROM store WHERE id = ?) as isExist;`,
      [storeId]
    );
    return store[0]?.isExist === 1;
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const addReview = async (data: any): Promise<number> => {
  const conn = await pool.getConnection();
  try {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO review (member_id, store_id, body, rating) VALUES (?, ?, ?, ?);`,
      [data.member_id, data.store_id, data.body, data.rating]
    );
    return result.insertId;
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const getReview = async (reviewId: number): Promise<any | null> => {
  const conn = await pool.getConnection();
  try {
    const [review] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM review WHERE id = ?;`,
      [reviewId]
    );
    if (review.length === 0) return null;
    return review[0];
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};
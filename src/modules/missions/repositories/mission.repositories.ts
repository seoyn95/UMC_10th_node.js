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

export const addMission = async (data: any): Promise<number> => {
  const conn = await pool.getConnection();
  try {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO mission (store_id, reward, mission_spec) VALUES (?, ?, ?);`,
      [data.store_id, data.reward, data.mission_spec]
    );
    return result.insertId;
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const getMission = async (missionId: number): Promise<any | null> => {
  const conn = await pool.getConnection();
  try {
    const [mission] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM mission WHERE id = ?;`,
      [missionId]
    );
    if (mission.length === 0) return null;
    return mission[0];
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const checkMissionAlreadyInProgress = async (memberId: number, missionId: number): Promise<boolean> => {
  const conn = await pool.getConnection();
  try {
    const [result] = await pool.query<RowDataPacket[]>(
      `SELECT EXISTS(SELECT 1 FROM member_mission WHERE member_id = ? AND mission_id = ? AND mission_status = '진행중') as isExist;`,
      [memberId, missionId]
    );
    return result[0]?.isExist === 1;
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const addMemberMission = async (memberId: number, missionId: number): Promise<number> => {
  const conn = await pool.getConnection();
  try {
    const [maxNo] = await pool.query<RowDataPacket[]>(
      `SELECT COALESCE(MAX(mission_no), 0) + 1 as nextNo FROM member_mission WHERE member_id = ?;`,
      [memberId]
    );
    const nextMissionNo = maxNo[0]?.nextNo || 1;

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO member_mission (member_id, mission_id, mission_status, mission_no) VALUES (?, ?, '진행중', ?);`,
      [memberId, missionId, nextMissionNo]
    );
    return result.insertId;
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const getMemberMission = async (memberMissionId: number): Promise<any | null> => {
  const conn = await pool.getConnection();
  try {
    const [result] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM member_mission WHERE id = ?;`,
      [memberMissionId]
    );
    if (result.length === 0) return null;
    return result[0];
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../../../db.config.js";

export const addUser = async (data: any): Promise<number | null> => {
  const conn = await pool.getConnection();

  try {
    const [confirm] = await pool.query<RowDataPacket[]>(
      `SELECT EXISTS(SELECT 1 FROM users WHERE email = ?) as isExistEmail;`,
      [data.email]
    );

    if (confirm[0]?.isExistEmail) {
      return null;
    }

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO users (name, email, password, phoneNum, nickname) VALUES (?, ?, ?, ?, ?);`,
      [data.name, data.email, data.password, data.phoneNum, data.nickname]
    );

    return result.insertId;
  } catch (err) {
    throw new Error(`오류가 발생했어요: ${err}`);
  } finally {
    conn.release();
  }
};

export const getUser = async (userId: number): Promise<any | null> => {
  const conn = await pool.getConnection();

  try {
    const [user] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM users WHERE id = ?;`,
      [userId]
    );

    if (user.length === 0) {
      return null;
    }

    return user[0];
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
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO member_mission (member_id, mission_id, mission_status) VALUES (?, ?, '진행중');`,
      [memberId, missionId]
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
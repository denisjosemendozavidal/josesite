/**
 * Helper functions for API routes.
 * Server-side only.
 */

import { query } from "./db.js";
import { readFile } from "fs/promises";
import path from "path";

const CEDULA_KEY = "Cédula de Identidad";

export async function getFinancialData(searchQuery) {
  const cedulaNum = Number(String(searchQuery).replace(/\D/g, "") || null);
  if (cedulaNum == null || Number.isNaN(cedulaNum)) {
    return { found: false, data: null };
  }
  const dataPath = path.join(process.cwd(), "Data", "data.json");
  const raw = await readFile(dataPath, "utf-8");
  const list = JSON.parse(raw);
  const record = Array.isArray(list)
    ? list.find((item) => item[CEDULA_KEY] === cedulaNum)
    : null;
  return { found: !!record, data: record ?? null };
}

export async function saveReview({ author, body, rating }) {
  // TODO: persist review (e.g. insert into DB); admin approval flow elsewhere
  await query("INSERT INTO reviews (author, body, rating) VALUES (?, ?, ?)", [author, body, rating]);
}

export async function getApprovedReviews() {
  // TODO: return only admin-approved reviews
  const rows = await query("SELECT * FROM reviews WHERE approved = 1 ORDER BY created_at DESC");
  return rows;
}

export async function getAnnouncements() {
  // TODO: fetch announcements from DB or CMS
  const rows = await query("SELECT * FROM announcements ORDER BY date DESC");
  return rows;
}

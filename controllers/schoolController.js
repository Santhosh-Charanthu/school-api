import pool from "../config/db.js";
import { validationResult } from "express-validator";

// Add School API
export const addSchool = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, address, latitude, longitude } = req.body;

  try {
    const [result] = await pool.query(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, address, latitude, longitude]
    );
    res.status(201).json({
      message: "School added successfully",
      schoolId: result.insertId,
    });
  } catch (error) {
    console.error("Error adding school:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// List Schools API
export const listSchools = async (req, res) => {
  const { lat, lng } = req.query;

  const latNum = parseFloat(lat);
  const lngNum = parseFloat(lng);

  if (isNaN(latNum) || isNaN(lngNum)) {
    return res
      .status(400)
      .json({ message: "Latitude and longitude must be valid numbers" });
  }

  try {
    const [schools] = await pool.query("SELECT * FROM schools");

    const sortedSchools = schools
      .map((school) => {
        const distance = Math.sqrt(
          Math.pow(school.latitude - latNum, 2) +
            Math.pow(school.longitude - lngNum, 2)
        );
        return { ...school, distance };
      })
      .sort((a, b) => a.distance - b.distance);

    res.json(sortedSchools);
  } catch (error) {
    console.error("Error listing schools:", error);
    res.status(500).json({ message: "Server error" });
  }
};

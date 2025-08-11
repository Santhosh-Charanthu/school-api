import express from "express";
import { body } from "express-validator";
import { addSchool, listSchools } from "../controllers/schoolController.js";

const router = express.Router();

// Add School
router.post(
  "/addSchool",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("address").notEmpty().withMessage("Address is required"),
    body("latitude").isFloat().withMessage("Latitude must be a number"),
    body("longitude").isFloat().withMessage("Longitude must be a number"),
  ],
  addSchool
);

// List Schools
router.get("/listSchools", listSchools);

export default router;

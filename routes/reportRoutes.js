const express = require("express");
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");
const Report = require("../models/Report");

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage });

// UPLOAD REPORT
router.post(
    "/upload",
    authMiddleware,
    upload.single("file"),
    async (req, res) => {
        try {
            const report = await Report.create({
                filename: req.file.originalname,
                filepath: req.file.path,
                userId: req.userId,
            });

            res.json({ message: "Report uploaded", report });
        } catch (err) {
            res.status(500).json({ message: "Upload failed" });
        }
    }
);

// GET USER REPORTS
router.get("/", authMiddleware, async (req, res) => {
    const reports = await Report.findAll({
        where: { userId: req.userId },
    });
    res.json(reports);
});

module.exports = router;

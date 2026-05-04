const express = require("express");
const router = express.Router();
const NotesController = require("../Controllers/NotesController");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const destinationPath = "./files";
        cb(null, destinationPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now();
        cb(null, uniqueSuffix + file.originalname);
    },
});

const upload = multer({
    storage: storage
});

// Routes
router.post("/upload", upload.single("file"), NotesController.uploadNote);
router.get("/getFiles", NotesController.getNote);
router.get("/getFiles/:id", NotesController.getNoteByID);
router.delete("/delete/:id", NotesController.deleteNote);

module.exports = router;  



// const express = require("express");
// const router = express.Router();
// const NotesController = require("../Controllers/NotesController");
// const multer = require("multer");
// const authMiddleware = require("../middleware/authMiddleware");

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         const destinationPath = "./files";
//         cb(null, destinationPath);
//     },
//     filename: function (req, file, cb) {
//         const uniqueSuffix = Date.now();
//         cb(null, uniqueSuffix + file.originalname);
//     },
// });

// const upload = multer({
//     storage: storage
// });

// // Routes

// router.post(
//   "/upload",
//   authMiddleware,
//   upload.single("file"),
//   NotesController.uploadNote
// );

// router.get(
//   "/getFiles",
//   authMiddleware,
//   NotesController.getNote
// );

// router.get(
//   "/getFiles/:id",
//   authMiddleware,
//   NotesController.getNoteByID
// );

// router.delete(
//   "/delete/:id",
//   authMiddleware,
//   NotesController.deleteNote
// );

// module.exports = router;
const express = require("express");

const {
    uploadFile,
    getProjectFiles,
    deleteFile
} = require("../controllers/fileController");

const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/middleWare");

const router = express.Router();

router.post(
    "/projects/:projectId/files",
    protect,
    upload.single("file"),
    uploadFile
);
// upload file
router.post(
    "/projects/:projectId/files",
    protect,
    upload.single("file"),
    uploadFile
);

// get files of project
router.get(
    "/projects/:projectId/files",
    protect,
    getProjectFiles
);

// delete file
router.delete(
    "/files/:fileId",
    protect,
    deleteFile
);
module.exports = router;
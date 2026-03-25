import express from "express";
import multer from "multer";
import {
  uploadChunk,
  mergeChunks,
  downloadFile
} from "../controllers/fileController.js";

const router = express.Router();

// store temp chunks before moving
const upload = multer({ dest: "uploads/temp" });

router.post("/upload-chunk", upload.single("chunk"), uploadChunk);
router.post("/merge", mergeChunks);
router.get("/download/:filename", downloadFile);

export default router;
import path from "path";
import { v4 as uuidv4 } from "uuid";

export const uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const fileId = uuidv4();

  res.json({
    fileId,
    fileName: req.file.filename,
    downloadUrl: `http://localhost:5000/api/files/download/${req.file.filename}`
  });
};

export const downloadFile = (req, res) => {
  const filePath = path.resolve("uploads", req.params.filename);
  res.download(filePath);
};
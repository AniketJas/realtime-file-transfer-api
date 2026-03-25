import path from "path";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

// 📦 Upload chunk
export const uploadChunk = (req, res) => {
  try {
    const { chunkIndex, fileName } = req.body;

    const chunkDir = path.join("uploads/chunks", fileName);

    // create folder if not exists
    if (!fs.existsSync(chunkDir)) {
      fs.mkdirSync(chunkDir, { recursive: true });
    }

    const chunkPath = path.join(chunkDir, `chunk_${chunkIndex}`);

    // move chunk from temp → proper folder
    fs.renameSync(req.file.path, chunkPath);

    res.json({ message: "Chunk uploaded successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Chunk upload failed" });
  }
};

export const mergeChunks = (req, res) => {
  try {
    const { fileName, totalChunks } = req.body;

    const chunkDir = path.join("uploads/chunks", fileName);
    const finalDir = "uploads/final";

    if (!fs.existsSync(finalDir)) {
      fs.mkdirSync(finalDir, { recursive: true });
    }

    const finalPath = path.join(finalDir, fileName);

    const writeStream = fs.createWriteStream(finalPath);

    for (let i = 0; i < totalChunks; i++) {
      const chunkPath = path.join(chunkDir, `chunk_${i}`);

      if (!fs.existsSync(chunkPath)) {
        throw new Error(`Missing chunk ${i}`);
      }

      const data = fs.readFileSync(chunkPath);
      writeStream.write(data);
    }

    writeStream.end();

    // OPTIONAL: cleanup chunks after merge
    fs.rmSync(chunkDir, { recursive: true, force: true });

    res.json({
      downloadUrl: `http://localhost:5000/api/files/download/${fileName}`
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Merge failed" });
  }
};

export const downloadFile = (req, res) => {
  try {
    const filePath = path.join("uploads/final", req.params.filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found" });
    }

    res.download(filePath);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Download failed" });
  }
};
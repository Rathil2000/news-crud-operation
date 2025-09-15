import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { 
  addArtwork, 
  getAllArtworks, 
  updateArtwork, 
  deleteArtwork 
} from "../controllers/artController.js";

const artworkRoutes = express.Router();

// Create artwork (admin only)
artworkRoutes.post("/", authMiddleware, upload.single("image"), addArtwork);

// Get all artworks (public or admin)
artworkRoutes.get("/", getAllArtworks);

// Update artwork by id (admin only)
artworkRoutes.put("/:id", authMiddleware, upload.single("image"), updateArtwork);

// Delete artwork by id (admin only)
artworkRoutes.delete("/:id", authMiddleware, deleteArtwork);

export default artworkRoutes;

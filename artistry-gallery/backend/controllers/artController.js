import Artwork from "../models/artModel.js";

// Add artwork
export const addArtwork = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    const artwork = new Artwork({
      title,
      description,
      price,
      imageUrl,
      created_by: req.admin.id,
    });

    await artwork.save();
    res.status(201).json(artwork);
  } catch (err) {
    res.status(500).json({ message: "Error adding artwork", err });
  }
};

// Get all artworks
export const getAllArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.find().populate("created_by", "username email");
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching artworks", err });
  }
};

// Update artwork
export const updateArtwork = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    const updateData = { title, description, price };

    // If a new image is uploaded
    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const artwork = await Artwork.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });

    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: "Error updating artwork", err });
  }
};

// Delete artwork
export const deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findByIdAndDelete(req.params.id);
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });

    res.json({ message: "Artwork deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting artwork", err });
  }
};

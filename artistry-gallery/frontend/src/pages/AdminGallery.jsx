import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import Cropper from "react-easy-crop";
import { FaTimes } from "react-icons/fa";
import 'react-toastify/dist/ReactToastify.css';
import "./AdminGallery.css";

export default function AdminGallery() {
  const [artworks, setArtworks] = useState([]);
  const [newArt, setNewArt] = useState({ title: "", description: "", price: "" });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [cropMode, setCropMode] = useState(false);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
    } else {
      fetchArtworks();
    }
  }, [token, navigate]);

  const fetchArtworks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/artworks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setArtworks(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch artworks");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this artwork?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/artworks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Artwork deleted!");
      fetchArtworks();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  // ✅ Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setCropMode(true);
    }
  };

  // ✅ Crop complete callback
  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  // ✅ Convert cropped area to blob
  const getCroppedImage = async () => {
    const image = new Image();
    image.src = imagePreview;
    await new Promise((resolve) => (image.onload = resolve));

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;

    ctx.drawImage(
      image,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob);
      }, "image/jpeg");
    });
  };

  // ✅ Submit new artwork
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let finalImage = imageFile;
      if (cropMode && croppedAreaPixels) {
        finalImage = await getCroppedImage();
      }

      const formData = new FormData();
      formData.append("title", newArt.title);
      formData.append("description", newArt.description);
      formData.append("price", newArt.price);
      formData.append("image", finalImage, "cropped.jpg");

      await axios.post("http://localhost:5000/api/artworks", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
      });

      toast.success("Artwork added!");
      setNewArt({ title: "", description: "", price: "" });
      setImageFile(null);
      setImagePreview(null);
      setCropMode(false);
      fetchArtworks();
    } catch (err) {
      console.error(err);
      toast.error("Upload failed!");
    }
  };

  return (
    <section className="gallery">
      <div className="admin-header">
        <h2>Admin Gallery</h2>
      </div>

      {/* ✅ Add Artwork Form */}
      <form className="add-art-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={newArt.title} onChange={(e) => setNewArt({ ...newArt, title: e.target.value })} required />
        <textarea placeholder="Description" value={newArt.description} onChange={(e) => setNewArt({ ...newArt, description: e.target.value })} required />
        <input type="number" placeholder="Price" value={newArt.price} onChange={(e) => setNewArt({ ...newArt, price: e.target.value })} required />

        <input type="file" accept="image/*" onChange={handleImageChange} />

        {/* ✅ Show Preview & Crop */}
        {imagePreview && cropMode && (
          <div className="crop-container">
            <Cropper
              image={imagePreview}
              crop={{ x: 0, y: 0 }}
              zoom={1}
              aspect={4 / 3}
              onCropComplete={onCropComplete}
            />
            <button type="button" onClick={() => setCropMode(false)}>Done Cropping</button>
          </div>
        )}

        {imagePreview && !cropMode && (
          <div className="preview">
            <img src={imagePreview} alt="Preview" />
            <button type="button" onClick={() => setCropMode(true)}>Re-Crop</button>
            <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}> <FaTimes /> Remove </button>
          </div>
        )}

        <button type="submit" className="add-btn">Add Artwork</button>
      </form>

      {/* ✅ Display Artworks */}
      <div className="gallery-grid">
        {artworks.map((art) => (
          <div key={art._id} className="art-card">
            <img src={`http://localhost:5000${art.imageUrl}`} alt={art.title} />
            <h3>{art.title}</h3>
            <p>{art.description}</p>
            <p className="price">${art.price}</p>
            <div className="admin-actions">
              <button onClick={() => handleDelete(art._id)} className="delete-btn">Delete</button>
              <button onClick={() => navigate(`/admin/gallery/edit/${art._id}`)} className="edit-btn">Edit</button>
            </div>
          </div>
        ))}
      </div>

      <ToastContainer />
    </section>
  );
}

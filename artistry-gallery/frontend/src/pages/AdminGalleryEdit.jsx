import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export default function AdminGalleryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", price: "" });
  const [image, setImage] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Fetch existing artwork details
    axios.get(`http://localhost:5000/api/artworks`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        const art = res.data.find(a => a._id === id);
        if (art) setForm({ title: art.title, description: art.description, price: art.price });
      })
      .catch(err => toast.error("Failed to fetch artwork"));
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("price", form.price);
    if (image) data.append("image", image);

    try {
      await axios.put(`http://localhost:5000/api/artworks/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Artwork updated!");
      setTimeout(() => navigate("/admin/gallery"), 1500);
    } catch (err) {
      toast.error("Update failed!");
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Artwork</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required />
        <textarea name="description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required />
        <input type="number" name="price" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit">Update Artwork</button>
      </form>
      <ToastContainer />
    </div>
  );
}

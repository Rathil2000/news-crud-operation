import { useEffect, useState } from "react";
import { getArtworks } from "../services/api.js";
import "./Gallery.css";
export default function Gallery() {
  const [artworks, setArtworks] = useState([]);

  useEffect(() => {
    getArtworks().then(setArtworks).catch(console.error);
  }, []);

  return (
    <section className="gallery">
      <h2>Our Collection</h2>
      <div className="gallery-grid">
        {artworks.map((art) => (
          <div key={art._id} className="art-card">
            <img src={`http://localhost:5000${art.imageUrl}`} alt={art.title} />
            <h3>{art.title}</h3>
            <p>{art.description}</p>
            <p className="price">${art.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

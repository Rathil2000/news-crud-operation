import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
});

// ✅ Public APIs
export const getArtworks = async () => {
  const res = await API.get("/artworks");
  return res.data;
};

// ✅ Admin APIs
export const adminLogin = async (data) => {
  const res = await API.post("/admin/login", data);
  console.log(res,22)
  return res.data;
};

export const addArtwork = async (data) => {
  const token = localStorage.getItem("token");
  const res = await API.post("/artworks", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

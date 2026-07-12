import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Fetch all blogs
export const fetchBlogs = () => API.get("/blogs");

// Fetch all projects
export const fetchProjects = () => API.get("/projects");

// Submit contact form
export const submitContact = (data) => API.post("/contact", data);

export default API;
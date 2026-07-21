import { create } from "axios";

// Create an Axios instance using your working backend port
const API = create({
  baseURL: "http://localhost:3001/api",
});

// Fetch all blogs
export const fetchBlogs = () => API.get("/blogs");

// Fetch all projects
export const fetchProjects = () => API.get("/projects");

// Submit contact form
export const submitContact = (data) => API.post("/contacts", data);

export default API;
// src/api/authApi.js
import axios from "axios";

const API_URL = 'http://localhost:5000/api'



export const loginUser = async (email, password) => {
    console.log(API_URL);
  const response = await axios.post(`${API_URL}/users/login`, {
    email,
    password,
  });
  return response.data; // { token, role, user }
};

import axios from "axios";

const API = "http://localhost:5000/api/habits";

const getToken = () => localStorage.getItem("token");

const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const getHabits = async () => {
  const res = await axios.get(API, config());
  return res.data;
};

export const createHabit = async (data) => {
  const res = await axios.post(API, data, config());
  return res.data;
};

export const completeHabit = async (id) => {
  const res = await axios.put(`${API}/${id}`, {}, config());
  return res.data;
};

export const deleteHabit = async (id) => {
  const res = await axios.delete(`${API}/${id}`, config());
  return res.data;
};
import axios from "axios";

const BASE_URL =
  "https://691f386fbb52a1db22c0f6b4.mockapi.io/api/react-class/users";

export const getUsers = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const createUser = async (data) => {
  const res = await axios.post(BASE_URL, data);
  console.log(data, "from form");
  return res.data;
};

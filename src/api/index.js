import axios from "axios";

const baseUrl = `http://localhost:9000/api`;

export async function getAll(url) {
  const { data } = await axios.get(`${baseUrl}/${url}`);

  return data.items;
}

export async function deleteById(url, id) {
  await axios.delete(`${baseUrl}/${url}/${id}`);
}

export async function add(url, { body }) {
  await axios.post(`${baseUrl}/${url}`, body);
}

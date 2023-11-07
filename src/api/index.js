import axios from "axios";

const baseUrl = `http://localhost:9000/api`;

export async function getAll(url) {
  const { data } = await axios.get(`${baseUrl}/${url}`);
  return data.items;
}

export async function getByID(url, { arg: id }) {
  const { data } = await axios.get(`${baseUrl}/${url}/${id}`);

  return data;
}

export async function getByGroepId([url, id]) {
  const { data } = await axios.get(`${baseUrl}/${url}/${id}/lesgevers`);

  return data;
}

export async function deleteById(url, { arg: id }) {
  await axios.delete(`${baseUrl}/${url}/${id}`);
}

export async function save(url, { arg: body }) {
  await axios.post(`${baseUrl}/${url}`, body);
}

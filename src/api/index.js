import axiosRoot from "axios";

const axios = axiosRoot.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers["Authorization"];
  }
};

export async function getAll(url) {
  const { data } = await axios.get(url);
  return data.items;
}

export async function getByID([url, id]) {
  const { data } = await axios.get(`${url}/${id}`);
  return data;
}

export async function getByGroepId([url, id, parameter]) {
  const { data } = await axios.get(`${url}/${id}/${parameter}`);

  return data;
}

export async function deleteById(url, { arg: id }) {
  await axios.delete(`${url}/${id}`);
}

export async function save(url, { arg: body }) {
  await axios.post(`${url}`, body);
}

export async function post(url, { arg: body }) {
  const { data } = await axios.post(`${url}`, body);
  return data;
}

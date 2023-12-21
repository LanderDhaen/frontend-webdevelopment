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

export async function getAllBasedOnID([url, id, parameter]) {
  const { data } = await axios.get(`${url}/${id}/${parameter}`);

  return data;
}

export async function deleteById(url, { arg: id }) {
  await axios.delete(`${url}/${id}`);
}

export const updateById = async (url, { arg: body }) => {
  const { id, ...values } = body;
  await axios.put(`${url}/${id}`, values);
};

export async function post(url, { arg: body }) {
  console.log(body);
  const { data } = await axios.post(`${url}`, body);
  return data;
}

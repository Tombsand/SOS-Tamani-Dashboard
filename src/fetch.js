import { API, handleAPI } from "./lib/menuFields";

const API_BACKEND = API()

const jsonHeaders = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

const buildErrorMessage = async (response) => {
  try {
    const data = await response.clone().json();
    return data?.error ?? data?.message ?? response.statusText;
  } catch (error) {
    return response.statusText || "An error has occurred";
  }
};

const request = async (path, { method = "GET", body, headers } = {}) => {
  const url = `${API_BACKEND}${path}`;
  const init = {
    method,
    body,
    headers: headers ?? (body instanceof FormData ? undefined : jsonHeaders),
  };

  const response = await fetch(url, init);

  if (!response.ok) {
    const message = await buildErrorMessage(response);
    throw new Error(message);
  }

  const data = await response.json();

  if (data?.success === false) {
    throw new Error(data?.error ?? "An error has occurred");
  }

  return data;
};

const bulkRequest = async (path, { method = "GET", body, headers } = {}, id) => {
  const api = handleAPI(id) 
  const url = `${api}${path}`;
  const init = {
    method,
    body,
    headers: headers ?? (body instanceof FormData ? undefined : jsonHeaders),
  };

  const response = await fetch(url, init);

  if (!response.ok) {
    const message = await buildErrorMessage(response);
    throw new Error(message);
  }

  const data = await response.json();

  if (data?.success === false) {
    throw new Error(data?.error ?? "An error has occurred");
  }

  return data;
};

export const getAllMenu = async () => request("/CRUD");

export const getDetailedMenu = async (kode) => request(`/CRUD/${kode}`);

export const addNewMenuDetail = async (body) =>
  request("/CRUD", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const addNewMenuImage = async (kode, image) =>
  request(`/image/${kode}`, {
    method: "POST",
    body: image,
  });

export const addBulkMenuImage = async (kode, image, id) =>
  bulkRequest(`/image/${kode}`, {
    method: "POST",
    body: image,
  }, id);

export const deleteMenu = async (kode) =>
  request(`/CRUD/${kode}`, {
    method: "DELETE",
  });

import { request } from "./http";

export const ProductsAPI = {
  list() {
    return request("/products");
  },
  getById(id) {
    return request(`/products/${id}`);
  },
  create(payload) {
    return request("/products", { method: "POST", body: payload });
  },
  update(id, payload) {
    return request(`/products/${id}`, { method: "PUT", body: payload });
  },
  remove(id) {
    return request(`/products/${id}`, { method: "DELETE" });
  }
};

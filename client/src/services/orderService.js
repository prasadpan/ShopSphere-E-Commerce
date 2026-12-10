import api from "./api";

export const createOrder = (orderData) => {
  return api.post("/orders", orderData);
};

export const getMyOrders = () => {
  return api.get("/orders/my-orders");
};

export const getAllOrders = () => {
  return api.get("/orders");
};

export const updateOrderStatus = (id, status) => {
  return api.put(`/orders/${id}`, { status });
};

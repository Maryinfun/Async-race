import { baseValue } from "../assets/baseValue";
import { CarIdentifier } from "../types/types";

export const allCarsInGarage = async (
  url: string,
  page?: number,
  limit?: number
): Promise<CarIdentifier[]> => {
  const path = page
    ? `${url}/garage?_page=${page}&_limit=${limit}`
    : `${url}/garage`;
  const response = await fetch(path);
  const data = await response.json();
  return data;
};

export const removeCarFromGarage = async (id: number): Promise<void> => {
  await fetch(`${baseValue.baseURL}/garage/${id}`, { method: "DELETE" });
  await fetch(`${baseValue.baseURL}/winners/${id}`, { method: "DELETE" });
};

export const createCar = async (
  url: string,
  name: string,
  color: string
): Promise<void> => {
  const serverReply = await fetch(`${url}/garage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      color,
    }),
  });
};

export const updateCar = async (
  name: string,
  color: string,
  id: number
): Promise<void> => {
  await fetch(`${baseValue.baseURL}/garage/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        name,
        color
    })
  });
};

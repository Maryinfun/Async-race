import { baseValue } from "../assets/baseValue";
import { CarIdentifier } from "../types/types";

export interface CarsData {
  data: CarIdentifier[];
  carsCounter: string | null;
}
export const getCar = async (id: number): Promise<CarIdentifier[]> => {
    const response = await fetch(`${baseValue.baseURL}/garage/${id}`)
const data: CarIdentifier[] = await response.json();
return data; 
}
export const allCarsInGarage = async (
  //   url: string,
  page?: number,
  limit?: number
): Promise<CarsData> => {
  const path = page
    ? `${baseValue.baseURL}/garage?_page=${page}&_limit=${limit}`
    : `${baseValue.baseURL}/garage`;
  const response = await fetch(path);
  const data: CarIdentifier[] = await response.json();
  const carsCounter: string | null = response.headers.get("X-Total-Count");
  return { data, carsCounter };
};

export const removeCarFromGarage = async (id: number): Promise<void> => {
  await fetch(`${baseValue.baseURL}/garage/${id}`, { method: "DELETE" });
  await fetch(`${baseValue.baseURL}/winners/${id}`, { method: "DELETE" });
};

export const createCar = async (
  //   url: string,
  name: string,
  color: string
): Promise<void> => {
  const serverReply = await fetch(`${baseValue.baseURL}/garage`, {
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
      color,
    }),
  });
};

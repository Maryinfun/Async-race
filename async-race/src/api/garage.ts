import { CarIdentifier } from "src/types/types";

export const allCarsInGarage = async(url: string, page?: number, limit?: number):Promise<CarIdentifier[]> => {
    const path = page ? `${url}/garage?_page=${page}&_limit=${limit}` : `${url}/garage`
    const response = await fetch(path);
    const data = await response.json();
    return data;
}
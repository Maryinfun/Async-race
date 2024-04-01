import { CarRaceProfile } from "../types/types";
import { baseValue } from "../assets/baseValue";

export const startStopEngine = async (
  id: number,
  status: "started" | "stopped"
): Promise<CarRaceProfile> => {
  const response = await fetch(
    `${baseValue.baseURL}/engine?id=${id}&status=${status}`,
    { method: "PATCH" }
  );
  const data: CarRaceProfile = await response.json();
  return data;
};

export const drivingStatus = async (id: number): Promise<{ success: true }> => {
  const response = await fetch(
    `${baseValue.baseURL}/engine?id=${id}&status=drive`,
    { method: "PATCH" }
  );
  const data = await response.json();
  return data;
};

import { baseValue } from "../assets/baseValue";
import { WinnersIdentifier } from "../types/types";

interface WinnersData {
  data: WinnersIdentifier[];
  winnersCounter: string | null;
}
export const allWinners = async (
  page?: number,
  limit?: number
): Promise<WinnersData> => {
  const path = page
    ? `${baseValue.baseURL}/winners?_page=${page}&_limit=${limit}`
    : `${baseValue.baseURL}/winners`;
  const response = await fetch(path);
  const data: WinnersIdentifier[] = await response.json();
  const winnersCounter: string | null = response.headers.get("X-Total-Count");
  return { data, winnersCounter };
};

export const createWinner = async (
  id: number,
  wins: number,
  time: number
): Promise<void> => {
  await fetch(`${baseValue.baseURL}/winners`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id,
      wins,
      time,
    }),
  });
};

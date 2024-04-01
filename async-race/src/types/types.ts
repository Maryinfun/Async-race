export type CarIdentifier = {
  id: number;
  name: string;
  color: string;
};

export type CarRaceProfile = {
  velocity: number;
  distance: number;
};

export type racingCarParams = {
  id: number;
  name: string;
  time: number;
} | null;

export interface IBaseValue {
  idUpdated: string;
  iconCar: string;
  baseURL: string;
  carsList: string[];
  carsModelList: string[];
  chooseName: () => string;
  chooseColor: () => string;
  //   checkNextBtnDis: () => boolean;
  tracksPerPage: number;
  currentPagesNumber: number;
  winnersPerPage: number;
  currentWinnersPagesNumber: number;
  raceRecord: racingCarParams;
  animation: { id: number; carAnimation: Animation }[];
  raceProgress: boolean;
  sortWay: string;
  carsCounter: number;
  carList: HTMLElement | HTMLButtonElement | HTMLInputElement | null;
  control: HTMLElement | HTMLButtonElement | HTMLInputElement | null;
  paginationButtonsValue: boolean[];
  paginationSaveValue: boolean[];
}

export type WinnersIdentifier = {
  id: number;
  wins: number;
  time: number;
};

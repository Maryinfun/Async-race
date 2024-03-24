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
        animation: Animation;
    }
    
    export interface IBaseValue {
        idUpdated: string;
        iconCar: string;
        baseURL: string;
        carsList: string[];
        carsModelList: string[];
        chooseName: () => string;
        chooseColor: () => string;
        currentPagesNumber: string;
        currentWinnersPagesNumber: string;
        raceRecord: racingCarParams[];
        winnersInfo: boolean;
        sortWay: string;
        carsCounter: number;
    }
    
    export type Winners = {
        id: number;
        wins: number;
        time: number;
    }
import { UiComponents } from "../components/uiComponents";
import { allWinners } from "../api/winners";
import WinnersTableHeader from "../components/control/winnersTableHeader";
// import Winner from "../components/winnersList/winner";

import "./winnersPage.scss";
import { CarIdentifier, WinnersIdentifier } from "../types/types";
import { CarsData, allCarsInGarage, getCar } from "../api/garage";
import { baseValue } from "../assets/baseValue";

class MainWinnersPage {
  uiComponents: UiComponents;
  body: HTMLElement;
  //   winner: Winner;

  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
    // this.winner = new Winner();
  }

  getTitle(winners = 0, page = 1) {
    const wrapper: HTMLElement = this.uiComponents.createElement(
      "div",
      "main__wrapper"
    );
    const title: HTMLElement = this.uiComponents.createElement(
      "h1",
      "main__title",
      undefined,
      undefined,
      `WINNERS (${winners})`
    );
    const pagesNumber: HTMLElement = this.uiComponents.createElement(
      "h2",
      "main__pages-number",
      undefined,
      undefined,
      `Page #${page}`
    );

    const table: HTMLElement = this.uiComponents.createElement(
      "div",
      "main__table"
    );

    const tableColumnNames: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__column-names"
    );
    const number: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__number",
      undefined,
      undefined,
      "Number"
    );
    const car: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__car",
      undefined,
      undefined,
      "Car"
    );
    const name: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__name",
      undefined,
      undefined,
      "Name"
    );
    const wins: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__wins",
      undefined,
      undefined,
      "Wins"
    );
    const bestTime: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__best-times",
      undefined,
      undefined,
      "Best time (seconds)"
    );
    tableColumnNames.append(number, car, name, wins, bestTime);

    table.append(tableColumnNames);
    wrapper.append(title, pagesNumber, table);
    return wrapper;
  }

  async updateWinnersData() {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    if (main.childNodes.length) {
      main.innerHTML = "";
    }
    const carsData: CarIdentifier[] = (await allCarsInGarage()).data;
    const winnersData = await allWinners(
      baseValue.currentWinnersPagesNumber,
      baseValue.winnersPerPage
    );
    const winners: WinnersIdentifier[] = winnersData.data;
    const winnersCounter: number = winnersData.winnersCounter
      ? +winnersData.winnersCounter
      : 0;
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;
    const nextButton: HTMLButtonElement = document.querySelector(
      ".to-next-page-button"
    ) as HTMLButtonElement;
    prevButton.disabled =
      baseValue.currentWinnersPagesNumber === 1 ? true : false;
    if (
      baseValue.currentWinnersPagesNumber * baseValue.winnersPerPage <
      winnersCounter
    ) {
      nextButton.disabled = false;
    } else {
      nextButton.disabled = true;
    }

    // tableDataPositions:HTMLElement =

    const tableDataWrapper: HTMLElement = this.uiComponents.createElement(
      "div",
      "table__data-wrapper"
    );

    winners.forEach((winner, index) => {
      const posNumber: HTMLElement = this.uiComponents.createElement(
        "div",
        "table__pos"
      );
      posNumber.innerText = `${(baseValue.currentWinnersPagesNumber - 1) * baseValue.winnersPerPage + index + 1}`;

      const winnerWrap: HTMLElement = this.uiComponents.createElement(
        "div",
        "winner__wrap"
      );

      const [winnerCar]: CarIdentifier[] = carsData.filter(
        (car) => car.id === winner.id
      );
      const carIcon: HTMLElement = this.uiComponents.createElement(
        "div",
        "winner__car"
      );
      carIcon.innerHTML = baseValue.iconCar;
      const carName: HTMLElement = this.uiComponents.createElement(
        "div",
        "winner__name",
        undefined,
        undefined,
        `${winnerCar.name}`
      );
      const carWins: HTMLElement = this.uiComponents.createElement(
        "div",
        "winner__wins",
        undefined,
        undefined,
        `${winner.wins}`
      );
      const carWinTime: HTMLElement = this.uiComponents.createElement(
        "div",
        "winner__time",
        undefined,
        undefined,
        `${winner.time}`
      );

      winnerWrap.append(posNumber, carIcon, carName, carWins, carWinTime);

      tableDataWrapper.append(winnerWrap);
      (
        winnerWrap.children[1].children[0].children[2]
          .children[0] as HTMLElement
      ).style.fill = winnerCar.color;
    });

    main.append(
      this.getTitle(winnersCounter, baseValue.currentWinnersPagesNumber),
      tableDataWrapper
    );
    return main;
  }
}

export default MainWinnersPage;

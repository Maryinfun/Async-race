import { baseValue } from "../../../assets/baseValue";
import { UiComponents } from "../../uiComponents";
import "./footer.scss";
import MainGaragePage from "../../../pages/garagePage";
import MainWinnersPage from "../../../pages/winnersPage";

class Footer {
  uiComponents: UiComponents;

  constructor() {
    this.uiComponents = new UiComponents();
  }

  async pressNextBtn() {
    const winnerPageActive = (
      document.querySelector(".to-winners-button") as HTMLButtonElement
    ).disabled;
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;

    if (winnerPageActive) {
      baseValue.currentWinnersPagesNumber += 1;
      const winnerPage = new MainWinnersPage();

      try {
        await winnerPage.updateWinnersData();
      } catch (error) {
        console.log((error as Error).message);
      }
      if (
        baseValue.currentWinnersPagesNumber * baseValue.winnersPerPage >
        baseValue.winnersPerPage
      ) {
        prevButton.disabled = false;
      }
    } else {
      baseValue.currentPagesNumber += 1;
      const garagePage = new MainGaragePage();

      try {
        await garagePage.updateCarList();
      } catch (error) {
        console.log((error as Error).message);
      }
      if (
        baseValue.currentPagesNumber * baseValue.tracksPerPage >
        baseValue.tracksPerPage
      ) {
        prevButton.disabled = false;
      }
    }
  }

  async pressPrevBtn() {
    const winnerPageActive = (
      document.querySelector(".to-winners-button") as HTMLButtonElement
    ).disabled;
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;

    if (winnerPageActive) {
      const winnerPage = new MainWinnersPage();
      baseValue.currentWinnersPagesNumber -= 1;
      if (baseValue.currentWinnersPagesNumber === 1) {
        prevButton.disabled = true;
      } else {
        prevButton.disabled = false;
      }
      try {
        await winnerPage.updateWinnersData();
      } catch (error) {
        console.log((error as Error).message);
      }
    } else {
      const garagePage = new MainGaragePage();

      baseValue.currentPagesNumber -= 1;
      if (baseValue.currentPagesNumber === 1) {
        prevButton.disabled = true;
      } else {
        prevButton.disabled = false;
      }
      try {
        await garagePage.updateCarList();
      } catch (error) {
        console.log((error as Error).message);
      }
    }
  }

  render(body: HTMLElement) {
    console.log(baseValue.carsCounter);
    const footer: HTMLElement = this.uiComponents.createElement(
      "section",
      "footer"
    );
    const prevButton: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "to-previous-page-button",
      true,
      () => {
        this.pressPrevBtn();
      },
      "Previous"
    ) as HTMLButtonElement;
    const nextButton: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "to-next-page-button",
      true,
      () => {
        this.pressNextBtn();
      },
      "Next"
    ) as HTMLButtonElement;
    footer.append(prevButton, nextButton);
    body.append(footer);
  }
}

export default Footer;

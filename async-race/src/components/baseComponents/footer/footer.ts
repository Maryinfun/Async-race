import { baseValue } from "../../../assets/baseValue";
import { UiComponents } from "../../uiComponents";
import "./footer.scss";
import MainGaragePage from "../../../pages/garagePage";

class Footer {
  uiComponents: UiComponents;

  constructor() {
    this.uiComponents = new UiComponents();
  }

  async pressNextBtn() {
    baseValue.currentPagesNumber += 1;
    const garagePage = new MainGaragePage();
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;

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

  async pressPrevBtn() {
    const garagePage = new MainGaragePage();

    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;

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

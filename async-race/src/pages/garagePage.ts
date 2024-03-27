import { UiComponents } from "../components/uiComponents";
import "./garagePage.scss";
import CarsList from "../components/carsList/carsList";
import Control from "../components/control/control";
import { removeCarFromGarage } from "../api/garage";

class MainGaragePage {
  uiComponents: UiComponents;
  body: HTMLElement;
  carsList: CarsList;
  control: Control;
  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
    this.carsList = new CarsList();
    this.control = new Control();
  }

  async updateCarList() {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    const carListWrapper: HTMLElement | null =
      document.querySelector(".car-list__wrapper");
    carListWrapper?.remove();
    main.append(await this.carsList.render());
  }

  async render(body: HTMLElement) {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    main.append(this.control.render(), await this.carsList.render());
  }

}

export default MainGaragePage;

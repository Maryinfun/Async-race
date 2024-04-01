import { UiComponents } from "../components/uiComponents";
import "./garagePage.scss";
import CarsList from "../components/carsList/carsList";
import Control from "../components/control/control";
import { baseValue } from "../assets/baseValue";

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
    baseValue.carList = await this.carsList.render();
    main.append(baseValue.carList);
  }

  async render() {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    baseValue.carList = await this.carsList.render();
    baseValue.control = this.control.render();
    main.append(this.control.render(), baseValue.carList);
  }
}

export default MainGaragePage;

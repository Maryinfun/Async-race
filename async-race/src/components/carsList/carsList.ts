import { allCarsInGarage } from "../../api/garage";
import { UiComponents } from "../uiComponents";
import { baseValue } from "../../assets/baseValue";

class CarsList {
  uiComponents: UiComponents;
  constructor() {
    this.uiComponents = new UiComponents();
  }

  async render() {
    const wrapper = this.uiComponents.createElement("div", "car-list__wrapper");
    const cars = await allCarsInGarage(baseValue.baseURL);

    const title = this.uiComponents.createElement(
      "h1",
      "main__title",
      undefined,
      undefined,
      `GARAGE(${cars.length})`
    );
    const pagesNumber = this.uiComponents.createElement(
      "h2",
      "main__pages-number",
      undefined,
      undefined,
      "Page #1"
    );
    const carsWrapper = this.uiComponents.createElement("div", "cars__wrapper");
    cars.forEach((car) => {
      const carModel = this.uiComponents.createElement(
        "h3",
        "car",
        undefined,
        undefined,
        `${car.name}`
      );
      carsWrapper.append(carModel);
    });
    wrapper.append(title, pagesNumber, carsWrapper);
    return wrapper;
  }
}
export default CarsList;

import MainGaragePage from "../../pages/garagePage";
import { removeCarFromGarage } from "../../api/garage";
import { baseValue } from "../../assets/baseValue";
import { UiComponents } from "../uiComponents";

class CarTrack {
  uiComponents: UiComponents;
  constructor() {
    this.uiComponents = new UiComponents();
  }

  renderTrack(
    id: number,
    carColor: string,
    carFirstName: string,
    carLastName?: string
  ): HTMLElement {
    const trackWrapper: HTMLElement = this.uiComponents.createElement(
      "div",
      "track__wrapper"
    );
    const raceTrack: HTMLElement = this.uiComponents.createElement(
      "div",
      "race-track",
      undefined,
      undefined,
      "",
      "",
      `${id}`
    );
    const carFullName: string = carLastName
      ? `${carFirstName} ${carLastName}`
      : carFirstName;
    const car: HTMLElement = this.uiComponents.createElement(
      "div",
      "car-image"
    ) as HTMLElement;
    const btnGo: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "race-track__button  btnGo",
      false,
      undefined,
      "A"
    ) as HTMLButtonElement;
    const btnStop: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "race-track__button  btnStop",
      true,
      undefined,
      "B"
    ) as HTMLButtonElement;
    const btnSelect: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "race-track__button  btnSelect",
      false,
      undefined,
      "Select"
    ) as HTMLButtonElement;
    const btnRemove: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "race-track__button  btnRemove",
      false,
      () => {
        console.log(id);
      },
      "Remove"
    ) as HTMLButtonElement;
    const fullNameTable: HTMLElement = this.uiComponents.createElement(
      "span",
      "race-track__full-name-table",
      undefined,
      undefined,
      `${carFullName}`
    ) as HTMLElement;
    const flag: HTMLElement = this.uiComponents.createElement(
      "span",
      "race-track__finishFlag",
      undefined,
      undefined,
      String.fromCharCode(9873)
    );

    car.innerHTML = baseValue.iconCar;
    raceTrack.append(btnGo, btnStop, btnSelect, btnRemove, fullNameTable, car);
    car.append(flag);

    trackWrapper.append(raceTrack);
    (
      raceTrack.children[5].children[0].children[2].children[0] as HTMLElement
    ).style.fill = carColor;

    return trackWrapper;
  }
}
export default CarTrack;

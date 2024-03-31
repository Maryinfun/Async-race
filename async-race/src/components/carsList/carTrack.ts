import MainGaragePage from "../../pages/garagePage";
import { removeCarFromGarage } from "../../api/garage";
import { baseValue } from "../../assets/baseValue";
import { UiComponents } from "../uiComponents";
import MainWinnersPage from "../../pages/winnersPage";

class CarTrack {
  uiComponents: UiComponents;
  constructor() {
    this.uiComponents = new UiComponents();
  }

  async pressRemoveBtn(id: number) {
    const garagePage = new MainGaragePage();
    try {
      await removeCarFromGarage(id);
      garagePage.updateCarList();
    } catch (error) {
      console.log((error as Error).message);
    }
  }

  pressSelectBtn(id: number, name: string, color: string) {
    const updateBlock = document.querySelector(".car-updating-block");
    updateBlock?.setAttribute("idForUpdate", `${id}`);
    updateBlock?.childNodes.forEach((child) => {
      (child as HTMLInputElement).disabled = false;
    });
    (updateBlock?.childNodes[0] as HTMLInputElement).value = name;
    (updateBlock?.childNodes[1] as HTMLInputElement).value = color;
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
      () => {
        this.pressSelectBtn(id, carFirstName, carColor);
      },
      "Select"
    ) as HTMLButtonElement;
    const btnRemove: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "race-track__button  btnRemove",
      false,
      () => {
        this.pressRemoveBtn(id);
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

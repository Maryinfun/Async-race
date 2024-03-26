import "./button.scss";
import { baseValue } from "../../assets/baseValue";
import { clickRemoveButton } from "../../components/baseComponents/main/main";

export class UiComponents {
  createElement(
    tag: string,
    className: string,
    disabled?: boolean,
    callback?: () => void,

    innerMessage?: string,
    inputType?: string,
    idData?: string
  ): HTMLElement {
    const element: HTMLElement | HTMLButtonElement | HTMLInputElement =
      document.createElement(`${tag}`);
    element.className = className ? `${tag} ${className}` : `${tag}`;
    if (disabled) {
      (element as HTMLButtonElement).disabled = true;
    }
    callback
      ? (element as HTMLButtonElement).addEventListener("click", () =>
          callback()
        )
      : undefined;

    if (innerMessage) {
      element.innerText = innerMessage;
    }
    if (inputType) {
      (element as HTMLInputElement).type = inputType;
    }
    if (idData) {
      element.id = idData;
    }
    return element;
  }

  createTrack(
    id: number,
    carColor: string,
    carFirstName: string,
    carLastName?: string
  ): HTMLElement {
    const trackWrapper: HTMLElement = this.createElement(
      "div",
      "track__wrapper"
    );
    const raceTrack: HTMLElement = this.createElement(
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
    const car: HTMLElement = this.createElement(
      "div",
      "car-image"
    ) as HTMLElement;
    const btnGo: HTMLButtonElement = this.createElement(
      "button",
      "race-track__button  btnGo",
      false,
      undefined,
      "A"
    ) as HTMLButtonElement;
    const btnStop: HTMLButtonElement = this.createElement(
      "button",
      "race-track__button  btnStop",
      true,
      undefined,
      "B"
    ) as HTMLButtonElement;
    const btnSelect: HTMLButtonElement = this.createElement(
      "button",
      "race-track__button  btnSelect",
      false,
      undefined,
      "Select"
    ) as HTMLButtonElement;
    const btnRemove: HTMLButtonElement = this.createElement(
      "button",
      "race-track__button  btnRemove",
      false,
      clickRemoveButton,
      "Remove"
    ) as HTMLButtonElement;
    const fullNameTable: HTMLElement = this.createElement(
      "span",
      "race-track__full-name-table",
      undefined,
      undefined,
      `${carFullName}`
    ) as HTMLElement;
    const flag: HTMLElement = this.createElement(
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

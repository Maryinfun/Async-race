import { UiComponents } from "../components/uiComponents";
import './garagePage.scss'

class MainGaragePage {
  uiComponents: UiComponents;
  body: HTMLElement;
  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
  }

  render(body: HTMLElement) {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    const controlWrapper = this.uiComponents.createElement(
      "div",
      "main__control-wrapper"
    );
    const carCreatingBlock = this.uiComponents.createElement(
      "div",
      "car-creating-block"
    );
    const carNameInput = this.uiComponents.createElement(
      "input",
      "car-creating-block__car-name",
      undefined,
      undefined,
      "",
      "text"
    );
    const carColorInput = this.uiComponents.createElement(
      "input",
      "car-creating-block__car-color",
      undefined,
      undefined,
      "",
      "color"
    );
    const createButton = this.uiComponents.createElement(
      "button",
      "car-creating-block__create-button",
      true,
      undefined,
      "create"
    );

    const carUpdatingBlock = this.uiComponents.createElement(
      "div",
      "car-updating-block"
    );
    const carNameUpdate = this.uiComponents.createElement(
      "input",
      "car-updating-block__car-name",
      true,
      undefined,
      "",
      "text"
    );
    const carColorUpdate = this.uiComponents.createElement(
      "input",
      "car-updating-block__car-color",
      true,
      undefined,
      "",
      "color"
    );
    const updateButton = this.uiComponents.createElement(
      "button",
      "car-updating-block__update-button",
      true,
      undefined,
      "update"
    );

    const controlBlock = this.uiComponents.createElement(
      "div",
      "control-panel-block"
    );
    const raceButton = this.uiComponents.createElement(
      "button",
      "control-panel-block__race-button",
      false,
      undefined,
      "race"
    );
    const resetButton = this.uiComponents.createElement(
      "button",
      "control-panel-block__reset-button",
      false,
      undefined,
      "reset"
    );
    const generateCarsButton = this.uiComponents.createElement(
      "button",
      "control-panel-block__generate-button",
      false,
      undefined,
      "generate"
    );
    const title = this.uiComponents.createElement('h1', 'main__title', undefined, undefined, 'GARAGE(4)')
    const pagesNumber = this.uiComponents.createElement('h2', 'main__pages-number', undefined, undefined, 'Page #1')

    // const trackWrapper: HTMLElement = document.querySelector(
    //   ".main__track-wrapper"
    // ) as HTMLElement;
    carCreatingBlock.append(carNameInput, carColorInput, createButton);
    carUpdatingBlock.append(carNameUpdate, carColorUpdate, updateButton);
    controlBlock.append(raceButton, resetButton, generateCarsButton);
    controlWrapper.append(carCreatingBlock, carUpdatingBlock, controlBlock);
    main.append(controlWrapper, title, pagesNumber)
    return [controlWrapper, title, pagesNumber];
  }
}

export default MainGaragePage;
// export const trackDrawer = (
//   id: number,
//   carColor: string,
//   carMake: string,

//   carModel?: string
// ): void => {
//   const main = new UiComponents();
//   const wrapper = new UiComponents();

//   const trackWrapper: HTMLElement = document.querySelector(
//     ".trackWrapper"
//   ) as HTMLElement;
//   const raceTrack: HTMLElement = addHtmlElement(
//     "div",
//     "race-track",
//     "",
//     "",
//     `${id}`
//   );
//   const carFullName: string = carModel ? `${carMake} ${carModel}` : carMake;
//   const car: HTMLOrSVGImageElement = addHtmlElement(
//     "div",
//     "car-image"
//   ) as HTMLOrSVGImageElement;
//   const btnStop: HTMLButtonElement = addHtmlElement(
//     "button",
//     "race-track__button  btnStop",
//     "STOP"
//   ) as HTMLButtonElement;

//   car.innerHTML = baseValue.iconCar;

//   raceTrack.appendChild(
//     addHtmlElement("button", "race-track__button btnStart", "GO")
//   );
//   raceTrack.appendChild(btnStop);
//   btnStop.disabled = true;
//   raceTrack.appendChild(
//     addHtmlElement("button", "race-track__button btnSelect", "Select")
//   );
//   raceTrack.appendChild(
//     addHtmlElement("button", "race-track__button btnRemove", "Remove")
//   );
//   raceTrack.appendChild(
//     addHtmlElement("span", "race-track__car-fullName", `${carFullName}`)
//   );
//   raceTrack.appendChild(car);
//   car.appendChild(
//     addHtmlElement("span", "race-track__finishFlag", String.fromCharCode(9873))
//   );

//   trackWrapper.appendChild(raceTrack);
//   (
//     raceTrack.children[5].children[0].children[2].children[0] as HTMLElement
//   ).style.fill = carColor;
// };

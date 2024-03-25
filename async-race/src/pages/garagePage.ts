import { UiComponents } from "../components/uiComponents";
import "./garagePage.scss";
import CarsList from "../components/carsList/carsList";

class MainGaragePage {
  uiComponents: UiComponents;
  body: HTMLElement;
  carsList: CarsList;
  constructor() {
    this.uiComponents = new UiComponents();
    this.body = document.body;
    this.carsList = new CarsList();
  }

  async updatePage() {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;
    const carListWrapper: HTMLElement | null =
      document.querySelector(".car-list__wrapper");
    carListWrapper?.remove();
    main.append(await this.carsList.render());
  }

  async render(body: HTMLElement) {
    const main: HTMLElement = document.querySelector(".main") as HTMLElement;

    main.addEventListener("click", () => this.updatePage());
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
    // const title = this.uiComponents.createElement('h1', 'main__title', undefined, undefined, 'GARAGE(4)')
    // const pagesNumber = this.uiComponents.createElement('h2', 'main__pages-number', undefined, undefined, 'Page #1')

    // const trackWrapper: HTMLElement = document.querySelector(
    //   ".main__track-wrapper"
    // ) as HTMLElement;
    carCreatingBlock.append(carNameInput, carColorInput, createButton);
    carUpdatingBlock.append(carNameUpdate, carColorUpdate, updateButton);
    controlBlock.append(raceButton, resetButton, generateCarsButton);
    controlWrapper.append(carCreatingBlock, carUpdatingBlock, controlBlock);
    main.append(controlWrapper, await this.carsList.render());
    // body.append(main)
    return [controlWrapper];
  }
}

export default MainGaragePage;

import { allCarsInGarage, createCar, updateCar } from "../../api/garage";
import { UiComponents } from "../uiComponents";
import { baseValue } from "../../assets/baseValue";
import MainGaragePage from "../../pages/garagePage";

class Control {
  uiComponents: UiComponents;
  constructor() {
    this.uiComponents = new UiComponents();
  }

  async pressCreateBtn(name: string, color: string) {
    const garagePage = new MainGaragePage();
    try {
      await createCar(name, color);
      garagePage.updateCarList();
    } catch (error) {
      console.log((error as Error).message);
    }
  }

  async pressUpdateBtn(name: string, color: string, id: number) {
    const garagePage = new MainGaragePage();
    try {
      await updateCar(name, color, id);
      garagePage.updateCarList();
    } catch (error) {
      console.log((error as Error).message);
    }
  }

  async pressGenerateBtn() {
    const garagePage = new MainGaragePage();
    try {
      const carGenerateNumber: number = 5;
      for (let i = 0; i < carGenerateNumber; i++) {
        await createCar(baseValue.chooseName(), baseValue.chooseColor());
      }
      garagePage.updateCarList();

    } catch (error) {
      console.log((error as Error).message);
    }
  }

  render() {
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
      false,
      () => {
        this.pressCreateBtn(
          (carNameInput as HTMLInputElement).value,
          (carColorInput as HTMLInputElement).value
        );
      },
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
      () => {
        const idForUpdate: string | null =
          carUpdatingBlock.getAttribute("idforupdate");

        this.pressUpdateBtn(
          (carNameUpdate as HTMLInputElement).value,
          (carColorUpdate as HTMLInputElement).value,
          idForUpdate ? +idForUpdate : 0
        );

        carUpdatingBlock.childNodes.forEach((child) => {
          (child as HTMLInputElement).disabled = true;
        });
      },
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
      () => {
        this.pressGenerateBtn()
      },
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
    return controlWrapper;
  }
}
export default Control;

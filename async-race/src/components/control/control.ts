import { allCarsInGarage, createCar, updateCar } from "../../api/garage";
import { UiComponents } from "../uiComponents";
import { baseValue } from "../../assets/baseValue";
import MainGaragePage from "../../pages/garagePage";
import CarTrack from "../carsList/carTrack";

class Control {
  uiComponents: UiComponents;
  carTrack: CarTrack;

  constructor() {
    this.uiComponents = new UiComponents();
    this.carTrack = new CarTrack();
  }

  async pressRaceBtn(
    createButton: HTMLButtonElement,
    updateButton: HTMLButtonElement,
    generateCarsButton: HTMLButtonElement,
    raceButton: HTMLButtonElement,
    resetButton: HTMLButtonElement
  ) {
    const winnersButton: HTMLButtonElement = document.querySelector(
      ".to-winners-button"
    ) as HTMLButtonElement;
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;
    const nextButton: HTMLButtonElement = document.querySelector(
      ".to-next-page-button"
    ) as HTMLButtonElement;

    baseValue.paginationSaveValue = [prevButton.disabled, nextButton.disabled];
    winnersButton.disabled = true;
    prevButton.disabled = true;
    nextButton.disabled = true;
    createButton.disabled = true;
    updateButton.disabled = true;
    generateCarsButton.disabled = true;
    raceButton.disabled = true;
    resetButton.disabled = true;
    baseValue.raceProgress = true;

    const raceTracks: NodeListOf<Element> =
      document.querySelectorAll(".race-track");
    const promises = [...raceTracks].map((raceTrack) =>
      this.carTrack.startRace(+raceTrack.id)
    );
    await Promise.all(promises);
    resetButton.disabled = false;
    winnersButton.disabled = false;
  }

  async pressResetBtn(
    createButton: HTMLButtonElement,
    generateCarsButton: HTMLButtonElement,
    raceButton: HTMLButtonElement,
    resetButton: HTMLButtonElement
  ) {
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;
    const nextButton: HTMLButtonElement = document.querySelector(
      ".to-next-page-button"
    ) as HTMLButtonElement;
    raceButton.disabled = true;
    resetButton.disabled = true;
    baseValue.raceProgress = false;
    baseValue.raceRecord = null;
    const raceTracks: NodeListOf<Element> =
      document.querySelectorAll(".race-track");

    const promises = [...raceTracks].map((raceTrack) =>
      this.carTrack.stopRace(+raceTrack.id)
    );
    await Promise.all(promises);
    raceButton.disabled = false;
    resetButton.disabled = false;
    createButton.disabled = false;
    generateCarsButton.disabled = false;
    CarTrack.showHideModal("hide");
    [prevButton.disabled, nextButton.disabled] = baseValue.paginationSaveValue;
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
      const carGenerateNumber: number = 100;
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
      () => {
        this.pressRaceBtn(
          createButton as HTMLButtonElement,
          updateButton as HTMLButtonElement,
          generateCarsButton as HTMLButtonElement,
          raceButton as HTMLButtonElement,
          resetButton as HTMLButtonElement
        );
      },
      "race"
    );
    const resetButton = this.uiComponents.createElement(
      "button",
      "control-panel-block__reset-button",
      false,
      () => {
        this.pressResetBtn(
          createButton as HTMLButtonElement,
          generateCarsButton as HTMLButtonElement,
          raceButton as HTMLButtonElement,
          resetButton as HTMLButtonElement
        );
      },
      "reset"
    );
    const generateCarsButton = this.uiComponents.createElement(
      "button",
      "control-panel-block__generate-button",
      false,
      () => {
        this.pressGenerateBtn();
      },
      "generate"
    );
    carCreatingBlock.append(carNameInput, carColorInput, createButton);
    carUpdatingBlock.append(carNameUpdate, carColorUpdate, updateButton);
    controlBlock.append(raceButton, resetButton, generateCarsButton);
    controlWrapper.append(carCreatingBlock, carUpdatingBlock, controlBlock);
    return controlWrapper;
  }
}
export default Control;

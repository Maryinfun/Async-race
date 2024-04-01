import { CarIdentifier } from "src/types/types";
import { allCarsInGarage } from "../../api/garage";
import { baseValue } from "../../assets/baseValue";
import CarTrack from "./carTrack";

class CarsList extends CarTrack {
  

  async render() {
    const wrapper = this.uiComponents.createElement("div", "car-list__wrapper");
    if (wrapper.childNodes.length) {
      wrapper.innerHTML = "";
    }
    const carsData = await allCarsInGarage(
      baseValue.currentPagesNumber,
      baseValue.tracksPerPage
    );
    const cars: CarIdentifier[] = carsData.data;
    const carsCounter: string | null = carsData.carsCounter;
    const prevButton: HTMLButtonElement = document.querySelector(
      ".to-previous-page-button"
    ) as HTMLButtonElement;
    const nextButton: HTMLButtonElement = document.querySelector(
      ".to-next-page-button"
    ) as HTMLButtonElement;
    prevButton.disabled = baseValue.currentPagesNumber === 1 ? true : false;
    if (carsCounter) {
      baseValue.carsCounter = +carsCounter;
      if (
        baseValue.currentPagesNumber * baseValue.tracksPerPage <
        baseValue.carsCounter
      ) {
        nextButton.disabled = false;
      } else {
        nextButton.disabled = true;
      }
    }
    const title = this.uiComponents.createElement(
      "h1",
      "main__title",
      undefined,
      undefined,
      `GARAGE(${carsCounter})`
    );
    const pagesNumber = this.uiComponents.createElement(
      "h2",
      "main__pages-number",
      undefined,
      undefined,
      `Page #${baseValue.currentPagesNumber}`
    );
    const carsWrapper = this.uiComponents.createElement("div", "cars__wrapper");
    cars.forEach((car) => {
      const carModel = this.renderTrack(car.id, car.color, car.name);
      carsWrapper.append(carModel);
    });

    /*MODAL WINDOW WINNER*/
    const modalWindow: HTMLElement = this.uiComponents.createElement(
      "div",
      "modal-window"
    );
    carsWrapper.append(modalWindow);
    wrapper.append(title, pagesNumber, carsWrapper);

    return wrapper;
  }
}
export default CarsList;

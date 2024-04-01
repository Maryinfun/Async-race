import MainGaragePage from "../../pages/garagePage";
import { removeCarFromGarage } from "../../api/garage";
import { baseValue } from "../../assets/baseValue";
import { UiComponents } from "../uiComponents";
import { CarRaceProfile } from "../../types/types";
import { drivingStatus, startStopEngine } from "../../api/engine";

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

  async startRace(id: number) {
    const raceButton: HTMLButtonElement = document.querySelector(
      ".control-panel-block__race-button"
    ) as HTMLButtonElement;
    const raceTrack: HTMLElement = document.getElementById(
      `${id}`
    ) as HTMLElement;
    raceButton.disabled = true;
    const btnStart: HTMLButtonElement = raceTrack
      .children[0] as HTMLButtonElement;
    const btnStop: HTMLButtonElement = raceTrack
      .children[1] as HTMLButtonElement;
    const btnSelect: HTMLButtonElement = raceTrack
      .children[2] as HTMLButtonElement;
    const btnRemove: HTMLButtonElement = raceTrack
      .children[3] as HTMLButtonElement;

    btnStart.disabled = true;
    btnSelect.disabled = true;
    btnRemove.disabled = true;

    const { velocity, distance } = await startStopEngine(id, "started");

    const widthCar = 100;
    const car: HTMLElement = raceTrack.children[5].children[0] as HTMLElement;
    const carName = (raceTrack.children[4] as HTMLElement).innerText;
    const startPoint = "0px";
    const endPoint = `${+(raceTrack.children[5] as HTMLElement).offsetWidth - widthCar}px`;
    const racingTime: number = distance / velocity;
    const carAnimation: Animation = car.animate(
      [{ left: startPoint }, { left: endPoint }],
      {
        duration: racingTime,
        fill: "forwards",
      }
    );
    baseValue.animation.push({ id, carAnimation });
    btnStop.disabled = false;
    try {
      await drivingStatus(id);
      if (!baseValue.raceRecord && baseValue.raceProgress) {
        baseValue.raceRecord = {
          id: +id,
          name: carName,
          time: +(racingTime / 1000).toFixed(2),
        };
        console.log("ВЫВОДИМ МОДАЛКУ С РЕЗУЛЬТАТОМ");
      }
    } catch (error) {
      const stoppedCarShiftLeft = 35;
      car.style.left = `${car.getBoundingClientRect().left - stoppedCarShiftLeft}px`;
      carAnimation.cancel();
    }
  }

  async stopRace(id: number) {
    const raceTrack: HTMLElement = document.getElementById(
      `${id}`
    ) as HTMLElement;
    const car: HTMLElement = raceTrack.children[5].children[0] as HTMLElement;
    const btnStart: HTMLButtonElement = raceTrack
      .children[0] as HTMLButtonElement;
    const btnStop: HTMLButtonElement = raceTrack
      .children[1] as HTMLButtonElement;
    const btnSelect: HTMLButtonElement = raceTrack
      .children[2] as HTMLButtonElement;
    const btnRemove: HTMLButtonElement = raceTrack
      .children[3] as HTMLButtonElement;

    btnStop.disabled = true;
    await startStopEngine(id, "stopped");
    baseValue.animation.forEach((animation) => {
      animation.id === id && animation.carAnimation.cancel();
      car.style.left = "0px";
    });
    btnStart.disabled = false;
    btnSelect.disabled = false;
    btnRemove.disabled = false;

    // const widthCar = 100;
    // const car: HTMLElement = raceTrack.children[5].children[0] as HTMLElement;
    // const carName = (raceTrack.children[4] as HTMLElement).innerText;
    // const startPoint = "0px";
    // const endPoint = `${+(raceTrack.children[5] as HTMLElement).offsetWidth - widthCar}px`;
    // const racingTime: number = distance / velocity;
    // const carAnimation: Animation = car.animate(
    //   [{ left: startPoint }, { left: endPoint }],
    //   {
    //     duration: racingTime,
    //     fill: "forwards",
    //   }
    // );
    // baseValue.animation.push(carAnimation);
    // btnStart.disabled = true;
    // btnSelect.disabled = true;
    // btnRemove.disabled = true;
    // btnStop.disabled = false;
    // try {
    //   await drivingStatus(id);
    //   if (!baseValue.raceRecord && baseValue.raceProgress) {
    //     baseValue.raceRecord = {
    //       id: +id,
    //       name: carName,
    //       time: +(racingTime / 1000).toFixed(2),
    //     };
    //     console.log("ВЫВОДИМ МОДАЛКУ С РЕЗУЛЬТАТОМ");
    //   }
    // } catch (error) {
    //   const stoppedCarShiftLeft = 35;
    //   car.style.left = `${car.getBoundingClientRect().left - stoppedCarShiftLeft}px`;
    //   carAnimation.cancel();
    // }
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
      () => {
        this.startRace(id);
      },
      "A"
    ) as HTMLButtonElement;
    const btnStop: HTMLButtonElement = this.uiComponents.createElement(
      "button",
      "race-track__button  btnStop",
      true,
      () => {
        this.stopRace(id);
      },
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

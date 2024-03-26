import { UiComponents } from "../../uiComponents";
import { removeCarFromGarage } from "../../../api/garage";
import "./main.scss";

export const addMain = (body: HTMLElement) => {
  const mainElement = new UiComponents();
  const main: HTMLElement = mainElement.createElement("section", "main");

  body.append(main);
  return main;
};

export const clickRemoveButton = (): void => {
  const trackWrapper: HTMLElement = document.querySelector(
    ".track__wrapper"
  ) as HTMLElement;
  trackWrapper?.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).classList.contains("btnRemove")) {
      const targetTrackId: number = +(
        (event.target as HTMLElement).parentNode as HTMLElement
      ).id;
      removeCarFromGarage(targetTrackId);
    }
  });
};

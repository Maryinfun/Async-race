import { UiComponents } from "../../uiComponents";
import { removeCarFromGarage } from "../../../api/garage";
import MainGaragePage from "../../../pages/garagePage";
import "./main.scss";

export const addMain = (body: HTMLElement) => {
  const mainElement = new UiComponents();
  const main: HTMLElement = mainElement.createElement("section", "main");

  body.append(main);
  return main;
};

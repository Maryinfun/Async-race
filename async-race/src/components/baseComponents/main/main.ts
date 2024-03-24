import { UiComponents } from "../../uiComponents";
import "./main.scss";

const addMain = (body: HTMLElement) => {
  const mainElement = new UiComponents();
  const main: HTMLElement = mainElement.createElement("section", "main");

  body.append(main);
  return main;
};
export default addMain;

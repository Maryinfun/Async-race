import { UiComponents } from "../../uiComponents";
import './header.scss'
const addHeader = (body: HTMLElement) => {
  const headerElement = new UiComponents();
  const garageBtnElement = new UiComponents();
  const winnersBtnElement = new UiComponents();

  const header: HTMLElement = headerElement.createElement("section", "header");
  const garageButton: HTMLButtonElement = garageBtnElement.createElement(
    "button",
    "to-garage-button",
    true,
    undefined,
    "GARAGE",
    undefined,
    undefined
  ) as HTMLButtonElement;
  const winnersButton: HTMLButtonElement = winnersBtnElement.createElement(
    "button",
    "to-winners-button",
    false,
    undefined,
    "WINNERS",
    undefined,
    undefined
  ) as HTMLButtonElement;
  header.append(garageButton, winnersButton);
  body.append(header);
};
export default addHeader;

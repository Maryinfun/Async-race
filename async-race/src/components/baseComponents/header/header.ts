import { UiComponents } from "../../uiComponents";
import "./header.scss";
import MainGaragePage from "../../../pages/garagePage";
import MainWinnersPage from "../../../pages//winnersPage";
import { allCarsInGarage } from "../../../api/garage";
import {baseValue} from "../../../assets/baseValue"

export const addHeader = (body: HTMLElement) => {
  const headerElement = new UiComponents();
  const garageBtnElement = new UiComponents();
  const winnersBtnElement = new UiComponents();

  const header: HTMLElement = headerElement.createElement("section", "header");
  const garageButton: HTMLButtonElement = garageBtnElement.createElement(
    "button",
    "to-garage-button",
    true,
    clickGarageButton,
    "GARAGE"
  ) as HTMLButtonElement;
  const winnersButton: HTMLButtonElement = winnersBtnElement.createElement(
    "button",
    "to-winners-button",
    false,
    clickWinnersButton,
    "WINNERS"
  ) as HTMLButtonElement;
  header.append(garageButton, winnersButton);
  body.append(header);
};

export async function clickWinnersButton() {
//   console.log(await allCarsInGarage(baseValue.baseURL));
  const winnersPagePart = new MainWinnersPage();

  const main: HTMLElement = document.querySelector(".main") as HTMLElement;
  if (main?.childNodes) {
    main.innerHTML = "";
  }

  const garageBth: HTMLButtonElement = document.querySelector(
    ".to-garage-button"
  ) as HTMLButtonElement;
  const winnersBth: HTMLButtonElement = document.querySelector(
    ".to-winners-button"
  ) as HTMLButtonElement;

  winnersBth.disabled = true;
  garageBth.disabled = false;
  winnersPagePart.render(main);
}

export function clickGarageButton() {
  const garagePagePart = new MainGaragePage();

  const main: HTMLElement = document.querySelector(".main") as HTMLElement;
  const garageBth: HTMLButtonElement = document.querySelector(
    ".to-garage-button"
  ) as HTMLButtonElement;
  const winnersBth: HTMLButtonElement = document.querySelector(
    ".to-winners-button"
  ) as HTMLButtonElement;

  if (main?.innerHTML) {
    main.innerHTML = "";
  }
  winnersBth.disabled = false;
  garageBth.disabled = true;
  garagePagePart.render(main);
}

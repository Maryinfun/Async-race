import { UiComponents } from "../../uiComponents";
import "./header.scss";
import MainGaragePage from "../../../pages/garagePage";
import MainWinnersPage from "../../../pages//winnersPage";
import { baseValue } from "../../../assets/baseValue";
import Control from "../../../components/control/control";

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
  const winnersPagePart = new MainWinnersPage();
  const prevButton: HTMLButtonElement = document.querySelector(
    ".to-previous-page-button"
  ) as HTMLButtonElement;
  const nextButton: HTMLButtonElement = document.querySelector(
    ".to-next-page-button"
  ) as HTMLButtonElement;
  baseValue.paginationButtonsValue = [prevButton.disabled, nextButton.disabled];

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
  winnersPagePart.updateWinnersData();
}

export function clickGarageButton() {
  const prevButton: HTMLButtonElement = document.querySelector(
    ".to-previous-page-button"
  ) as HTMLButtonElement;
  const nextButton: HTMLButtonElement = document.querySelector(
    ".to-next-page-button"
  ) as HTMLButtonElement;
  [prevButton.disabled, nextButton.disabled] = baseValue.paginationButtonsValue;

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
  main.append(
    baseValue.control as HTMLElement,
    baseValue.carList as HTMLElement
  );
}

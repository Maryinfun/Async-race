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

// export const clickRemoveButton = (): void => {
//     console.log(6666666)
//     const mainGaragePage = new MainGaragePage();
//   const trackWrapper: HTMLElement = document.querySelector(
//     ".track__wrapper"
//   ) as HTMLElement;
//   trackWrapper?.addEventListener("click", async (event) => {
//     if ((event.target as HTMLElement).classList.contains("btnRemove")) {
//       const targetTrackId: number = +(
//         (event.target as HTMLElement).parentNode as HTMLElement
//       ).id;
//       console.log(targetTrackId)
//       await removeCarFromGarage(targetTrackId);
//       mainGaragePage.updatePage();
//     }
//   });
// };

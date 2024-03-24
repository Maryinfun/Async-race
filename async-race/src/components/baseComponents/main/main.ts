import { UiComponents } from "../../uiComponents";
import "./main.scss";

const addMain = (body: HTMLElement) => {
  const mainElement = new UiComponents();
  const main: HTMLElement = mainElement.createElement("section", "main");

//   const titleElement = new UiComponents();
//   const title: HTMLElement = titleElement.createElement("h1", "main__title", undefined, undefined, 'GARAGE (1)');

//   const pageNumberElement = new UiComponents();
//   const pageNumber: HTMLElement = pageNumberElement.createElement(
//     "h2",
//     "main__page-number", undefined, undefined, 'Page #1'
//   );

//   const trackWrapperElement = new UiComponents();
//   const trackWrapper: HTMLElement = trackWrapperElement.createElement(
//     "div",
//     "main__track-wrapper"
//   );

//   main.append(title, pageNumber)
  body.append(main);
  return main;
};
export default addMain;

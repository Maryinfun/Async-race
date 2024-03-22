import { UiComponents } from "../uiComponents";
const addHeader = (body: HTMLElement) => {
  const headerElement = new UiComponents();
  const garageBtnElement = new UiComponents();

 const header = headerElement.createElement('section', 'header')
 const garageButton = garageBtnElement.createElement(
    "button",
    "to-garage-button",
    true,
    undefined,
    "GARAGE",
    undefined,
    undefined
  );
  header.append(garageButton);
  body.append(header);
};
export default addHeader;

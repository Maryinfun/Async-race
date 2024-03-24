import { UiComponents } from "../../uiComponents";
import './footer.scss'

const addFooter = (body: HTMLElement) => {
    const footerElement = new UiComponents();
    const prevBtnElement = new UiComponents();
    const nextBtnElement = new UiComponents();
  
    const footer: HTMLElement = footerElement.createElement("section", "footer");
    const prevButton: HTMLButtonElement = prevBtnElement.createElement(
      "button",
      "to-previous-page-button",
      true,
      undefined,
      "Previous",
      undefined,
      undefined
    ) as HTMLButtonElement;
    const nextButton: HTMLButtonElement = nextBtnElement.createElement(
      "button",
      "to-next-page-button",
      true,
      undefined,
      "Next",
      undefined,
      undefined
    ) as HTMLButtonElement;
    footer.append(prevButton, nextButton);
    body.append(footer);
  };
  export default addFooter;
  
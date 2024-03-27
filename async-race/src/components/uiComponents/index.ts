import "./button.scss";
import { baseValue } from "../../assets/baseValue";
import { removeCarFromGarage } from "../../api/garage";
// import { clickRemoveButton } from "../../components/baseComponents/main/main";

export class UiComponents {
  createElement(
    tag: string,
    className: string,
    disabled?: boolean,
    callback?: () => void,

    innerMessage?: string,
    inputType?: string,
    idData?: string
  ): HTMLElement | HTMLButtonElement | HTMLInputElement {
    const element: HTMLElement | HTMLButtonElement | HTMLInputElement =
      document.createElement(`${tag}`);
    element.className = className ? `${tag} ${className}` : `${tag}`;
    if (disabled) {
      (element as HTMLButtonElement).disabled = true;
    }
    callback
      ? (element as HTMLButtonElement).addEventListener("click", () =>
          callback()
        )
      : undefined;

    if (innerMessage) {
      element.innerText = innerMessage;
    }
    if (inputType) {
      (element as HTMLInputElement).type = inputType;
    }
    if (idData) {
      element.id = idData;
    }
    return element;
  }
}

import './button.scss';

class UiComponents {
  button(
    text: string,
    disabled: boolean,
    callback?: () => void,
    className?: string
  ): HTMLButtonElement {
    const button = document.createElement('button');
    button.className = className ? `puzzle-button ${className}` : 'puzzle-button';
    callback ? button.addEventListener('click', () => callback()) : undefined;
    if (disabled) {
      button.disabled = true;
    }
    button.innerText = text;
    return button;
  }
}

export default UiComponents;

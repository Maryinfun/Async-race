import { addHeader } from "../components/baseComponents/header/header";
import addFooter from "../components/baseComponents/footer/footer";
import {
  addMain,
  clickRemoveButton,
} from "../components/baseComponents/main/main";
import MainGaragePage from "../pages/garagePage";

class App {
  body: HTMLElement;
  mainGaragePage: MainGaragePage;

  constructor() {
    (this.body = document.body),
      addHeader(this.body),
      addMain(this.body),
      (this.mainGaragePage = new MainGaragePage()),
      addFooter(this.body);
  }
  run() {
    addHeader;
    addMain;
    this.mainGaragePage.render(this.body);
    addFooter;
    // clickRemoveButton;
  }
}
export default App;

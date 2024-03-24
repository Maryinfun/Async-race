import addHeader from "../components/baseComponents/header/header";
import addFooter from "../components/baseComponents/footer/footer";

class App {
    body: HTMLElement;

    constructor() {
        this.body = document.body,
        addHeader(this.body),
        addFooter(this.body)

    }
    run() {
        addHeader;
        addFooter;
    }
}
export default App;
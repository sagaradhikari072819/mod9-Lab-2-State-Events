import "./App.css";
import ColorPicker from "./components/ColorPicker";
import ContentSwitcher from "./components/ContentSwitcher";
import Toggle from "./components/Toggler";

function App() {
  return (
    <div>
      <h1>Character Counter App</h1>
      <ColorPicker />
      <Toggle/>
      <ContentSwitcher/>
    </div>
  );
}
export default App;

import "./App.css";
import Alert from "./components/Alert";
import Button from "./components/Button";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button style="primary" label="Large" />
        <Button style="secondary" label="Large" />
        <Button style="error" label="Large" />
        <Button style="success" label="Large" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert style="error" label="This is error alert box" />
        <Alert style="warning" label="This is warning alert box" />
        <Alert style="info" label="This is info alert box" />
        <Alert style="success" label="This is success alert box" />
      </div>
    </div>
  );
}

export default App;

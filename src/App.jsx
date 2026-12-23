import { useState } from "react";
import Input from "./main.jsx";
import cities from "./cities.json";

function App() {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const suggestion = value
    ? cities.find((city) => city.startsWith(value))
    : undefined;

  const notFound = value !== "" && !suggestion;

  return (
    <div className="app">
      <div className="card">
        <h2>Search Your City🌎</h2>
        <Input value={value} handleChange={handleChange} hint={suggestion} />
        <p className="error">{notFound ? "City not found! 😭" : ""}</p>
      </div>
    </div>
  );
}

export default App;

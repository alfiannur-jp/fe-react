import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import UserProfile from "./components/UserProfile";

function Name() {
  return "Alfian Noorokhim";
}

function App() {
  const [count, setCount] = useState(0);
  // setter(setCount, ) dan getter(count)
  const [isOn, setIsOn] = useState(false);
  const [name, setName] = useState("Alfian");

  return (
    <>
      <h2>Data SDM</h2>
      <UserProfile name="Alfian Noorokhim" job_title="Frontend Developer" />
      <UserProfile name="Arpan Maula" job_title="Backend Developer" />
      <UserProfile name="Dapoy" job_title="Fullstack Developer" />

      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Klik +</button>
      <br />
      <button onClick={() => setCount(count - 1)}>Klik -</button>
      <br />
      <button onClick={() => setCount(0)}>Reset</button>

      <br />
      <br />
      <h1>{isOn ? "Lampu Menyala" : "Lampu Mati"}</h1>
      <button onClick={() => setIsOn(!isOn)}>Toggle</button>

      <br />
      <br />
      <h1>Nama aku adalah : {name}</h1>
      <input type="text" onChange={(e) => setName(e.target.value)} />
    </>
  );
}

export default App;

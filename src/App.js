import "./App.css";

import { Routes, Route } from "react-router-dom";
import LoginContainer from "./components/LoginContainer";
import Scopes from "./components/Scope";

function App() {
  return (
    <div className="scopes_app">
      <Routes>
        <Route path="/login/*" element={<LoginContainer />} />
        <Route path="/scopes" element={<Scopes />} />
      </Routes>
    </div>
  );
}

export default App;

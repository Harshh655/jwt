import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Home from "./pages/home";
import Analytics from "./pages/Analytics";
import Compose from "./pages/compose";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="compose" element={<Compose />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

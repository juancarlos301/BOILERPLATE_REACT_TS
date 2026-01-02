import { Routes, Route } from "react-router";
import { Home, Categories, Training, Exercises } from "./pages";
import { MainLayaout } from "./layauts";
function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayaout />}>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/training" element={<Training />} />
        <Route path="/exercises" element={<Exercises />} />
      </Route>
    </Routes>
  );
}

export default App;
